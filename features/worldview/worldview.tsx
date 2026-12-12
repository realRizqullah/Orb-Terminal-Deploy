"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import {
  DEFAULT_CAMERA,
  MAX_ZOOM,
  MIN_ZOOM,
  panCamera,
  zoomCameraAt,
  screenToWorld,
  type Point,
  type Viewport,
  type WorldCamera,
} from "./shared/coordinates";

import { drawWorldGrid } from "./shared/grid";
import { updateConnectorLabels } from "./connector/connector-labels";
import { updateEntityLabels } from "./entity/interface/entity-labels";
import { entityTextColor } from "./entity/entity-colors";
import { EntityDialog } from "./entity/dialogue/entity-dialog";
import { EntityDeleteDialog } from "./entity/dialogue/entity-delete-dialog";
import { createEntityImageCache } from "./entity/entity-images";
import { AssignFilesDialog } from "./entity/dialogue/assign-files-dialog";
import { FileInspector } from "./entity/knowledge/sources/file-inspector";
import { EntityActions } from "./entity/interface/entity-actions";
import { KnowledgeCard } from "./entity/knowledge/indexer/default/knowledge-card";
import { BackendIdentityWindow } from "./entity/interface/identity-window";
import { EntityAgentsDialog } from "./entity/agents/entity-agents-dialog";
import type {
  AgentAssignment,
  AssignmentContext,
} from "../../types/entity-agents";
import type { EntityDeletionPreview } from "../../types/worldview";
import { ConnectorDialog } from "./connector/connector-dialog";
import { WorldSearch } from "./world-search";
import { EntitySidebar } from "./entity/interface/entity-sidebar";
import {
  connectorRoutes,
  drawConnectors,
  hitTestConnectors,
  hitTestPort,
  portPoint,
  type PortEndpoint,
  type WorldConnector,
} from "./connector/connectors";
import { layoutFileBuildings, sourceSizeLabel } from "./entity/buildings";
import type { BuildingTarget } from "./entity/interface/building-renderer";
import { useConfirmation } from "../dialogs/use-confirmation";
import {
  DEFAULT_ENTITY_COLOR,
  findAvailableEntityPosition,
  type EntityDraft,
  type WorldViewEntity,
} from "./entity/entities";
import {
  sessionAddEntity,
  sessionGetEntities,
  serverGetEntities,
  sessionMoveEntity,
  sessionRemoveEntity,
  sessionPreviewEntityDeletion,
  sessionUpdateEntity,
  sessionSubscribeEntities,
  sessionGetWorldViewPersistence,
  serverGetWorldViewPersistence,
  sessionLoadWorldView,
  sessionRetryWorldViewWrites,
  sessionGetConnectors,
  serverGetConnectors,
  sessionAddConnector,
  sessionUpdateConnector,
  sessionRemoveConnector,
} from "./backend/worldview-session";
import {
  draggedEntityPosition,
  drawWorldEntities,
  hitTestWorld,
} from "./entity/interface/entity-renderer";

type CameraControls = {
  repaint: () => void;
  zoom: (factor: number) => void;
  reset: () => void;
  create: (draft: EntityDraft) => void;
  select: (id: string | null) => void;
  nudge: (id: string, key: string) => void;
  update: (id: string, draft: EntityDraft) => void;
  inspect: (id: string, sourceId: string | null) => void;
  selectConnector: (id: string | null) => void;
  locate: (id: string) => void;
  remove: (id: string, typedName: string, fingerprint: string) => Promise<void>;
};
type Drag = { pointerId: number; start: Point; camera: WorldCamera } & (
  | { kind: "camera" }
  | {
      kind: "entity";
      entity: WorldViewEntity;
      offset: Point;
      preview: Point;
      moved: boolean;
    }
);
const CHIP_KEY_DELTAS: Readonly<Record<string, Point>> = {
  ArrowLeft: { x: -1, y: 1 },
  ArrowRight: { x: 1, y: -1 },
  ArrowUp: { x: -1, y: -1 },
  ArrowDown: { x: 1, y: 1 },
};

type HoverInfo = Readonly<{
  x: number;
  y: number;
  filename: string;
  detail: string;
}>;

/** Renders saved entities, relationships, Knowledge Cards and assignment controls over the shared interactive world camera. */
export function WorldView({
  vaultPath,
  onAgentWorkbench,
  onChatAgent,
  onCreateAgent,
}: Readonly<{
  vaultPath: string | null;
  onAgentWorkbench: (
    agentId: string,
    context: AssignmentContext,
  ) => Promise<void>;
  onChatAgent: (assignmentId: string) => void;
  onCreateAgent: (name: string, creationId: string) => Promise<boolean>;
}>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const connectorLabelsRef = useRef<HTMLDivElement>(null);
  const entityLabelsRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<CameraControls | null>(null);
  const [zoom, setZoom] = useState(1);
  const [canvasError, setCanvasError] = useState(false);
  const [addingEntity, setAddingEntity] = useState(false);
  const [editingEntity, setEditingEntity] = useState<WorldViewEntity | null>(
    null,
  );
  const [iconError, setIconError] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cardId, setCardId] = useState<string | null>(null);
  const [identityId, setIdentityId] = useState<string | null>(null);
  const [agentEntity, setAgentEntity] = useState<WorldViewEntity | null>(null);
  const [agentAssignments, setAgentAssignments] = useState<AgentAssignment[]>(
    [],
  );
  const agentCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const assignment of agentAssignments)
      counts.set(
        assignment.entityId,
        (counts.get(assignment.entityId) ?? 0) + 1,
      );
    return counts;
  }, [agentAssignments]);
  useEffect(() => {
    let alive = true;
    const api = window.orbistryDesktop?.ai;
    if (vaultPath && api?.listEntityAgents)
      void api
        .listEntityAgents({ vaultPath })
        .then((records) => {
          if (alive) setAgentAssignments(records);
        })
        .catch((error: Error) => {
          if (alive) setOperationError(error.message);
        });
    return () => {
      alive = false;
    };
  }, [vaultPath]);
  const [assigningEntity, setAssigningEntity] =
    useState<WorldViewEntity | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<BuildingTarget | null>(null);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);
  const [operationError, setOperationError] = useState("");
  const [deletionPreview, setDeletionPreview] =
    useState<EntityDeletionPreview | null>(null);
  const [deletionName, setDeletionName] = useState("");
  const [deletionInProgress, setDeletionInProgress] = useState(false);
  const [connectorId, setConnectorId] = useState<string | null>(null);
  const [editingConnector, setEditingConnector] =
    useState<WorldConnector | null>(null);
  const [connectorEndpoints, setConnectorEndpoints] = useState<Pick<
    WorldConnector,
    "sourceEntityId" | "sourcePortId" | "targetEntityId" | "targetPortId"
  > | null>(null);
  const connectors = useSyncExternalStore(
    sessionSubscribeEntities,
    sessionGetConnectors,
    serverGetConnectors,
  );
  const selectedConnector = connectors.find((item) => item.id === connectorId);
  /** Positions newly committed relationship labels using the current canvas camera. */
  useLayoutEffect(
    function refreshConnectionLabels() {
      controlsRef.current?.repaint();
    },
    [connectors, connectorId, selectedId, inspectorOpen],
  );
  const deletionPending = useRef(false);
  const { confirm, confirmation } = useConfirmation();
  const entities = useSyncExternalStore(
    sessionSubscribeEntities,
    sessionGetEntities,
    serverGetEntities,
  );
  /** Repositions titles after entity names, colors, source buildings or newly rendered badges change. */
  useLayoutEffect(
    function refreshEntityTitles() {
      controlsRef.current?.repaint();
    },
    [entities],
  );
  const persistence = useSyncExternalStore(
    sessionSubscribeEntities,
    sessionGetWorldViewPersistence,
    serverGetWorldViewPersistence,
  );
  const controlsDisabled =
    canvasError || !vaultPath || !persistence.ready || persistence.loading;
  const cardEntity = entities.find((entity) => entity.id === cardId);
  const identityEntity = entities.find((entity) => entity.id === identityId);

  /** Loads/restores this existing Universe's indexes whenever WorldView is opened. */
  useEffect(
    function restoreWorldView() {
      if (vaultPath) void sessionLoadWorldView(vaultPath);
    },
    [vaultPath],
  );

  const selectedEntity = entities.find(
    /** Resolves the selected stable ID for the delete action and confirmation message. */
    function matchesSelection(entity) {
      return entity.id === selectedId;
    },
  );

  /** Owns world painting, floating relationship labels and camera controls; cleanup releases observers, capture and animation work. */
  useEffect(function connectWorldCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) {
      setCanvasError(true);
      return;
    }
    let camera = DEFAULT_CAMERA;
    let viewport: Viewport = { width: 0, height: 0 };
    let drag: Drag | null = null;
    let connectionDrag: {
      pointerId: number;
      origin: PortEndpoint;
      point: Point;
      target: PortEndpoint | null;
    } | null = null;
    let selectedConnectorId: string | null = null;
    let lastConnectorHit: {
      point: Point;
      ids: string[];
      index: number;
    } | null = null;
    let selectedEntityId: string | null = null;
    let selectedBuilding: BuildingTarget | null = null;
    let hoveredBuilding: BuildingTarget | null = null;
    let frame = 0;
    const stroke = getComputedStyle(canvas)
      .getPropertyValue("--worldview-grid")
      .trim();
    const iconCache = createEntityImageCache(schedulePaint, reportIconError);

    /** Reports an actual icon decode failure without hiding it behind a silent text fallback. */
    function reportIconError(): void {
      setIconError(
        "A custom icon could not be displayed. Edit the chip to choose another icon.",
      );
    }

    /** Paints once per requested frame using the latest camera and display resolution. */
    function paint(): void {
      frame = 0;
      if (viewport.width <= 0 || viewport.height <= 0) return;
      drawWorldGrid(
        canvas!,
        context!,
        camera,
        viewport,
        window.devicePixelRatio || 1,
        stroke,
      );
      const preview =
        drag?.kind === "entity"
          ? { id: drag.entity.id, position: drag.preview }
          : null;
      updateEntityLabels(
        entityLabelsRef.current,
        sessionGetEntities(),
        camera,
        viewport,
        preview,
      );
      const routes = connectorRoutes(
        sessionGetConnectors(),
        sessionGetEntities(),
        camera,
        viewport,
        preview,
      );
      drawConnectors(context!, routes, selectedConnectorId);
      updateConnectorLabels({
        container: connectorLabelsRef.current,
        context: context!,
        routes,
        entities: sessionGetEntities(),
        camera,
        viewport,
        preview,
      });
      drawWorldEntities(
        context!,
        sessionGetEntities(),
        camera,
        viewport,
        selectedEntityId,
        drag?.kind === "entity"
          ? { id: drag.entity.id, position: drag.preview }
          : null,
        iconCache.images,
        selectedBuilding,
        hoveredBuilding,
      );
      if (connectionDrag) {
        const source = sessionGetEntities().find(
          (entity) => entity.id === connectionDrag!.origin.entityId,
        );
        const target = sessionGetEntities().find(
          (entity) => entity.id === connectionDrag!.target?.entityId,
        );
        if (source) {
          const start = portPoint(
            source,
            connectionDrag.origin.portId,
            camera,
            viewport,
          );
          const end =
            target && connectionDrag.target
              ? portPoint(
                  target,
                  connectionDrag.target.portId,
                  camera,
                  viewport,
                )
              : connectionDrag.point;
          context!.save();
          context!.strokeStyle = "#f2a45e";
          context!.lineWidth = 2;
          context!.setLineDash([5, 4]);
          context!.beginPath();
          context!.moveTo(start.x, start.y);
          context!.lineTo(end.x, end.y);
          context!.stroke();
          context!.setLineDash([]);
          for (const point of [start, end]) {
            context!.beginPath();
            context!.arc(point.x, point.y, 6, 0, Math.PI * 2);
            context!.stroke();
          }
          context!.restore();
        }
      }
    }

    /** Coalesces fast input events into one paint per display frame. */
    function schedulePaint(): void {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    /** Resizes around the same world center; cancels any drag to avoid a stale anchor. */
    function resize(): void {
      stopDrag();
      const bounds = canvas!.getBoundingClientRect();
      viewport = { width: bounds.width, height: bounds.height };
      schedulePaint();
    }

    /** Applies camera state immediately; React updates only the zoom readout and button limits. */
    function updateCamera(next: WorldCamera): void {
      camera = next;
      setZoom(next.zoom);
      schedulePaint();
    }

    /** Returns canvas-local CSS pixels, independent of display scaling. */
    function localPoint(event: MouseEvent): Point {
      const bounds = canvas!.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }

    /** Selects a entity for both canvas styling and its accessible button; null clears selection. */
    function selectEntity(id: string | null): void {
      selectedConnectorId = null;
      setConnectorId(null);
      selectedEntityId = id;
      setSelectedId(id);
      selectedBuilding = null;
      setSelectedFile(null);
      setInspectorOpen(false);
      schedulePaint();
    }

    /** Selects one stable relationship and clears entity-only controls without changing any endpoint association. */
    function selectConnector(id: string | null): void {
      selectEntity(null);
      selectedConnectorId = id;
      setConnectorId(id);
      schedulePaint();
    }

    /** Locates an existing stable entity ID, preserving zoom and using the shared selection/highlight mechanism. Missing IDs are reported. */
    function locateEntity(id: string): void {
      const entity = sessionGetEntities().find(
        /** Resolves the result against current render state. */ (item) =>
          item.id === id,
      );
      if (!entity) {
        setOperationError("This entity is no longer available. Search again.");
        return;
      }
      stopDrag();
      clearHover();
      selectEntity(id);
      updateCamera({ ...camera, center: entity.position });
    }

    /** Opens full source metadata for a clicked prism or overflow marker without starting a drag. */
    function inspectBuilding(id: string, sourceId: string | null): void {
      stopDrag();
      selectEntity(id);
      selectedBuilding = { entityId: id, sourceId };
      setSelectedFile(selectedBuilding);
      setInspectorOpen(true);
      schedulePaint();
    }

    /** Resolves anchors only on the frontmost visible platform/building, preventing hidden ports from intercepting foreground entity input. */
    function visiblePort(
      point: Point,
      excludedEntity?: string,
    ): PortEndpoint | null {
      const eligible = excludedEntity
        ? sessionGetEntities().filter(
            /** Allows coincident destination anchors on other entities. */ (
              entity,
            ) => entity.id !== excludedEntity,
          )
        : sessionGetEntities();
      const hit = hitTestWorld(point, eligible, camera, viewport);
      return hitTestPort(
        point,
        hit ? [hit.entity] : eligible,
        camera,
        viewport,
        excludedEntity,
      );
    }

    /** Gives ports and entity/building geometry priority over floating titles, then selects an exposed title/relationship or starts empty-ground panning. */
    function startDrag(event: PointerEvent): void {
      if (event.button !== 0 || !event.isPrimary || drag || connectionDrag)
        return;
      const status = sessionGetWorldViewPersistence();
      if (!status.ready || status.loading) return;
      clearHover();
      event.preventDefault();
      canvas!.focus({ preventScroll: true });
      const start = localPoint(event);
      const port = visiblePort(start);
      if (port) {
        if (port.portId !== "output") return;
        selectEntity(null);
        connectionDrag = {
          pointerId: event.pointerId,
          origin: port,
          point: start,
          target: null,
        };
        canvas!.setPointerCapture(event.pointerId);
        schedulePaint();
        return;
      }
      const hit = hitTestWorld(start, sessionGetEntities(), camera, viewport);
      if (!hit) {
        const title = Array.from(
          entityLabelsRef.current?.querySelectorAll<HTMLButtonElement>(
            "[data-entity-id]",
          ) ?? [],
        )
          .reverse()
          .find(
            /** Recognizes a visible floating name only when no physical entity or port occupies the pointer. */
            (element) => {
              if (element.style.visibility !== "visible") return false;
              const bounds = element.getBoundingClientRect();
              return (
                event.clientX >= bounds.left &&
                event.clientX <= bounds.right &&
                event.clientY >= bounds.top &&
                event.clientY <= bounds.bottom
              );
            },
          );
        if (title) {
          selectEntity(title.dataset.entityId ?? null);
          return;
        }
        const hits = hitTestConnectors(
          start,
          connectorRoutes(
            sessionGetConnectors(),
            sessionGetEntities(),
            camera,
            viewport,
          ),
        );
        if (hits.length) {
          const ids = hits.map((item) => item.id);
          const same =
            lastConnectorHit &&
            Math.hypot(
              start.x - lastConnectorHit.point.x,
              start.y - lastConnectorHit.point.y,
            ) < 5 &&
            JSON.stringify(ids) === JSON.stringify(lastConnectorHit.ids);
          const index = same ? (lastConnectorHit!.index + 1) % hits.length : 0;
          lastConnectorHit = { point: start, ids, index };
          selectConnector(ids[index]);
          return;
        }
      }
      const entity = hit?.entity;
      if (hit?.building) {
        inspectBuilding(
          entity!.id,
          hit.building.kind === "file" ? hit.building.source.sourceId : null,
        );
        return;
      }
      selectEntity(entity?.id ?? null);
      if (entity) {
        const world = screenToWorld(start, camera, viewport);
        drag = {
          kind: "entity",
          pointerId: event.pointerId,
          start,
          camera,
          entity,
          offset: {
            x: world.x - entity.position.x,
            y: world.y - entity.position.y,
          },
          preview: entity.position,
          moved: false,
        };
      } else
        drag = { kind: "camera", pointerId: event.pointerId, start, camera };
      canvas!.setPointerCapture(event.pointerId);
      canvas!.classList.add("is-panning");
    }

    /** Updates free connection previews or existing entity/camera drags; idle hover reports metadata and port affordances. */
    function moveDrag(event: PointerEvent): void {
      const point = localPoint(event);
      if (connectionDrag) {
        if (connectionDrag.pointerId !== event.pointerId) return;
        connectionDrag.point = point;
        const target = visiblePort(point, connectionDrag.origin.entityId);
        connectionDrag.target = target?.portId === "input" ? target : null;
        schedulePaint();
        return;
      }
      if (!drag) {
        canvas!.style.cursor =
          visiblePort(point)?.portId === "output" ? "crosshair" : "";
        const hit = hitTestWorld(point, sessionGetEntities(), camera, viewport);
        const building = hit?.building;
        const target =
          hit && building
            ? {
                entityId: hit.entity.id,
                sourceId:
                  building.kind === "file" ? building.source.sourceId : null,
              }
            : null;
        if (
          target?.entityId !== hoveredBuilding?.entityId ||
          target?.sourceId !== hoveredBuilding?.sourceId
        )
          schedulePaint();
        hoveredBuilding = target;
        if (building?.kind === "file")
          setHoverInfo({
            ...point,
            filename: building.source.filename,
            detail: `${building.source.extension || "No extension"} · ${sourceSizeLabel([building.source])} · ${building.source.status}`,
          });
        else if (building?.kind === "overflow")
          setHoverInfo({
            ...point,
            filename: `${building.count} grouped files`,
            detail: `${sourceSizeLabel(building.sources)} · Click to inspect the assigned file list.`,
          });
        else if (hit)
          setHoverInfo({
            ...point,
            filename: hit.entity.name,
            detail: `${hit.entity.sources?.length ?? 0} assigned files · ${sourceSizeLabel(hit.entity.sources ?? [])}`,
          });
        else setHoverInfo(null);
        return;
      }
      if (drag.pointerId !== event.pointerId) return;
      if (drag.kind === "entity") {
        if (
          !drag.moved &&
          Math.hypot(point.x - drag.start.x, point.y - drag.start.y) < 3
        )
          return;
        drag.moved = true;
        drag.preview = draggedEntityPosition(
          point,
          drag.offset,
          drag.camera,
          viewport,
        );
        schedulePaint();
        return;
      }
      updateCamera(
        panCamera(drag.camera, {
          x: point.x - drag.start.x,
          y: point.y - drag.start.y,
        }),
      );
    }

    /** Opens a staged definition for any other-entity port on release, or commits an entity drag; cancellation discards previews. */
    function stopDrag(event?: PointerEvent): void {
      if (connectionDrag) {
        if (event && event.pointerId !== connectionDrag.pointerId) return;
        if (event?.type === "pointerup") moveDrag(event);
        const finished = connectionDrag;
        connectionDrag = null;
        if (finished.target && event?.type === "pointerup")
          setConnectorEndpoints({
            sourceEntityId: finished.origin.entityId,
            sourcePortId: "output",
            targetEntityId: finished.target.entityId,
            targetPortId: "input",
          });
        if (canvas!.hasPointerCapture(finished.pointerId))
          canvas!.releasePointerCapture(finished.pointerId);
        schedulePaint();
        return;
      }
      if (!drag || (event && event.pointerId !== drag.pointerId)) return;
      if (event?.type === "pointerup") moveDrag(event);
      const finished = drag;
      const pointerId = drag.pointerId;
      drag = null;
      if (
        finished.kind === "entity" &&
        finished.moved &&
        event?.type === "pointerup"
      ) {
        const position = findAvailableEntityPosition(
          finished.preview,
          sessionGetEntities(),
          finished.entity.id,
        );
        sessionMoveEntity(finished.entity.id, position);
      }
      schedulePaint();
      canvas!.classList.remove("is-panning");
      if (canvas!.hasPointerCapture(pointerId))
        canvas!.releasePointerCapture(pointerId);
    }

    /** Cancels capture when the application loses focus, regardless of event type. */
    function blurCanvas(): void {
      stopDrag();
      clearHover();
    }

    /** Clears stale building hover styling and tooltips when leaving or moving the camera. */
    function clearHover(): void {
      hoveredBuilding = null;
      setHoverInfo(null);
      schedulePaint();
    }

    /** Normalizes wheel units and preserves the world point beneath the cursor. */
    function wheelZoom(event: WheelEvent): void {
      event.preventDefault();
      stopDrag();
      clearHover();
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? viewport.height
            : 1;
      const delta = Math.max(-1000, Math.min(1000, event.deltaY * unit));
      updateCamera(
        zoomCameraAt(
          camera,
          camera.zoom * Math.exp(-delta * 0.0015),
          localPoint(event),
          viewport,
        ),
      );
    }

    /** Zooms around the viewport center for keyboard-accessible buttons. */
    function zoomBy(factor: number): void {
      stopDrag();
      updateCamera(
        zoomCameraAt(
          camera,
          camera.zoom * factor,
          { x: viewport.width / 2, y: viewport.height / 2 },
          viewport,
        ),
      );
    }

    /** Restores the world origin and 100% zoom without changing application state. */
    function resetCamera(): void {
      stopDrag();
      updateCamera(DEFAULT_CAMERA);
    }

    /** Creates a confirmed entity with its previewed stable key and a free snapped position near the camera center. */
    function createEntity(draft: EntityDraft): void {
      stopDrag();
      const target = screenToWorld(
        { x: viewport.width / 2, y: viewport.height / 2 },
        camera,
        viewport,
      );
      const entity: WorldViewEntity = {
        ...draft,
        id: draft.id ?? crypto.randomUUID(),
        position: findAvailableEntityPosition(target, sessionGetEntities()),
      };
      sessionAddEntity(entity);
      selectEntity(entity.id);
    }

    /** Moves an accessible selected entity by an arrow-key world step and resolves occupied destinations. */
    function nudgeEntity(id: string, key: string): void {
      if (
        sessionGetWorldViewPersistence().loading ||
        !sessionGetWorldViewPersistence().ready
      )
        return;
      const delta = CHIP_KEY_DELTAS[key];
      if (!delta) return;
      for (const entity of sessionGetEntities()) {
        if (entity.id !== id) continue;
        stopDrag();
        const target = {
          x: entity.position.x + delta.x,
          y: entity.position.y + delta.y,
        };
        sessionMoveEntity(
          id,
          findAvailableEntityPosition(target, sessionGetEntities(), id),
        );
        selectEntity(id);
        return;
      }
    }

    /** Waits for backend deletion before removing the entity and its incident connectors from the rendered session. */
    async function removeEntity(
      id: string,
      typedName: string,
      fingerprint: string,
    ): Promise<void> {
      stopDrag();
      if (!(await sessionRemoveEntity(id, typedName, fingerprint))) return;
      if (selectedEntityId === id) selectEntity(null);
      else if (
        selectedConnectorId &&
        !sessionGetConnectors().some(
          (connector) => connector.id === selectedConnectorId,
        )
      )
        selectConnector(null);
      schedulePaint();
    }

    /** Applies confirmed metadata/appearance without changing the entity's world anchor or camera. */
    function updateEntity(id: string, draft: EntityDraft): void {
      stopDrag();
      sessionUpdateEntity(id, draft);
      selectEntity(id);
    }

    /** Synchronizes decoded icons after a session change and schedules the latest scene. */
    function refreshScene(): void {
      setIconError("");
      iconCache.sync(sessionGetEntities());
      schedulePaint();
    }

    /** Supports selected-entity movement, deselection, and camera controls from the focused canvas. */
    function keyControl(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        stopDrag();
        selectEntity(null);
        return;
      }
      if (selectedEntityId && CHIP_KEY_DELTAS[event.key]) {
        event.preventDefault();
        nudgeEntity(selectedEntityId, event.key);
        return;
      }
      const deltas: Record<string, Point> = {
        ArrowLeft: { x: 48, y: 0 },
        ArrowRight: { x: -48, y: 0 },
        ArrowUp: { x: 0, y: 48 },
        ArrowDown: { x: 0, y: -48 },
      };
      if (deltas[event.key]) {
        event.preventDefault();
        stopDrag();
        updateCamera(panCamera(camera, deltas[event.key]));
      } else if (["+", "=", "-", "0"].includes(event.key)) {
        event.preventDefault();
        if (event.key === "0") resetCamera();
        else zoomBy(event.key === "-" ? 1 / 1.2 : 1.2);
      }
    }

    controlsRef.current = {
      repaint: schedulePaint,
      zoom: zoomBy,
      reset: resetCamera,
      create: createEntity,
      select: selectEntity,
      nudge: nudgeEntity,
      remove: removeEntity,
      update: updateEntity,
      inspect: inspectBuilding,
      selectConnector,
      locate: locateEntity,
    };
    const unsubscribe = sessionSubscribeEntities(refreshScene);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", startDrag);
    canvas.addEventListener("pointermove", moveDrag);
    canvas.addEventListener("pointerleave", clearHover);
    canvas.addEventListener("pointerup", stopDrag);
    canvas.addEventListener("pointercancel", stopDrag);
    canvas.addEventListener("lostpointercapture", stopDrag);
    canvas.addEventListener("wheel", wheelZoom, { passive: false });
    canvas.addEventListener("keydown", keyControl);
    window.addEventListener("blur", blurCanvas);
    window.addEventListener("resize", resize);
    document.fonts.addEventListener("loadingdone", schedulePaint);
    resize();
    refreshScene();

    /** Releases canvas-owned resources when navigation unmounts WorldView. */
    return function disconnectWorldCanvas() {
      stopDrag();
      cancelAnimationFrame(frame);
      observer.disconnect();
      unsubscribe();
      iconCache.dispose();
      controlsRef.current = null;
      canvas.removeEventListener("pointerdown", startDrag);
      canvas.removeEventListener("pointermove", moveDrag);
      canvas.removeEventListener("pointerleave", clearHover);
      canvas.removeEventListener("pointerup", stopDrag);
      canvas.removeEventListener("pointercancel", stopDrag);
      canvas.removeEventListener("lostpointercapture", stopDrag);
      canvas.removeEventListener("wheel", wheelZoom);
      canvas.removeEventListener("keydown", keyControl);
      window.removeEventListener("blur", blurCanvas);
      window.removeEventListener("resize", resize);
      document.fonts.removeEventListener("loadingdone", schedulePaint);
    };
  }, []);

  /** Centers and selects an existing search result while retaining the current zoom. */
  function locateSearchResult(id: string): void {
    controlsRef.current?.locate(id);
  }
  /** Discards a staged relationship definition without changing the collection. */
  function closeConnectorDialog(): void {
    setConnectorEndpoints(null);
    setEditingConnector(null);
  }
  /** Opens the shared definition dialog with the selected connection's current semantic fields. */
  function editSelectedConnector(): void {
    if (!selectedConnector || controlsDisabled) return;
    setEditingConnector(selectedConnector);
    setConnectorEndpoints(selectedConnector);
  }
  /** Creates a confirmed relationship or awaits an atomic semantic edit before updating its selection. Errors propagate to the dialog. */
  async function saveConnector(connector: WorldConnector): Promise<void> {
    if (editingConnector)
      await sessionUpdateConnector(editingConnector, connector);
    else sessionAddConnector(connector);
    controlsRef.current?.selectConnector(connector.id);
  }
  /** Exposes the exact canvas relationship identity through the keyboard-accessible collection. */
  function selectAccessibleConnector(
    event: ReactMouseEvent<HTMLButtonElement>,
  ): void {
    controlsRef.current?.selectConnector(
      event.currentTarget.dataset.connectorId ?? null,
    );
  }

  /** Confirms removal of a single relationship while preserving all neighboring/shared-port relationships. */
  async function deleteSelectedConnector(): Promise<void> {
    if (!selectedConnector || deletionPending.current) return;
    deletionPending.current = true;
    try {
      if (
        await confirm(
          `Delete relationship “${selectedConnector.name}”?`,
          "Delete Relationship",
        )
      ) {
        sessionRemoveConnector(selectedConnector.id);
        controlsRef.current?.selectConnector(null);
      }
    } catch (error) {
      setOperationError(
        error instanceof Error
          ? error.message
          : "Could not delete this relationship.",
      );
    } finally {
      deletionPending.current = false;
    }
  }

  /** Increases zoom around the viewport center. */
  function zoomIn(): void {
    controlsRef.current?.zoom(1.2);
  }
  /** Decreases zoom around the viewport center. */
  function zoomOut(): void {
    controlsRef.current?.zoom(1 / 1.2);
  }
  /** Returns the camera to its initial pose. */
  function resetView(): void {
    controlsRef.current?.reset();
  }

  /** Opens metadata collection without creating or mutating any entity. */
  function openEntityDialog(): void {
    setEditingEntity(null);
    setAddingEntity(true);
  }
  /** Dismisses the dialog without adding another entity. */
  function closeEntityDialog(): void {
    setAddingEntity(false);
    setEditingEntity(null);
  }
  /** Opens a staged editor for the selected stable-ID entity; no session data changes yet. */
  function editSelectedEntity(): void {
    if (!selectedEntity) return;
    setEditingEntity(selectedEntity);
    setAddingEntity(true);
  }

  /** Opens Universe file selection for the current entity without changing its memberships. */
  function assignFiles(): void {
    if (selectedEntity) setAssigningEntity(selectedEntity);
  }
  /** Closes staged file selection; confirmed mutations are handled inside the picker. */
  function closeAssignment(): void {
    setAssigningEntity(null);
  }
  /** Opens the full list, including sources represented by an overflow marker. */
  function inspectFiles(): void {
    if (selectedEntity) controlsRef.current?.inspect(selectedEntity.id, null);
  }
  /** Opens only the explicitly selected entity's stable-ID Knowledge Card. */
  function openKnowledgeCard(): void {
    if (!selectedEntity) return;
    setInspectorOpen(false);
    setHoverInfo(null);
    setCardId(selectedEntity.id);
  }
  /** Closes the floating card and returns keyboard focus to the world canvas. */
  function backToWorldView(): void {
    setCardId(null);
    requestAnimationFrame(() =>
      canvasRef.current?.focus({ preventScroll: true }),
    );
  }
  /** Closes only the independent backend inspector and returns keyboard focus to WorldView. */
  function closeBackendIdentity(): void {
    setIdentityId(null);
    requestAnimationFrame(() =>
      canvasRef.current?.focus({ preventScroll: true }),
    );
  }
  /** Clears both Canvas and React selection, including any source inspector. */
  function deselectEntity(): void {
    controlsRef.current?.select(null);
    canvasRef.current?.focus({ preventScroll: true });
  }
  /** Selects a source from the inspector while preserving the active entity. */
  function inspectSource(id: string): void {
    if (selectedEntity) controlsRef.current?.inspect(selectedEntity.id, id);
  }
  /** Hides source details without affecting assignments or the camera. */
  function closeInspector(): void {
    setInspectorOpen(false);
  }
  /** Retries failed disk writes or a failed initial load with visible errors on failure. */
  async function retryPersistence(): Promise<void> {
    setOperationError("");
    try {
      await sessionRetryWorldViewWrites();
    } catch (error) {
      setOperationError(
        error instanceof Error
          ? error.message
          : "WorldView could not be saved.",
      );
    }
  }
  /** Exposes rendered building selection to keyboard and screen-reader users. */
  function selectAccessibleBuilding(
    event: ReactMouseEvent<HTMLButtonElement>,
  ): void {
    const id = event.currentTarget.dataset.entityId;
    if (id)
      controlsRef.current?.inspect(
        id,
        event.currentTarget.dataset.sourceId || null,
      );
  }
  /** Applies a confirmed create/edit draft; reports unavailable rendering explicitly. */
  function entitySaveWorldView(draft: EntityDraft): void {
    if (!controlsRef.current)
      throw new Error("WorldView is not ready to create a chip.");
    if (editingEntity) controlsRef.current.update(editingEntity.id, draft);
    else controlsRef.current.create(draft);
  }

  /** Loads a backend impact preview before presenting the typed-name challenge. */
  async function deleteSelectedEntity(): Promise<void> {
    if (!selectedEntity || deletionPending.current) return;
    const target = selectedEntity;
    deletionPending.current = true;
    try {
      setOperationError("");
      const preview = await sessionPreviewEntityDeletion(target.id);
      if (!preview)
        throw new Error("The selected Entity is no longer available.");
      setDeletionName("");
      setDeletionPreview(preview);
    } catch (error) {
      setOperationError(
        error instanceof Error
          ? error.message
          : "The Entity deletion preview could not be loaded.",
      );
    } finally {
      deletionPending.current = false;
    }
  }
  /** Executes the backend-confirmed plan; failures close the stale preview and leave recovery details visible. */
  async function confirmEntityDeletion(): Promise<void> {
    if (!deletionPreview || deletionPending.current) return;
    const plan = deletionPreview;
    deletionPending.current = true;
    setDeletionInProgress(true);
    try {
      if (!controlsRef.current)
        throw new Error("WorldView is not ready to delete this Entity.");
      setOperationError("");
      await controlsRef.current.remove(
        plan.entityId,
        deletionName,
        plan.fingerprint,
      );
      setAgentAssignments((previous) =>
        previous.filter((item) => item.entityId !== plan.entityId),
      );
      setDeletionPreview(null);
      setDeletionName("");
      canvasRef.current?.focus({ preventScroll: true });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Entity and related records could not be deleted.";
      setOperationError(message);
      setDeletionPreview(null);
      setDeletionName("");
      const root = sessionGetWorldViewPersistence().rootPath;
      if (root) {
        await sessionLoadWorldView(root);
        const refreshAssignments = window.orbistryDesktop?.ai?.listEntityAgents;
        if (!refreshAssignments) {
          setOperationError(
            `${message} Agent assignment indicators could not be refreshed; restart the desktop app.`,
          );
        } else {
          try {
            setAgentAssignments(await refreshAssignments({ vaultPath: root }));
          } catch (refreshError) {
            setOperationError(
              `${message} Agent assignment indicators could not be refreshed: ${refreshError instanceof Error ? refreshError.message : "unknown error"}`,
            );
          }
        }
      }
    } finally {
      deletionPending.current = false;
      setDeletionInProgress(false);
    }
  }
  /** Selects an entity from its keyboard/screen-reader button using its stable ID. */
  function selectAccessibleEntity(
    event: ReactMouseEvent<HTMLButtonElement>,
  ): void {
    const id = event.currentTarget.dataset.entityId;
    if (id) controlsRef.current?.select(id);
  }
  /** Gives accessible entity buttons the same snapped arrow-key movement as canvas selection. */
  function moveAccessibleEntity(
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ): void {
    const id = event.currentTarget.dataset.entityId;
    if (id && CHIP_KEY_DELTAS[event.key]) {
      event.preventDefault();
      controlsRef.current?.nudge(id, event.key);
    }
  }

  /** Opens assignment UI only when the current desktop bridge supports it, surfacing a clear restart message after hot updates. */
  function openEntityAgents(entity: WorldViewEntity): void {
    if (!window.orbistryDesktop?.ai?.listEntityAgents) {
      setOperationError("Restart Orbistry to load entity agent assignments.");
      return;
    }
    setAgentEntity(entity);
  }

  return (
    <section className="worldview" aria-labelledby="worldview-title">
      {agentEntity && vaultPath && (
        <EntityAgentsDialog
          key={agentEntity.id}
          entity={agentEntity}
          vaultPath={vaultPath}
          onClose={() => setAgentEntity(null)}
          onChanged={setAgentAssignments}
          onWorkbench={onAgentWorkbench}
          onChatAgent={onChatAgent}
          onCreateAgent={onCreateAgent}
        />
      )}
      <div className="worldview-scene">
        <canvas
          ref={canvasRef}
          className="worldview-canvas"
          tabIndex={0}
          aria-label="Isometric world grid. Drag any chip port to any port on another chip to create a relationship. Click a connector to select, repeat to cycle overlapping connectors. Click a chip to select; drag it to move. Drag empty ground to pan; scroll to zoom. Arrow keys move the selected chip or pan; plus and minus zoom; zero resets; Escape deselects."
        />
        <div
          ref={connectorLabelsRef}
          className="worldview-connector-labels"
          role="group"
          aria-label="Connection labels"
        >
          {connectors.map(
            /** Keeps every relationship's full name and description available on its own selectable floating label. */
            (connector) => (
              <button
                key={connector.id}
                type="button"
                className="worldview-connector-label"
                data-connector-id={connector.id}
                aria-pressed={connectorId === connector.id}
                onClick={selectAccessibleConnector}
                disabled={controlsDisabled}
              >
                <strong>{connector.name}</strong>
                <span>
                  {connector.definition || "No description provided."}
                </span>
              </button>
            ),
          )}
        </div>
        <div
          ref={entityLabelsRef}
          className="worldview-entity-names"
          role="group"
          aria-label="Entity names"
        >
          {entities.map(
            /** Renders a complete floating title using luminance-selected black/white contrast. */
            (entity) => {
              const darkText =
                entityTextColor(entity.color ?? DEFAULT_ENTITY_COLOR) ===
                "#101418";
              return (
                <button
                  key={entity.id}
                  type="button"
                  className="worldview-entity-name"
                  data-entity-id={entity.id}
                  aria-pressed={selectedId === entity.id}
                  onClick={selectAccessibleEntity}
                  onKeyDown={moveAccessibleEntity}
                  disabled={controlsDisabled}
                  style={{
                    color: darkText ? "#000000" : "#ffffff",
                    backgroundColor: darkText ? "#ffffff" : "#000000",
                  }}
                >
                  {entity.name}
                </button>
              );
            },
          )}
          {entities.map((entity) => {
            const count = agentCounts.get(entity.id) ?? 0;
            return (
              <button
                key={`agent-${entity.id}`}
                type="button"
                className="worldview-entity-agent-add"
                data-agent-entity-id={entity.id}
                aria-label={`Assign agents to ${entity.name}`}
                aria-haspopup="dialog"
                disabled={controlsDisabled}
                onPointerDown={(event) => event.stopPropagation()}
                onDoubleClick={(event) => event.stopPropagation()}
                onWheel={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation();
                  openEntityAgents(entity);
                }}
              >
                +
                {count > 0 && (
                  <span
                    className="worldview-assigned-agent-count"
                    aria-label={`${count} assigned agents`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <h1 id="worldview-title" className="worldview-label">
          WorldView
        </h1>
        <WorldSearch
          vaultPath={vaultPath}
          disabled={controlsDisabled}
          onSelect={locateSearchResult}
        />
        <EntitySidebar
          entities={entities}
          selectedId={selectedEntity?.id}
          disabled={controlsDisabled}
          onSelect={locateSearchResult}
        />
        <div className="worldview-chip-actions">
          <button
            type="button"
            className="worldview-add-chip"
            onClick={openEntityDialog}
            disabled={controlsDisabled}
            aria-haspopup="dialog"
          >
            + Add Chip
          </button>
        </div>
        <div className="worldview-entity-context">
          {selectedConnector && (
            <section
              className="worldview-connector-info"
              aria-label="Selected relationship"
            >
              <strong>{selectedConnector.name}</strong>
              <p>
                {entities.find(
                  (entity) => entity.id === selectedConnector.sourceEntityId,
                )?.name ?? "Missing entity"}{" "}
                · {selectedConnector.sourcePortId}{" "}
                {selectedConnector.direction === "directed" ? "→" : "↔"}{" "}
                {entities.find(
                  (entity) => entity.id === selectedConnector.targetEntityId,
                )?.name ?? "Missing entity"}{" "}
                · {selectedConnector.targetPortId}
              </p>
              <p>{selectedConnector.definition || "No definition provided."}</p>
              <span>
                {selectedConnector.direction === "directed"
                  ? "Directed"
                  : "Undirected"}
              </span>
              <button
                type="button"
                disabled={controlsDisabled}
                onClick={editSelectedConnector}
              >
                Edit Connection
              </button>
              <button
                type="button"
                disabled={controlsDisabled}
                onClick={deleteSelectedConnector}
              >
                Delete Relationship
              </button>
            </section>
          )}
          {selectedEntity && (
            <EntityActions
              key={`actions:${selectedEntity.id}`}
              entity={selectedEntity}
              disabled={controlsDisabled}
              onOpenCard={openKnowledgeCard}
              onAssign={assignFiles}
              onEdit={editSelectedEntity}
              onBackendIdentity={() => setIdentityId(selectedEntity.id)}
              onAgents={() => openEntityAgents(selectedEntity)}
              onSources={inspectFiles}
              onDelete={deleteSelectedEntity}
              onDeselect={deselectEntity}
            />
          )}
          {inspectorOpen && selectedEntity && vaultPath && (
            <FileInspector
              key={`sources:${selectedEntity.id}`}
              entity={selectedEntity}
              vaultPath={vaultPath}
              sourceId={selectedFile?.sourceId ?? null}
              onSelect={inspectSource}
              onClose={closeInspector}
            />
          )}
        </div>
        <ul className="worldview-sr-only" aria-label="WorldView relationships">
          {connectors.map((connector) => (
            <li key={connector.id}>
              <button
                type="button"
                data-connector-id={connector.id}
                data-source-entity={connector.sourceEntityId}
                data-source-port={connector.sourcePortId}
                data-target-entity={connector.targetEntityId}
                data-target-port={connector.targetPortId}
                data-direction={connector.direction}
                aria-pressed={connectorId === connector.id}
                onClick={selectAccessibleConnector}
              >
                {connector.name}, {connector.definition}
              </button>
            </li>
          ))}
        </ul>
        <ul className="worldview-sr-only" aria-label="WorldView entities">
          {entities.map(
            /** Mirrors canvas entities for keyboard access and full metadata without visual panels. */ function renderEntityAccess(
              entity,
            ) {
              return (
                <li key={entity.id}>
                  <button
                    type="button"
                    data-entity-id={entity.id}
                    data-world-x={entity.position.x}
                    data-world-y={entity.position.y}
                    data-icon={entity.icon}
                    data-icon-image={entity.iconImage ? "true" : "false"}
                    data-color={entity.color}
                    data-category={entity.category}
                    data-tags={JSON.stringify(entity.tags)}
                    aria-pressed={selectedId === entity.id}
                    onClick={selectAccessibleEntity}
                    onKeyDown={moveAccessibleEntity}
                  >
                    {entity.name}
                    {entity.category ? `, ${entity.category}` : ""}
                    {entity.tags.length
                      ? `, tags: ${entity.tags.join(", ")}`
                      : ""}
                  </button>
                </li>
              );
            },
          )}
        </ul>
        <ul className="worldview-sr-only" aria-label="File buildings">
          {entities.flatMap(
            /** Mirrors visible buildings and overflow markers for inspectable geometry and keyboard selection. */ function accessibleBuildings(
              entity,
            ) {
              return layoutFileBuildings(entity.sources ?? []).map(
                /** Renders the exact same source/height/layout used by Canvas. */ function buildingButton(
                  building,
                ) {
                  return (
                    <li
                      key={`${entity.id}:${building.kind === "file" ? building.source.sourceId : "overflow"}`}
                    >
                      <button
                        type="button"
                        data-entity-id={entity.id}
                        data-source-id={
                          building.kind === "file"
                            ? building.source.sourceId
                            : ""
                        }
                        data-building-height={building.height ?? ""}
                        data-building-x={building.position.x}
                        data-building-y={building.position.y}
                        data-building-overflow={
                          building.kind === "overflow" ? building.count : ""
                        }
                        onClick={selectAccessibleBuilding}
                      >
                        {building.kind === "file"
                          ? `${building.source.filename}, ${building.source.sizeBytes === null ? "size unavailable" : `${building.source.sizeBytes} bytes`}`
                          : `${building.count} grouped files, ${sourceSizeLabel(building.sources)}`}
                      </button>
                    </li>
                  );
                },
              );
            },
          )}
        </ul>
        <div
          className="worldview-controls"
          role="group"
          aria-label="WorldView camera"
        >
          <button
            type="button"
            onClick={zoomOut}
            disabled={canvasError || zoom <= MIN_ZOOM}
            aria-label="Zoom out"
          >
            −
          </button>
          <output aria-label="Zoom percentage">
            {Math.round(zoom * 100)}%
          </output>
          <button
            type="button"
            onClick={zoomIn}
            disabled={canvasError || zoom >= MAX_ZOOM}
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            onClick={resetView}
            disabled={canvasError}
            className="worldview-reset"
            title="Reset camera to origin at 100%"
          >
            Reset view
          </button>
        </div>
        {canvasError && (
          <p className="worldview-error" role="alert">
            WorldView requires Canvas 2D support. Restart the app to try again.
          </p>
        )}
        {addingEntity && (
          <EntityDialog
            key={editingEntity?.id ?? "new"}
            entity={editingEntity ?? undefined}
            onSave={entitySaveWorldView}
            onClose={closeEntityDialog}
          />
        )}
        {connectorEndpoints && (
          <ConnectorDialog
            key={editingConnector?.id ?? "new-connection"}
            endpoints={connectorEndpoints}
            connector={editingConnector ?? undefined}
            sourceName={
              entities.find(
                (entity) => entity.id === connectorEndpoints.sourceEntityId,
              )?.name ?? "Missing entity"
            }
            targetName={
              entities.find(
                (entity) => entity.id === connectorEndpoints.targetEntityId,
              )?.name ?? "Missing entity"
            }
            onSave={saveConnector}
            onClose={closeConnectorDialog}
          />
        )}
        {assigningEntity && vaultPath && (
          <AssignFilesDialog
            entity={assigningEntity}
            vaultPath={vaultPath}
            onClose={closeAssignment}
          />
        )}
        {hoverInfo && (
          <div
            className="worldview-building-tooltip"
            role="tooltip"
            style={{
              left: Math.max(
                8,
                Math.min(
                  hoverInfo.x + 14,
                  (canvasRef.current?.clientWidth ?? 300) - 250,
                ),
              ),
              top: Math.max(
                8,
                Math.min(
                  hoverInfo.y + 12,
                  (canvasRef.current?.clientHeight ?? 200) - 80,
                ),
              ),
            }}
          >
            <strong>{hoverInfo.filename}</strong>
            <span>{hoverInfo.detail}</span>
          </div>
        )}
        {iconError && (
          <p className="worldview-icon-error" role="alert">
            {iconError}
          </p>
        )}
        {confirmation}
      </div>
      {deletionPreview && (
        <EntityDeleteDialog
          preview={deletionPreview}
          typedName={deletionName}
          pending={deletionInProgress}
          onNameChange={setDeletionName}
          onCancel={() => {
            setDeletionPreview(null);
            setDeletionName("");
          }}
          onConfirm={() => void confirmEntityDeletion()}
        />
      )}
      {cardEntity && (
        <KnowledgeCard
          key={cardEntity.id}
          entity={cardEntity}
          vaultPath={vaultPath}
          disabled={controlsDisabled}
          onBack={backToWorldView}
        />
      )}
      {identityEntity && vaultPath && (
        <BackendIdentityWindow
          key={`${vaultPath}:${identityEntity.id}`}
          entity={identityEntity}
          vaultPath={vaultPath}
          onClose={closeBackendIdentity}
        />
      )}
      <div
        className={`worldview-save-status${cardEntity ? " knowledge-card-save-status" : ""}`}
        aria-live="polite"
      >
        {persistence.loading
          ? "Loading WorldView…"
          : persistence.pending
            ? "Saving WorldView…"
            : ""}
        {persistence.error && (
          <p role="alert">
            Changes not saved: {persistence.error}{" "}
            <button type="button" onClick={retryPersistence}>
              Retry
            </button>
          </p>
        )}
        {operationError && <p role="alert">{operationError}</p>}
        {!!persistence.issues.length && (
          <details>
            <summary>
              {persistence.issues.length} entity index(es) need review
            </summary>
            {persistence.issues.map(
              /** Reports damaged indexes without discarding other entities or overwriting files. */ function renderIndexIssue(
                issue,
              ) {
                return (
                  <p key={issue.index}>
                    {issue.index}: {issue.message}
                  </p>
                );
              },
            )}
          </details>
        )}
      </div>
    </section>
  );
}
