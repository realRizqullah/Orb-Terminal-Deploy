import {
  ENTITY_HALF_SIZE,
  ENTITY_THICKNESS,
  DEFAULT_ENTITY_COLOR,
  type WorldViewEntity,
} from "../entities";
import { shadeEntityColor } from "../entity-colors";
import {
  drawFileBuildings,
  hitTestFileBuilding,
  type BuildingTarget,
} from "./building-renderer";
import { MAX_BUILDING_HEIGHT, type WorldBuilding } from "../buildings";
import {
  screenToWorld,
  projectWorld,
  worldToScreen,
  TILE_WIDTH,
  TILE_HEIGHT,
  type Point,
  type Viewport,
  type WorldCamera,
} from "../../shared/coordinates";
import { PORT_OFFSETS } from "../../connector/connectors";

export type EntityPreview = Readonly<{ id: string; position: Point }>;

/** Orders opaque platforms from the back of the world to the front; hit testing reverses this order. */
export function orderEntities(
  entities: readonly WorldViewEntity[],
  preview?: EntityPreview | null,
): WorldViewEntity[] {
  const ordered: WorldViewEntity[] = [];
  for (const entity of entities)
    ordered.push(
      preview?.id === entity.id
        ? { ...entity, position: preview.position }
        : entity,
    );
  /** Compares ground depth with a stable lateral tie-breaker. */
  return ordered.sort(function compareDepth(first, second) {
    return (
      first.position.x +
        first.position.y -
        second.position.x -
        second.position.y || first.position.x - second.position.x
    );
  });
}

/**
 * Returns the frontmost entity under viewport-local CSS pixels, including its thin side faces.
 * Callers resolve geometric connection ports separately before testing platform selection.
 */
export function hitTestEntity(
  point: Point,
  entities: readonly WorldViewEntity[],
  camera: WorldCamera,
  viewport: Viewport,
): WorldViewEntity | null {
  return hitTestWorld(point, entities, camera, viewport)?.entity ?? null;
}

/** Resolves buildings before their own platform, following the reverse of the scene's painter order. */
export function hitTestWorld(
  point: Point,
  entities: readonly WorldViewEntity[],
  camera: WorldCamera,
  viewport: Viewport,
): { entity: WorldViewEntity; building: WorldBuilding | null } | null {
  const ordered = orderEntities(entities);
  for (let index = ordered.length - 1; index >= 0; index -= 1) {
    const entity = ordered[index];
    const building = hitTestFileBuilding(point, entity, camera, viewport);
    if (building) return { entity, building };
    const center = worldToScreen(entity.position, camera, viewport);
    const localX =
      Math.abs((point.x - center.x) / camera.zoom) /
      (TILE_WIDTH * ENTITY_HALF_SIZE);
    const localY = (point.y - center.y) / camera.zoom;
    const topLimit = TILE_HEIGHT * ENTITY_HALF_SIZE * (1 - localX);
    if (
      localX <= 1 &&
      localY >= -topLimit &&
      localY <= topLimit + ENTITY_THICKNESS
    )
      return { entity, building: null };
  }
  return null;
}

/** Returns a drag preview preserving the pointer's world offset from the entity center. */
export function draggedEntityPosition(
  pointer: Point,
  offset: Point,
  camera: WorldCamera,
  viewport: Viewport,
): Point {
  const world = screenToWorld(pointer, camera, viewport);
  return { x: world.x - offset.x, y: world.y - offset.y };
}

/** Strokes and fills a closed polygon in the canvas's current local coordinate system. */
function drawPolygon(
  context: CanvasRenderingContext2D,
  vertices: readonly Point[],
  fill: string,
): void {
  context.beginPath();
  context.moveTo(vertices[0].x, vertices[0].y);
  for (let index = 1; index < vertices.length; index += 1)
    context.lineTo(vertices[index].x, vertices[index].y);
  context.closePath();
  context.fillStyle = fill;
  context.fill();
  context.stroke();
}

/**
 * Paints equal-sized custom-colored entities after the grid, culling offscreen platforms.
 * Uploaded icons remain centered as foreground badges even with file buildings;
 * the canvas owner supplies images and positions floating DOM titles separately.
 * Uses the same camera and CSS-pixel projection; only Canvas 2D drawing state is changed.
 */
export function drawWorldEntities(
  context: CanvasRenderingContext2D,
  entities: readonly WorldViewEntity[],
  camera: WorldCamera,
  viewport: Viewport,
  selectedId: string | null,
  preview?: EntityPreview | null,
  icons?: ReadonlyMap<string, CanvasImageSource>,
  selectedBuilding: BuildingTarget | null = null,
  hoveredBuilding: BuildingTarget | null = null,
): void {
  for (const entity of orderEntities(entities, preview)) {
    const center = worldToScreen(entity.position, camera, viewport);
    const margin =
      (TILE_WIDTH + ENTITY_THICKNESS + MAX_BUILDING_HEIGHT) * camera.zoom;
    if (
      center.x < -margin ||
      center.y < -margin ||
      center.x > viewport.width + margin ||
      center.y > viewport.height + margin
    )
      continue;
    context.save();
    context.translate(center.x, center.y);
    context.scale(camera.zoom, camera.zoom);
    context.lineWidth = 1 / camera.zoom;
    context.strokeStyle = "#687078";
    const color = entity.color ?? DEFAULT_ENTITY_COLOR;
    const top = { x: 0, y: -TILE_HEIGHT };
    const right = { x: TILE_WIDTH, y: 0 };
    const bottom = { x: 0, y: TILE_HEIGHT };
    const left = { x: -TILE_WIDTH, y: 0 };
    drawPolygon(
      context,
      [
        left,
        bottom,
        { x: 0, y: TILE_HEIGHT + ENTITY_THICKNESS },
        { x: -TILE_WIDTH, y: ENTITY_THICKNESS },
      ],
      shadeEntityColor(color, 0.55),
    );
    drawPolygon(
      context,
      [
        bottom,
        right,
        { x: TILE_WIDTH, y: ENTITY_THICKNESS },
        { x: 0, y: TILE_HEIGHT + ENTITY_THICKNESS },
      ],
      shadeEntityColor(color, 0.72),
    );
    context.strokeStyle = selectedId === entity.id ? "#dc8d46" : "#687078";
    drawPolygon(context, [top, right, bottom, left], color);
    context.textBaseline = "middle";
    const image = entity.iconImage ? icons?.get(entity.iconImage) : undefined;
    drawFileBuildings(context, entity, selectedBuilding, hoveredBuilding);
    if (image) context.drawImage(image, -14, -26, 28, 28);
    for (const offset of Object.values(PORT_OFFSETS)) {
      const point = projectWorld(offset);
      context.beginPath();
      context.arc(point.x, point.y, 3.5, 0, Math.PI * 2);
      context.fillStyle = "#171b1f";
      context.fill();
      context.stroke();
    }
    context.restore();
  }
}
