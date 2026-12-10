const test = require("node:test");
const assert = require("node:assert/strict");
const {
  sessionLoadWorldView,
  sessionGetWorldViewPersistence,
  sessionGetEntities,
  sessionAddEntity,
  sessionAddConnector,
  sessionMoveEntity,
  sessionUpdateEntity,
  sessionRemoveEntity,
  sessionGetConnectors,
  sessionFlushWorldViewWrites,
  sessionRetryWorldViewWrites,
} = require("./backend/worldview-session.ts");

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
              connectors: structuredClone(savedConnectors),
              issues: [],
            };
          if (fail) throw new Error("Disk is read-only");
          if (operation === "connector-create") {
            savedConnectors.push(structuredClone(input.connector));
            return input.connector;
          }
          if (operation === "save") {
            const draft = input.entity;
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
    await sessionLoadWorldView("Universe-A");
    assert.equal(sessionGetWorldViewPersistence().ready, true);
    const entity = {
      id: "persisted",
      name: "Saved",
      icon: "",
      color: "#262b30",
      tags: [],
      position: { x: 0, y: 0 },
    };
    sessionAddEntity(entity);
    sessionMoveEntity(entity.id, { x: 5, y: -2 });
    await sessionFlushWorldViewWrites();
    assert.equal(sessionGetWorldViewPersistence().pending, 0);
    assert.deepEqual(roots.get("Universe-A").get(entity.id).position, {
      x: 5,
      y: -2,
    });
    await sessionLoadWorldView("Universe-A");
    assert.deepEqual(sessionGetEntities()[0].position, { x: 5, y: -2 });
    fail = true;
    sessionUpdateEntity(entity.id, { ...entity, name: "Retry me" });
    await assert.rejects(sessionFlushWorldViewWrites(), /read-only/);
    assert.match(sessionGetWorldViewPersistence().error, /read-only/);
    assert.equal(sessionGetEntities()[0].name, "Retry me");
    fail = false;
    await sessionRetryWorldViewWrites();
    assert.equal(sessionGetWorldViewPersistence().error, "");
    assert.equal(roots.get("Universe-A").get(entity.id).name, "Retry me");
    await sessionLoadWorldView("Universe-B");
    assert.deepEqual(sessionGetEntities(), []);
    await sessionLoadWorldView("Universe-A");
    assert.equal(sessionGetEntities()[0].name, "Retry me");

    sessionAddConnector({
      id: "related",
      sourceEntityId: entity.id,
      sourcePortId: "output",
      targetEntityId: "other",
      targetPortId: "input",
      name: "Related",
      definition: "",
      direction: "directed",
    });
    sessionAddConnector({
      id: "unrelated",
      sourceEntityId: "other",
      sourcePortId: "output",
      targetEntityId: "another",
      targetPortId: "input",
      name: "Unrelated",
      definition: "",
      direction: "directed",
    });
    await sessionFlushWorldViewWrites();
    failDelete = true;
    await assert.rejects(
      sessionRemoveEntity(entity.id),
      /Entity deletion failed/,
    );
    assert.equal(sessionGetEntities()[0].id, entity.id);
    assert.deepEqual(
      sessionGetConnectors().map((connector) => connector.id),
      ["related", "unrelated"],
    );
    failDelete = false;
    let markDeleteStarted;
    const requestStarted = new Promise((resolve) => {
      markDeleteStarted = resolve;
    });
    deleteStarted = markDeleteStarted;
    holdDelete = true;
    const deletion = sessionRemoveEntity(entity.id);
    await requestStarted;
    assert.equal(
      sessionGetEntities()[0].id,
      entity.id,
      "the local Entity remains until the backend confirms deletion",
    );
    holdDelete = false;
    releaseDelete();
    assert.equal(await deletion, true);
    assert.deepEqual(sessionGetEntities(), []);
    assert.deepEqual(
      sessionGetConnectors().map((connector) => connector.id),
      ["unrelated"],
    );
    await sessionLoadWorldView("Universe-A");
    assert.deepEqual(sessionGetEntities(), []);
    assert.deepEqual(
      sessionGetConnectors().map((connector) => connector.id),
      ["unrelated"],
    );
  } finally {
    delete global.window;
  }
});
