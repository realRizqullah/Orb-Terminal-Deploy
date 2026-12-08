# WorldView desktop IPC

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-worldview.md>)

Routes validated desktop WorldView operations to their owners.

Owns: electron/core/ipc/worldview-ipc.cjs and its tests. This ownership is editorial; source locations and import edges below are generated facts.

2 source files; 30 callable declarations; 0 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [registerWorldViewIpc](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-4d3beb816130bd4e>) | [electron/core/ipc/worldview-ipc.cjs:11](<../../../../electron/core/ipc/worldview-ipc.cjs#L11>) | FunctionDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Entity domain](<atlas-module-entity-domain.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:2](<../../../../electron/core/ipc/worldview-ipc.cjs#L2>).
- [Backend Identity](<atlas-module-identity.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:18](<../../../../electron/core/ipc/worldview-ipc.cjs#L18>).
- [Knowledge indexing and source access](<atlas-module-knowledge.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:3](<../../../../electron/core/ipc/worldview-ipc.cjs#L3>).
- [Vault and OCR](<atlas-module-vault.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:8](<../../../../electron/core/ipc/worldview-ipc.cjs#L8>).
- [WorldView domain aggregate](<atlas-module-worldview-domain.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:4](<../../../../electron/core/ipc/worldview-ipc.cjs#L4>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Electron composition and IPC security](<atlas-module-desktop.md>): 1 import sites; example [electron/main.cjs:30](<../../../../electron/main.cjs#L30>).

## Contracts

No TypeScript/Zod contract declaration indexed here. Function signatures and IPC contracts may still apply.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/core/ipc/worldview-ipc.cjs:1](<../../../../electron/core/ipc/worldview-ipc.cjs#L1>) | production | 26 |
| [electron/core/ipc/worldview-ipc.test.cjs:1](<../../../../electron/core/ipc/worldview-ipc.test.cjs#L1>) | test | 4 |
