const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const {
  ConversationStore,
  validateConversation,
} = require("./conversation-store.cjs");

test("retired Context Box conversation schemas fail with a storage error", () => {
  for (const schemaVersion of [2, 3])
    assert.throws(
      () => validateConversation({ schemaVersion }),
      (error) =>
        error.code === "MODEL_STORAGE_INVALID" &&
        /Context Box conversation history is no longer supported/.test(
          error.message,
        ),
    );
});

test("listing fails explicitly when retired Context Box history is present", async () => {
  const root = await fs.mkdtemp(
    path.join(os.tmpdir(), "orb-conversation-store-"),
  );
  const store = new ConversationStore(root, async () => {});
  try {
    await fs.mkdir(store.directory, { recursive: true });
    await fs.writeFile(
      path.join(store.directory, "retired.json"),
      JSON.stringify({ schemaVersion: 2 }),
    );
    await assert.rejects(
      store.list(),
      (error) =>
        error.code === "MODEL_STORAGE_INVALID" &&
        /Context Box conversation history is no longer supported/.test(
          error.details.cause,
        ),
    );
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("retired Agent Knowledge bindings are rejected", () => {
  assert.throws(
    () => validateConversation({ schemaVersion: 1, agentKnowledge: {} }),
    (error) =>
      error.code === "MODEL_STORAGE_INVALID" &&
      /Agent Knowledge Box bindings are no longer supported/.test(
        error.message,
      ),
  );
});
