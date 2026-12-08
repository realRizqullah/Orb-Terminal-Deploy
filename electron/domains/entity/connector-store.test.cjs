const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { entitySaveWorldViewRecord } = require("./worldview-store.cjs");
const {
  createConnector,
  updateConnector,
  loadConnectors,
  findEntityConnections,
  deleteConnector,
} = require("./connector-store.cjs");

/** Exercises unlimited relationships on the single semantic port pair, atomic edits and retries. */
test("one semantic input/output pair supports unlimited independent relationships", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "orbistry-connectors-"));
  try {
    for (const id of ["a", "b"])
      await entitySaveWorldViewRecord(root, {
        id,
        name: id,
        icon: "",
        color: "#262b30",
        tags: [],
        position: { x: 0, y: 0 },
      });
    const originalEntity = await fs.readFile(
      path.join(root, ".orb/worldview/entities/a.md"),
      "utf8",
    );
    const connectors = Array.from({ length: 116 }, (_, index) => ({
      id: `shared-${index}`,
      sourceEntityId: "a",
      sourcePortId: "output",
      targetEntityId: "b",
      targetPortId: "input",
      name: `Independent ${index}`,
      definition: `Definition ${index}`,
      direction: index % 2 ? "undirected" : "directed",
    }));
    await Promise.all(
      connectors.map((connector) => createConnector(root, connector)),
    );
    assert.deepEqual(
      (await loadConnectors(root)).connectors.sort((a, b) =>
        a.id.localeCompare(b.id),
      ),
      connectors.sort((a, b) => a.id.localeCompare(b.id)),
    );
    assert.ok(
      connectors.every(
        (connector) =>
          connector.sourcePortId === "output" &&
          connector.targetPortId === "input",
      ),
    );
    await createConnector(root, connectors[0]);
    await assert.rejects(
      createConnector(root, { ...connectors[0], name: "Overwrite" }),
      /identity/,
    );
    await assert.rejects(
      createConnector(root, {
        ...connectors[0],
        id: "invalid-port",
        sourcePortId: "north",
      }),
    );
    await assert.rejects(
      createConnector(root, {
        ...connectors[0],
        id: "invalid-target-port",
        targetPortId: "output",
      }),
    );
    await assert.rejects(
      createConnector(root, {
        ...connectors[0],
        id: "self",
        targetEntityId: "a",
      }),
      /another entity/,
    );
    await assert.rejects(
      createConnector(root, {
        ...connectors[0],
        id: "missing",
        targetEntityId: "absent",
      }),
    );
    await assert.rejects(deleteConnector(root, "../outside"));
    assert.equal(
      await fs.readFile(
        path.join(root, ".orb/worldview/entities/a.md"),
        "utf8",
      ),
      originalEntity,
    );
    const directory = path.join(root, ".orb/worldview/connectors");
    await fs.writeFile(path.join(directory, "broken.json"), "broken");
    const loaded = await loadConnectors(root);
    assert.equal(loaded.issues.length, 1);
    assert.equal(loaded.connectors.length, 116);
    await assert.rejects(
      findEntityConnections(root, "a"),
      /Cannot safely find all connections/,
    );
    await assert.rejects(
      createConnector(root, { ...connectors[0], id: "broken" }),
    );
    const beforeEdit = connectors[0];
    const edited = {
      ...beforeEdit,
      name: "Edited connection",
      definition: "Revised description\nSecond line",
      direction:
        beforeEdit.direction === "directed" ? "undirected" : "directed",
    };
    assert.deepEqual(await updateConnector(root, edited, beforeEdit), edited);
    assert.deepEqual(await updateConnector(root, edited, beforeEdit), edited);
    await assert.rejects(
      updateConnector(root, { ...edited, name: "Stale overwrite" }, beforeEdit),
      /changed on disk/,
    );
    await assert.rejects(
      updateConnector(
        root,
        {
          ...edited,
          sourceEntityId: "b",
          targetEntityId: "a",
        },
        edited,
      ),
      /entities and ports/,
    );
    await assert.rejects(
      updateConnector(root, { ...edited, id: "new-identity" }, edited),
      /identity/,
    );
    await assert.rejects(
      updateConnector(
        root,
        { ...edited, id: "missing-edit" },
        { ...edited, id: "missing-edit" },
      ),
      /ENOENT/,
    );
    await assert.rejects(
      updateConnector(root, { ...edited, name: "" }, edited),
    );
    const competing = [
      { ...edited, name: "Concurrent A" },
      { ...edited, name: "Concurrent B" },
    ];
    const results = await Promise.allSettled(
      competing.map((value) => updateConnector(root, value, edited)),
    );
    assert.equal(
      results.filter((result) => result.status === "fulfilled").length,
      1,
    );
    assert.equal(
      results.filter((result) => result.status === "rejected").length,
      1,
    );
    const winner = results.find(
      (result) => result.status === "fulfilled",
    ).value;
    const afterEdit = (await loadConnectors(root)).connectors;
    assert.deepEqual(
      afterEdit.find((item) => item.id === beforeEdit.id),
      winner,
    );
    assert.deepEqual(
      afterEdit
        .filter((item) => item.id !== beforeEdit.id)
        .sort((a, b) => a.id.localeCompare(b.id)),
      connectors.filter((item) => item.id !== beforeEdit.id),
    );
    assert.equal(
      await fs.readFile(
        path.join(root, ".orb/worldview/entities/a.md"),
        "utf8",
      ),
      originalEntity,
    );
    await deleteConnector(root, connectors[0].id);
    await deleteConnector(root, connectors[0].id);
    assert.equal((await loadConnectors(root)).connectors.length, 115);
    assert.equal(
      await fs.readFile(path.join(directory, "broken.json"), "utf8"),
      "broken",
    );
  } finally {
    assert.ok(
      path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep),
    );
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("legacy compass anchors migrate to canonical semantic ports when loaded", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "orbistry-connectors-"));
  try {
    for (const id of ["a", "b"])
      await entitySaveWorldViewRecord(root, {
        id,
        name: id,
        icon: "",
        color: "#262b30",
        tags: [],
        position: { x: 0, y: 0 },
      });
    const directory = path.join(root, ".orb", "worldview", "connectors");
    await fs.mkdir(directory, { recursive: true });
    const anchors = ["north", "east", "south", "west"];
    for (const sourcePortId of anchors)
      for (const targetPortId of anchors) {
        const connector = {
          id: `${sourcePortId}-${targetPortId}`,
          sourceEntityId: "a",
          sourcePortId,
          targetEntityId: "b",
          targetPortId,
          name: `${sourcePortId} to ${targetPortId}`,
          definition: "Historical geometric endpoints",
          direction: "directed",
        };
        await fs.writeFile(
          path.join(directory, `${connector.id}.json`),
          `${JSON.stringify(connector, null, 2)}\n`,
        );
      }

    await createConnector(root, {
      id: "target-a",
      sourceEntityId: "b",
      sourcePortId: "output",
      targetEntityId: "a",
      targetPortId: "input",
      name: "Incoming",
      definition: "",
      direction: "directed",
    });
    const historicalPath = path.join(directory, "north-north.json");
    const historicalBytes = await fs.readFile(historicalPath, "utf8");
    const related = await findEntityConnections(root, "a");
    assert.equal(related.length, 17);
    assert.ok(related.some((connector) => connector.id === "target-a"));
    assert.equal(await fs.readFile(historicalPath, "utf8"), historicalBytes);

    const loaded = await loadConnectors(root);
    assert.equal(loaded.issues.length, 0);
    assert.equal(loaded.connectors.length, 17);
    for (const connector of loaded.connectors) {
      assert.equal(connector.sourcePortId, "output");
      assert.equal(connector.targetPortId, "input");
      const persisted = JSON.parse(
        await fs.readFile(path.join(directory, `${connector.id}.json`), "utf8"),
      );
      assert.equal(persisted.sourcePortId, "output");
      assert.equal(persisted.targetPortId, "input");
    }
  } finally {
    assert.ok(
      path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep),
    );
    await fs.rm(root, { recursive: true, force: true });
  }
});
