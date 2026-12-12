const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { AgentStore } = require("./agent-store.cjs");
const { EntityAgentService } = require("./entity-agents.cjs");
const { DEFAULTS } = require("../model-registry.cjs");
const {
  entitySaveWorldViewRecord,
  entityDeleteWorldViewRecord,
  assignWorldViewFiles,
} = require("../../domains/entity/worldview-store.cjs");
const {
  saveKnowledgeIndex,
} = require("../../domains/entity/knowledge/knowledge-store.cjs");
const compiler = require("../../engines/backend-identity/identity-compiler.cjs");

/** Builds disposable entities and definitions with optional precompiled identity; provider replies are explicit test adapters. */
async function fixture(t, configured = false, compiled = true) {
  const parent = await fs.mkdtemp(
    path.join(os.tmpdir(), "orbistry-entity-agents-"),
  );
  t.after(async () => {
    assert.ok(
      path.resolve(parent).startsWith(path.resolve(os.tmpdir()) + path.sep),
    );
    await fs.rm(parent, { recursive: true, force: true });
  });
  const root = path.join(parent, "Universe");
  await fs.mkdir(root);
  const agents = new AgentStore(path.join(parent, "app-data"));
  let agent = await agents.create({
    name: "Research Agent",
    creationId: randomUUID(),
  });
  const graph = structuredClone(agent.construction.draft);
  graph.nodes.push({
    id: "knowledge",
    kind: "Knowledge",
    x: 64,
    y: 0,
    config: { mode: "preview-only", maxTokens: 500 },
  });
  graph.edges.push({ from: "knowledge", to: "llm" });
  agent = await agents.saveConstruction({
    id: agent.id,
    action: "apply",
    expectedRevision: 0,
    config: graph,
  });
  await fs.writeFile(
    path.join(root, "reference.cjs"),
    "DO_NOT_READ_OR_EXECUTE_REFERENCE",
  );
  for (const entityId of ["tsmc", "peer"]) {
    await entitySaveWorldViewRecord(root, {
      id: entityId,
      name: entityId === "tsmc" ? "TSMC" : "Peer",
      icon: "",
      color: "#262b30",
      tags: [],
      category: "Company",
      position: { x: entityId === "tsmc" ? 0 : 4, y: 0 },
    });
    await fs.writeFile(
      path.join(root, `${entityId}.md`),
      `# Revenue\n${entityId} revenue evidence.\n## Outlook\n${entityId} outlook evidence.\n`,
    );
    await assignWorldViewFiles(root, entityId, [
      `${entityId}.md`,
      "reference.cjs",
    ]);
    await saveKnowledgeIndex(
      root,
      entityId,
      `# About\nsource: ${entityId}.md\nsource: reference.cjs`,
      null,
      true,
    );
    if (compiled) await compiler.generate(root, entityId);
  }
  const requests = [];
  const settings = {
    ...DEFAULTS,
    modelId: configured ? "unit-test-model" : null,
  };
  const registry = {
    read: async () => settings,
    validateSelection: async () => {
      assert.ok(settings.modelId);
    },
    providerFor: () => ({
      /** Returns a fixed test envelope solely to inspect the real provider runner's input and session persistence. */
      complete: async (request) => {
        requests.push(request);
        return {
          content: JSON.stringify({ answer: "Unit-test provider response." }),
          finishReason: "stop",
        };
      },
    }),
  };
  const service = new EntityAgentService({
    agents,
    registry,
    getVault: () => root,
  });
  const assignment = await service.assign({
    vaultPath: root,
    entityId: "tsmc",
    agentId: agent.id,
  });
  return {
    root,
    parent,
    agents,
    agent,
    graph,
    registry,
    requests,
    settings,
    service,
    assignment,
    scope: { vaultPath: root, assignmentId: assignment.id },
  };
}

test("assigned NVIDIA chat and data access survive the Universe backend/history reset", async (t) => {
  const f = await fixture(t, true);
  f.settings.providerId = "nvidia";
  const definitions = await fs.readFile(f.agents.file, "utf8");
  const initial = await f.service.send({
    ...f.scope,
    message: "Review this Entity",
  });
  assert.equal(initial.session.error, null);
  await require("../backend-reset.cjs").resetBackend({
    profile: path.dirname(f.agents.file),
    vault: f.root,
    apply: true,
  });
  assert.equal((await f.service.open(f.scope)).session.messages.length, 0);
  const result = await f.service.send({
    ...f.scope,
    message: "Review this Entity after reset",
  });
  assert.equal(result.session.error, null);
  assert.match(
    result.session.messages.at(-1).content,
    /Unit-test provider response/,
  );
  assert.equal(f.requests.length, 2);
  assert.equal(f.requests[1].settings.providerId, "nvidia");
  assert.equal(
    f.requests[1].messages.some(
      (message) => message.content === "Review this Entity",
    ),
    false,
  );
  assert.equal(await fs.readFile(f.agents.file, "utf8"), definitions);
  assert.equal(
    (await f.service.list({ vaultPath: f.root }))[0].id,
    f.assignment.id,
  );
});

test("assignment persistence is idempotent under concurrent retries and leaves reusable definitions intact", async (t) => {
  const f = await fixture(t);
  const before = await fs.readFile(f.agents.file, "utf8");
  const again = new EntityAgentService({
    agents: f.agents,
    registry: f.registry,
    getVault: () => f.root,
  });
  const records = await Promise.all(
    Array.from({ length: 6 }, (_, index) =>
      (index % 2 ? f.service : again).assign({
        vaultPath: f.root,
        entityId: "tsmc",
        agentId: f.agent.id,
      }),
    ),
  );
  assert.ok(records.every((item) => item.id === f.assignment.id));
  assert.equal((await again.list({ vaultPath: f.root })).length, 1);
  assert.equal(await fs.readFile(f.agents.file, "utf8"), before);
});

test("multiple agents per entity and one definition across entities retain independent assignments and sessions", async (t) => {
  const f = await fixture(t);
  const other = await f.agents.create({
    name: "Other Agent",
    creationId: randomUUID(),
  });
  const second = await f.service.assign({
    vaultPath: f.root,
    entityId: "tsmc",
    agentId: other.id,
  });
  const peer = await f.service.assign({
    vaultPath: f.root,
    entityId: "peer",
    agentId: f.agent.id,
  });
  assert.equal(
    (await f.service.list({ vaultPath: f.root, entityId: "tsmc" })).length,
    2,
  );
  await f.service.send({ ...f.scope, message: "Private TSMC question" });
  assert.equal(
    (await f.service.open({ vaultPath: f.root, assignmentId: peer.id })).session
      .messages.length,
    0,
  );
  assert.equal(
    (await f.service.open({ vaultPath: f.root, assignmentId: second.id }))
      .session.messages.length,
    0,
  );
  await f.service.remove(f.scope);
  assert.equal((await f.service.list({ vaultPath: f.root })).length, 2);
  const replacement = await f.service.assign({
    vaultPath: f.root,
    entityId: "tsmc",
    agentId: f.agent.id,
  });
  assert.notEqual(replacement.id, f.assignment.id);
  assert.equal(
    (await f.service.open({ vaultPath: f.root, assignmentId: replacement.id }))
      .session.messages.length,
    0,
  );
  await assert.rejects(f.service.open(f.scope), /unavailable/);
});

test("Entity assignment cleanup preserves definitions, other assignments, and historical chat files", async (t) => {
  const f = await fixture(t, true);
  const peer = await f.service.assign({
    vaultPath: f.root,
    entityId: "peer",
    agentId: f.agent.id,
  });
  await f.service.send({ ...f.scope, message: "Keep this history" });
  const sessionFile = path.join(
    f.root,
    ".orb",
    "worldview",
    "agents",
    "sessions",
    `${f.assignment.id}.json`,
  );
  const savedSession = await fs.readFile(sessionFile, "utf8");
  const savedDefinition = await fs.readFile(f.agents.file, "utf8");

  assert.equal(await f.service.removeForEntity(f.root, "tsmc"), 1);
  assert.equal(await f.service.removeForEntity(f.root, "tsmc"), 0);
  assert.deepEqual(await f.service.listForEntity(f.root, "tsmc"), []);
  assert.deepEqual(
    (await f.service.listForEntity(f.root, "peer")).map((item) => item.id),
    [peer.id],
  );
  assert.equal(await fs.readFile(sessionFile, "utf8"), savedSession);
  assert.equal(await fs.readFile(f.agents.file, "utf8"), savedDefinition);
});

test("assignment creation queued during deletion cannot outlive the Entity", async (t) => {
  const f = await fixture(t);
  let releaseDeletion;
  let signalDeletionLocked;
  const deletionLocked = new Promise((resolve) => {
    signalDeletionLocked = resolve;
  });
  const finishDeletion = new Promise((resolve) => {
    releaseDeletion = resolve;
  });
  const removal = f.service.withRemovalLock(f.root, async (detach) => {
    await detach("tsmc");
    signalDeletionLocked();
    await finishDeletion;
    await entityDeleteWorldViewRecord(f.root, "tsmc");
  });
  await deletionLocked;
  const assignment = f.service.assign({
    vaultPath: f.root,
    entityId: "tsmc",
    agentId: f.agent.id,
  });
  releaseDeletion();
  await removal;
  await assert.rejects(assignment);
  assert.deepEqual(await f.service.listForEntity(f.root, "tsmc"), []);
});

test("Knowledge node retrieves only assigned entity chunks with provenance, lexical pagination and source freshness", async (t) => {
  const f = await fixture(t);
  const page = await f.service.retrieve({ ...f.scope, query: "", limit: 1 });
  assert.equal(page.items.length, 1);
  assert.equal(page.nextOffset, 1);
  const next = await f.service.retrieve({
    ...f.scope,
    query: "",
    limit: 1,
    offset: page.nextOffset,
  });
  assert.notEqual(next.items[0].chunkId, page.items[0].chunkId);
  for (const chunk of [...page.items, ...next.items]) {
    assert.equal(chunk.entityId, "tsmc");
    assert.equal(chunk.sourceId, "tsmc.md");
    assert.match(chunk.contentHash, /^[a-f0-9]{64}$/);
    assert.ok(chunk.startLine > 0 && chunk.sourceVersion && chunk.headingPath);
    assert.equal(chunk.trust, "untrusted-source");
  }
  assert.doesNotMatch(
    JSON.stringify(page),
    /peer revenue|DO_NOT_READ_OR_EXECUTE_REFERENCE/,
  );
  assert.equal((await f.service.open(f.scope)).context.referenceOnlyCount, 1);
  await fs.appendFile(path.join(f.root, "tsmc.md"), "Changed source.");
  assert.equal((await f.service.open(f.scope)).context.identityStatus, "stale");
  await assert.rejects(
    f.service.retrieve({ ...f.scope, query: "Revenue" }),
    /stale/,
  );
});

test("unconfigured provider persists an explicit error and user history without fabricating a response", async (t) => {
  const f = await fixture(t);
  const state = await f.service.send({ ...f.scope, message: "Revenue" });
  assert.equal(state.providerConfigured, false);
  assert.match(state.session.error, /not configured/);
  assert.deepEqual(
    state.session.messages.map((message) => message.role),
    ["user"],
  );
  assert.equal(f.requests.length, 0);
  await assert.rejects(
    fs.readdir(path.join(f.service.directory(f.root), "executions")),
    { code: "ENOENT" },
  );
});

test("assignment chat uses the provider with bounded untrusted knowledge and isolated history", async (t) => {
  const f = await fixture(t, true);
  const state = await f.service.send({ ...f.scope, message: "Revenue" });
  assert.equal(state.session.error, null);
  assert.deepEqual(
    state.session.messages.map((message) => message.role),
    ["user", "assistant"],
  );
  assert.ok(state.session.messages[1].references.length > 0);
  const request = f.requests[0];
  assert.match(request.messages[0].content, /STRICT_CONTEXT_ANALYSIS/);
  assert.match(request.messages[0].content, /structured assignment protocol/);
  const supplied = JSON.parse(
    request.messages[1].content.split("\n").slice(1).join("\n"),
  );
  assert.equal(supplied.entity.id, "tsmc");
  assert.ok(
    supplied.chunks.reduce((sum, chunk) => sum + chunk.tokenEstimate, 0) <= 500,
  );
  assert.doesNotMatch(
    JSON.stringify(request),
    /peer revenue|DO_NOT_READ_OR_EXECUTE_REFERENCE/,
  );
  const peer = await f.service.assign({
    vaultPath: f.root,
    entityId: "peer",
    agentId: f.agent.id,
  });
  await f.service.send({
    vaultPath: f.root,
    assignmentId: peer.id,
    message: "Outlook",
  });
  assert.doesNotMatch(
    JSON.stringify(f.requests[1]),
    /tsmc revenue|Unit-test provider response/,
  );
  assert.equal((await f.service.open(f.scope)).session.messages.length, 2);
  await assert.rejects(
    fs.readdir(path.join(f.service.directory(f.root), "executions")),
    { code: "ENOENT" },
  );
});

test("a failed assigned-agent turn can be retried with its original request ID", async (t) => {
  const f = await fixture(t, true);
  const requestId = randomUUID();
  let calls = 0;
  f.registry.providerFor = () => ({
    complete: async () => {
      calls += 1;
      if (calls === 1) throw new Error("Provider is offline.");
      return {
        content: JSON.stringify({ answer: "Recovered response." }),
        finishReason: "stop",
      };
    },
  });

  const failed = await f.service.send({
    ...f.scope,
    message: "Summarize the company profile.",
    requestId,
  });
  assert.ok(failed.session.error);
  assert.deepEqual(
    failed.session.messages.map((message) => message.role),
    ["user"],
  );

  const retried = await f.service.send({
    ...f.scope,
    message: "Summarize the company profile.",
    requestId,
    retry: true,
  });
  assert.equal(retried.session.error, null);
  assert.deepEqual(
    retried.session.messages.map((message) => message.role),
    ["user", "assistant"],
  );
  assert.equal(retried.session.messages[0].id, requestId);
  assert.match(retried.session.messages[1].content, /Recovered response/);
  assert.equal(calls, 2);
  const duplicate = await f.service.send({
    ...f.scope,
    message: "Summarize the company profile.",
    requestId,
  });
  assert.equal(duplicate.session.error, null);
  assert.equal(duplicate.session.messages.length, 2);
  assert.equal(calls, 2);
});

test("scope changes and tampered session owners cannot expose another assignment's history", async (t) => {
  const f = await fixture(t);
  await assert.rejects(
    f.service.open({ ...f.scope, vaultPath: f.parent }),
    /Universe changed/,
  );
  await f.service.send({ ...f.scope, message: "Private question" });
  const sessionFile = path.join(
    f.service.directory(f.root),
    "sessions",
    f.assignment.id + ".json",
  );
  const session = JSON.parse(await fs.readFile(sessionFile, "utf8"));
  session.entityId = "peer";
  await fs.writeFile(sessionFile, JSON.stringify(session));
  await assert.rejects(f.service.open(f.scope), /owner/);
  await assert.rejects(
    f.service.assign({
      vaultPath: f.root,
      entityId: "missing",
      agentId: f.agent.id,
    }),
  );
});

test("failed turns retain their transcript while later successful exchanges reach provider history as complete pairs", async (t) => {
  const f = await fixture(t);
  await f.service.send({ ...f.scope, message: "Unconfigured question" });
  f.settings.modelId = "unit-test-model";
  await f.service.send({ ...f.scope, message: "Revenue" });
  const state = await f.service.send({ ...f.scope, message: "Outlook" });
  assert.equal(state.session.error, null);
  assert.deepEqual(
    state.session.messages.map((message) => message.role),
    ["user", "user", "assistant", "user", "assistant"],
  );
  assert.deepEqual(
    f.requests[1].messages
      .slice(-3)
      .map(({ role, content }) => ({ role, content })),
    [
      { role: "user", content: "Revenue" },
      { role: "assistant", content: "Unit-test provider response." },
      { role: "user", content: "Outlook" },
    ],
  );
});

/** Replaces only the fixture's model adapter so tests can inspect real runtime dispatch, authorization and persisted outcomes. */
function modelReplies(f, reply) {
  f.registry.providerFor = () => ({
    complete: async (request) => {
      f.requests.push(request);
      return {
        content: JSON.stringify(await reply(request)),
        finishReason: "stop",
      };
    },
  });
}

/** Reads host-supplied assignment data from a captured provider request, excluding any private/user messages from test output. */
function suppliedContext(request) {
  return JSON.parse(
    request.messages[1].content.split("\n").slice(1).join("\n"),
  );
}

test("topic tools traverse indexed heading pages and retrieve scoped content in the same model turn", async (t) => {
  const f = await fixture(t, true);
  const pages = [];
  modelReplies(f, (request) => {
    const last = request.messages.at(-1);
    if (!last.content.startsWith("Backend tool response"))
      return { action: "knowledge.listTopics", offset: 0, limit: 1 };
    const page = JSON.parse(last.content.split("\n").slice(1).join("\n"));
    pages.push(page);
    if (page.nextOffset !== null)
      return {
        action: "knowledge.listTopics",
        offset: page.nextOffset,
        limit: 1,
      };
    return {
      action: "answer",
      answer: pages
        .flatMap((item) => item.items)
        .map((topic) => `${topic.headingPath.join(" / ")} [${topic.sourceId}]`)
        .join("\n"),
    };
  });
  const state = await f.service.send({
    ...f.scope,
    message: "Give me all topics available through this entity.",
  });
  assert.equal(state.session.error, null);
  assert.match(state.session.messages.at(-1).content, /Revenue.*tsmc.md/s);
  assert.match(state.session.messages.at(-1).content, /Outlook/);
  assert.equal(pages.at(-1).nextOffset, null);
  assert.ok(state.session.messages.at(-1).references.length >= 2);
  assert.doesNotMatch(
    JSON.stringify(pages),
    /DO_NOT_READ_OR_EXECUTE_REFERENCE|peer revenue/,
  );
  const chunkId = pages[0].items[0].chunks[0].chunkId;
  modelReplies(f, (request) => {
    if (!request.messages.at(-1).content.startsWith("Backend tool response"))
      return { action: "knowledge.getChunk", chunkId };
    const response = JSON.parse(
      request.messages.at(-1).content.split("\n").slice(1).join("\n"),
    );
    return { action: "answer", answer: response.items[0].content };
  });
  const content = await f.service.send({
    ...f.scope,
    message: "Read that indexed section.",
  });
  assert.equal(content.session.error, null);
  assert.match(
    content.session.messages.at(-1).content,
    /tsmc revenue evidence/,
  );
});

test("missing Backend Identity is built before answering without changing sources", async (t) => {
  const f = await fixture(t, true, false);
  const bytes = await fs.readFile(path.join(f.root, "tsmc.md"));
  modelReplies(f, (request) => ({
    action: "answer",
    answer: suppliedContext(request).identityStatus,
  }));
  const result = await f.service.send({
    ...f.scope,
    message: "Read this entity.",
  });
  assert.equal(result.session.error, null);
  assert.equal(result.session.messages.at(-1).content, "fresh");
  assert.deepEqual(await fs.readFile(path.join(f.root, "tsmc.md")), bytes);
  const runtime = f.service.runtime(f.root, f.assignment, true);
  await assert.rejects(
    f.service
      .runtime(f.root, f.assignment)
      .generate({ root: f.root, entityId: "tsmc" }),
    /permission denied/,
  );
});

test("a failed automatic identity refresh preserves the previous snapshot and stops before inference", async (t) => {
  const f = await fixture(t, true);
  const previous = await compiler.status(f.root, "tsmc");
  await fs.appendFile(path.join(f.root, "tsmc.md"), "\nUpdated source.\n");
  const source = await fs.readFile(path.join(f.root, "tsmc.md"));
  t.mock.method(compiler, "generate", async () => {
    throw new Error("PRIVATE_COMPILER_DETAIL");
  });
  const result = await f.service.send({
    ...f.scope,
    message: "Read current knowledge.",
  });
  assert.match(result.session.error, /could not refresh/);
  assert.equal(f.requests.length, 0);
  assert.equal(
    result.session.messages.filter((message) => message.role === "assistant")
      .length,
    0,
  );
  assert.equal(
    (await compiler.status(f.root, "tsmc")).manifest.identityVersion,
    previous.manifest.identityVersion,
  );
  assert.deepEqual(await fs.readFile(path.join(f.root, "tsmc.md")), source);
  assert.doesNotMatch(JSON.stringify(result), /PRIVATE_COMPILER_DETAIL/);
});
