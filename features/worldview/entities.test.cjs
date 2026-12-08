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
  getSessionEntities,
  subscribeEntities,
  addSessionEntity,
  moveSessionEntity,
  updateSessionEntity,
} = require("./entity-session.ts");

/** Verifies signed fractional anchors snap deterministically and metadata stays normalized. */
test("chip anchors snap in every quadrant and tags are trimmed and deduplicated", () => {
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
    const chips = [];
    for (let index = 0; index < 32; index += 1) {
      const position = findAvailableEntityPosition(target, chips);
      assert.ok(Number.isInteger(position.x) && Number.isInteger(position.y));
      assert.ok(
        Math.abs(position.x - target.x) < 16 &&
          Math.abs(position.y - target.y) < 16,
      );
      for (const previous of chips)
        assert.equal(
          entityPositionsOverlap(position, previous.position),
          false,
        );
      chips.push({ id: String(index), position });
    }
  }
  assert.equal(entityPositionsOverlap({ x: 0, y: 0 }, { x: 2, y: 0 }), false);
  assert.equal(entityPositionsOverlap({ x: 0, y: 0 }, { x: 1, y: 1 }), true);
});

/** Ensures drag snapping excludes its own footprint and resolves an occupied destination. */
test("drag snapping retains free anchors and avoids another chip", () => {
  const chips = [
    { id: "moving", position: { x: 0, y: 0 } },
    { id: "other", position: { x: 4, y: 0 } },
  ];
  assert.deepEqual(
    findAvailableEntityPosition({ x: 0.1, y: 0.2 }, chips, "moving"),
    { x: 0, y: 0 },
  );
  const result = findAvailableEntityPosition(
    { x: 4.1, y: -0.2 },
    chips,
    "moving",
  );
  assert.equal(entityPositionsOverlap(result, chips[1].position), false);
  assert.ok(Number.isInteger(result.x) && Number.isInteger(result.y));
});

/** Verifies a fresh session is empty and confirmed mutations publish immutable snapshots only. */
test("session begins empty, publishes one add/move, and rejects ambiguous IDs", () => {
  assert.deepEqual(getSessionEntities(), []);
  let notifications = 0;
  /** Counts session publications for exactly-once mutation assertions. */
  function notify() {
    notifications += 1;
  }
  const unsubscribe = subscribeEntities(notify);
  const chip = {
    id: "test-chip",
    name: "Research",
    icon: "□",
    tags: [],
    position: { x: 0, y: 0 },
  };
  addSessionEntity(chip);
  const first = getSessionEntities();
  assert.equal(first.length, 1);
  assert.equal(notifications, 1);
  moveSessionEntity(chip.id, { x: 4, y: -2 });
  assert.equal(notifications, 2);
  assert.notEqual(getSessionEntities(), first);
  assert.deepEqual(first[0].position, { x: 0, y: 0 });
  assert.deepEqual(getSessionEntities()[0].position, { x: 4, y: -2 });
  assert.throws(() => addSessionEntity(chip), /unique/);
  assert.throws(
    () => moveSessionEntity("missing", { x: 1, y: 1 }),
    /no longer exists/,
  );
  assert.equal(notifications, 2);
  unsubscribe();
  moveSessionEntity(chip.id, { x: 6, y: 2 });
  assert.equal(notifications, 2);
});

/** Ensures saving appearance changes preserves identity/position, other chips, and historical snapshots. */
test("editing updates only the chosen chip metadata and appearance", () => {
  const baseline = getSessionEntities();
  const chip = {
    id: "edit-chip",
    name: "Old",
    icon: "□",
    color: "#262b30",
    tags: [],
    position: { x: 7, y: -4 },
  };
  addSessionEntity(chip);
  const before = getSessionEntities();
  const draft = {
    name: "New",
    icon: "★",
    iconImage: "data:image/png;base64,test",
    color: "#34abcd",
    category: "Ideas",
    tags: ["custom"],
  };
  updateSessionEntity(chip.id, draft);
  assert.deepEqual(getSessionEntities(), [
    ...baseline,
    { ...draft, id: chip.id, position: chip.position },
  ]);
  assert.deepEqual(before, [...baseline, chip]);
  const after = getSessionEntities();
  assert.throws(
    () => updateSessionEntity("missing", draft),
    /no longer exists/,
  );
  assert.equal(getSessionEntities(), after);
  updateSessionEntity(chip.id, { ...draft, iconImage: undefined });
  assert.equal(getSessionEntities().at(-1).iconImage, undefined);
});
