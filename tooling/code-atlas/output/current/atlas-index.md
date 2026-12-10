# Orbistry Code Atlas v1

A generated map of the existing implementation for architecture review and task delegation. Start with the architecture routes, choose an owning module, then follow a symbol to its implementation, contracts, callers, callees and associated tests.

- [Architecture map, execution routes, findings and cleanup priorities](<atlas-repository-map.md>)
- [Contract index](<atlas-contracts.md>) and [Electron IPC entry points](<atlas-ipc-contracts.md>)
- [Module dependency graph](<atlas-dependency-graph.svg>) (row imports column)
- [Function call graph excerpt](<atlas-call-graph.svg>) and [complete call-site graph](<atlas-call-graph.json>)
- [Machine-readable symbol, source, import and unresolved-call index](<atlas-symbol-index.json>)
- [Data format, generator components and maintenance guide](<atlas-format.md>)

## Regenerate and check

```sh
npm run atlas:generate
npm run atlas:check
npm run test:atlas
```

Requires the existing development install (Node, TypeScript and ripgrep on PATH), plus the native PowerShell parser: Windows PowerShell on Windows, or pwsh on other systems. No additional npm dependencies or application runtime processes are introduced. The development generator starts a parser process for PowerShell text only. Run from the repository root. Generation writes only owned tooling/code-atlas/output/current artifacts. Check mode regenerates in memory, compares exact bytes, validates generated Markdown/SVG links and source-line anchors, and fails for stale, missing or unexpected artifacts. It does not modify files.

Output order, IDs, LF encoding and graph layout are deterministic for the same source bytes, inventory and installed TypeScript version. There are no wall-clock timestamps or absolute machine paths. Source location IDs change when declarations move; they are navigation IDs, not persistent application identities. Generated content indexes the current working tree, including uncommitted sources.

## Discovery scope

379 inventoried repository files; 308 analyzed source files (2 PowerShell, remainder JavaScript/TypeScript); 5264 symbols including file scopes; 4625 callable declarations; 241 TypeScript/Zod contract declarations; 640 compiler-observed/literal-bridge exports.

4493 statically resolved call sites; 19410 unresolved/external call sites; 1341 import/re-export/require sites; 115 IPC observations. 3940 callable declarations have no purpose JSDoc. These are discovery counts, not code-quality scores or coverage measurements.

Discovery uses rg --files --hidden with repository ignore rules plus explicit exclusions for dependencies, generated output, Atlas output, temporary files, credentials, application state and Universe data. TypeScript AST analysis covers JS, JSX, CJS, MJS, TS, TSX, CTS and MTS, including tests, scripts, declarations, examples and root configuration. Native PowerShell AST analysis adds the Windows OCR helper and parser-tool script without executing them. Other inventoried formats (CSS, Markdown, YAML, images and generic JSON) are listed but are not parsed as JS/TS. Ignored local files and third-party/vendor source are not repository implementation evidence.

AST parse diagnostics: 0. No indexed source syntax errors reported.

## Evidence and limitations

| Label | Meaning |
| --- | --- |
| static-declaration | Local checker resolves a call expression to an indexed implementation. A potential static edge, not proof it ran. |
| powershell-static-command | Native AST command name matches one local function declaration. PowerShell runtime shadowing/redefinition is not resolved. |
| annotation / typescript-declaration | Explicit source type syntax. Types do not replace runtime validators. |
| compiler-inferred | Approximate local inference without standard-library or third-party types; may be any/unknown or incomplete. |
| jsdoc / undocumented | Purpose copied from an existing documentation comment, or a visible documentation gap. |
| local-wrapper / literal-operation-table expansion | IPC name derived from a bound wrapper or literal table, not a function-call edge. |
| dynamic-unresolved / external-or-dynamic-dispatch | No unique local implementation established; includes injected methods, external libraries, callbacks and computed access. |
| signature-only-candidate | Compiler signature suggests a declaration, but no unique bound implementation is established. Candidate retained outside the verified graph. |
| static-call-site / file-import-only | A test/harness association; execution and coverage are not proven. |
| Editorial ownership / reviewed route | Human-readable interpretation backed by linked source, kept separate from AST facts. |

Anonymous functions, object methods and nested closures have source-location labels and lexical owners. Passing a callback is not recorded as invoking it. Declaration-only methods and function types are indexed as contracts, not executed implementations. Re-exports resolve through compiler declarations and explicit literal CommonJS bridges; dynamic export spreads/assignments may stay unresolved. Injected/defaulted function parameters, conditional/union callees and accessor-returned functions do not acquire a verified callee from signature inference alone. Interpolated imports, IPC, workers, dependency injection, runtime reassignment, reflection and provider behavior cannot be fully resolved statically. External symbol details are deliberately not loaded. Large JSON arrays use one record per line to limit generated size; symbol pages are split by source file for navigation.

The SVG call graph is a bounded excerpt: up to two distinct caller/callee pairs for reviewed assignment/Identity entry functions (preferring non-utility callees), followed by one cross-module pair per selected production module. Selection and tie-breaking are deterministic; the reviewed seed list is in tooling/code-atlas/src/renderers/atlas-render-graphs.cjs. It does not imply exhaustive execution paths. Every resolved site, including same-module, test and tool calls, is preserved in atlas-call-graph.json and the symbol detail pages. The dependency SVG includes literal runtime production imports (including lazy imports), excludes type/test/tool imports and shows no permission relationship.

The generator checks syntax and documentation links. It does not replace application tests, runtime authorization review, live provider verification or performance measurement. No runtime performance improvement is claimed.

## Modules

| Module | Responsibility | Navigation |
| --- | --- | --- |
| [Entity domain](<atlas-module-entity-domain.md>) | Owns stable Entity keys, metadata, logical ports and recorded Vault references. Adapts shared Markdown persistence. | [Symbols](<atlas-symbol-entity-domain.md>) |
| [WorldView domain aggregate](<atlas-module-worldview-domain.md>) | Owns membership, placement and connection invariants; coordinates authorized compatible persistence with Entity storage. | [Symbols](<atlas-symbol-worldview-domain.md>) |
| [Connection relationships](<atlas-module-connection.md>) | Owns relationship identity, endpoint semantics, metadata persistence and direct relationship queries. | [Symbols](<atlas-symbol-connection.md>) |
| [Application workflows](<atlas-module-application.md>) | Coordinates operations across domain ports without owning domain persistence or authorization policy. | [Symbols](<atlas-symbol-application.md>) |
| [Entity UI](<atlas-module-portal-entities.md>) | Edits Entity metadata, source assignments and navigation; excludes its Knowledge and Assigned Agent subfeatures. | [Symbols](<atlas-symbol-portal-entities.md>) |
| [Portal shell](<atlas-module-portal-shell.md>) | Composes the static React application, navigation, dialogs and workspace surfaces. | [Symbols](<atlas-symbol-portal-shell.md>) |
| [WorldView (Portal)](<atlas-module-portal-worldview.md>) | Presents Entities, relationships and WorldView navigation. | [Symbols](<atlas-symbol-portal-worldview.md>) |
| [Agent workspace and construction (Portal)](<atlas-module-portal-agents.md>) | Presents assigned-agent conversations, assignment controls and retained agent construction. | [Symbols](<atlas-symbol-portal-agents.md>) |
| [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) | Presents Entity indexes, source readers and Knowledge Card data views. | [Symbols](<atlas-symbol-portal-knowledge.md>) |
| [Conversation presentation](<atlas-module-portal-chat.md>) | Owns conversation rendering, bridge connection, state hooks and history controls. | [Symbols](<atlas-symbol-portal-chat.md>) |
| [Model settings](<atlas-module-portal-settings.md>) | Presents shared provider settings and model selection. | [Symbols](<atlas-symbol-portal-settings.md>) |
| [Document workspace](<atlas-module-portal-documents.md>) | Presents Vault documents, PDF navigation and the knowledge sidebar. | [Symbols](<atlas-symbol-portal-documents.md>) |
| [Electron composition and IPC security](<atlas-module-desktop.md>) | Composes backend services, creates isolated windows and exposes the narrow desktop bridge. | [Symbols](<atlas-symbol-desktop.md>) |
| [WorldView desktop IPC](<atlas-module-worldview.md>) | Routes validated desktop WorldView operations to their owners. | [Symbols](<atlas-symbol-worldview.md>) |
| [Vault and OCR](<atlas-module-vault.md>) | Owns controlled file access, Vault settings and OCR adapters. | [Symbols](<atlas-symbol-vault.md>) |
| [Knowledge indexing and source access](<atlas-module-knowledge.md>) | Parses applied index declarations and resolves authorized source references and editor state. | [Symbols](<atlas-symbol-knowledge.md>) |
| [Connectors](<atlas-module-connectors.md>) | Persists explicit relationship metadata; relationships do not grant endpoint permissions. | [Symbols](<atlas-symbol-connectors.md>) |
| [Backend Identity](<atlas-module-identity.md>) | Compiles versioned Entity identity and knowledge snapshots with scoped retrieval. | [Symbols](<atlas-symbol-identity.md>) |
| [Assigned Agents and jurisdiction](<atlas-module-agents.md>) | Owns Entity assignment, construction, scoped consultation, proposals and authorized execution integration. | [Symbols](<atlas-symbol-agents.md>) |
| [Model-provider adapters](<atlas-module-providers.md>) | Isolates optional inference transports from deterministic application services. | [Symbols](<atlas-symbol-providers.md>) |
| [Retained AI runtime](<atlas-module-ai-runtime.md>) | Owns optional model configuration, context, conversation stores and legacy/experimental runtime modules. Presence does not imply active composition. | [Symbols](<atlas-symbol-ai-runtime.md>) |
| [Shared deterministic infrastructure](<atlas-module-shared.md>) | Owns neutral persistence, validation, errors and context arithmetic with compatibility exports retained elsewhere. | [Symbols](<atlas-symbol-shared.md>) |
| [Cross-boundary TypeScript contracts](<atlas-module-contracts.md>) | Declares renderer/backend DTOs and public types; declarations do not implement authorization. | [Symbols](<atlas-symbol-contracts.md>) |
| [Development and acceptance tooling](<atlas-module-tooling.md>) | Owns CLI commands, package/build tooling, architecture checks, Atlas generation and acceptance harnesses. | [Symbols](<atlas-symbol-tooling.md>) |
| [Code examples](<atlas-module-examples.md>) | Provides small examples for repository features. | [Symbols](<atlas-symbol-examples.md>) |
| [Repository configuration](<atlas-module-configuration.md>) | Declares application build, styling and compiler integration settings. | [Symbols](<atlas-symbol-configuration.md>) |

## External package declarations

Versions below are package.json declarations, not an installed-version or vulnerability audit.

| Package | Declared version | Scope |
| --- | --- | --- |
| @napi-rs/canvas | ^1.0.13 | dependencies |
| js-yaml | ^4.3.2 | dependencies |
| pdfjs-dist | ^6.2.108 | dependencies |
| sax | 1.6.1 | dependencies |
| zod | ^4.6.7 | dependencies |
| @tailwindcss/postcss | ^4.3.3 | devDependencies |
| @types/node | ^22.0.0 | devDependencies |
| @types/react | ^19.0.0 | devDependencies |
| @types/react-dom | ^19.0.0 | devDependencies |
| concurrently | ^10.0.6 | devDependencies |
| cross-env | ^7.0.3 | devDependencies |
| electron | 45.1.0 | devDependencies |
| electron-builder | ^26.18.0 | devDependencies |
| next | ^16.4.5 | devDependencies |
| playwright | ^1.63.0 | devDependencies |
| postcss | ^8.5.32 | devDependencies |
| prettier | ^3.9.6 | devDependencies |
| react | ^19.3.1 | devDependencies |
| react-dom | ^19.3.1 | devDependencies |
| tailwindcss | ^4.0.0 | devDependencies |
| typescript | ^5.0.0 | devDependencies |
| wait-on | ^9.5.1 | devDependencies |

Generator implementation: [compatibility CLI](<../../../../scripts/code-atlas.cjs>) and [canonical generation/check service](<../../src/cli/atlas-generate.cjs>). Engineering contract: [ORB-ARCH-001](<../../../../AGENTS.md>).

