# Electron composition and IPC security

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-desktop.md>)

Composes backend services, creates isolated windows and exposes the narrow desktop bridge.

Owns: Electron entry, preload, security, launch and window modules. This ownership is editorial; source locations and import edges below are generated facts.

7 source files; 128 callable declarations; 0 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [installChatWindowHandler](<atlas-symbol-file-electron--chat-window.cjs.md#s-25890abadb4d7465>) | [electron/chat-window.cjs:3](<../../../../electron/chat-window.cjs#L3>) | FunctionDeclaration |
| [sameDocument](<atlas-symbol-file-electron--core--security--desktop-security.cjs.md#s-9f333b962f1ebeaa>) | [electron/core/security/desktop-security.cjs:2](<../../../../electron/core/security/desktop-security.cjs#L2>) | FunctionDeclaration |
| [guardedIpc](<atlas-symbol-file-electron--core--security--desktop-security.cjs.md#s-e908fc761b568a93>) | [electron/core/security/desktop-security.cjs:13](<../../../../electron/core/security/desktop-security.cjs#L13>) | FunctionDeclaration |
| [developmentUrl](<atlas-symbol-file-electron--core--security--desktop-security.cjs.md#s-79be8939c1c3840b>) | [electron/core/security/desktop-security.cjs:33](<../../../../electron/core/security/desktop-security.cjs#L33>) | FunctionDeclaration |
| [guardedIpc.handle](<atlas-symbol-file-electron--core--security--desktop-security.cjs.md#s-9b10b864799d9edb>) | [electron/core/security/desktop-security.cjs:15](<../../../../electron/core/security/desktop-security.cjs#L15>) | MethodDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Assigned Agents and jurisdiction](<atlas-module-agents.md>): 1 import sites; example [electron/main.cjs:35](<../../../../electron/main.cjs#L35>).
- [Retained AI runtime](<atlas-module-ai-runtime.md>): 7 import sites; example [electron/main.cjs:31](<../../../../electron/main.cjs#L31>).
- [Model-provider adapters](<atlas-module-providers.md>): 1 import sites; example [electron/main.cjs:36](<../../../../electron/main.cjs#L36>).
- [Shared deterministic infrastructure](<atlas-module-shared.md>): 1 import sites; example [electron/core/security/desktop-security.cjs:1](<../../../../electron/core/security/desktop-security.cjs#L1>).
- [Vault and OCR](<atlas-module-vault.md>): 2 import sites; example [electron/main.cjs:17](<../../../../electron/main.cjs#L17>).
- [WorldView desktop IPC](<atlas-module-worldview.md>): 1 import sites; example [electron/main.cjs:30](<../../../../electron/main.cjs#L30>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Contracts

No TypeScript/Zod contract declaration indexed here. Function signatures and IPC contracts may still apply.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/chat-window.cjs:1](<../../../../electron/chat-window.cjs#L1>) | production | 7 |
| [electron/chat-window.test.cjs:1](<../../../../electron/chat-window.test.cjs#L1>) | test | 13 |
| [electron/core/security/desktop-security.cjs:1](<../../../../electron/core/security/desktop-security.cjs#L1>) | production | 5 |
| [electron/core/security/desktop-security.test.cjs:1](<../../../../electron/core/security/desktop-security.test.cjs#L1>) | test | 9 |
| [electron/launch.cjs:1](<../../../../electron/launch.cjs#L1>) | production | 2 |
| [electron/main.cjs:1](<../../../../electron/main.cjs#L1>) | production | 29 |
| [electron/preload.cjs:1](<../../../../electron/preload.cjs#L1>) | production | 63 |
