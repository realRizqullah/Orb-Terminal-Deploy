const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const {
  entitySaveWorldViewRecord,
  assignWorldViewFiles,
} = require("../../electron/domains/entity/worldview-store.cjs");
const {
  saveKnowledgeIndex,
} = require("../../electron/domains/entity/knowledge/knowledge-store.cjs");
const {
  createIdentityRuntime,
} = require("../../electron/engines/backend-identity/identity-runtime.cjs");

/** Offline acceptance for Backend Identity compilation and authorized source retrieval. */
async function main() {
  const root = await fs.mkdtemp(
    path.join(os.tmpdir(), "orbistry-identity-runtime-"),
  );
  try {
    await fs.writeFile(
      path.join(root, "profile.md"),
      "# Profile\nLocally indexed source text.\n",
    );
    await entitySaveWorldViewRecord(root, {
      id: "company",
      name: "Company",
      icon: "",
      color: "#262b30",
      tags: [],
      category: "Company",
      position: { x: 0, y: 0 },
    });
    await assignWorldViewFiles(root, "company", ["profile.md"]);
    await saveKnowledgeIndex(
      root,
      "company",
      "# Profile\nsource: profile.md",
      null,
      true,
    );
    const runtime = createIdentityRuntime({
      authorize: ({ entityId, permission }) =>
        entityId === "company" &&
        [
          "entity:read",
          "knowledge:read",
          "identity:compile",
          "capability:execute",
        ].includes(permission),
    });
    const scope = { root, entityId: "company" };
    const compiled = await runtime.generate(scope);
    assert.equal(compiled.manifest.status, "complete");
    assert.deepEqual(await runtime.listCapabilities(scope), []);
    const page = await runtime.searchChunks({
      ...scope,
      query: "locally indexed",
    });
    assert.match(page.items[0].content, /Locally indexed source text/);
    await assert.rejects(
      runtime.executeCapability({ ...scope, capabilityId: "a".repeat(64) }),
      /not declared/,
    );
    console.log(
      "PASS: Backend Identity compiles local sources and returns scoped knowledge; it exposes no executable operations.",
    );
  } finally {
    assert.ok(
      path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep),
    );
    await fs.rm(root, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
