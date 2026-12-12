import type { WorldViewEntity } from "../features/worldview/entity/entities";
import type { WorldConnector } from "../features/worldview/connector/connectors";

export type WorldViewSource = Readonly<{
  sourceId: string;
  sourceRef: string;
  filename: string;
  extension: string;
  origin: "universe";
  sizeBytes: number | null;
  recordedSizeBytes: number | null;
  status: "available" | "missing" | "unavailable";
  message?: string;
}>;
export type WorldViewState = Readonly<{
  rootPath: string;
  indexDirectory: string;
  entities: WorldViewEntity[];
  connectors?: WorldConnector[];
  issues: { index: string; message: string }[];
}>;
export type EntityDeletionPreview = Readonly<{
  entityId: string;
  entityName: string;
  connections: readonly Readonly<{ id: string; name: string }>[];
  sources: readonly Readonly<{ sourceId: string; filename: string }>[];
  knowledgeIndex: Readonly<{ exists: boolean; menuCount: number }>;
  identity: Readonly<{
    snapshotCount: number;
    chunkCount: number;
    lastAttemptExists: boolean;
    hasIdentityRecords: boolean;
  }>;
  agentAssignmentCount: number;
  fingerprint: string;
}>;
export type UniverseEntry = Readonly<{
  kind: "file" | "folder";
  name: string;
  relativePath: string;
  extension?: string;
  sizeBytes?: number | null;
}>;
export type UniverseListing = Readonly<{
  rootPath: string;
  directory: string;
  query: string;
  entries: UniverseEntry[];
  issues: { relativePath: string; message: string }[];
}>;
export type WorldViewOperation =
  | "knowledge-note"
  | "connector-create"
  | "connector-update"
  | "connector-delete"
  | "knowledge-load"
  | "identity-status"
  | "identity-generate"
  | "identity-chunks"
  | "identity-capabilities"
  | "identity-copy"
  | "knowledge-draft"
  | "knowledge-validate"
  | "knowledge-apply"
  | "knowledge-preview"
  | "knowledge-reveal"
  | "load"
  | "save"
  | "delete-preview"
  | "delete"
  | "list"
  | "assign"
  | "unassign"
  | "reveal";
export type WorldViewRequest = {
  vaultPath: string;
  entity?: WorldViewEntity;
  connector?: WorldConnector;
  previousConnector?: WorldConnector;
  id?: string;
  typedName?: string;
  fingerprint?: string;
  directory?: string;
  query?: string;
  version?: string;
  offset?: number;
  limit?: number;
  section?: "identity" | "knowledge" | "capabilities" | "log";
  sourceRefs?: string[];
  sourceId?: string;
  sourceRef?: string;
  draft?: string;
  revision?: string | null;
  carouselId?: string;
  note?: string;
};

export type IndexedKnowledgeMenu = Readonly<{
  id: string;
  title: string;
  sourceIds: readonly string[];
  line: number;
  carousels?: readonly KnowledgeCarousel[];
}>;
export type KnowledgeCarousel = Readonly<{
  id: string;
  name: string;
  sourceIds: readonly string[];
  view: "carousel" | "timeline";
  line: number;
  observations?: readonly CarouselObservation[];
}>;
export type CarouselObservation = Readonly<{
  sourceId: string;
  observedAt?: string;
  location?: string;
  caption?: string;
  notes?: string;
}>;
export type IndexValidation = Readonly<{
  menus: readonly IndexedKnowledgeMenu[];
  errors: readonly { line: number; message: string }[];
}>;
export type KnowledgeIndexState = Readonly<{
  sourceNotes?: readonly { sourceId: string; text: string }[];
  draft: string;
  applied: string | null;
  menus: readonly IndexedKnowledgeMenu[];
  revision: string | null;
}>;
export type KnowledgeIndexSave = KnowledgeIndexState &
  Readonly<{ saved: boolean; validation?: IndexValidation }>;
type PreviewMetadata = Readonly<{
  name: string;
  relativePath: string;
  extension: string;
  size: number;
}>;
export type KnowledgeSourcePreview = PreviewMetadata &
  (
    | Readonly<{ kind: "text"; content: string }>
    | Readonly<{ kind: "pdf"; data: Uint8Array }>
    | Readonly<{ kind: "image"; dataUrl: string }>
    | Readonly<{ kind: "unsupported" }>
  );
export type WorldViewBridge = {
  request: <T = unknown>(
    operation: WorldViewOperation,
    input: WorldViewRequest,
  ) => Promise<T>;
};
