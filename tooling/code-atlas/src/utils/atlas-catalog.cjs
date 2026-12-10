const path = require("node:path");

const LEGACY_OUTPUT_PREFIX = "noncode/docs/code-atlas/";
const OUTPUT_PREFIX = "tooling/code-atlas/output/current/";

/** Sorts generated identifiers by code-unit order, independent of host locale. */
function compare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

const NAMED_ARTIFACTS = new Map([
  ["README.md", "atlas-index.md"],
  ["generated-files.json", "atlas-manifest.json"],
  ["module-catalog.json", "atlas-module-catalog.json"],
  ["ipc-contracts.json", "atlas-ipc-contracts.json"],
  ["quality-report.json", "atlas-quality-report.json"],
  ["audit-report.md", "atlas-audit-report.md"],
  ["architecture-map.md", "atlas-repository-map.md"],
  ["contracts/electron-ipc.md", "atlas-ipc-contracts.md"],
  ["contracts/contract-index.json", "atlas-contract-index.json"],
  ["contracts/README.md", "atlas-contracts.md"],
  ["contracts/atlas-format.md", "atlas-format.md"],
  ["graphs/module-edges.json", "atlas-dependency-graph.json"],
  ["graphs/call-edges.json", "atlas-call-graph.json"],
  ["graphs/module-dependencies.svg", "atlas-dependency-graph.svg"],
  ["graphs/call-graph.svg", "atlas-call-graph.svg"],
  ["symbols/symbol-index.json", "atlas-symbol-index.json"],
]);

/** Maps legacy generator keys to collision-resistant, convention-compliant canonical artifact paths. */
function artifactPath(file) {
  if (!file.startsWith(LEGACY_OUTPUT_PREFIX)) return file;
  const relative = file.slice(LEGACY_OUTPUT_PREFIX.length);
  const named = NAMED_ARTIFACTS.get(relative);
  if (named) return OUTPUT_PREFIX + named;

  const extension = path.posix.extname(relative);
  const stem = relative.slice(0, -extension.length);
  let slug = stem.replaceAll("/", "--");
  let prefix = "atlas-";
  if (stem.startsWith("modules/")) {
    prefix = "atlas-module-";
    slug = stem.slice("modules/".length).replaceAll("/", "--");
  } else if (stem.startsWith("symbols/files/")) {
    prefix = "atlas-symbol-file-";
    slug = stem.slice("symbols/files/".length).replaceAll("/", "--");
  } else if (stem.startsWith("symbols/")) {
    prefix = "atlas-symbol-";
    slug = stem.slice("symbols/".length).replaceAll("/", "--");
  }
  return `${OUTPUT_PREFIX}${prefix}${slug}${extension}`;
}

// Editorial ownership describes today's implementation; it does not impose a new directory layout.
const MODULES = [
  [
    "entity-domain",
    "Entity domain",
    "Owns stable Entity keys, metadata, logical ports and recorded Vault references. Adapts shared Markdown persistence.",
    "electron/domains/entity/ (except the connector compatibility entry)",
  ],
  [
    "worldview-domain",
    "WorldView domain aggregate",
    "Owns membership, placement and connection invariants; coordinates authorized compatible persistence with Entity storage.",
    "electron/domains/worldview/",
  ],
  [
    "connection",
    "Connection relationships",
    "Owns relationship identity, endpoint semantics, metadata persistence and direct relationship queries.",
    "electron/domains/connection/",
  ],
  [
    "application",
    "Application workflows",
    "Coordinates operations across domain ports without owning domain persistence or authorization policy.",
    "electron/application/",
  ],
  [
    "portal-entities",
    "Entity UI",
    "Edits Entity metadata, source assignments and navigation; excludes its Knowledge and Assigned Agent subfeatures.",
    "features/worldview/entity/ excluding knowledge/ and agents/",
  ],
  [
    "portal-shell",
    "Portal shell",
    "Composes the static React application, navigation, dialogs and workspace surfaces.",
    "app/, components/ and features/dialogs/",
  ],
  [
    "portal-worldview",
    "WorldView (Portal)",
    "Presents Entities, relationships and WorldView navigation.",
    "features/worldview/ excluding features/worldview/entity/",
  ],
  [
    "portal-agents",
    "Agent workspace and construction (Portal)",
    "Presents assigned-agent conversations, assignment controls and retained agent construction.",
    "features/agents/ and features/worldview/entity/agents/",
  ],
  [
    "portal-knowledge",
    "Entity Knowledge Cards and readers",
    "Presents Entity indexes, source readers and Knowledge Card data views.",
    "features/worldview/entity/knowledge/",
  ],
  [
    "portal-chat",
    "Conversation presentation",
    "Owns conversation rendering, bridge connection, state hooks and history controls.",
    "features/chat/ and components/chat-panel.tsx",
  ],
  [
    "portal-settings",
    "Model settings",
    "Presents shared provider settings and model selection.",
    "features/model-settings/",
  ],
  [
    "portal-documents",
    "Document workspace",
    "Presents Vault documents, PDF navigation and the knowledge sidebar.",
    "features/workspace/",
  ],
  [
    "desktop",
    "Electron composition and IPC security",
    "Composes backend services, creates isolated windows and exposes the narrow desktop bridge.",
    "Electron entry, preload, security, launch and window modules",
  ],
  [
    "worldview",
    "WorldView desktop IPC",
    "Routes validated desktop WorldView operations to their owners.",
    "electron/core/ipc/worldview-ipc.cjs and its tests",
  ],
  [
    "vault",
    "Vault and OCR",
    "Owns controlled file access, Vault settings and OCR adapters.",
    "Vault/OCR services under electron/",
  ],
  [
    "knowledge",
    "Knowledge indexing and source access",
    "Parses applied index declarations and resolves authorized source references and editor state.",
    "electron/domains/entity/knowledge/",
  ],
  [
    "connectors",
    "Connectors",
    "Persists explicit relationship metadata; relationships do not grant endpoint permissions.",
    "electron/domains/entity/connector-store.cjs",
  ],
  [
    "identity",
    "Backend Identity",
    "Compiles versioned Entity identity and knowledge snapshots with scoped retrieval.",
    "electron/engines/backend-identity/ and electron/domains/entity/knowledge/backend-identity-service.cjs",
  ],
  [
    "agents",
    "Assigned Agents and jurisdiction",
    "Owns Entity assignment, construction, scoped consultation, proposals and authorized execution integration.",
    "Assignment/jurisdiction/construction modules under electron/ai/",
  ],
  [
    "providers",
    "Model-provider adapters",
    "Isolates optional inference transports from deterministic application services.",
    "electron/ai/providers/",
  ],
  [
    "ai-runtime",
    "Retained AI runtime",
    "Owns optional model configuration, context, conversation stores and legacy/experimental runtime modules. Presence does not imply active composition.",
    "Remaining electron/ai/ modules",
  ],
  [
    "shared",
    "Shared deterministic infrastructure",
    "Owns neutral persistence, validation, errors and context arithmetic with compatibility exports retained elsewhere.",
    "electron/shared/, electron/infrastructure/ and compatibility exports under electron/core/persistence/",
  ],
  [
    "contracts",
    "Cross-boundary TypeScript contracts",
    "Declares renderer/backend DTOs and public types; declarations do not implement authorization.",
    "types/",
  ],
  [
    "tooling",
    "Development and acceptance tooling",
    "Owns CLI commands, package/build tooling, architecture checks, Atlas generation and acceptance harnesses.",
    "scripts/",
  ],
  [
    "examples",
    "Code examples",
    "Provides small examples for repository features.",
    "examples/",
  ],
  [
    "configuration",
    "Repository configuration",
    "Declares application build, styling and compiler integration settings.",
    "Root configuration sources",
  ],
].map(([id, name, purpose, owns]) => ({ id, name, purpose, owns }));

/** Assigns one editorial owner using existing source paths; no source is moved or evaluated. */
function moduleFor(file) {
  if (file.startsWith("tooling/code-atlas/")) return "tooling";
  if (file.startsWith("electron/application/")) return "application";
  if (file.startsWith("electron/domains/connection/")) return "connection";
  if (file.startsWith("electron/infrastructure/")) return "shared";
  if (file.startsWith("electron/domains/worldview/")) return "worldview-domain";
  if (file.startsWith("features/workspace/")) return "portal-documents";
  if (file.startsWith("electron/core/persistence/")) return "shared";
  if (file.startsWith("electron/core/ipc/worldview-ipc.")) return "worldview";
  if (file.startsWith("electron/core/")) return "desktop";
  if (file.startsWith("electron/domains/entity/knowledge/backend-identity"))
    return "identity";
  if (file.startsWith("electron/domains/entity/knowledge/"))
    return "knowledge";
  if (file.startsWith("electron/domains/entity/connector-"))
    return "connectors";
  if (file.startsWith("electron/domains/entity/")) return "entity-domain";
  if (file.startsWith("electron/domains/universe/")) return "vault";
  if (file.startsWith("electron/ai/agents/")) return "agents";
  if (file.startsWith("tests/integration/")) return "tooling";
  if (file.startsWith("scripts/")) return "tooling";
  if (file.startsWith("examples/")) return "examples";
  if (file.startsWith("types/")) return "contracts";
  if (file.startsWith("features/worldview/entity/knowledge/"))
    return "portal-knowledge";
  if (file.startsWith("features/worldview/entity/agents/"))
    return "portal-agents";
  if (file.startsWith("features/worldview/entity/")) return "portal-entities";
  if (
    file.startsWith("features/worldview/") ||
    file === "features/worldview/worldview.tsx"
  )
    return "portal-worldview";
  if (file.startsWith("features/agents/")) return "portal-agents";
  if (file.startsWith("features/chat/") || file === "components/chat-panel.tsx")
    return "portal-chat";
  if (file.startsWith("features/model-settings/")) return "portal-settings";
  if (
    /^components\/(document-workspace|pdf-viewer|knowledge-sidebar)\./.test(
      file,
    )
  )
    return "portal-documents";
  if (/^(app|components|features)\//.test(file)) return "portal-shell";
  if (
    file.startsWith("electron/engines/backend-identity/") ||
    /^electron\/backend-identity/.test(file)
  )
    return "identity";
  if (file.startsWith("electron/shared/")) return "shared";
  if (file.startsWith("electron/ai/providers/")) return "providers";
  if (
    /^electron\/ai\/(entity-|assigned-chat|agent-(store|construction|policy)|gateway-profile)/.test(
      file,
    )
  )
    return "agents";
  if (file.startsWith("electron/ai/")) return "ai-runtime";
  if (/^electron\/worldview-/.test(file)) return "worldview";
  if (/^electron\/knowledge-/.test(file)) return "knowledge";
  if (/^electron\/connector-/.test(file)) return "connectors";
  if (/^electron\/(vault-|local-ocr|windows-ocr|document-ocr)/.test(file))
    return "vault";
  if (file.startsWith("electron/")) return "desktop";
  return "configuration";
}

/** Classifies evidence sources without equating test association with executable coverage. */
function roleFor(file) {
  if (/\.test\.[cm]?[jt]sx?$/.test(file)) return "test";
  if (file.startsWith("tooling/code-atlas/src/")) return "tooling";
  if (file.startsWith("scripts/")) return "tooling";
  if (/\.d\.[cm]?ts$/.test(file) || file.startsWith("types/"))
    return "declaration";
  if (file.startsWith("examples/")) return "example";
  if (/^(app|components|features|electron)\//.test(file)) return "production";
  return "configuration";
}

/** Normalizes generated paths so output is byte-identical across supported operating systems. */
function portable(file) {
  return file.split(path.sep).join("/");
}

module.exports = {
  LEGACY_OUTPUT_PREFIX,
  MODULES,
  OUTPUT_PREFIX,
  artifactPath,
  compare,
  moduleFor,
  roleFor,
  portable,
};
