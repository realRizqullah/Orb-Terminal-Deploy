const test = require("node:test");
const assert = require("node:assert/strict");
const {
  findAvailableEntityPosition,
  entityPositionsOverlap,
  snapEntityPosition,
  parseEntityTags,
  suggestEntityTags,
} = require("./entities.ts");

/** Covers generated tags without losing manual spelling, multilingual words, field limits or deterministic ordering. */
test("local entity tag suggestions preserve manual tags and use name/category/filename metadata", () => {
  assert.deepEqual(
    suggestEntityTags(
      "TSMC Research",
      "Semiconductors",
      ["AnnualReport.pdf", "Annual Forecast.csv"],
      ["TSMC", "Manual"],
    ),
    [
      "TSMC",
      "Manual",
      "research",
      "semiconductors",
      "annual",
      "report",
      "forecast",
    ],
  );
  assert.deepEqual(suggestEntityTags("The 2026", "", [], []), []);
  assert.deepEqual(suggestEntityTags("Énergie 日本語", "", [], []), [
    "énergie",
    "日本語",
  ]);
  const full = ["x".repeat(499)];
  assert.deepEqual(suggestEntityTags("Research", "", [], full), full);
  const suggestions = suggestEntityTags(
    "",
    "",
    Array.from({ length: 100 }, (_, index) => `topic${index}.pdf`),
    [],
  );
  assert.equal(suggestions.length, 12);
  assert.ok(suggestions.join(", ").length <= 500);
  assert.deepEqual(suggestEntityTags("Research", "", [], ["Research"]), [
    "Research",
  ]);
});
const {
  sessionGetEntities,
  sessionSubscribeEntities,
  sessionAddEntity,
  sessionMoveEntity,
  sessionUpdateEntity,
} = require("../backend/worldview-session.ts");

/** Verifies signed fractional anchors snap deterministically and metadata stays normalized. */
test("entity anchors snap in every quadrant and tags are trimmed and deduplicated", () => {
  assert.deepEqual(snapEntityPosition({ x: 2.7, y: -4.2 }), { x: 3, y: -4 });
  assert.deepEqual(snapEntityPosition({ x: -2.7, y: 4.2 }), { x: -3, y: 4 });
  assert.deepEqual(
    parseEntityTags("  theory, research , theory, , research, work "),
    ["theory", "research", "work"],
  );
  assert.deepEqual(parseEntityTags(" , "), []);
});

/** Exercises expanding placement rings with crowded, fractional, and negative camera centers. */
test("creation finds free integer anchors near the camera without overlapping platforms", () => {
  for (const target of [
    { x: 0, y: 0 },
    { x: -73.2, y: 19.7 },
  ]) {
    const entities = [];
    for (let index = 0; index < 32; index += 1) {
      const position = findAvailableEntityPosition(target, entities);
      assert.ok(Number.isInteger(position.x) && Number.isInteger(position.y));
      assert.ok(
        Math.abs(position.x - target.x) < 16 &&
          Math.abs(position.y - target.y) < 16,
      );
      for (const previous of entities)
        assert.equal(
          entityPositionsOverlap(position, previous.position),
          false,
        );
      entities.push({ id: String(index), position });
    }
  }
  assert.equal(entityPositionsOverlap({ x: 0, y: 0 }, { x: 2, y: 0 }), false);
  assert.equal(entityPositionsOverlap({ x: 0, y: 0 }, { x: 1, y: 1 }), true);
});

/** Ensures drag snapping excludes its own footprint and resolves an occupied destination. */
test("drag snapping retains free anchors and avoids another entity", () => {
  const entities = [
    { id: "moving", position: { x: 0, y: 0 } },
    { id: "other", position: { x: 4, y: 0 } },
  ];
  assert.deepEqual(
    findAvailableEntityPosition({ x: 0.1, y: 0.2 }, entities, "moving"),
    { x: 0, y: 0 },
  );
  const result = findAvailableEntityPosition(
    { x: 4.1, y: -0.2 },
    entities,
    "moving",
  );
  assert.equal(entityPositionsOverlap(result, entities[1].position), false);
  assert.ok(Number.isInteger(result.x) && Number.isInteger(result.y));
});

/** Verifies a fresh session is empty and confirmed mutations publish immutable snapshots only. */
test("session begins empty, publishes one add/move, and rejects ambiguous IDs", () => {
  assert.deepEqual(sessionGetEntities(), []);
  let notifications = 0;
  /** Counts session publications for exactly-once mutation assertions. */
  function notify() {
    notifications += 1;
  }
  const unsubscribe = sessionSubscribeEntities(notify);
  const entity = {
    id: "test-entity",
    name: "Research",
    icon: "□",
    tags: [],
    position: { x: 0, y: 0 },
  };
  sessionAddEntity(entity);
  const first = sessionGetEntities();
  assert.equal(first.length, 1);
  assert.equal(notifications, 1);
  sessionMoveEntity(entity.id, { x: 4, y: -2 });
  assert.equal(notifications, 2);
  assert.notEqual(sessionGetEntities(), first);
  assert.deepEqual(first[0].position, { x: 0, y: 0 });
  assert.deepEqual(sessionGetEntities()[0].position, { x: 4, y: -2 });
  assert.throws(() => sessionAddEntity(entity), /unique/);
  assert.throws(
    () => sessionMoveEntity("missing", { x: 1, y: 1 }),
    /no longer exists/,
  );
  assert.equal(notifications, 2);
  unsubscribe();
  sessionMoveEntity(entity.id, { x: 6, y: 2 });
  assert.equal(notifications, 2);
});

/** Ensures saving appearance changes preserves identity/position, other entities, and historical snapshots. */
test("editing updates only the chosen entity metadata and appearance", () => {
  const baseline = sessionGetEntities();
  const entity = {
    id: "edit-entity",
    name: "Old",
    icon: "□",
    color: "#262b30",
    tags: [],
    position: { x: 7, y: -4 },
  };
  sessionAddEntity(entity);
  const before = sessionGetEntities();
  const draft = {
    name: "New",
    icon: "★",
    iconImage: "data:image/png;base64,test",
    color: "#34abcd",
    category: "Ideas",
    tags: ["custom"],
  };
  sessionUpdateEntity(entity.id, draft);
  assert.deepEqual(sessionGetEntities(), [
    ...baseline,
    { ...draft, id: entity.id, position: entity.position },
  ]);
  assert.deepEqual(before, [...baseline, entity]);
  const after = sessionGetEntities();
  assert.throws(
    () => sessionUpdateEntity("missing", draft),
    /no longer exists/,
  );
  assert.equal(sessionGetEntities(), after);
  sessionUpdateEntity(entity.id, { ...draft, iconImage: undefined });
  assert.equal(sessionGetEntities().at(-1).iconImage, undefined);
});
