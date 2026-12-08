const test = require("node:test");
const assert = require("node:assert/strict");
const {
  loadWorldViewSession,
  getWorldViewPersistence,
  getSessionEntities,
  addSessionEntity,
  addSessionConnector,
  moveSessionEntity,
  updateSessionEntity,
  removeSessionEntity,
  getSessionConnectors,
  flushWorldViewWrites,
  retryWorldViewWrites,
} = require("./entity-session.ts");

/** Exercises durable snapshots, a recoverable disk error, and root isolation through a narrow mocked bridge. */
test("WorldView restores snapshots, retries failed writes, and isolates Universe roots", async () => {
  const roots = new Map();
  const connectorRoots = new Map();
  let fail = false;
  let failDelete = false;
  let holdDelete = false;
  let deleteStarted = () => {};
  let releaseDelete = () => {};
  global.window = {
    orbistryDesktop: {
      worldview: {
        /** Emulates metadata persistence without any source-content capability. */
        async request(operation, input) {
          if (!roots.has(input.vaultPath))
            roots.set(input.vaultPath, new Map());
          const records = roots.get(input.vaultPath);
          if (!connectorRoots.has(input.vaultPath))
            connectorRoots.set(input.vaultPath, []);
          const savedConnectors = connectorRoots.get(input.vaultPath);
          if (operation === "load")
            return {
              rootPath: input.vaultPath,
              indexDirectory: `${input.vaultPath}/.orb/worldview/entities`,
              entities: [...records.values()].map((entity) =>
                structuredClone(entity),
              ),
              chips: [...records.values()].map((chip) => structuredClone(chip)),
              connectors: structuredClone(savedConnectors),
              issues: [],
            };
          if (fail) throw new Error("Disk is read-only");
          if (operation === "connector-create") {
            savedConnectors.push(structuredClone(input.connector));
            return input.connector;
          }
          if (operation === "save") {
            const draft = input.entity ?? input.chip;
            const saved = {
              ...structuredClone(draft),
              sources: records.get(draft.id)?.sources ?? [],
              indexRef: `.orb/worldview/entities/${draft.id}.md`,
            };
            records.set(saved.id, saved);
            return structuredClone(saved);
          }
          if (operation === "delete") {
            if (failDelete) throw new Error("Entity deletion failed");
            if (holdDelete) {
              deleteStarted();
              await new Promise((resolve) => {
                releaseDelete = resolve;
              });
            }
            records.delete(input.id);
            connectorRoots.set(
              input.vaultPath,
              savedConnectors.filter(
                (connector) =>
                  connector.sourceEntityId !== input.id &&
                  connector.targetEntityId !== input.id,
              ),
            );
          }
        },
      },
    },
  };
  try {
    await loadWorldViewSession("Universe-A");
    assert.equal(getWorldViewPersistence().ready, true);
    const chip = {
      id: "persisted",
      name: "Saved",
      icon: "",
      color: "#262b30",
      tags: [],
      position: { x: 0, y: 0 },
    };
    addSessionEntity(chip);
    moveSessionEntity(chip.id, { x: 5, y: -2 });
    await flushWorldViewWrites();
    assert.equal(getWorldViewPersistence().pending, 0);
    assert.deepEqual(roots.get("Universe-A").get(chip.id).position, {
      x: 5,
      y: -2,
    });
    await loadWorldViewSession("Universe-A");
    assert.deepEqual(getSessionEntities()[0].position, { x: 5, y: -2 });
    fail = true;
    updateSessionEntity(chip.id, { ...chip, name: "Retry me" });
    await assert.rejects(flushWorldViewWrites(), /read-only/);
    assert.match(getWorldViewPersistence().error, /read-only/);
    assert.equal(getSessionEntities()[0].name, "Retry me");
    fail = false;
    await retryWorldViewWrites();
    assert.equal(getWorldViewPersistence().error, "");
    assert.equal(roots.get("Universe-A").get(chip.id).name, "Retry me");
    await loadWorldViewSession("Universe-B");
    assert.deepEqual(getSessionEntities(), []);
    await loadWorldViewSession("Universe-A");
    assert.equal(getSessionEntities()[0].name, "Retry me");

    addSessionConnector({
      id: "related",
      sourceEntityId: chip.id,
      sourcePortId: "output",
      targetEntityId: "other",
      targetPortId: "input",
      name: "Related",
      definition: "",
      direction: "directed",
    });
    addSessionConnector({
      id: "unrelated",
      sourceEntityId: "other",
      sourcePortId: "output",
      targetEntityId: "another",
      targetPortId: "input",
      name: "Unrelated",
      definition: "",
      direction: "directed",
    });
    await flushWorldViewWrites();
    failDelete = true;
    await assert.rejects(
      removeSessionEntity(chip.id),
      /Entity deletion failed/,
    );
    assert.equal(getSessionEntities()[0].id, chip.id);
    assert.deepEqual(
      getSessionConnectors().map((connector) => connector.id),
      ["related", "unrelated"],
    );
    failDelete = false;
    let markDeleteStarted;
    const requestStarted = new Promise((resolve) => {
      markDeleteStarted = resolve;
    });
    deleteStarted = markDeleteStarted;
    holdDelete = true;
    const deletion = removeSessionEntity(chip.id);
    await requestStarted;
    assert.equal(
      getSessionEntities()[0].id,
      chip.id,
      "the local chip remains until the backend confirms deletion",
    );
    holdDelete = false;
    releaseDelete();
    assert.equal(await deletion, true);
    assert.deepEqual(getSessionEntities(), []);
    assert.deepEqual(
      getSessionConnectors().map((connector) => connector.id),
      ["unrelated"],
    );
    await loadWorldViewSession("Universe-A");
    assert.deepEqual(getSessionEntities(), []);
    assert.deepEqual(
      getSessionConnectors().map((connector) => connector.id),
      ["unrelated"],
    );
  } finally {
    delete global.window;
  }
});
