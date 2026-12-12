const { z } = require("zod");
const { identifier } = require("../contracts/worldview-schema.cjs");
const { requireInvariant } = require("../contracts/worldview-errors.cjs");
const { Connection } = require("../../connection/model/Connection.cjs");
const { WorldView } = require("../model/WorldView.cjs");
const {
  WorldViewRepository,
} = require("../repositories/WorldViewRepository.cjs");

const {
  deleteKnowledgeIndex,
  readKnowledgeIndex,
} = require("../../entity/knowledge/knowledge-store.cjs");
const {
  createEntityDeletionPlan,
  validateEntityDeletionConfirmation,
} = require("../../entity/safety/deletion-plan.cjs");
const {
  removeEntityWorkflow,
} = require("../../../application/workflows/entity-lifecycle/remove-entity.cjs");
const deletionRequestSchema = z
  .object({
    id: identifier,
    typedName: z.string(),
    fingerprint: z.string().regex(/^[a-f0-9]{64}$/),
  })
  .strict();

/** Coordinates WorldView invariants with trusted host authorization and compatible persistence. Never invokes knowledge readers or inference. */
class WorldViewService {
  /** Host supplies authority; absent/false/truthy non-boolean admission denies. Context must be constructed by trusted backend code. */
  constructor({
    repository = new WorldViewRepository(),
    authorization = async () => false,
    entityAgents,
    identityStorage,
  } = {}) {
    this.repository = repository;
    this.authorization = authorization;
    this.entityAgents = entityAgents;
    this.identityStorage = identityStorage;
  }
  /** Requires literal-true admission for the operation and Entity scope; no renderer-supplied approval flags are interpreted here. */
  async permit(context, operation, entityIds = []) {
    requireInvariant(
      (await this.authorization({ ...context, operation, entityIds })) === true,
      "WORLDVIEW_ACCESS_DENIED",
      "WorldView operation is not authorized.",
    );
  }
  /** Reads the existing DTO after host admission, then rechecks before disclosing it across IPC. */
  async load(context) {
    await this.permit(context, "read");
    const { dto } = await this.repository.read(context.root);
    await this.permit(context, "read");
    return dto;
  }
  /** Compatibility save for the existing combined metadata/placement IPC. Only placement/membership is modeled here; Entity validation/persistence stays in its adapter. */
  async entitySaveWorldView(context, entity) {
    await this.permit(context, "save", [entity?.id]);
    // The existing save IPC is an upsert, not a duplicate-membership request.
    // Validate the affected placement without scanning unrelated Entity records.
    const world = new WorldView({ id: "default" });
    try {
      world.addEntity(entity?.id, {
        x: entity?.position?.x,
        y: entity?.position?.y,
      });
    } catch (error) {
      // Preserve the established save IPC's safe validation message. Other
      // invariant/programming errors remain visible rather than being suppressed.
      if (error.name === "ZodError")
        throw new Error("Invalid WorldView entity metadata.");
      throw error;
    }
    await this.permit(context, "save", [entity.id]);
    return this.repository.saveEntity(context.root, entity);
  }

  async entityValidateForDelete(context, entityId) {
    identifier.parse(entityId);
    await this.permit(context, "remove", [entityId]);
    await this.repository.endpointWorld(context.root, [entityId]);
  }

  async entityConnectionFilterForDelete(context, entityId) {
    return this.repository.findEntityConnections(context.root, entityId);
  }

  async entityDeleteConnection(context, connection) {
    await this.repository.deleteConnection(context.root, connection.id);
  }

  async entityDeleteKnowledge(context, entityId) {
    await deleteKnowledgeIndex(context.root, entityId);
  }

  async entityDeleteRecord(context, entityId) {
    await this.permit(context, "remove", [entityId]);
    return this.repository.deleteEntity(context.root, entityId);
  }

  /** Builds an authorized, read-only impact plan from current Entity-owned records. */
  async entityDeletePreview(context, entityId) {
    identifier.parse(entityId);
    await this.permit(context, "remove", [entityId]);
    requireInvariant(
      typeof this.entityAgents?.listForEntity === "function",
      "ENTITY_DELETE_CLEANUP_UNAVAILABLE",
      "Agent assignment cleanup is unavailable.",
    );
    requireInvariant(
      typeof this.identityStorage?.inspectEntity === "function",
      "ENTITY_DELETE_CLEANUP_UNAVAILABLE",
      "Backend Identity inspection is unavailable.",
    );
    const entity = await this.repository.entities.entityReadWorldViewRecord(
      context.root,
      entityId,
    );
    const [connections, knowledge, identity, assignments] = await Promise.all([
      this.repository.findEntityConnections(context.root, entityId),
      readKnowledgeIndex(context.root, entityId),
      this.identityStorage.inspectEntity(context.root, entityId),
      this.entityAgents.listForEntity(context.root, entityId),
    ]);
    await this.permit(context, "remove", [entityId]);
    return createEntityDeletionPlan({
      entity: { id: entity.id, name: entity.name },
      connections: connections.map(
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
      ),
      sources: (entity.sources ?? []).map(
        ({ sourceId, sourceRef, filename, extension, status }) => ({
          sourceId,
          sourceRef,
          filename,
          extension,
          status,
        }),
      ),
      knowledge: {
        revision: knowledge.revision,
        menuCount: knowledge.menus.length,
      },
      identity: {
        version: identity.identityVersion,
        snapshotCount: identity.snapshotCount,
        chunkCount: identity.chunkCount,
        hasIdentityRecords: identity.hasIdentityRecords,
        lastAttempt: identity.lastAttempt,
      },
      assignments,
    });
  }

  /** Rechecks authorization and the preview fingerprint before removing only Entity-scoped records. */
  async entityDelete(context, raw) {
    const request = deletionRequestSchema.parse(raw);
    const { id: entityId } = request;
    await this.permit(context, "remove", [entityId]);
    requireInvariant(
      typeof this.entityAgents?.withRemovalLock === "function",
      "ENTITY_DELETE_CLEANUP_UNAVAILABLE",
      "Agent assignment cleanup is unavailable.",
    );
    requireInvariant(
      typeof this.identityStorage?.removeEntity === "function",
      "ENTITY_DELETE_CLEANUP_UNAVAILABLE",
      "Backend Identity cleanup is unavailable.",
    );
    return this.entityAgents.withRemovalLock(context.root, async (detach) => {
      const currentPlan = await this.entityDeletePreview(context, entityId);
      validateEntityDeletionConfirmation(currentPlan, {
        entityId,
        typedName: request.typedName,
        fingerprint: request.fingerprint,
      });
      await this.permit(context, "remove", [entityId]);
      return removeEntityWorkflow(entityId, {
        validateEntity: (id) => this.entityValidateForDelete(context, id),
        findConnections: (id) =>
          this.entityConnectionFilterForDelete(context, id),
        deleteConnection: (connection) =>
          this.entityDeleteConnection(context, connection),
        deleteKnowledge: (id) => this.entityDeleteKnowledge(context, id),
        deleteIdentity: (id) =>
          this.identityStorage.removeEntity(context.root, id),
        detachAgentAssignments: detach,
        deleteEntityRecord: (id) => this.entityDeleteRecord(context, id),
      });
    });
  }

  /** Validates semantic endpoints and membership before queued creation. Exact retries are still accepted by storage. */
  async createConnection(context, record) {
    const value = Connection.fromRecord(record),
      edge = value.getSnapshot(),
      ids = [edge.source.entityId, edge.target.entityId];
    await this.permit(context, "connect", ids);
    const world = await this.repository.endpointWorld(context.root, ids);
    world.connect(value);
    await this.permit(context, "connect", ids);
    return this.repository.createConnection(context.root, value.toRecord());
  }
  /** Updates metadata through the existing expected-snapshot contract. Persistence rechecks endpoints and concurrent edits. */
  async updateConnection(context, record, previous) {
    const value = Connection.fromRecord(record),
      edge = value.getSnapshot(),
      ids = [edge.source.entityId, edge.target.entityId];
    await this.permit(context, "update-connection", ids);
    const { world } = await this.repository.read(context.root, {
      metadataOnly: true,
    });
    // Legacy storage determines missing/dangling-record and stale-edit errors;
    // do not silently repair or delete those records during this logical refactor.
    if (world.getSnapshot().connections.some((item) => item.id === edge.id))
      world.updateConnection(edge.id, edge.metadata, edge.direction);
    await this.permit(context, "update-connection", ids);
    return this.repository.updateConnection(
      context.root,
      value.toRecord(),
      previous,
    );
  }
  /** Deletes only a named connection after backend authorization; no Entity or knowledge mutation follows. */
  async disconnect(context, connectionId) {
    identifier.parse(connectionId);
    await this.permit(context, "disconnect");
    const entityIds = await this.repository.connectionEntities(
      context.root,
      connectionId,
    );
    await this.permit(context, "disconnect", entityIds);
    return this.repository.deleteConnection(context.root, connectionId);
  }
  /** Returns a one-hop metadata-only page for an admitted member. No neighbor knowledge, private Identity or onward traversal is requested. */
  async listDirectConnections(context, { entityId, direction = "both" }) {
    identifier.parse(entityId);
    await this.permit(context, "connections:read", [entityId]);
    const { world } = await this.repository.read(context.root, {
      metadataOnly: true,
    });
    requireInvariant(
      world
        .getSnapshot()
        .memberships.some((member) => member.entityId === entityId),
      "ENTITY_NOT_FOUND",
      "Entity is not in this WorldView.",
    );
    const items = world.getDirectConnections(entityId, direction);
    await this.permit(context, "connections:read", [entityId]);
    return { worldviewId: "default", revision: world.revision, items };
  }
}

module.exports = { WorldViewService };
