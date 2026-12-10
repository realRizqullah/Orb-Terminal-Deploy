import { ENTITY_THICKNESS, type WorldViewEntity } from "../entities";
import { hitTestWorld, type EntityPreview } from "./entity-renderer";
import { hitTestPort } from "../../connector/connectors";
import { MAX_BUILDING_HEIGHT } from "../buildings";
import {
  TILE_HEIGHT,
  TILE_WIDTH,
  worldToScreen,
  type Point,
  type Viewport,
  type WorldCamera,
} from "../../shared/coordinates";

/** Projects the floating title's top-center anchor ten CSS pixels below the entity's bottom face, including camera scale and live dragging. Pure. */
export function entityLabelAnchor(
  entity: WorldViewEntity,
  camera: WorldCamera,
  viewport: Viewport,
  preview?: EntityPreview | null,
): Point {
  const center = worldToScreen(
    preview?.id === entity.id ? preview.position : entity.position,
    camera,
    viewport,
  );
  return {
    x: center.x,
    y: center.y + (TILE_HEIGHT + ENTITY_THICKNESS) * camera.zoom + 10,
  };
}

/** Tests a control's nine hit-area samples against nearby canvas geometry and connector handles. Occluded controls yield to the existing world interactions. Pure. */
export function entityAgentControlClear(
  anchor: Point,
  nearby: readonly WorldViewEntity[],
  camera: WorldCamera,
  viewport: Viewport,
): boolean {
  for (const dx of [0, 11, 22])
    for (const dy of [0, 11, 22]) {
      const point = { x: anchor.x + dx, y: anchor.y + dy };
      if (
        hitTestWorld(point, nearby, camera, viewport) ||
        hitTestPort(point, nearby, camera, viewport)
      )
        return false;
    }
  return true;
}

/** Indexes visible entity/building bounds in screen-space buckets once per paint, limiting assignment-control collision checks to local neighbors. */
function entityScreenBuckets(
  entities: readonly WorldViewEntity[],
  camera: WorldCamera,
  viewport: Viewport,
): Map<string, WorldViewEntity[]> {
  const buckets = new Map<string, WorldViewEntity[]>();
  for (const entity of entities) {
    const center = worldToScreen(entity.position, camera, viewport);
    const left = Math.max(
      0,
      Math.floor((center.x - TILE_WIDTH * camera.zoom - 12) / 128),
    );
    const right = Math.min(
      Math.floor(viewport.width / 128),
      Math.floor((center.x + TILE_WIDTH * camera.zoom + 12) / 128),
    );
    const top = Math.max(
      0,
      Math.floor(
        (center.y - (TILE_HEIGHT + MAX_BUILDING_HEIGHT) * camera.zoom - 12) /
          128,
      ),
    );
    const bottom = Math.min(
      Math.floor(viewport.height / 128),
      Math.floor(
        (center.y + (TILE_HEIGHT + ENTITY_THICKNESS) * camera.zoom + 12) / 128,
      ),
    );
    for (let x = left; x <= right; x++)
      for (let y = top; y <= bottom; y++) {
        const key = `${x}:${y}`;
        const items = buckets.get(key) ?? [];
        items.push(entity);
        buckets.set(key, items);
      }
  }
  return buckets;
}

/** Anchors the 22px assignment control below the bottom-right side face, reserving the bottom output port's hit area at every zoom level. Pure. */
export function entityAgentAnchor(
  entity: WorldViewEntity,
  camera: WorldCamera,
  viewport: Viewport,
  preview?: EntityPreview | null,
): Point {
  const center = worldToScreen(
    preview?.id === entity.id ? preview.position : entity.position,
    camera,
    viewport,
  );
  return {
    x: center.x + (TILE_WIDTH / 2) * camera.zoom - 11,
    y:
      center.y +
      (TILE_HEIGHT / 2) * camera.zoom +
      Math.max(ENTITY_THICKNESS * camera.zoom, 8) +
      8,
  };
}

/** Positions titles and attached assignment controls with the live camera/drag preview, culling offscreen elements without React updates per frame. */
export function updateEntityLabels(
  container: HTMLDivElement | null,
  entities: readonly WorldViewEntity[],
  camera: WorldCamera,
  viewport: Viewport,
  preview?: EntityPreview | null,
): void {
  if (!container) return;
  const entitiesById = new Map(entities.map((entity) => [entity.id, entity]));
  const visibleEntities = preview
    ? entities.map((entity) =>
        entity.id === preview.id
          ? { ...entity, position: preview.position }
          : entity,
      )
    : entities;
  const buckets = entityScreenBuckets(visibleEntities, camera, viewport);
  const labels = Array.from(
    container.querySelectorAll<HTMLButtonElement>("[data-entity-id]"),
  ).map(
    /** Measures the full wrapped title against its current stable entity identity. */
    (element) => ({
      element,
      entity: entitiesById.get(element.dataset.entityId!),
      width: element.offsetWidth,
      height: element.offsetHeight,
    }),
  );
  for (const { element, entity, width, height } of labels) {
    if (!entity) {
      element.style.visibility = "hidden";
      continue;
    }
    const anchor = entityLabelAnchor(entity, camera, viewport, preview);
    const x = anchor.x - width / 2;
    const y = anchor.y;
    element.style.transform = `translate(${x}px, ${y}px)`;
    element.style.visibility =
      x + width < 0 ||
      y + height < 0 ||
      x > viewport.width ||
      y > viewport.height
        ? "hidden"
        : "visible";
  }
  for (const element of container.querySelectorAll<HTMLButtonElement>(
    "[data-agent-entity-id]",
  )) {
    const entity = entitiesById.get(element.dataset.agentEntityId!);
    if (!entity) {
      element.style.visibility = "hidden";
      continue;
    }
    const { x, y } = entityAgentAnchor(entity, camera, viewport, preview);
    element.style.transform = `translate(${x}px, ${y}px)`;
    if (x + 22 < 0 || y + 22 < 0 || x > viewport.width || y > viewport.height) {
      element.style.visibility = "hidden";
      continue;
    }
    const nearby = new Set<WorldViewEntity>();
    for (const dx of [0, 22])
      for (const dy of [0, 22]) {
        for (const candidate of buckets.get(
          `${Math.floor((x + dx) / 128)}:${Math.floor((y + dy) / 128)}`,
        ) ?? [])
          nearby.add(candidate);
      }
    element.style.visibility = entityAgentControlClear(
      { x, y },
      [...nearby],
      camera,
      viewport,
    )
      ? "visible"
      : "hidden";
  }
}
