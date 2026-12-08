const fs = require("node:fs/promises");
const { ConversationStore, validId } = require("./conversation-store.cjs");
const { readModelRun } = require("../run-store.cjs");
const { ModelRuntimeError } = require("../model-errors.cjs");

function assertFields(value, fields) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    Object.keys(value).some((key) => !fields.includes(key))
  )
    throw new ModelRuntimeError(
      "MODEL_INVALID_REQUEST",
      "Unsupported chat request fields. Restart the desktop application if it was updated.",
    );
}

class ChatService {
  constructor({ provider, registry, agents }) {
    this.provider = provider;
    this.registry = registry;
    this.agents = agents;
    this.stores = new Map();
    this.active = null;
    this.pendingMutations = 0;
    this.mutationTail = Promise.resolve();
  }
  async store(vault) {
    const root = await fs.realpath(vault);
    if (!this.stores.has(root)) {
      const loading = (async () => {
        const store = new ConversationStore(root, (id) =>
          readModelRun(root, id),
        );
        await store.recover();
        return { root, store };
      })();
      this.stores.set(root, loading);
      loading.catch(() => this.stores.delete(root));
    }
    return this.stores.get(root);
  }
  assertIdle() {
    if (this.active || this.pendingMutations)
      throw new ModelRuntimeError(
        "MODEL_BUSY",
        "Wait for the current operation or stop the response before changing models or conversations.",
      );
  }
  async exclusive(operation) {
    this.assertIdle();
    return this.queueMutation(operation);
  }
  /** Tracks one assigned request under existing mutation admission. The owner/request IDs gate cancellation; the operation receives its abort signal. Always releases admission after success, failure or cancellation. */
  runAssignedRequest(ownerId, requestId, operation) {
    if (requestId !== undefined) validId(requestId);
    this.assertIdle();
    let finish;
    const active = {
      ownerId,
      requestId,
      controller: new AbortController(),
      finished: new Promise((resolve) => {
        finish = resolve;
      }),
    };
    // Reserve cancellation before the queue microtask, including disconnects
    // arriving immediately after admission and before any provider preparation.
    this.active = active;
    return this.queueMutation(async () => {
      try {
        active.controller.signal.throwIfAborted();
        return await operation(active.controller.signal);
      } finally {
        this.active = null;
        finish();
      }
    });
  }
  queueMutation(operation) {
    // Reserve admission immediately, including while waiting for another write
    // or vault scan. A rejected operation must not poison subsequent changes.
    this.pendingMutations++;
    const result = this.mutationTail.then(async () => {
      try {
        return await operation();
      } finally {
        this.pendingMutations--;
      }
    });
    this.mutationTail = result.catch(() => {});
    return result;
  }
  async cancel(ownerId, requestId) {
    const active = this.active;
    if (
      !active ||
      active.ownerId !== ownerId ||
      (requestId && requestId !== active.requestId)
    )
      return false;
    active.controller.abort(
      new ModelRuntimeError("MODEL_CANCELLED", "The response was stopped."),
    );
    await active.finished;
    return true;
  }
  async cancelAll() {
    const active = this.active;
    if (active) await this.cancel(active.ownerId, active.requestId);
  }
  async changeKnowledge(operation) {
    await this.cancelAll();
    return this.queueMutation(operation);
  }
  async list(vault) {
    return (await (await this.store(vault)).store.list()).filter(
      (c) => c.schemaVersion !== 5,
    );
  }
  async saveConstruction(vault, input) {
    return this.exclusive(() => this.agents.saveConstruction(input));
  }
  async create(vault, input) {
    return this.exclusive(async () => {
      assertFields(input, ["creationId", "agentId"]);
      validId(input.creationId);
      const agentId = input.agentId ?? "wonnyy-agent";
      validId(agentId);
      if (this.agents) await this.agents.get(agentId);
      else if (
        !Object.hasOwn(
          require("../agents/agent-policy.cjs").AGENT_DEFINITIONS,
          agentId,
        )
      )
        throw new ModelRuntimeError("MODEL_INVALID_REQUEST", "Unknown agent.");
      const { store } = await this.store(vault);
      const existing = (await store.list()).find(
        (c) => c.creationId === input.creationId,
      );
      if (existing) {
        if (existing.agentId !== agentId)
          throw new ModelRuntimeError(
            "MODEL_INVALID_REQUEST",
            "Creation ID belongs to another agent.",
          );
        return existing;
      }
      return store.create(
        require("../context-identity.cjs").standaloneIdentity(agentId),
        input.creationId,
        agentId,
      );
    });
  }
  async rename(vault, input) {
    assertFields(input, ["conversationId", "title"]);
    if (
      typeof input.title !== "string" ||
      !input.title.trim() ||
      input.title.length > 120
    )
      throw new ModelRuntimeError(
        "MODEL_INVALID_REQUEST",
        "Use a chat title between 1 and 120 characters.",
      );
    return this.exclusive(async () =>
      (await this.store(vault)).store.update(input.conversationId, (value) => {
        value.title = input.title.trim();
      }),
    );
  }
  async remove(vault, id) {
    return this.exclusive(async () =>
      (await this.store(vault)).store.remove(id),
    );
  }
  async deleteMessage(vault, input) {
    assertFields(input, ["conversationId", "messageId"]);
    validId(input.conversationId);
    validId(input.messageId);
    return this.exclusive(async () =>
      (await this.store(vault)).store.update(input.conversationId, (value) => {
        const message = value.messages.find(
          (item) => item.id === input.messageId,
        );
        if (!message) return; // Repeated deletion is safe.
        if (message.role === "user") {
          value.messages = value.messages.filter(
            (item) =>
              item.id !== message.id && item.userMessageId !== message.id,
          );
          value.attempts = value.attempts.filter(
            (item) => item.userMessageId !== message.id,
          );
        } else
          value.messages = value.messages.filter(
            (item) => item.id !== message.id,
          );
        // Immutable run records remain intact. Recovery only reconciles pending
        // attempts, so deleted completed messages cannot be restored on restart.
      }),
    );
  }
  async clear(vault) {
    return this.exclusive(async () => {
      const { store } = await this.store(vault);
      for (const conversation of await store.list())
        if (conversation.schemaVersion !== 5)
          await store.remove(conversation.id);
    });
  }
  async resume(vault, id) {
    return this.exclusive(async () => {
      return (await this.store(vault)).store.read(id);
    });
  }
  /** Retains the renderer contract after removal of Universe orchestration; no historical task data is loaded. */
  async gatewayActivity() {
    return [];
  }
  /** Universe generation was removed by the reset. Preserve IPC/UI compatibility without executing a model, tool or writing a chat attempt. */
  async run() {
    throw new ModelRuntimeError(
      "UNIVERSE_CHAT_RESET",
      "Universe chat has been reset. Open an assigned Entity agent to chat; assignment and Backend Identity remain available.",
    );
  }
}
module.exports = { ChatService, assertFields };
