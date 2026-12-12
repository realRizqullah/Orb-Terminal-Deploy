const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const store = require("./snapshot-store.cjs");

test("Entity identity cleanup removes only that Entity's data", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "orbistry-identity-"));
  t.after(async () => {
    assert.ok(
      path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep),
    );
    await fs.rm(root, { recursive: true, force: true });
  });
  const entityId = "cba8f12c-8bdf-4ba1-b445-9e192393d624";
  const otherEntityId = "03f991d6-c475-42b4-9f2f-182ef6e16570";
  const entityDirectory = path.join(
    root,
    ".engine",
    "backend-identity",
    "entities",
    entityId,
  );
  const otherEntityDirectory = path.join(
    root,
    ".engine",
    "backend-identity",
    "entities",
    otherEntityId,
  );
  await fs.mkdir(path.join(entityDirectory, "chunks"), { recursive: true });
  await fs.mkdir(otherEntityDirectory, { recursive: true });
  await fs.writeFile(path.join(entityDirectory, "last-attempt.json"), "{}");
  await fs.writeFile(path.join(entityDirectory, "chunks", "chunk.json"), "{}");
  await fs.writeFile(path.join(otherEntityDirectory, "current.json"), "{}");
  await fs.mkdir(path.join(root, ".engine", "backend-identity"), {
    recursive: true,
  });
  await fs.writeFile(
    path.join(root, ".engine", "backend-identity", "engine_manifest.json"),
    "{}",
  );

  await store.removeEntity(root, entityId);
  await store.removeEntity(root, entityId);

  await assert.rejects(fs.access(entityDirectory), { code: "ENOENT" });
  await fs.access(path.join(otherEntityDirectory, "current.json"));
  await fs.access(
    path.join(root, ".engine", "backend-identity", "engine_manifest.json"),
  );
});
