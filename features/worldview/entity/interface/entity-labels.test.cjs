const test = require("node:test");
const assert = require("node:assert/strict");
const { registerHooks } = require("node:module");
const hooks = registerHooks({
  /** Resolves the renderer's extensionless TypeScript imports for the geometry test runner. */
  resolve(specifier, context, next) {
    return next(
      specifier.startsWith(".") && !specifier.endsWith(".ts")
        ? `${specifier}.ts`
        : specifier,
      context,
    );
  },
});
const {
  entityLabelAnchor,
  entityAgentAnchor,
  entityAgentControlClear,
} = require("./entity-labels.ts");
const { portPoint } = require("../../connector/connectors.ts");
const { ENTITY_THICKNESS } = require("../entities.ts");
const { worldToScreen, TILE_HEIGHT } = require("../../shared/coordinates.ts");
hooks.deregister();

/** Prevents DOM controls from masking source buildings or entity interactions in a neighboring foreground entity. */
test("assignment controls yield to overlapping canvas entities and buildings", () => {
  const viewport = { width: 1200, height: 800 };
  const camera = { center: { x: 0, y: 0 }, zoom: 1 };
  const entity = { id: "back", position: { x: -2, y: 0 }, sources: [] };
  const front = { id: "front", position: { x: 0, y: 0 }, sources: [] };
  const anchor = entityAgentAnchor(entity, camera, viewport);
  assert.equal(
    entityAgentControlClear(anchor, [entity], camera, viewport),
    true,
  );
  assert.equal(
    entityAgentControlClear(anchor, [entity, front], camera, viewport),
    false,
  );
});

/** Protects native connector dragging from DOM assignment controls, including minimum zoom and live entity dragging. */
test("agent assignment controls reserve the output port across camera transforms", () => {
  const entity = { id: "entity", position: { x: -3, y: 2 } };
  const viewport = { width: 1200, height: 800 };
  for (const zoom of [0.25, 0.5, 1, 2, 3]) {
    const camera = { center: { x: 4, y: -2 }, zoom };
    for (const preview of [null, { id: entity.id, position: { x: 8, y: 5 } }]) {
      const outputPort = portPoint(entity, "output", camera, viewport, preview);
      const button = entityAgentAnchor(entity, camera, viewport, preview);
      assert.equal(button.x + 11, outputPort.x);
      assert.ok(
        button.y - outputPort.y >= 12,
        "button stays outside the connector hit area",
      );
    }
  }
});

/** Guards title placement beneath the entity's full thickness through camera transforms, resize, file assignments and live dragging. */
test("entity titles stay beneath entities through camera movement", () => {
  const empty = { id: "entity", position: { x: -3, y: 2 } };
  const occupied = {
    ...empty,
    sources: Array.from({ length: 12 }, (_, index) => ({
      sourceId: `${index}.pdf`,
      sourceRef: `${index}.pdf`,
      extension: ".pdf",
      status: "available",
      sizeBytes: index * 1000,
    })),
  };
  for (const viewport of [
    { width: 1200, height: 800 },
    { width: 1000, height: 700 },
  ])
    for (const zoom of [0.25, 1, 3]) {
      const camera = { center: { x: 4, y: -2 }, zoom };
      const center = worldToScreen(empty.position, camera, viewport);
      assert.deepEqual(entityLabelAnchor(empty, camera, viewport), {
        x: center.x,
        y: center.y + (TILE_HEIGHT + ENTITY_THICKNESS) * zoom + 10,
      });
      const preview = { id: empty.id, position: { x: 8, y: 5 } };
      const movedCenter = worldToScreen(preview.position, camera, viewport);
      const anchor = entityLabelAnchor(occupied, camera, viewport, preview);
      assert.deepEqual(anchor, {
        x: movedCenter.x,
        y: movedCenter.y + (TILE_HEIGHT + ENTITY_THICKNESS) * zoom + 10,
      });
    }
});
