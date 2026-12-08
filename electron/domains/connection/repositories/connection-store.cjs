const fs = require("node:fs/promises");
const path = require("node:path");
const {
  rejectSymlink,
  writeTextAtomic,
} = require("../../../infrastructure/persistence/json-store.cjs");
const {
  MEMORY_DIRECTORY,
} = require("../../../infrastructure/filesystem/vault-paths.cjs");
const {
  withWorldViewMutation,
  entityReadWorldViewRecord,
} = require("../../entity/worldview-store.cjs");
const {
  identifier,
  connectorSchema,
  legacyConnectorSchema,
} = require("../contracts/connection-schema.cjs");

/** Resolves a protected relationship record inside the existing WorldView metadata namespace. Invalid IDs/links throw. */
async function connectorPath(root, id) {
  if (id !== undefined) identifier.parse(id);
  let directory = await fs.realpath(root);
  for (const part of [MEMORY_DIRECTORY, "worldview", "connectors"]) {
    directory = path.join(directory, part);
    await rejectSymlink(directory);
  }
  const target =
    id === undefined ? directory : path.join(directory, `${id}.json`);
  await rejectSymlink(target);
  return target;
}

/** Reads and validates one bounded record, rejecting corrupt or misidentified metadata. */
async function readConnector(root, id, { migrateLegacy = true } = {}) {
  const target = await connectorPath(root, id);
  const stats = await fs.stat(target);
  if (!stats.isFile() || stats.size > 128 * 1024)
    throw new Error("Invalid relationship metadata size.");
  const original = await fs.readFile(target, "utf8");
  const parsed = JSON.parse(original);
  const legacy = legacyConnectorSchema.safeParse(parsed);
  const connector = legacy.success
    ? connectorSchema.parse({
        ...legacy.data,
        sourcePortId: "output",
        targetPortId: "input",
      })
    : connectorSchema.parse(parsed);
  if (connector.id !== id)
    throw new Error("Relationship identity does not match its record.");
  const serialized = `${JSON.stringify(connector, null, 2)}\n`;
  if (legacy.success && migrateLegacy)
    await writeTextAtomic(target, serialized, original);
  return {
    connector,
    original: legacy.success && migrateLegacy ? serialized : original,
    target,
  };
}

/** Loads every independent relationship and optionally migrates old anchors. */
async function loadConnectors(root, { migrateLegacy = true } = {}) {
  /** Reads a consistent relationship collection using the existing Universe mutation queue. */
  return withWorldViewMutation(root, async function readRelationships() {
    const directory = await connectorPath(root);
    let entries;
    try {
      entries = await fs.readdir(directory);
    } catch (error) {
      if (error.code === "ENOENT") return { connectors: [], issues: [] };
      throw error;
    }
    const connectors = [];
    const issues = [];
    for (const entry of entries.sort()) {
      if (!entry.endsWith(".json")) continue;
      try {
        connectors.push(
          (await readConnector(root, entry.slice(0, -5), { migrateLegacy }))
            .connector,
        );
      } catch (error) {
        issues.push({ index: `connectors/${entry}`, message: error.message });
      }
    }
    return { connectors, issues };
  });
}

/** Finds every persisted relationship touching an Entity without migrating or otherwise changing records. */
async function entityConnectionFilterForDelete(root, entityId) {
  identifier.parse(entityId);
  const { connectors, issues } = await loadConnectors(root, {
    migrateLegacy: false,
  });
  if (issues.length)
    throw new Error(
      `Cannot safely find all connections for Entity "${entityId}": ${issues
        .map((issue) => `${issue.index}: ${issue.message}`)
        .join("; ")}`,
    );
  return connectors.filter(
    (connector) =>
      connector.sourceEntityId === entityId ||
      connector.targetEntityId === entityId,
  );
}

/** Creates one immutable identity after validating both entities. Exact retries succeed, ID collisions reject, all other records survive. */
async function createConnector(root, input) {
  const connector = connectorSchema.parse(input);
  /** Validates live entities and atomically creates only the requested relationship record. */
  return withWorldViewMutation(root, async function writeRelationship() {
    await entityReadWorldViewRecord(root, connector.sourceEntityId);
    await entityReadWorldViewRecord(root, connector.targetEntityId);
    const target = await connectorPath(root, connector.id);
    try {
      const existing = await readConnector(root, connector.id);
      if (JSON.stringify(existing.connector) === JSON.stringify(connector))
        return existing.connector;
      throw new Error("A different relationship already uses this identity.");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    await writeTextAtomic(
      target,
      `${JSON.stringify(connector, null, 2)}\n`,
      null,
    );
    return connector;
  });
}

/** Updates semantic fields of one saved connection atomically. Expected prior metadata rejects stale edits, while exact retries succeed. Invalid endpoints or missing records throw. */
async function updateConnector(root, input, previousInput) {
  const connector = connectorSchema.parse(input);
  const previous = connectorSchema.parse(previousInput);
  if (connector.id !== previous.id)
    throw new Error("Connection identity cannot be changed.");
  /** Serializes the edit with entity/relationship mutations and preserves semantic endpoints. */
  return withWorldViewMutation(root, async function editRelationship() {
    const existing = await readConnector(root, connector.id);
    for (const field of [
      "sourceEntityId",
      "sourcePortId",
      "targetEntityId",
      "targetPortId",
    ])
      if (connector[field] !== existing.connector[field])
        throw new Error("Connection editing preserves its entities and ports.");
    if (JSON.stringify(existing.connector) === JSON.stringify(connector))
      return existing.connector;
    if (JSON.stringify(existing.connector) !== JSON.stringify(previous))
      throw new Error(
        "Connection changed on disk. Reload WorldView before editing it again.",
      );
    await entityReadWorldViewRecord(root, connector.sourceEntityId);
    await entityReadWorldViewRecord(root, connector.targetEntityId);
    await writeTextAtomic(
      existing.target,
      `${JSON.stringify(connector, null, 2)}\n`,
      existing.original,
    );
    return connector;
  });
}

/** Deletes only the specified relationship metadata, allowing safe retries without touching entities or Universe sources. */
async function deleteConnector(root, id) {
  /** Serializes targeted relationship deletion with other WorldView metadata writes. */
  return withWorldViewMutation(root, async function removeRelationship() {
    const target = await connectorPath(root, id);
    try {
      await fs.unlink(target);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  });
}

module.exports = {
  loadConnectors,
  entityConnectionFilterForDelete,
  findEntityConnections: entityConnectionFilterForDelete,
  createConnector,
  updateConnector,
  deleteConnector,
};
