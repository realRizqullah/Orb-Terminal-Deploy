import type { Point } from "../shared/coordinates";
import type { WorldConnector } from "../connector/connectors";
import type { EntityDraft, WorldViewEntity } from "../entity/entities";
import type {
  EntityDeletionPreview,
  WorldViewBridge,
  WorldViewState,
} from "../../../types/worldview";

// Render snapshots stay in memory; configured desktop sessions save each entity to its Markdown index.
const EMPTY_ENTITIES: readonly WorldViewEntity[] = [];
let entities = EMPTY_ENTITIES;
const EMPTY_CONNECTORS: readonly WorldConnector[] = [];
let connectors = EMPTY_CONNECTORS;

/** Returns stable relationship snapshots for the canvas and React, without port occupancy state. */
export function sessionGetConnectors(): readonly WorldConnector[] {
  return connectors;
}
/** Supplies a stable empty relationship snapshot during server rendering. */
export function serverGetConnectors(): readonly WorldConnector[] {
  return EMPTY_CONNECTORS;
}

/** Adds a confirmed relationship and queues a recoverable, identity-specific write after preceding entity writes. */
export function sessionAddConnector(connector: WorldConnector): void {
  const root = persistence.rootPath;
  if (!root || !persistence.ready || persistence.loading)
    throw new Error("WorldView is still loading.");
  if (
    connectors.some(
      /** Detects identity collisions without testing port occupancy. */ (
        item,
      ) => item.id === connector.id,
    )
  )
    throw new Error("Relationship identity already exists.");
  const bridge = worldViewRequireBridge();
  connectors = [...connectors, connector];
  publish(entities);
  /** Persists the immutable relationship after earlier entity writes complete. */
  queueWrite(
    root,
    `connector:${connector.id}`,
    async function saveRelationship() {
      await bridge.request("connector-create", { vaultPath: root, connector });
    },
  );
}

/** Saves an edited connection after earlier writes finish, publishing only persisted metadata. Stale/deleted connections and storage failures reject for the editor to display. */
export async function sessionUpdateConnector(
  previous: WorldConnector,
  connector: WorldConnector,
): Promise<void> {
  const root = persistence.rootPath;
  const version = generation;
  if (!root || !persistence.ready || persistence.loading)
    throw new Error("WorldView is still loading.");
  await sessionFlushWorldViewWrites();
  const current = connectors.find((item) => item.id === previous.id);
  if (
    persistence.rootPath !== root ||
    generation !== version ||
    JSON.stringify(current) !== JSON.stringify(previous)
  )
    throw new Error("Connection changed. Reopen its editor before saving.");
  const saved = await worldViewRequireBridge().request<WorldConnector>(
    "connector-update",
    {
      vaultPath: root,
      connector,
      previousConnector: previous,
    },
  );
  if (persistence.rootPath !== root || generation !== version) return;
  connectors = connectors.map(
    /** Replaces exactly the saved connection while retaining every other relationship. */
    (item) => (item.id === saved.id ? saved : item),
  );
  publish(entities);
}

/** Removes one confirmed relationship and queues its recoverable deletion, retaining all other connections. */
export function sessionRemoveConnector(id: string): void {
  const root = persistence.rootPath;
  if (!root || !persistence.ready)
    throw new Error("WorldView is still loading.");
  const bridge = worldViewRequireBridge();
  connectors = connectors.filter(
    /** Retains every relationship except the confirmed identity. */ (item) =>
      item.id !== id,
  );
  publish(entities);
  queueWrite(
    root,
    `connector:${id}`,
    /** Removes one saved relationship without changing either entity. */ async function deleteRelationship() {
      await bridge.request("connector-delete", { vaultPath: root, id });
    },
  );
}
const listeners = new Set<() => void>();
type PersistenceState = Readonly<{
  rootPath: string | null;
  loading: boolean;
  ready: boolean;
  pending: number;
  error: string;
  indexDirectory: string;
  issues: readonly { index: string; message: string }[];
}>;
let persistence: PersistenceState = {
  rootPath: null,
  loading: false,
  ready: false,
  pending: 0,
  error: "",
  indexDirectory: "",
  issues: [],
};
const SERVER_PERSISTENCE = persistence;
let generation = 0;
let tail: Promise<void> = Promise.resolve();
let loading: Promise<void> | null = null;
const failed = new Map<
  string,
  { root: string; key: string; operation: () => Promise<void> }
>();

/** Returns stable save/load status for React's external-store subscription. */
export function sessionGetWorldViewPersistence(): PersistenceState {
  return persistence;
}
/** Returns a stable SSR status without accessing the desktop bridge. */
export function serverGetWorldViewPersistence(): PersistenceState {
  return SERVER_PERSISTENCE;
}
/** Publishes loading/save status without changing source files or triggering another save. */
function setPersistence(next: Partial<PersistenceState>): void {
  persistence = { ...persistence, ...next };
  for (const listener of listeners) listener();
}

/** Requires the explicit WorldView desktop API; an outdated bridge is surfaced instead of pretending to save. */
export function worldViewRequireBridge(): WorldViewBridge {
  const bridge = window.orbistryDesktop?.worldview;
  if (!bridge?.request)
    throw new Error(
      "Restart the desktop app to enable saved WorldView metadata.",
    );
  return bridge;
}

/** Updates resolved source metadata while preserving any more recent local entity movement or edits. */
export function sessionReplaceEntitySources(saved: WorldViewEntity): void {
  const next: WorldViewEntity[] = [];
  for (const entity of entities)
    next.push(
      entity.id === saved.id
        ? { ...entity, sources: saved.sources, indexRef: saved.indexRef }
        : entity,
    );
  publish(next);
}

/** Queues a recoverable metadata write; failure remains visible until the latest operation for that entity succeeds. */
function queueWrite(
  root: string,
  key: string,
  operation: () => Promise<void>,
): void {
  const failureKey = `${root}\0${key}`;
  if (persistence.rootPath === root)
    setPersistence({ pending: persistence.pending + 1 });
  tail = tail.then(async function writeMetadata() {
    try {
      await operation();
      failed.delete(failureKey);
    } catch (error) {
      failed.set(failureKey, { root, key, operation });
      if (persistence.rootPath === root)
        setPersistence({
          error:
            error instanceof Error
              ? error.message
              : "WorldView changes could not be saved.",
        });
    } finally {
      if (persistence.rootPath === root) {
        let hasFailure = false;
        for (const item of failed.values())
          if (item.root === root) hasFailure = true;
        setPersistence({
          pending: Math.max(0, persistence.pending - 1),
          error: hasFailure ? persistence.error : "",
        });
      }
    }
  });
}

/** Schedules a snapshot save only after a real Universe session has been loaded. */
function persistEntity(entity: WorldViewEntity): void {
  const root = persistence.rootPath;
  if (!root || !persistence.ready) return;
  const bridge = worldViewRequireBridge();
  const snapshot = structuredClone(entity);
  queueWrite(root, entity.id, async function saveEntity() {
    const saved = await bridge.request<WorldViewEntity>("save", {
      vaultPath: root,
      entity: snapshot,
    });
    if (persistence.rootPath === root) sessionReplaceEntitySources(saved);
  });
}

/** Waits until queued writes finish; failed writes reject so assignment cannot silently outpace persistence. */
export async function sessionFlushWorldViewWrites(): Promise<void> {
  await tail;
  for (const item of failed.values())
    if (item.root === persistence.rootPath)
      throw new Error(
        persistence.error || "WorldView metadata has unsaved changes.",
      );
}

/** Loads entity indexes for the actual Universe root, preserving unsaved edits if a reload fails. */
export async function sessionLoadWorldView(root: string): Promise<void> {
  if (loading && persistence.rootPath === root) return loading;
  if (persistence.rootPath !== root) {
    generation += 1;
    persistence = { ...SERVER_PERSISTENCE, rootPath: root };
    connectors = EMPTY_CONNECTORS;
    publish(EMPTY_ENTITIES);
  }
  const version = generation;
  setPersistence({ loading: true, error: "" });

  /** Reconstructs saved entities and reports individual damaged index records for review. */
  const request = async function readWorld() {
    try {
      await sessionFlushWorldViewWrites();
      const value = await worldViewRequireBridge().request<WorldViewState>(
        "load",
        { vaultPath: root },
      );
      if (version !== generation) return;
      connectors = value.connectors ?? EMPTY_CONNECTORS;
      publish(value.entities);
      setPersistence({
        ready: true,
        indexDirectory: value.indexDirectory,
        issues: value.issues,
      });
    } catch (error) {
      if (version === generation)
        setPersistence({
          error:
            error instanceof Error
              ? error.message
              : "WorldView metadata could not be loaded.",
        });
    } finally {
      if (version === generation) {
        setPersistence({ loading: false });
        loading = null;
      }
    }
  };
  loading = request();
  return loading;
}

/** Retries failed writes for the current Universe, or reloads metadata after an initial load failure. */
export async function sessionRetryWorldViewWrites(): Promise<void> {
  const root = persistence.rootPath;
  if (!root) return;
  let retried = false;
  for (const item of [...failed.values()])
    if (item.root === root) {
      retried = true;
      queueWrite(root, item.key, item.operation);
    }
  if (retried) {
    await sessionFlushWorldViewWrites();
    if (!persistence.ready) await sessionLoadWorldView(root);
  } else await sessionLoadWorldView(root);
}

/** Returns the stable current render snapshot for React and the canvas renderer. */
export function sessionGetEntities(): readonly WorldViewEntity[] {
  return entities;
}

/** Returns an empty SSR snapshot; saved entities hydrate through the desktop metadata bridge. */
export function serverGetEntities(): readonly WorldViewEntity[] {
  return EMPTY_ENTITIES;
}

/** Subscribes to in-memory entity changes and returns a cleanup function; no I/O occurs. */
export function sessionSubscribeEntities(listener: () => void): () => void {
  listeners.add(listener);
  /** Releases this subscriber when its component unmounts. */
  return function unsubscribe() {
    listeners.delete(listener);
  };
}

/** Publishes an immutable session snapshot to all mounted WorldView consumers. */
function publish(next: readonly WorldViewEntity[]): void {
  entities = next;
  for (const listener of listeners) listener();
}

/** Adds one confirmed entity and queues its index save; duplicate IDs throw before mutation. */
export function sessionAddEntity(entity: WorldViewEntity): void {
  for (const current of entities) {
    if (current.id === entity.id) throw new Error("Entity IDs must be unique.");
  }
  publish([...entities, entity]);
  persistEntity(entity);
}

/** Replaces and queues one entity's world position; missing IDs throw and disk failures surface in save status. */
export function sessionMoveEntity(id: string, position: Point): void {
  let found = false;
  const next: WorldViewEntity[] = [];
  for (const entity of entities) {
    if (entity.id === id) {
      found = true;
      next.push({ ...entity, position });
    } else next.push(entity);
  }
  if (!found) throw new Error("The entity to move no longer exists.");
  publish(next);
  for (const entity of next) if (entity.id === id) persistEntity(entity);
}

/** Replaces one entity's menu configuration and queues its existing recoverable metadata save. Missing IDs throw. */
export function sessionUpdateKnowledgeMenus(
  id: string,
  knowledgeMenus: NonNullable<WorldViewEntity["knowledgeMenus"]>,
): void {
  const entity = entities.find((item) => item.id === id);
  if (!entity) throw new Error("The entity no longer exists.");
  const updated = { ...entity, knowledgeMenus };
  publish(entities.map((item) => (item.id === id ? updated : item)));
  persistEntity(updated);
}

/** Replaces confirmed metadata/appearance and queues its save while preserving position, sources, and ID. */
export function sessionUpdateEntity(id: string, draft: EntityDraft): void {
  let found = false;
  const next: WorldViewEntity[] = [];
  for (const entity of entities) {
    if (entity.id === id) {
      found = true;
      next.push({
        ...entity,
        ...draft,
        id: entity.id,
        position: entity.position,
      });
    } else next.push(entity);
  }
  if (!found) throw new Error("The entity to edit no longer exists.");
  publish(next);
  for (const entity of next) if (entity.id === id) persistEntity(entity);
}

/** Reads an authorized impact plan after all pending WorldView writes have settled. */
export async function sessionPreviewEntityDeletion(
  id: string,
): Promise<EntityDeletionPreview | null> {
  if (!entities.some((entity) => entity.id === id)) return null;
  const root = persistence.rootPath;
  const version = generation;
  if (!root || !persistence.ready || persistence.loading)
    throw new Error("WorldView is still loading.");
  const bridge = worldViewRequireBridge();
  await sessionFlushWorldViewWrites();
  if (persistence.rootPath !== root || generation !== version)
    throw new Error(
      "Universe changed. Reopen WorldView before previewing deletion.",
    );
  return bridge.request<EntityDeletionPreview>("delete-preview", {
    vaultPath: root,
    id,
  });
}

/**
 * Deletes the Entity through the backend before removing its local snapshot.
 * Returns false for an already-removed ID; backend failures leave local state intact.
 */
export async function sessionRemoveEntity(
  id: string,
  typedName: string,
  fingerprint: string,
): Promise<boolean> {
  const entity = entities.find((item) => item.id === id);
  if (!entity) return false;
  if (entity.name !== typedName)
    throw new Error("Entity changed. Reopen its deletion preview.");
  const root = persistence.rootPath;
  const version = generation;
  if (!root || !persistence.ready || persistence.loading)
    throw new Error("WorldView is still loading.");
  const bridge = worldViewRequireBridge();
  await sessionFlushWorldViewWrites();
  if (persistence.rootPath !== root || generation !== version)
    throw new Error("Universe changed. Reopen WorldView before deleting.");
  await bridge.request("delete", {
    vaultPath: root,
    id,
    typedName,
    fingerprint,
  });
  if (persistence.rootPath !== root || generation !== version) return true;
  entities = entities.filter((entity) => entity.id !== id);
  connectors = connectors.filter(
    (connector) =>
      connector.sourceEntityId !== id && connector.targetEntityId !== id,
  );
  publish(entities);
  return true;
}
