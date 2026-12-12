const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createEntityDeletionPlan,
  validateEntityDeletionConfirmation,
} = require("./deletion-plan.cjs");

function planInput() {
  return {
    entity: { id: "entity-a", name: "Example Entity" },
    connections: [
      {
        id: "connection-a",
        name: "Parent",
        sourceEntityId: "entity-a",
        targetEntityId: "entity-b",
        direction: "directed",
        definition: "Connects these entities.",
      },
    ],
    sources: [
      {
        sourceId: "source-a",
        sourceRef: "Archive/report.md",
        filename: "report.md",
        extension: ".md",
        status: "available",
      },
    ],
    knowledge: { revision: "revision-a", menuCount: 2 },
    identity: {
      version: "version-a",
      snapshotCount: 2,
      chunkCount: 4,
      hasIdentityRecords: true,
      lastAttempt: { outcome: "failed", at: "2026-01-01T00:00:00.000Z" },
    },
    assignments: [
      {
        id: "0d8c6947-632e-4e31-b965-84ad7d0fbca1",
        entityId: "entity-a",
        agentId: "agent-a",
        createdAt: "2026-01-01T00:00:00.000Z",
      },
    ],
  };
}

test("deletion plan is deterministic and reflects every destructive dependency", () => {
  const first = createEntityDeletionPlan(planInput());
  const reordered = createEntityDeletionPlan({
    ...planInput(),
    connections: [
      {
        id: "connection-z",
        name: "Z",
        sourceEntityId: "entity-a",
        targetEntityId: "entity-c",
        direction: "directed",
        definition: "Another connection.",
      },
      {
        id: "connection-a",
        name: "Parent",
        sourceEntityId: "entity-a",
        targetEntityId: "entity-b",
        direction: "directed",
        definition: "Connects these entities.",
      },
    ],
    assignments: [
      {
        id: "70f6b355-632c-4c93-b38f-a733c3c0e0c3",
        entityId: "entity-a",
        agentId: "agent-z",
        createdAt: "2026-01-02T00:00:00.000Z",
      },
      ...planInput().assignments,
    ],
  });
  assert.equal(first.connections.length, 1);
  assert.equal(first.sources[0].filename, "report.md");
  assert.equal(first.knowledgeIndex.exists, true);
  assert.equal(first.identity.snapshotCount, 2);
  assert.equal(first.identity.lastAttemptExists, true);
  assert.equal(first.agentAssignmentCount, 1);
  assert.notEqual(first.fingerprint, reordered.fingerprint);
  assert.equal(
    first.fingerprint,
    createEntityDeletionPlan(planInput()).fingerprint,
  );
});

test("confirmation requires the stable target, exact Entity name, and unchanged preview", () => {
  const plan = createEntityDeletionPlan(planInput());
  const request = {
    entityId: plan.entityId,
    typedName: plan.entityName,
    fingerprint: plan.fingerprint,
  };
  assert.doesNotThrow(() => validateEntityDeletionConfirmation(plan, request));
  assert.throws(
    () =>
      validateEntityDeletionConfirmation(plan, {
        ...request,
        typedName: "Example entity",
      }),
    { code: "ENTITY_DELETE_NAME_MISMATCH" },
  );
  assert.throws(
    () =>
      validateEntityDeletionConfirmation(plan, {
        ...request,
        fingerprint: "a".repeat(64),
      }),
    { code: "ENTITY_DELETE_PLAN_STALE" },
  );
  assert.throws(
    () =>
      validateEntityDeletionConfirmation(plan, {
        ...request,
        entityId: "entity-b",
      }),
    { code: "ENTITY_DELETE_TARGET_CHANGED" },
  );
});
