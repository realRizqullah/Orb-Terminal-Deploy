const { createHash } = require("node:crypto");
const { z } = require("zod");
const {
  requireInvariant,
} = require("../../worldview/contracts/worldview-errors.cjs");

const sourceSchema = z
  .object({
    sourceId: z.string().min(1),
    sourceRef: z.string().min(1),
    filename: z.string(),
    extension: z.string(),
    status: z.enum(["available", "missing", "unavailable"]),
  })
  .strict();
const connectionSchema = z
  .object({
    id: z.string().min(1),
    name: z.string(),
    sourceEntityId: z.string().min(1),
    targetEntityId: z.string().min(1),
    direction: z.enum(["directed", "undirected"]),
    definition: z.string(),
  })
  .strict();
const assignmentSchema = z
  .object({
    id: z.string().uuid(),
    entityId: z.string().min(1),
    agentId: z.string().min(1),
    createdAt: z.string().datetime(),
  })
  .strict();
const inputSchema = z
  .object({
    entity: z
      .object({ id: z.string().min(1), name: z.string().min(1) })
      .strict(),
    connections: z.array(connectionSchema),
    sources: z.array(sourceSchema),
    knowledge: z
      .object({
        revision: z.string().nullable(),
        menuCount: z.number().int().nonnegative(),
      })
      .strict(),
    identity: z
      .object({
        version: z.string().nullable(),
        snapshotCount: z.number().int().nonnegative(),
        chunkCount: z.number().int().nonnegative(),
        hasIdentityRecords: z.boolean(),
        lastAttempt: z.unknown().nullable(),
      })
      .strict(),
    assignments: z.array(assignmentSchema),
  })
  .strict();

function hash(value) {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

/** Builds a bounded impact summary and state fingerprint from trusted backend records. */
function createEntityDeletionPlan(raw) {
  const input = inputSchema.parse(raw);
  const connectionState = input.connections
    .map(
      ({
        id,
        name,
        sourceEntityId,
        targetEntityId,
        direction,
        definition,
      }) => ({
        id,
        name,
        sourceEntityId,
        targetEntityId,
        direction,
        definition,
      }),
    )
    .sort((a, b) => a.id.localeCompare(b.id));
  const connections = connectionState.map(({ id, name }) => ({ id, name }));
  const sourceState = input.sources
    .map(({ sourceId, sourceRef, filename, extension, status }) => ({
      sourceId,
      sourceRef,
      filename,
      extension,
      status,
    }))
    .sort((a, b) => a.sourceId.localeCompare(b.sourceId));
  const sources = sourceState.map(({ sourceId, filename }) => ({
    sourceId,
    filename,
  }));
  const assignments = input.assignments
    .map(({ id, entityId, agentId, createdAt }) => ({
      id,
      entityId,
      agentId,
      createdAt,
    }))
    .sort((a, b) => a.id.localeCompare(b.id));
  const snapshot = {
    entity: { id: input.entity.id, name: input.entity.name },
    connections: connectionState,
    sources: sourceState,
    knowledge: input.knowledge,
    identity: {
      version: input.identity.version,
      snapshotCount: input.identity.snapshotCount,
      chunkCount: input.identity.chunkCount,
      hasIdentityRecords: input.identity.hasIdentityRecords,
      lastAttempt: input.identity.lastAttempt,
    },
    assignments,
  };
  return {
    entityId: input.entity.id,
    entityName: input.entity.name,
    connections,
    sources,
    knowledgeIndex: {
      exists: input.knowledge.revision !== null,
      menuCount: input.knowledge.menuCount,
    },
    identity: {
      snapshotCount: input.identity.snapshotCount,
      chunkCount: input.identity.chunkCount,
      lastAttemptExists: input.identity.lastAttempt !== null,
      hasIdentityRecords: input.identity.hasIdentityRecords,
    },
    agentAssignmentCount: assignments.length,
    fingerprint: hash(snapshot),
  };
}

/** Enforces the exact-name challenge and ensures the preview still describes current state. */
function validateEntityDeletionConfirmation(plan, request) {
  const confirmation = z
    .object({
      entityId: z.string().min(1),
      typedName: z.string(),
      fingerprint: z.string().regex(/^[a-f0-9]{64}$/),
    })
    .strict()
    .parse(request);
  requireInvariant(
    confirmation.entityId === plan.entityId,
    "ENTITY_DELETE_TARGET_CHANGED",
    "The selected Entity changed. Reopen the deletion preview.",
  );
  requireInvariant(
    confirmation.typedName === plan.entityName,
    "ENTITY_DELETE_NAME_MISMATCH",
    "Type the Entity name exactly as shown to confirm deletion.",
  );
  requireInvariant(
    confirmation.fingerprint === plan.fingerprint,
    "ENTITY_DELETE_PLAN_STALE",
    "Entity data changed after the preview. Review a new deletion preview.",
  );
}

module.exports = {
  createEntityDeletionPlan,
  validateEntityDeletionConfirmation,
};
