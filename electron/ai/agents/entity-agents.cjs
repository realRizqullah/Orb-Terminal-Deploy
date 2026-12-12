/**
 * Assigned Agent backend: connects an existing Agent definition to a WorldView Entity.
 *
 * Three different records are involved:
 * - Agent definition: reusable configuration/model/construction graph in AgentStore.
 * - Assignment: one saved association between an agentId and an entityId.
 * - Session: bounded conversation history for that assignment.
 * Assigning an Agent does not duplicate its definition or grant access to other Entities.
 *
 * Reading map (public entry points are called through electron/ai/ipc.cjs):
 * 1. list / assign / remove: manage associations, without calling a model.
 * 2. open / context / retrieve: inspect assignment state and scoped knowledge.
 * 3. send -> sendTurn -> runAssignedTurn: run a conversation with bounded evidence.
 * 4. toolRuntime: route validated model proposals to scoped knowledge readers.
 *
 * Storage, relative to the active Universe:
 *   .orb/worldview/agents/assignments.json       saved associations
 *   .orb/worldview/agents/sessions/<id>.json     assignment transcript/recent ledgers
 *   .orb/worldview/agents/assigned-tasks/<id>.json direct-chat task status
 *
 * Trust boundary: renderer/model inputs are proposals, not permission grants.
 * This service checks live assignments, applied graph revisions and Identity versions;
 * Entity jurisdiction and the Identity runtime enforce their own boundaries as well.
 */
const path = require("node:path");
const fs = require("node:fs/promises");
const { randomUUID } = require("node:crypto");
const { z } = require("zod");
const {
  readJson,
  writeJson,
  serialQueue,
  rejectSymlink,
} = require("../json-store.cjs");
const {
  MEMORY_DIRECTORY,
  memoryPath,
} = require("../../core/persistence/vault-paths.cjs");
const {
  entityReadWorldViewRecord,
} = require("../../domains/entity/worldview-store.cjs");
const {
  createIdentityRuntime,
} = require("../../engines/backend-identity/identity-runtime.cjs");
const { runAssignedTurn } = require("./assigned-chat.cjs");
const { ModelRuntimeError } = require("../model-errors.cjs");
const {
  jurisdiction,
  issueDispatch,
  assertDispatch,
  revokeDispatch,
  connectorMetadata,
  denied,
} = require("./entity-jurisdiction.cjs");

// Persisted/request contracts: strict schemas reject undeclared fields rather than
// silently accepting permissions, file paths or tool parameters supplied by callers.
const id = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const assignmentSchema = z
  .object({
    id: z.string().uuid(),
    entityId: id,
    agentId: id,
    createdAt: z.string().datetime(),
  })
  .strict();
const stateSchema = z
  .object({
    schemaVersion: z.literal(1),
    assignments: z.array(assignmentSchema).max(10000),
  })
  .strict();
// Citations retain where evidence came from; the source text stays out of this record.
const referenceSchema = z
  .object({
    chunkId: z.string(),
    sourceId: z.string(),
    sourceVersion: z.string(),
    contentHash: z.string(),
    headingPath: z.array(z.string()),
    startLine: z.number(),
    endLine: z.number(),
    trust: z.literal("untrusted-source"),
  })
  .strict();
// Bounded, assignment-owned conversation history. Unknown legacy fields are
// stripped so older sessions remain readable without retaining legacy fields.
const sessionSchema = z.object({
  schemaVersion: z.literal(1),
  assignmentId: z.string().uuid(),
  entityId: id,
  agentId: id,
  messages: z
    .array(
      z
        .object({
          id: z.string().uuid(),
          role: z.enum(["user", "assistant"]),
          content: z.string().max(1000000),
          at: z.string().datetime(),
          references: z.array(referenceSchema).optional(),
        })
        .strict(),
    )
    .max(200),
  error: z.string().max(2000).nullable(),
});
const scopeSchema = z
  .object({ vaultPath: z.string().max(4096), assignmentId: z.string().uuid() })
  .strict();
// All service instances in this process share a queue per root. This serializes
// mutations inside this Node process; it is not a cross-process filesystem lock.
const queues = new Map();

/** Serializes assignment/session mutations per Universe, including multiple service instances. Rejected operations leave the queue usable. */
function queueFor(root) {
  if (!queues.has(root)) queues.set(root, serialQueue());
  return queues.get(root);
}

/** Finds available-tool edges using the existing input-to-LLM graph contract. Pure, and never executes connected nodes. */
function connectedNodes(agent, kind) {
  const graph = agent.construction?.active;
  return (graph?.nodes ?? []).filter(
    (node) =>
      node.kind === kind &&
      graph.edges.some(
        (edge) =>
          edge.from === node.id &&
          graph.nodes.some(
            (target) => target.id === edge.to && target.kind === "LLM",
          ),
      ),
  );
}

/** Copies citation metadata only, preserving source identity/trust without duplicating chunk bodies in session history. */
function evidenceReference(chunk) {
  const {
    chunkId,
    sourceId,
    sourceVersion,
    contentHash,
    headingPath,
    startLine,
    endLine,
    trust,
  } = chunk;
  return {
    chunkId,
    sourceId,
    sourceVersion,
    contentHash,
    headingPath,
    startLine,
    endLine,
    trust,
  };
}

/** Owns World assignment/session persistence and bounded runtime access. Agent definitions stay in AgentStore, source storage stays in Vault. */
class EntityAgentService {
  // ---- Assignment lookup and persistence (no inference) ----
  /** Accepts existing trusted backend services. Injectable identity/entity readers support isolated tests without network access. */
  constructor({
    agents,
    registry,
    getVault,
    identityFactory = createIdentityRuntime,
    readEntity = entityReadWorldViewRecord,
  }) {
    Object.assign(this, {
      agents,
      registry,
      getVault,
      identityFactory,
      readEntity,
    });
  }

  /** Checks the renderer's captured Universe before accessing metadata. Throws if navigation changed the active root. */
  root(vaultPath) {
    const root = path.resolve(this.getVault());
    if (typeof vaultPath !== "string" || path.resolve(vaultPath) !== root)
      throw new Error("Universe changed. Reopen assigned agents.");
    return root;
  }

  /** Returns an internal World metadata path. All caller-controlled path segments are schema-validated UUIDs. */
  directory(root) {
    return memoryPath(root, "worldview", "agents");
  }

  /** Rejects linked metadata ancestors before reading, keeping assignment/session reads inside the selected Universe. */
  async checkPath(root, ...parts) {
    let current = root;
    for (const part of [MEMORY_DIRECTORY, "worldview", "agents", ...parts]) {
      current = path.join(current, part);
      await rejectSymlink(current);
    }
    return current;
  }

  /** Loads validated assignments without creating files for entities with no agents. */
  async read(root) {
    return readJson(
      await this.checkPath(root, "assignments.json"),
      (value) => stateSchema.parse(value),
      { schemaVersion: 1, assignments: [] },
    );
  }

  /** Persists assignment references with the existing synced atomic JSON writer. */
  write(root, state) {
    return writeJson(
      path.join(this.directory(root), "assignments.json"),
      stateSchema.parse(state),
    );
  }

  /** Resolves live entity and agent identities from a persisted assignment, rejecting removed entities or definitions. */
  async binding(root, assignmentId) {
    // Treat the saved association as the source of both IDs. Do not accept an
    // arbitrary entityId/agentId pair from a tool call in place of this lookup.
    if (this.root(root) !== root) throw new Error("Universe changed.");
    const assignment = (await this.read(root)).assignments.find(
      (item) => item.id === assignmentId,
    );
    if (!assignment) throw new Error("Agent assignment is unavailable.");
    const entity = await this.readEntity(root, assignment.entityId);
    const agent = await this.agents.get(assignment.agentId);
    return { assignment, entity, agent };
  }

  /** Reads compact assignment references for chip indicators or one entity's manager, without loading knowledge or definitions. */
  async list(raw) {
    const input = z
      .object({ vaultPath: z.string(), entityId: id.optional() })
      .strict()
      .parse(raw);
    const root = this.root(input.vaultPath);
    if (input.entityId) await this.readEntity(root, input.entityId);
    const state = await this.read(root);
    const activeAgents = new Set(
      (await this.agents.list()).map((agent) => agent.id),
    );
    return state.assignments.filter(
      (item) =>
        activeAgents.has(item.agentId) &&
        (!input.entityId || item.entityId === input.entityId),
    );
  }

  /** Reads every persisted association for an Entity, including assignments whose Agent definition is unavailable. */
  async listForEntity(vaultPath, entityId) {
    const root = this.root(vaultPath);
    const scopedEntityId = id.parse(entityId);
    return (await this.read(root)).assignments.filter(
      (item) => item.entityId === scopedEntityId,
    );
  }

  /** Detaches all assignments for an Entity without touching Agent definitions or assignment-keyed session files. */
  async removeForEntity(vaultPath, entityId) {
    return this.withRemovalLock(vaultPath, (remove) => remove(entityId));
  }

  /** Holds the assignment queue across Entity deletion so a concurrent assignment cannot become orphaned. */
  async withRemovalLock(vaultPath, operation) {
    const root = this.root(vaultPath);
    if (typeof operation !== "function")
      throw new Error("Entity assignment removal requires a workflow.");
    return queueFor(root)(async () => {
      this.root(root);
      return operation(async (entityId) => {
        const scopedEntityId = id.parse(entityId);
        const state = await this.read(root);
        const remaining = state.assignments.filter(
          (item) => item.entityId !== scopedEntityId,
        );
        const removed = state.assignments.length - remaining.length;
        if (removed) {
          state.assignments = remaining;
          this.root(root);
          await this.write(root, state);
        }
        return removed;
      });
    });
  }

  /** Idempotently associates an existing definition with an entity. Concurrent retries cannot duplicate assignments or modify the definition. */
  async assign(raw) {
    const input = z
      .object({ vaultPath: z.string(), entityId: id, agentId: id })
      .strict()
      .parse(raw);
    const root = this.root(input.vaultPath);
    if (input.agentId === require("./gateway-profile.cjs").GATEWAY_ID)
      throw new Error("The Universe Gateway cannot be assigned to an entity.");
    return queueFor(root)(async () => {
      // Verify both endpoints exist before writing the association. The queue
      // makes the existing-pair lookup and insertion one serialized operation.
      await this.readEntity(root, input.entityId);
      await this.agents.get(input.agentId);
      const state = await this.read(root);
      const existing = state.assignments.find(
        (item) =>
          item.entityId === input.entityId && item.agentId === input.agentId,
      );
      if (existing) return existing;
      // Repeated assignment of the same pair returns the original UUID, so its
      // existing history remains attached instead of creating a second session.
      const assignment = assignmentSchema.parse({
        id: randomUUID(),
        entityId: input.entityId,
        agentId: input.agentId,
        createdAt: new Date().toISOString(),
      });
      state.assignments.push(assignment);
      this.root(root);
      await this.write(root, state);
      return assignment;
    });
  }

  /** Removes only the requested association. Historical sessions remain isolated under their original assignment UUID. */
  async remove(raw) {
    const input = scopeSchema.parse(raw);
    const root = this.root(input.vaultPath);
    return queueFor(root)(async () => {
      const state = await this.read(root);
      state.assignments = state.assignments.filter(
        (item) => item.id !== input.assignmentId,
      );
      await this.write(root, state);
      return true;
    });
  }

  /** Deletes the current assignment transcript while retaining all source files. */
  async clearChat(raw) {
    const input = scopeSchema.parse(raw);
    const root = this.root(input.vaultPath);
    return queueFor(root)(async () => {
      const binding = await this.binding(root, input.assignmentId);
      const session = await this.session(root, binding.assignment);
      session.messages = [];
      session.error = null;
      await this.saveSession(root, session);
      return this.open(input);
    });
  }

  /** Loads one bounded session and checks every persisted owner field against its live assignment. */
  async session(root, assignment) {
    const session = await readJson(
      await this.checkPath(root, "sessions", assignment.id + ".json"),
      (value) => sessionSchema.parse(value),
      {
        schemaVersion: 1,
        assignmentId: assignment.id,
        entityId: assignment.entityId,
        agentId: assignment.agentId,
        messages: [],
        error: null,
      },
    );
    // A readable JSON file is not automatically authorized history: owner
    // fields must still match the live assignment.
    if (
      session.assignmentId !== assignment.id ||
      session.entityId !== assignment.entityId ||
      session.agentId !== assignment.agentId
    )
      throw new Error("Session owner does not match this assignment.");
    return session;
  }

  /** Saves bounded history atomically. Full oldest exchanges are removed together to retain user/assistant pairing. */
  saveSession(root, session) {
    while (
      session.messages.length > 199 ||
      session.messages.reduce(
        (size, message) => size + message.content.length,
        0,
      ) > 200000
    ) {
      session.messages.shift();
      while (session.messages[0]?.role === "assistant")
        session.messages.shift();
    }
    return writeJson(
      path.join(
        this.directory(root),
        "sessions",
        session.assignmentId + ".json",
      ),
      sessionSchema.parse(session),
    );
  }

  // ---- Scoped Identity / knowledge access and UI context ----

  /** Creates scoped host permissions; refresh grants only compile derived identity from assigned sources. */
  runtime(root, assignment, refreshGrant = false) {
    return this.identityFactory({
      /** Rechecks the active Universe and assignment on every identity-runtime authorization boundary. */
      authorize: async ({ root: requestedRoot, entityId, permission }) => {
        if (requestedRoot !== root || entityId !== assignment.entityId)
          return false;
        const current = await this.binding(root, assignment.id);
        // The persisted assignment, not a Connector or generated tool argument,
        // owns jurisdiction. Rebinding an ID cannot reuse an earlier permission.
        if (
          current.assignment.entityId !== assignment.entityId ||
          current.assignment.agentId !== assignment.agentId
        )
          return false;
        if (
          permission === "knowledge:read" &&
          !connectedNodes(current.agent, "Knowledge").length &&
          !refreshGrant
        )
          return false;
        return [
          "entity:read",
          "knowledge:read",
          ...(refreshGrant ? ["identity:compile"] : []),
        ].includes(permission);
      },
    });
  }

  /** Checks the whole assigned identity before a chat turn and recompiles missing/stale snapshots through the existing compiler. Unchanged inputs reuse their immutable version; source files and applied declarations are never edited. */
  async refreshIdentity(root, binding) {
    const runtime = this.runtime(root, binding.assignment, true);
    const scope = { root, entityId: binding.assignment.entityId };
    const identity = await runtime.getIdentity(scope);
    if (identity.status === "fresh") return identity;
    try {
      return await runtime.generate(scope);
    } catch {
      throw new ModelRuntimeError(
        "MODEL_INVALID_REQUEST",
        "The agent could not refresh the entity identity. Check assigned source availability and the applied Knowledge Card index, then retry. Existing snapshots and source files were preserved.",
        { toolError: "IDENTITY_REFRESH_FAILED" },
      );
    }
  }

  /** Resolves current identity metadata lazily and reports missing/stale knowledge explicitly. Discovery never probes or executes providers. */
  /** Resolves current identity metadata and scoped knowledge availability. */
  async context(root, binding) {
    const { assignment, agent, entity } = binding;
    const runtime = this.runtime(root, assignment);
    const identity = await runtime.getIdentity({
      root,
      entityId: assignment.entityId,
    });
    const connected = connectedNodes(agent, "Knowledge").length > 0;
    return {
      jurisdiction: await jurisdiction(root, binding),
      entity: {
        id: entity.id,
        name: entity.name,
        category: entity.category ?? null,
        tags: entity.tags ?? [],
      },
      identityStatus: identity.status,
      identityVersion: identity.manifest?.identityVersion ?? null,
      knowledge: identity.manifest?.knowledge ?? null,
      referenceOnlyCount:
        identity.manifest?.sources.filter(
          (source) => source.status === "reference-only",
        ).length ?? 0,
      knowledgeAccess: {
        connected,
        reason: connected
          ? "Entity-scoped heading traversal and chunk retrieval are available when the identity is fresh."
          : "Connect a Knowledge node in Workbench to access indexed content.",
      },
    };
  }
  /** Opens isolated history with live metadata and graph availability. No model or financial API is called. */
  async open(raw) {
    const input = scopeSchema.parse(raw);
    const root = this.root(input.vaultPath);
    const binding = await this.binding(root, input.assignmentId);
    const session = await this.session(root, binding.assignment);
    const context = await this.context(root, binding, session);
    const settings = await this.settings(binding.agent);
    this.root(root);
    return {
      assignment: binding.assignment,
      session,
      context,
      providerConfigured: Boolean(settings?.modelId),
      providerId: settings?.providerId ?? null,
      modelId: settings?.modelId ?? null,
    };
  }

  /** Inherits shared model settings or the definition's explicit selection, preserving provider choice and credentials in existing services. */
  async settings(agent) {
    if (!this.registry) return null;
    const shared = await this.registry.read();
    return agent.runtimeModel?.providerId && agent.runtimeModel.modelId
      ? { ...shared, ...agent.runtimeModel }
      : shared;
  }

  /** Retrieves bounded indexed content only through a connected Knowledge node. */
  async retrieve(raw) {
    const input = scopeSchema
      .extend({
        query: z.string().max(200),
        offset: z.number().int().min(0).max(2048).default(0),
        limit: z.number().int().min(1).max(20).default(5),
      })
      .parse(raw);
    const root = this.root(input.vaultPath);
    const { assignment, agent } = await this.binding(root, input.assignmentId);
    if (!connectedNodes(agent, "Knowledge").length)
      throw new Error(
        "Connect a Knowledge node and Save & apply before retrieving entity knowledge.",
      );
    return this.runtime(root, assignment).searchChunks({
      root,
      entityId: assignment.entityId,
      query: input.query,
      offset: input.offset,
      limit: input.limit,
    });
  }

  toolRuntime(root, binding, context, references, initialChunks, settings) {
    let remaining = Math.max(
      0,
      Math.min(
        connectedNodes(binding.agent, "Knowledge")[0]?.config.maxTokens ?? 2000,
        Math.floor(settings.contextWindow / 4),
      ) - initialChunks.reduce((sum, chunk) => sum + chunk.tokenEstimate, 0),
    );
    const known = new Set(references.map((item) => item.chunkId));
    return {
      dispatch: async (action) => {
        try {
          const current = await this.binding(root, binding.assignment.id);
          if (
            current.agent.construction.activeRevision !==
              binding.agent.construction.activeRevision ||
            JSON.stringify(current.assignment) !==
              JSON.stringify(binding.assignment)
          )
            throw new Error("Agent graph changed during tool routing.");
          if (action.action === "connectors.list")
            return {
              status: "succeeded",
              items: await connectorMetadata(root, binding.assignment.entityId),
              authority: "relationship-metadata-only",
            };
          if (!context.knowledgeAccess.connected)
            throw new ModelRuntimeError(
              "MODEL_INVALID_REQUEST",
              context.knowledgeAccess.reason,
              { toolError: "KNOWLEDGE_NODE_REQUIRED" },
            );
          if (!action.action.startsWith("knowledge."))
            throw new ModelRuntimeError(
              "CAPABILITY_NOT_AUTHORIZED",
              "Delegation is available only to the Universe coordinator.",
            );
          const runtime = this.runtime(root, binding.assignment);
          const scope = {
            root,
            entityId: binding.assignment.entityId,
            version: context.identityVersion,
          };
          if (action.action === "knowledge.listTopics") {
            const page = await runtime.listTopics({
              ...scope,
              offset: action.offset,
              limit: action.limit,
            });
            for (const topic of page.items) {
              const chunk = topic.chunks[0];
              if (chunk && !known.has(chunk.chunkId)) {
                known.add(chunk.chunkId);
                references.push(evidenceReference({ ...topic, ...chunk }));
              }
            }
            return { status: "succeeded", tool: action.action, ...page };
          }
          const page =
            action.action === "knowledge.getChunk"
              ? {
                  items: [
                    await runtime.getChunk({
                      ...scope,
                      chunkId: action.chunkId,
                    }),
                  ],
                  nextOffset: null,
                }
              : await runtime.searchChunks({
                  ...scope,
                  query: action.query,
                  offset: action.offset,
                  limit: action.limit ?? 5,
                });
          const items = [];
          for (const chunk of page.items) {
            if (chunk.tokenEstimate > remaining) continue;
            remaining -= chunk.tokenEstimate;
            items.push(chunk);
            if (!known.has(chunk.chunkId)) {
              known.add(chunk.chunkId);
              references.push(evidenceReference(chunk));
            }
          }
          return {
            ...page,
            items,
            status: "succeeded",
            tool: action.action,
            omittedChunks: page.items.length - items.length,
          };
        } catch (error) {
          return {
            status: "failed",
            tool: action.action,
            error: {
              code: error.code ?? "TOOL_FAILED",
              message:
                error instanceof ModelRuntimeError
                  ? error.message
                  : "The requested tool could not be completed.",
            },
          };
        }
      },
    };
  }
  // ---- Conversation orchestration ----

  /** Runs direct human assignment requests with a backend-issued single-Entity grant. */
  async send(raw, parentSignal = null, delegation = null) {
    const input = scopeSchema
      .extend({
        message: z.string().trim().min(1).max(8000),
        requestId: z.string().uuid().optional(),
        retry: z.boolean().optional(),
      })
      .parse(raw);
    const root = this.root(input.vaultPath);
    // Trusted IPC admits only the selected saved assignment.
    // It derives its one-entity grant from the registry; clients cannot pass grants.
    const grant =
      delegation ??
      (await issueDispatch({
        service: this,
        root,
        assignmentId: input.assignmentId,
      }));
    // This tracks the status of an assigned Agent chat task.
    const receipt = !delegation
      ? {
          taskId: grant.taskId,
          origin: "assigned_entity",
          action: "agents.ask",
          assignmentId: input.assignmentId,
          entityId: grant.jurisdiction.entityId,
          agentId: grant.jurisdiction.agentId,
          status: "running",
          startedAt: new Date().toISOString(),
          compatibilityRelay: true,
        }
      : null;
    const receiptPath = path.join(
      this.directory(root),
      "assigned-tasks",
      grant.taskId + ".json",
    );
    try {
      if (receipt) await writeJson(receiptPath, receipt);
      const state = await queueFor(root)(() =>
        this.sendTurn(root, input, parentSignal, grant),
      );
      if (receipt) {
        receipt.status = state.session.error ? "failed" : "succeeded";
        receipt.error = state.session.error ? "TASK_EXECUTION_FAILED" : null;
      }
      return state;
    } catch (error) {
      if (receipt) {
        receipt.status = "failed";
        receipt.error = error.code ?? "TASK_EXECUTION_FAILED";
      }
      throw error;
    } finally {
      if (!delegation) {
        revokeDispatch(grant);
        receipt.completedAt = new Date().toISOString();
        await writeJson(receiptPath, receipt);
      }
    }
  }

  /** Executes one already-serialized chat turn. */
  async sendTurn(root, input, parentSignal = null, delegation = null) {
    // Stage 1: establish the live assignment and trusted dispatch grant. The
    // caller already owns the root queue; reacquiring it here would block itself.
    parentSignal?.throwIfAborted();
    const binding = await this.binding(root, input.assignmentId);
    await assertDispatch(delegation, binding.assignment.entityId);
    let session = await this.session(root, binding.assignment);
    const retryMessage = input.requestId
      ? session.messages.find((message) => message.id === input.requestId)
      : null;
    const retryingFailedTurn = Boolean(
      input.retry &&
      retryMessage &&
      retryMessage.role === "user" &&
      session.error &&
      session.messages.at(-1)?.id === retryMessage.id,
    );
    if (input.retry && !retryingFailedTurn)
      throw new Error(
        "Only the most recent failed assigned-agent message can be retried.",
      );
    if (retryMessage && !retryingFailedTurn)
      return this.open({ vaultPath: root, assignmentId: input.assignmentId });
    // Failed user-only turns remain visible in the transcript. Provider history contains completed exchanges so retries cannot misalign pairs.
    const history = [];
    for (let index = 1; index < session.messages.length; index++) {
      const message = session.messages[index];
      const previous = session.messages[index - 1];
      if (message.role === "assistant" && previous.role === "user")
        history.push(
          { role: "user", content: previous.content },
          { role: "assistant", content: message.content },
        );
    }
    // Stage 2: persist the human message before inference. If inference fails,
    // the transcript still explains what was attempted instead of losing the turn.
    const userMessageId = retryingFailedTurn
      ? retryMessage.id
      : (input.requestId ?? randomUUID());
    if (!retryingFailedTurn)
      session.messages.push({
        id: userMessageId,
        role: "user",
        content: input.message,
        at: new Date().toISOString(),
      });
    session.error =
      "Response pending. If this request was interrupted, send the message again.";
    await this.saveSession(root, session);
    let timer;
    try {
      // Refresh is a scoped derived-data operation, independent of LLM tool choice.
      await this.refreshIdentity(root, binding);
      // Stage 4: resolve model selection and bounded initial knowledge. AgentStore
      // supplies reusable construction; the assignment supplies the Entity scope.
      const settings = await this.settings(binding.agent);
      if (!settings?.modelId)
        throw new ModelRuntimeError(
          "MODEL_NOT_FOUND",
          "LLM provider is not configured. Select an available model in Settings.",
        );
      const controller = new AbortController();
      const signal = parentSignal
        ? AbortSignal.any([controller.signal, parentSignal])
        : controller.signal;
      timer = setTimeout(
        () =>
          controller.abort(
            new ModelRuntimeError("MODEL_TIMEOUT", "Agent response timed out."),
          ),
        settings.absoluteTimeoutMs ?? 120000,
      );
      await this.registry.validateSelection(settings, {
        signal,
      });
      if (delegation) await delegation.assert(binding.assignment.entityId);
      const context = await this.context(root, binding, session);
      const knowledgeNode = connectedNodes(binding.agent, "Knowledge")[0];
      let chunks = [];
      if (knowledgeNode && context.identityStatus === "fresh") {
        if (delegation) await delegation.assert(binding.assignment.entityId);
        const page = await this.retrieve({
          vaultPath: root,
          assignmentId: input.assignmentId,
          query: input.message.slice(0, 200),
        });
        let remaining = Math.min(
          knowledgeNode.config.maxTokens ?? 2000,
          Math.max(0, Math.floor(settings.contextWindow / 4)),
        );
        chunks = page.items.filter((chunk) => {
          if (chunk.tokenEstimate > remaining) return false;
          remaining -= chunk.tokenEstimate;
          return true;
        });
      }
      const references = chunks.map(
        ({
          chunkId,
          sourceId,
          sourceVersion,
          contentHash,
          headingPath,
          startLine,
          endLine,
          trust,
        }) => ({
          chunkId,
          sourceId,
          sourceVersion,
          contentHash,
          headingPath,
          startLine,
          endLine,
          trust,
        }),
      );
      if (delegation)
        chunks = await delegation.prepareChunks(
          binding.assignment.entityId,
          chunks,
        );
      // Stage 5: provide only scoped connector metadata and knowledge access.
      const tools = this.toolRuntime(
        root,
        binding,
        context,
        references,
        chunks,
        settings,
      );
      /** Rechecks the trusted scope grant before and after each existing specialist tool boundary. Model fields cannot supply this callback. */
      const scopedTools = delegation
        ? {
            dispatch: async (action) => {
              signal.throwIfAborted();
              await delegation.assert(binding.assignment.entityId);
              const result = await tools.dispatch(action);
              signal.throwIfAborted();
              if (
                Array.isArray(result.items) &&
                result.items.some((item) => typeof item.content === "string")
              )
                result.items = await delegation.prepareChunks(
                  binding.assignment.entityId,
                  result.items,
                );
              await delegation.assert(binding.assignment.entityId);
              return result;
            },
          }
        : tools;
      // Stage 6: perform optional inference.
      let record;
      await runAssignedTurn({
        provider: this.registry.providerFor(settings.providerId),
        settings,
        question: input.message,
        history,
        agent: binding.agent,
        agentId: binding.agent.id,
        runId: randomUUID(),
        requestId: randomUUID(),
        conversationId: binding.assignment.id,
        identity: { id: context.identityVersion ?? binding.assignment.id },
        signal,
        // The model receives only scoped Entity and knowledge metadata.
        entityContext: {
          ...context,
          dispatch: {
            taskId: delegation.taskId,
            origin: delegation.origin,
            operation: delegation.operation,
          },
          ...(delegation ? { scopeContract: delegation.contract } : {}),
          chunks,
        },
        toolRuntime: scopedTools,
        onEvent: () => {},
        /** Captures the existing runner's normalized outcome without copying private prompts into a second run store. */
        recordRun: async (value) => {
          record = value;
        },
      });
      // Stage 7: recheck graph and knowledge after the asynchronous model work.
      // Do not publish a response assembled against an out-of-date scope snapshot.
      const current = await this.binding(root, binding.assignment.id);
      if (delegation) await delegation.assert(binding.assignment.entityId);
      if (
        current.agent.construction?.activeRevision !==
        binding.agent.construction?.activeRevision
      )
        throw new Error(
          "Agent definition changed during generation. Retry with the current graph.",
        );
      const currentIdentity = await this.runtime(
        root,
        current.assignment,
      ).getIdentity({ root, entityId: current.assignment.entityId });
      if (
        (currentIdentity.manifest?.identityVersion ?? null) !==
          context.identityVersion ||
        currentIdentity.status !== context.identityStatus
      )
        throw new Error(
          "Entity identity changed during generation. Retry with current knowledge.",
        );
      if (!record?.response || record.response.length > 100000)
        throw new Error("Agent response exceeded the session limit.");
      signal.throwIfAborted();
      session.messages.push({
        id: record.runId,
        role: "assistant",
        content: record.response,
        at: new Date().toISOString(),
        references,
      });
      session.error = null;
    } catch (error) {
      // Log only classifications. Provider diagnostics and private source text never enter process logs.
      console.error(
        JSON.stringify({
          component: "entity-agent",
          operation: "send",
          assignmentId: binding.assignment.id,
          errorCode: error.code ?? error.name,
        }),
      );
      session.error =
        error instanceof ModelRuntimeError
          ? error.message.slice(0, 2000)
          : "Assigned agent request failed. Reopen the current identity and verify its sources before retrying.";
    } finally {
      clearTimeout(timer);
    }
    await this.saveSession(root, session);
    return {
      ...(await this.open({
        vaultPath: root,
        assignmentId: input.assignmentId,
      })),
    };
  }
}

module.exports = { EntityAgentService, connectedNodes };
