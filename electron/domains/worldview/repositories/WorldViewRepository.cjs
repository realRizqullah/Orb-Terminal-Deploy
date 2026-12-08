const entities = require("../../entity/worldview-store.cjs");
const connections = require("../../connection/repositories/connection-store.cjs");
const { WorldView } = require("../model/WorldView.cjs");
const { Connection } = require("../../connection/model/Connection.cjs");

/**
 * Adapts the existing Entity/layout and connection stores.
 * Imported by WorldViewService.cjs and re-exported from ../index.cjs.
 */
class WorldViewRepository {
  /** Stores the adapters; WorldViewService.cjs constructs the default instance, while tests may inject substitutes. */
  constructor({ entityStore = entities, connectionStore = connections } = {}) {
    this.entities = entityStore;
    this.connections = connectionStore;
  }

  /** Loads the UI DTO and aggregate; dangling links stay in the DTO but not the aggregate. Used by WorldViewService.load, removeEntity, updateConnection, and listDirectConnections. */
  async read(root, { metadataOnly = false } = {}) {
    const state = await this.entities.loadWorldView(root, { metadataOnly });
    const relationships = await this.connections.loadConnectors(root);

    const entities = state.entities ?? state.chips;
    const ids = new Set(entities.map((entity) => entity.id));

    const world = new WorldView({
      id: "default",
      memberships: entities.map((entity) => ({
        entityId: entity.id,
        position: entity.position,
      })),
      connections: relationships.connectors
        .filter(
          (edge) =>
            ids.has(edge.sourceEntityId) && ids.has(edge.targetEntityId),
        )
        .map((edge) => Connection.fromRecord(edge).getSnapshot()),
    });
    return {
      world,
      dto: {
        ...state,
        connectors: relationships.connectors,
        issues: [...state.issues, ...relationships.issues],
      },
    };
  }

  /** Reads only endpoint placements to validate a new link. Used by WorldViewService.createConnection. */
  async endpointWorld(root, entityIds) {
    const memberships = [];
    for (const entityId of new Set(entityIds)) {
      const entity = await this.entities.entityReadWorldViewRecord(
        root,
        entityId,
      );
      memberships.push({ entityId: entity.id, position: entity.position });
    }
    return new WorldView({ id: "default", memberships });
  }

  /** Persists an Entity record through the existing serialized adapter. Used by WorldViewService.entitySaveWorldView. */
  saveEntity(root, entity) {
    return this.entities.entitySaveWorldViewRecord(root, entity);
  }

  /** Removes the Entity index without deleting sources or connection history. Used by WorldViewService.removeEntity. */
  deleteEntity(root, id) {
    return this.entities.entityDeleteWorldViewRecord(root, id);
  }

  /** Creates a link through the queued store, retaining idempotency and live endpoint checks. Used by WorldViewService.createConnection. */
  createConnection(root, record) {
    return this.connections.createConnector(root, record);
  }

  /** Updates a link with the expected-record check and immutable endpoint validation. Used by WorldViewService.updateConnection. */
  updateConnection(root, record, previous) {
    return this.connections.updateConnector(root, record, previous);
  }

  /** Deletes the named link through the serialized store. Used by WorldViewService.disconnect. */
  deleteConnection(root, id) {
    return this.connections.deleteConnector(root, id);
  }

  /** Finds persisted connections touching an Entity without relying on the in-memory WorldView aggregate. */
  findEntityConnections(root, entityId) {
    const finder =
      this.connections.entityConnectionFilterForDelete ??
      this.connections.findEntityConnections;
    return finder(root, entityId);
  }

  /** Reads saved endpoint IDs for authorization rather than trusting delete input. Used by WorldViewService.disconnect. */
  async connectionEntities(root, connectionId) {
    const { connectors } = await this.connections.loadConnectors(root);

    const record = connectors.find(
      (connection) => connection.id === connectionId,
    );
    return record ? [record.sourceEntityId, record.targetEntityId] : [];
  }
}

module.exports = { WorldViewRepository };
