const path = require("node:path");
const { EntityService } = require("../../domains/entity/index.cjs");
const knowledge = require("../../domains/entity/knowledge/knowledge-store.cjs");
const identityStorage = require("../../engines/backend-identity/snapshot-store.cjs");
const { WorldViewService } = require("../../domains/worldview/index.cjs");
const {
  listVaultMetadata,
  statVaultSource,
} = require("../../domains/universe/vault-service.cjs");

/** Registers core Entity, connector, Markdown Knowledge Card, and Backend Identity inspector operations. */
function registerWorldViewIpc(
  trustedIpc,
  getRoot,
  shell,
  clipboard,
  entityAgents,
) {
  function authorization({ root }) {
    return path.resolve(root) === path.resolve(getRoot());
  }
  const worldView = new WorldViewService({
    authorization,
    entityAgents,
    identityStorage,
  });
  const entities = new EntityService({ authorization });
  const inspectIdentity = (root, operation, input) =>
    require("../../domains/entity/knowledge/backend-identity-service.cjs").inspect(
      root,
      operation,
      input,
    );
  const operations = {
    "identity-copy": async (root, input) => {
      if (!clipboard?.writeText)
        throw new Error("Desktop clipboard is unavailable.");
      const { section, ...request } = input;
      const operation = {
        identity: "status",
        knowledge: "chunks",
        capabilities: "capabilities",
        log: "status",
      }[section];
      if (!operation) throw new Error("Choose an identity inspector section.");
      const result = await inspectIdentity(root, operation, request);
      const value =
        section === "log"
          ? {
              status: result.status,
              compiledAt: result.manifest?.compiledAt ?? null,
              lastAttempt: result.lastAttempt,
              entries: result.manifest?.log ?? [],
            }
          : result;
      clipboard.writeText(JSON.stringify(value, null, 2));
      return { copied: true };
    },
    "identity-status": (root, input) => inspectIdentity(root, "status", input),
    "identity-generate": (root, input) =>
      inspectIdentity(root, "generate", input),
    "identity-chunks": (root, input) => inspectIdentity(root, "chunks", input),
    "identity-capabilities": (root, input) =>
      inspectIdentity(root, "capabilities", input),
    "knowledge-note": (root, input) =>
      knowledge.saveKnowledgeNote(
        root,
        input.id,
        input.sourceId,
        input.note,
        input.revision,
      ),
    "connector-create": (root, input) =>
      worldView.createConnection({ root }, input.connector),
    "connector-update": (root, input) =>
      worldView.updateConnection(
        { root },
        input.connector,
        input.previousConnector,
      ),
    "connector-delete": (root, input) =>
      worldView.disconnect({ root }, input.id),
    "knowledge-load": (root, input) =>
      knowledge.readKnowledgeIndex(root, input.id),
    "knowledge-draft": (root, input) =>
      knowledge.saveKnowledgeIndex(
        root,
        input.id,
        input.draft,
        input.revision,
        false,
      ),
    "knowledge-validate": (root, input) =>
      knowledge.validateKnowledgeIndex(root, input.id, input.draft),
    "knowledge-apply": (root, input) =>
      knowledge.saveKnowledgeIndex(
        root,
        input.id,
        input.draft,
        input.revision,
        true,
      ),
    "knowledge-preview": (root, input) =>
      knowledge.previewKnowledgeSource(root, input.id, input.sourceId),
    "knowledge-reveal": async (root, input) => {
      const source = await knowledge.resolveKnowledgeSource(
        root,
        input.id,
        input.sourceId,
      );
      const resolved = await statVaultSource(root, source.sourceRef);
      shell.showItemInFolder(resolved.absolutePath);
    },
    load: (root) => worldView.load({ root }),
    save: (root, input) =>
      worldView.entitySaveWorldView({ root }, input.entity),
    "delete-preview": (root, input) =>
      worldView.entityDeletePreview({ root }, input.id),
    delete: (root, input) =>
      worldView.entityDelete(
        { root },
        {
          id: input.id,
          typedName: input.typedName,
          fingerprint: input.fingerprint,
        },
      ),
    list: (root, input) => listVaultMetadata(root, input),
    assign: (root, input) =>
      entities.assignSources({ root }, input.id, input.sourceRefs),
    unassign: (root, input) =>
      entities.unassignSource({ root }, input.id, input.sourceId),
    reveal: async (root, input) => {
      const source = await statVaultSource(root, input.sourceRef);
      if (!source.stats.isFile())
        throw new Error("Choose an original Universe file.");
      shell.showItemInFolder(source.absolutePath);
    },
  };
  for (const [name, operation] of Object.entries(operations)) {
    trustedIpc.handle("worldview:" + name, async (_, input) => {
      try {
        const root = getRoot();
        if (
          !input ||
          typeof input.vaultPath !== "string" ||
          path.resolve(input.vaultPath) !== path.resolve(root)
        )
          throw new Error(
            "Universe changed. Reopen WorldView before continuing.",
          );
        return { ok: true, value: await operation(root, input) };
      } catch (error) {
        return { ok: false, error: error.message };
      }
    });
  }
}
module.exports = { registerWorldViewIpc };
