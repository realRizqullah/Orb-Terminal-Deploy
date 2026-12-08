const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs/promises"),
  path = require("node:path"),
  os = require("node:os");
const { initializeVault, saveVault } = require("./vault-settings.cjs");

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "orbistry-vault-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const documentsPath = path.join(root, "Documents");
  await fs.mkdir(documentsPath);
  const documents = await fs.realpath(documentsPath);
  return {
    root,
    profile: path.join(root, "profile"),
    documents,
    vault: path.join(documents, "orbterminal"),
  };
}

test("fresh Vault is created under Documents/orbterminal", async (t) => {
  const { profile, documents, vault } = await fixture(t);
  assert.equal(await initializeVault(profile, documents), vault);
  assert.deepEqual(await fs.readdir(vault), [".orb"]);
  assert.deepEqual(
    JSON.parse(
      await fs.readFile(path.join(profile, "vault-settings.json"), "utf8"),
    ),
    { schemaVersion: 1, vaultPath: vault },
  );
});

test("legacy Vault data is copied, sessions are omitted, and the source is preserved", async (t) => {
  const { profile, documents, vault } = await fixture(t);
  const legacy = path.join(documents, "QTerminal Vault");
  await fs.mkdir(path.join(legacy, ".wonnyy", "worldview", "entities"), {
    recursive: true,
  });
  await fs.mkdir(path.join(legacy, ".wonnyy", "conversations"), {
    recursive: true,
  });
  await fs.mkdir(path.join(legacy, ".wonnyy", "model-runs"), {
    recursive: true,
  });
  await fs.mkdir(
    path.join(legacy, ".wonnyy", "worldview", "agents", "sessions"),
    {
      recursive: true,
    },
  );
  await fs.mkdir(
    path.join(legacy, ".wonnyy", "worldview", "agents", "assigned-tasks"),
    { recursive: true },
  );
  await fs.mkdir(path.join(legacy, ".engine", "backend-identity"), {
    recursive: true,
  });
  await fs.writeFile(path.join(legacy, "source.md"), "source");
  await fs.writeFile(
    path.join(legacy, ".wonnyy", "worldview", "entities", "entity.md"),
    "entity",
  );
  await fs.writeFile(
    path.join(legacy, ".wonnyy", "conversations", "history.json"),
    "history",
  );
  await fs.writeFile(
    path.join(legacy, ".wonnyy", "model-runs", "run.json"),
    "run",
  );
  await fs.writeFile(
    path.join(legacy, ".wonnyy", "worldview", "agents", "sessions", "old.json"),
    "session",
  );
  await fs.writeFile(
    path.join(
      legacy,
      ".wonnyy",
      "worldview",
      "agents",
      "assigned-tasks",
      "old.json",
    ),
    "task",
  );
  await fs.writeFile(
    path.join(legacy, ".engine", "backend-identity", "manifest.json"),
    "engine",
  );

  assert.equal(await initializeVault(profile, documents), vault);
  assert.equal(
    await fs.readFile(path.join(vault, "source.md"), "utf8"),
    "source",
  );
  assert.equal(
    await fs.readFile(
      path.join(vault, ".orb", "worldview", "entities", "entity.md"),
      "utf8",
    ),
    "entity",
  );
  assert.equal(
    await fs.readFile(
      path.join(vault, ".engine", "backend-identity", "manifest.json"),
      "utf8",
    ),
    "engine",
  );
  await assert.rejects(
    fs.access(path.join(vault, ".orb", "conversations", "history.json")),
    { code: "ENOENT" },
  );
  await assert.rejects(
    fs.access(path.join(vault, ".orb", "model-runs", "run.json")),
    { code: "ENOENT" },
  );
  await assert.rejects(
    fs.access(
      path.join(vault, ".orb", "worldview", "agents", "sessions", "old.json"),
    ),
    { code: "ENOENT" },
  );
  await assert.rejects(
    fs.access(
      path.join(
        vault,
        ".orb",
        "worldview",
        "agents",
        "assigned-tasks",
        "old.json",
      ),
    ),
    { code: "ENOENT" },
  );
  assert.equal(
    await fs.readFile(
      path.join(legacy, ".wonnyy", "conversations", "history.json"),
      "utf8",
    ),
    "history",
  );
  assert.equal(
    await fs.readFile(
      path.join(legacy, ".wonnyy", "worldview", "entities", "entity.md"),
      "utf8",
    ),
    "entity",
  );
});

test("saved custom Vault migrates to the new location and explicit overrides remain honored", async (t) => {
  const { root, profile, documents, vault } = await fixture(t);
  const selected = path.join(root, "selected");
  await fs.mkdir(selected);
  await fs.writeFile(path.join(selected, "source.csv"), "1,2");
  await saveVault(profile, selected);

  assert.equal(await initializeVault(profile, documents), vault);
  assert.equal(
    await fs.readFile(path.join(vault, "source.csv"), "utf8"),
    "1,2",
  );
  assert.equal(await initializeVault(profile, documents, root), root);
  assert.equal(await initializeVault(profile, documents), vault);
  assert.equal(
    await fs.readFile(path.join(selected, "source.csv"), "utf8"),
    "1,2",
  );
});

test("legacy memory in the new Vault is copied to .orb without deleting its source", async (t) => {
  const { profile, documents, vault } = await fixture(t);
  await fs.mkdir(path.join(vault, ".wonnyy", "worldview", "knowledge"), {
    recursive: true,
  });
  await fs.writeFile(
    path.join(vault, ".wonnyy", "worldview", "knowledge", "entity.md"),
    "knowledge",
  );
  await saveVault(profile, vault);

  assert.equal(await initializeVault(profile, documents), vault);
  assert.equal(
    await fs.readFile(
      path.join(vault, ".orb", "worldview", "knowledge", "entity.md"),
      "utf8",
    ),
    "knowledge",
  );
  assert.equal(
    await fs.readFile(
      path.join(vault, ".wonnyy", "worldview", "knowledge", "entity.md"),
      "utf8",
    ),
    "knowledge",
  );
});

test("explicit Vault overrides keep their root and still migrate legacy memory in place", async (t) => {
  const { root, profile, documents } = await fixture(t);
  const override = path.join(root, "override");
  const legacyKnowledge = path.join(
    override,
    ".wonnyy",
    "worldview",
    "knowledge",
    "entity.md",
  );
  await fs.mkdir(path.dirname(legacyKnowledge), { recursive: true });
  await fs.writeFile(legacyKnowledge, "knowledge");

  assert.equal(await initializeVault(profile, documents, override), override);
  assert.equal(
    await fs.readFile(
      path.join(override, ".orb", "worldview", "knowledge", "entity.md"),
      "utf8",
    ),
    "knowledge",
  );
  assert.equal(await fs.readFile(legacyKnowledge, "utf8"), "knowledge");
});
