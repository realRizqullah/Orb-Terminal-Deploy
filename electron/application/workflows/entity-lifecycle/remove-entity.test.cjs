const test = require("node:test");
const assert = require("node:assert/strict");
const { removeEntityWorkflow } = require("./remove-entity.cjs");

function ports(failAt, calls) {
  async function step(name) {
    calls.push(name);
    if (failAt === name) throw new Error(`failed ${name}`);
  }
  return {
    validateEntity: () => step("validate"),
    findConnections: async () => {
      await step("find-connections");
      return [{ id: "connection-a" }];
    },
    deleteConnection: () => step("delete-connection"),
    deleteKnowledge: () => step("delete-knowledge"),
    deleteIdentity: () => step("delete-identity"),
    detachAgentAssignments: async () => {
      await step("detach-agents");
      return 2;
    },
    deleteEntityRecord: () => step("delete-entity"),
  };
}

test("Entity removal reports the precise completed stages and preserves the Entity until last", async () => {
  const cases = [
    {
      failAt: "delete-knowledge",
      stages: [
        "validate",
        "find-connections",
        "delete-connection",
        "delete-knowledge",
      ],
      message:
        /Backend Identity data, Agent assignments, and Entity index were left intact/,
    },
    {
      failAt: "delete-identity",
      stages: [
        "validate",
        "find-connections",
        "delete-connection",
        "delete-knowledge",
        "delete-identity",
      ],
      message: /Agent assignments and Entity index were left intact/,
    },
    {
      failAt: "detach-agents",
      stages: [
        "validate",
        "find-connections",
        "delete-connection",
        "delete-knowledge",
        "delete-identity",
        "detach-agents",
      ],
      message: /Entity index was left intact/,
    },
    {
      failAt: "delete-entity",
      stages: [
        "validate",
        "find-connections",
        "delete-connection",
        "delete-knowledge",
        "delete-identity",
        "detach-agents",
        "delete-entity",
      ],
      message: /2 Agent assignment\(s\).*could not delete its Entity index/,
    },
  ];

  for (const { failAt, stages, message } of cases) {
    const calls = [];
    await assert.rejects(
      removeEntityWorkflow("entity-a", ports(failAt, calls)),
      message,
    );
    assert.deepEqual(calls, stages);
  }
});

test("Entity record is deleted only after every dependent cleanup succeeds", async () => {
  const calls = [];
  const result = await removeEntityWorkflow("entity-a", {
    ...ports(null, calls),
    deleteEntityRecord: async () => {
      await ports(null, calls).deleteEntityRecord();
      return { id: "entity-a" };
    },
  });
  assert.deepEqual(result, { id: "entity-a" });
  assert.equal(calls.at(-1), "delete-entity");
});
