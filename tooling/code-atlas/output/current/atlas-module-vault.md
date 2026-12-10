# Vault and OCR

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-vault.md>)

Owns controlled file access, Vault settings and OCR adapters.

Owns: Vault/OCR services under electron/. This ownership is editorial; source locations and import edges below are generated facts.

7 source files; 124 callable declarations; 1 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [MAX_PDF_BYTES](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-7b2997f8494a4b9a>) | [electron/domains/universe/vault-service.cjs:31](<../../../../electron/domains/universe/vault-service.cjs#L31>) | VariableDeclaration |
| [getVaultSnapshot](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-108d35b60af2001f>) | [electron/domains/universe/vault-service.cjs:40](<../../../../electron/domains/universe/vault-service.cjs#L40>) | FunctionDeclaration |
| [readIndexedPdfText](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-e3d3602f35b64c0f>) | [electron/domains/universe/vault-service.cjs:50](<../../../../electron/domains/universe/vault-service.cjs#L50>) | FunctionDeclaration |
| [scanVault](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-cf145a94a10a8040>) | [electron/domains/universe/vault-service.cjs:417](<../../../../electron/domains/universe/vault-service.cjs#L417>) | FunctionDeclaration |
| [resolveVaultFile](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-88f97d6fa9799026>) | [electron/domains/universe/vault-service.cjs:497](<../../../../electron/domains/universe/vault-service.cjs#L497>) | FunctionDeclaration |
| [readVaultFile](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-c97db00534a5762f>) | [electron/domains/universe/vault-service.cjs:526](<../../../../electron/domains/universe/vault-service.cjs#L526>) | FunctionDeclaration |
| [saveMarkdownFile](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-31fb9a957a3260b7>) | [electron/domains/universe/vault-service.cjs:586](<../../../../electron/domains/universe/vault-service.cjs#L586>) | FunctionDeclaration |
| [readPdfFile](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-3d2b64cc017b8ad0>) | [electron/domains/universe/vault-service.cjs:660](<../../../../electron/domains/universe/vault-service.cjs#L660>) | FunctionDeclaration |
| [searchPdfText](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-28810e6c14003a95>) | [electron/domains/universe/vault-service.cjs:705](<../../../../electron/domains/universe/vault-service.cjs#L705>) | FunctionDeclaration |
| [getIndexedPdfText](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-4abd8518058285a7>) | [electron/domains/universe/vault-service.cjs:730](<../../../../electron/domains/universe/vault-service.cjs#L730>) | FunctionDeclaration |
| [statVaultSource](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-e9b65426bbd592c2>) | [electron/domains/universe/vault-service.cjs:737](<../../../../electron/domains/universe/vault-service.cjs#L737>) | FunctionDeclaration |
| [listVaultMetadata](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-85781130a3c51280>) | [electron/domains/universe/vault-service.cjs:794](<../../../../electron/domains/universe/vault-service.cjs#L794>) | FunctionDeclaration |
| [readVaultPreview](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-b88ac2fefff76362>) | [electron/domains/universe/vault-service.cjs:875](<../../../../electron/domains/universe/vault-service.cjs#L875>) | FunctionDeclaration |
| [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) | [electron/domains/universe/vault-settings.cjs:147](<../../../../electron/domains/universe/vault-settings.cjs#L147>) | FunctionDeclaration |
| [saveVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e067e8561c58617c>) | [electron/domains/universe/vault-settings.cjs:182](<../../../../electron/domains/universe/vault-settings.cjs#L182>) | FunctionDeclaration |
| [recognizeFile](<atlas-symbol-file-electron--local-ocr.cjs.md#s-be136e28f61960a0>) | [electron/local-ocr.cjs:5](<../../../../electron/local-ocr.cjs#L5>) | FunctionDeclaration |
| [&lt;script&gt;](<atlas-symbol-file-electron--windows-ocr.ps1.md#s-343fc673016ab91c>) | [electron/windows-ocr.ps1:1](<../../../../electron/windows-ocr.ps1#L1>) | PowerShellScript |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Shared deterministic infrastructure](<atlas-module-shared.md>): 4 import sites; example [electron/domains/universe/vault-service.cjs:20](<../../../../electron/domains/universe/vault-service.cjs#L20>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Retained AI runtime](<atlas-module-ai-runtime.md>): 1 import sites; example [electron/ai/research-knowledge.cjs:15](<../../../../electron/ai/research-knowledge.cjs#L15>).
- [Electron composition and IPC security](<atlas-module-desktop.md>): 2 import sites; example [electron/main.cjs:17](<../../../../electron/main.cjs#L17>).
- [Entity domain](<atlas-module-entity-domain.md>): 1 import sites; example [electron/domains/entity/worldview-store.cjs:11](<../../../../electron/domains/entity/worldview-store.cjs#L11>).
- [Backend Identity](<atlas-module-identity.md>): 1 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:13](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L13>).
- [Knowledge indexing and source access](<atlas-module-knowledge.md>): 1 import sites; example [electron/domains/entity/knowledge/knowledge-store.cjs:8](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L8>).
- [WorldView desktop IPC](<atlas-module-worldview.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:8](<../../../../electron/core/ipc/worldview-ipc.cjs#L8>).

## Contracts

- [schema](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-50ae96324fff83c2>) — zod-syntax-candidate; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/document-ocr.test.cjs:1](<../../../../electron/document-ocr.test.cjs#L1>) | test | 2 |
| [electron/domains/universe/vault-service.cjs:1](<../../../../electron/domains/universe/vault-service.cjs#L1>) | production | 53 |
| [electron/domains/universe/vault-service.test.cjs:1](<../../../../electron/domains/universe/vault-service.test.cjs#L1>) | test | 38 |
| [electron/domains/universe/vault-settings.cjs:1](<../../../../electron/domains/universe/vault-settings.cjs#L1>) | production | 18 |
| [electron/domains/universe/vault-settings.test.cjs:1](<../../../../electron/domains/universe/vault-settings.test.cjs#L1>) | test | 7 |
| [electron/local-ocr.cjs:1](<../../../../electron/local-ocr.cjs#L1>) | production | 5 |
| [electron/windows-ocr.ps1:1](<../../../../electron/windows-ocr.ps1#L1>) | production | 3 |
