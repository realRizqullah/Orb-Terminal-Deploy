# Shared deterministic infrastructure

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-shared.md>)

Owns neutral persistence, validation, errors and context arithmetic with compatibility exports retained elsewhere.

Owns: electron/shared/, electron/infrastructure/ and compatibility exports under electron/core/persistence/. This ownership is editorial; source locations and import edges below are generated facts.

10 source files; 19 callable declarations; 0 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [MEMORY_DIRECTORY](<atlas-symbol-file-electron--infrastructure--filesystem--vault-paths.cjs.md#s-207c016020e8bd32>) | [electron/infrastructure/filesystem/vault-paths.cjs:3](<../../../../electron/infrastructure/filesystem/vault-paths.cjs#L3>) | VariableDeclaration |
| [LEGACY_MEMORY_DIRECTORY](<atlas-symbol-file-electron--infrastructure--filesystem--vault-paths.cjs.md#s-ebfea1751060dd3f>) | [electron/infrastructure/filesystem/vault-paths.cjs:4](<../../../../electron/infrastructure/filesystem/vault-paths.cjs#L4>) | VariableDeclaration |
| [ENGINE_DIRECTORY](<atlas-symbol-file-electron--infrastructure--filesystem--vault-paths.cjs.md#s-6b668f200face8af>) | [electron/infrastructure/filesystem/vault-paths.cjs:5](<../../../../electron/infrastructure/filesystem/vault-paths.cjs#L5>) | VariableDeclaration |
| [memoryPath](<atlas-symbol-file-electron--infrastructure--filesystem--vault-paths.cjs.md#s-5fbee69fab58d235>) | [electron/infrastructure/filesystem/vault-paths.cjs:7](<../../../../electron/infrastructure/filesystem/vault-paths.cjs#L7>) | FunctionDeclaration |
| [serialQueue](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-1356bc7897b9f19e>) | [electron/infrastructure/persistence/json-store.cjs:8](<../../../../electron/infrastructure/persistence/json-store.cjs#L8>) | FunctionDeclaration |
| [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) | [electron/infrastructure/persistence/json-store.cjs:18](<../../../../electron/infrastructure/persistence/json-store.cjs#L18>) | FunctionDeclaration |
| [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) | [electron/infrastructure/persistence/json-store.cjs:28](<../../../../electron/infrastructure/persistence/json-store.cjs#L28>) | FunctionDeclaration |
| [readJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-ff8f80da3d9f62f7>) | [electron/infrastructure/persistence/json-store.cjs:42](<../../../../electron/infrastructure/persistence/json-store.cjs#L42>) | FunctionDeclaration |
| [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) | [electron/infrastructure/persistence/json-store.cjs:58](<../../../../electron/infrastructure/persistence/json-store.cjs#L58>) | FunctionDeclaration |
| [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) | [electron/infrastructure/persistence/json-store.cjs:87](<../../../../electron/infrastructure/persistence/json-store.cjs#L87>) | FunctionDeclaration |
| [LOCAL_CONTEXT_LIMIT](<atlas-symbol-file-electron--shared--context-limits.cjs.md#s-4f6deada1204a415>) | [electron/shared/context-limits.cjs:2](<../../../../electron/shared/context-limits.cjs#L2>) | VariableDeclaration |
| [REMOTE_CONTEXT_LIMIT](<atlas-symbol-file-electron--shared--context-limits.cjs.md#s-d369839b8326cc56>) | [electron/shared/context-limits.cjs:3](<../../../../electron/shared/context-limits.cjs#L3>) | VariableDeclaration |
| [contextLimit](<atlas-symbol-file-electron--shared--context-limits.cjs.md#s-cb06ea768ce0bca3>) | [electron/shared/context-limits.cjs:6](<../../../../electron/shared/context-limits.cjs#L6>) | FunctionDeclaration |
| [LOCAL_CONTEXT_LIMIT](<atlas-symbol-file-electron--shared--context-limits.d.cts.md#s-a02ccaa5cd094b22>) | [electron/shared/context-limits.d.cts:1](<../../../../electron/shared/context-limits.d.cts#L1>) | VariableDeclaration |
| [REMOTE_CONTEXT_LIMIT](<atlas-symbol-file-electron--shared--context-limits.d.cts.md#s-6fa0e037888af196>) | [electron/shared/context-limits.d.cts:2](<../../../../electron/shared/context-limits.d.cts#L2>) | VariableDeclaration |
| [contextLimit](<atlas-symbol-file-electron--shared--context-limits.d.cts.md#s-f923d2e178d9209d>) | [electron/shared/context-limits.d.cts:3](<../../../../electron/shared/context-limits.d.cts#L3>) | FunctionDeclaration |
| [WorldViewError](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-d9f0a840df753f26>) | [electron/shared/domain-invariants.cjs:2](<../../../../electron/shared/domain-invariants.cjs#L2>) | ClassDeclaration |
| [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) | [electron/shared/domain-invariants.cjs:12](<../../../../electron/shared/domain-invariants.cjs#L12>) | FunctionDeclaration |
| [MODEL_ERROR_CODES](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-262816768b83f7e9>) | [electron/shared/runtime-errors.cjs:2](<../../../../electron/shared/runtime-errors.cjs#L2>) | VariableDeclaration |
| [ModelRuntimeError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-b9a3b5e0a5b32162>) | [electron/shared/runtime-errors.cjs:36](<../../../../electron/shared/runtime-errors.cjs#L36>) | ClassDeclaration |
| [serializeModelError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-0a992a8fcd9686e4>) | [electron/shared/runtime-errors.cjs:47](<../../../../electron/shared/runtime-errors.cjs#L47>) | FunctionDeclaration |
| [estimateTokens](<atlas-symbol-file-electron--shared--token-budget.cjs.md#s-81eabfdb3a44d606>) | [electron/shared/token-budget.cjs:2](<../../../../electron/shared/token-budget.cjs#L2>) | ArrowFunction |
| [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) | [electron/shared/validation.cjs:4](<../../../../electron/shared/validation.cjs#L4>) | FunctionDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Assigned Agents and jurisdiction](<atlas-module-agents.md>): 1 import sites; example [electron/ai/agents/entity-agents.cjs:38](<../../../../electron/ai/agents/entity-agents.cjs#L38>).
- [Retained AI runtime](<atlas-module-ai-runtime.md>): 9 import sites; example [electron/ai/backend-reset.cjs:8](<../../../../electron/ai/backend-reset.cjs#L8>).
- [Connection relationships](<atlas-module-connection.md>): 4 import sites; example [electron/domains/connection/model/Connection.cjs:5](<../../../../electron/domains/connection/model/Connection.cjs#L5>).
- [Electron composition and IPC security](<atlas-module-desktop.md>): 1 import sites; example [electron/core/security/desktop-security.cjs:1](<../../../../electron/core/security/desktop-security.cjs#L1>).
- [Entity domain](<atlas-module-entity-domain.md>): 2 import sites; example [electron/domains/entity/worldview-store.cjs:9](<../../../../electron/domains/entity/worldview-store.cjs#L9>).
- [Backend Identity](<atlas-module-identity.md>): 3 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:5](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L5>).
- [Knowledge indexing and source access](<atlas-module-knowledge.md>): 3 import sites; example [electron/domains/entity/knowledge/knowledge-source-access.cjs:5](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L5>).
- [Model settings](<atlas-module-portal-settings.md>): 1 import sites; example [features/model-settings/model-settings.tsx:5](<../../../../features/model-settings/model-settings.tsx#L5>).
- [Vault and OCR](<atlas-module-vault.md>): 4 import sites; example [electron/domains/universe/vault-service.cjs:20](<../../../../electron/domains/universe/vault-service.cjs#L20>).
- [WorldView domain aggregate](<atlas-module-worldview-domain.md>): 1 import sites; example [electron/domains/worldview/contracts/worldview-errors.cjs:2](<../../../../electron/domains/worldview/contracts/worldview-errors.cjs#L2>).

## Contracts

No TypeScript/Zod contract declaration indexed here. Function signatures and IPC contracts may still apply.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/core/persistence/json-store.cjs:1](<../../../../electron/core/persistence/json-store.cjs#L1>) | production | 0 |
| [electron/core/persistence/vault-paths.cjs:1](<../../../../electron/core/persistence/vault-paths.cjs#L1>) | production | 0 |
| [electron/infrastructure/filesystem/vault-paths.cjs:1](<../../../../electron/infrastructure/filesystem/vault-paths.cjs#L1>) | production | 4 |
| [electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>) | production | 9 |
| [electron/shared/context-limits.cjs:1](<../../../../electron/shared/context-limits.cjs#L1>) | production | 3 |
| [electron/shared/context-limits.d.cts:1](<../../../../electron/shared/context-limits.d.cts#L1>) | declaration | 3 |
| [electron/shared/domain-invariants.cjs:1](<../../../../electron/shared/domain-invariants.cjs#L1>) | production | 3 |
| [electron/shared/runtime-errors.cjs:1](<../../../../electron/shared/runtime-errors.cjs#L1>) | production | 4 |
| [electron/shared/token-budget.cjs:1](<../../../../electron/shared/token-budget.cjs#L1>) | production | 2 |
| [electron/shared/validation.cjs:1](<../../../../electron/shared/validation.cjs#L1>) | production | 1 |
