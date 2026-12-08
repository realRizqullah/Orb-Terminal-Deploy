const {
  connectionSchema,
  connectorSchema,
} = require("../contracts/worldview-schema.cjs");
const { requireInvariant } = require("../contracts/worldview-errors.cjs");

/** Immutable relationship value: owns endpoints and descriptive metadata, never Entity knowledge or access grants. */
class Connection {
  #snapshot;
  /** Validates explicit Output-to-Input roles and distinct endpoints; copies caller state without I/O. */
  constructor(snapshot) {
    this.#snapshot = connectionSchema.parse(snapshot);
    requireInvariant(
      this.#snapshot.source.entityId !== this.#snapshot.target.entityId,
      "INVALID_ENDPOINT",
      "Choose another entity.",
    );
  }
  /** Converts the flat semantic storage/IPC record into logical endpoints. */
  static fromRecord(record) {
    const item = connectorSchema.parse(record);
    return new Connection({
      id: item.id,
      source: {
        entityId: item.sourceEntityId,
        portId: item.sourcePortId,
      },
      target: {
        entityId: item.targetEntityId,
        portId: item.targetPortId,
      },
      metadata: { name: item.name, purpose: item.definition },
      direction: item.direction,
    });
  }
  /** Returns an independent serializable value; caller edits cannot mutate the connection. */
  getSnapshot() {
    return structuredClone(this.#snapshot);
  }
  /** Returns a new value with the same ID/endpoints; validation occurs before replacing any metadata. */
  withMetadata(metadata, direction = this.#snapshot.direction) {
    return new Connection({ ...this.getSnapshot(), metadata, direction });
  }
  /** Produces the canonical flat semantic record used by IPC and persistence. */
  toRecord() {
    const item = this.#snapshot;
    return connectorSchema.parse({
      id: item.id,
      sourceEntityId: item.source.entityId,
      sourcePortId: item.source.portId,
      targetEntityId: item.target.entityId,
      targetPortId: item.target.portId,
      name: item.metadata.name,
      definition: item.metadata.purpose,
      direction: item.direction,
    });
  }
}
// Compatibility import; relationship ownership belongs to the Connection domain.
module.exports = require("../../connection/model/Connection.cjs");
