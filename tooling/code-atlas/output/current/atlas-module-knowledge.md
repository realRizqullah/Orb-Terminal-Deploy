# Knowledge indexing and source access

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-knowledge.md>)

Parses applied index declarations and resolves authorized source references and editor state.

Owns: electron/domains/entity/knowledge/. This ownership is editorial; source locations and import edges below are generated facts.

4 source files; 46 callable declarations; 0 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>) | [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:3](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L3>) | FunctionDeclaration |
| [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) | [electron/domains/entity/knowledge/knowledge-source-access.cjs:25](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L25>) | FunctionDeclaration |
| [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>) | [electron/domains/entity/knowledge/knowledge-source-access.cjs:83](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L83>) | FunctionDeclaration |
| [deleteKnowledgeRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-0a28ef825405353a>) | [electron/domains/entity/knowledge/knowledge-source-access.cjs:106](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L106>) | FunctionDeclaration |
| [readKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-6610b00b030f86a1>) | [electron/domains/entity/knowledge/knowledge-store.cjs:31](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L31>) | FunctionDeclaration |
| [validateKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-833f84ff395cb858>) | [electron/domains/entity/knowledge/knowledge-store.cjs:37](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L37>) | FunctionDeclaration |
| [saveKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-f4860bd4ffb7b4c8>) | [electron/domains/entity/knowledge/knowledge-store.cjs:71](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L71>) | FunctionDeclaration |
| [deleteKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-0e31be6fecf30362>) | [electron/domains/entity/knowledge/knowledge-store.cjs:109](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L109>) | FunctionDeclaration |
| [resolveKnowledgeCarousel](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-2717eaf1f262776b>) | [electron/domains/entity/knowledge/knowledge-store.cjs:117](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L117>) | FunctionDeclaration |
| [previewKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-63747c30d4a6d53d>) | [electron/domains/entity/knowledge/knowledge-store.cjs:129](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L129>) | FunctionDeclaration |
| [saveKnowledgeNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-f833b60afe9d4cc0>) | [electron/domains/entity/knowledge/knowledge-store.cjs:140](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L140>) | FunctionDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Entity domain](<atlas-module-entity-domain.md>): 2 import sites; example [electron/domains/entity/knowledge/knowledge-source-access.cjs:7](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L7>).
- [Shared deterministic infrastructure](<atlas-module-shared.md>): 3 import sites; example [electron/domains/entity/knowledge/knowledge-source-access.cjs:5](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L5>).
- [Vault and OCR](<atlas-module-vault.md>): 1 import sites; example [electron/domains/entity/knowledge/knowledge-store.cjs:8](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L8>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Backend Identity](<atlas-module-identity.md>): 1 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:11](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L11>).
- [WorldView domain aggregate](<atlas-module-worldview-domain.md>): 1 import sites; example [electron/domains/worldview/services/WorldViewService.cjs:11](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L11>).
- [WorldView desktop IPC](<atlas-module-worldview.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:3](<../../../../electron/core/ipc/worldview-ipc.cjs#L3>).

## Contracts

No TypeScript/Zod contract declaration indexed here. Function signatures and IPC contracts may still apply.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:1](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L1>) | production | 4 |
| [electron/domains/entity/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L1>) | production | 7 |
| [electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>) | production | 17 |
| [electron/domains/entity/knowledge/knowledge-store.test.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L1>) | test | 18 |
