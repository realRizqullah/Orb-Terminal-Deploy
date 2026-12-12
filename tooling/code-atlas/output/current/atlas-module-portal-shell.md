# Portal shell

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-portal-shell.md>)

Composes the static React application, navigation, dialogs and workspace surfaces.

Owns: app/, components/ and features/dialogs/. This ownership is editorial; source locations and import edges below are generated facts.

7 source files; 78 callable declarations; 2 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [AppShell](<atlas-symbol-file-app--app-shell.tsx.md#s-a2bcd13802d0ec04>) | [app/app-shell.tsx:61](<../../../../app/app-shell.tsx#L61>) | FunctionDeclaration |
| [metadata](<atlas-symbol-file-app--layout.tsx.md#s-96bccafeebefede2>) | [app/layout.tsx:16](<../../../../app/layout.tsx#L16>) | VariableDeclaration |
| [RootLayout](<atlas-symbol-file-app--layout.tsx.md#s-4b3491d1b67049a6>) | [app/layout.tsx:25](<../../../../app/layout.tsx#L25>) | FunctionDeclaration |
| [Home](<atlas-symbol-file-app--page.tsx.md#s-f5bb334ae131f622>) | [app/page.tsx:3](<../../../../app/page.tsx#L3>) | FunctionDeclaration |
| [StartupProgress](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-dddd0ea9248149c3>) | [components/shared/startup-progress.tsx:11](<../../../../components/shared/startup-progress.tsx#L11>) | FunctionDeclaration |
| [StatusBar](<atlas-symbol-file-components--shared--status-bar.tsx.md#s-f8818862e5d96317>) | [components/shared/status-bar.tsx:3](<../../../../components/shared/status-bar.tsx#L3>) | FunctionDeclaration |
| [TopBar](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-22fc36d20af921f4>) | [components/shared/top-bar.tsx:4](<../../../../components/shared/top-bar.tsx#L4>) | FunctionDeclaration |
| [useConfirmation](<atlas-symbol-file-features--dialogs--use-confirmation.tsx.md#s-68cb241f4bfc872f>) | [features/dialogs/use-confirmation.tsx:56](<../../../../features/dialogs/use-confirmation.tsx#L56>) | FunctionDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Agent workspace and construction (Portal)](<atlas-module-portal-agents.md>): 2 import sites; example [app/app-shell.tsx:17](<../../../../app/app-shell.tsx#L17>).
- [Conversation presentation](<atlas-module-portal-chat.md>): 3 import sites; example [app/app-shell.tsx:8](<../../../../app/app-shell.tsx#L8>).
- [Document workspace](<atlas-module-portal-documents.md>): 2 import sites; example [app/app-shell.tsx:16](<../../../../app/app-shell.tsx#L16>).
- [Model settings](<atlas-module-portal-settings.md>): 1 import sites; example [app/app-shell.tsx:20](<../../../../app/app-shell.tsx#L20>).
- [WorldView (Portal)](<atlas-module-portal-worldview.md>): 1 import sites; example [app/app-shell.tsx:21](<../../../../app/app-shell.tsx#L21>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Agent workspace and construction (Portal)](<atlas-module-portal-agents.md>): 3 import sites; example [features/agents/agent-contacts.tsx:7](<../../../../features/agents/agent-contacts.tsx#L7>).
- [Conversation presentation](<atlas-module-portal-chat.md>): 1 import sites; example [features/chat/conversation-history.tsx:4](<../../../../features/chat/conversation-history.tsx#L4>).
- [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>): 3 import sites; example [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:13](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L13>).
- [WorldView (Portal)](<atlas-module-portal-worldview.md>): 1 import sites; example [features/worldview/worldview.tsx:56](<../../../../features/worldview/worldview.tsx#L56>).

## Contracts

- [View](<atlas-symbol-file-app--app-shell.tsx.md#s-89f6fe1e2b7d3438>) — typescript-declaration; local schema/type.
- [StartupProgressProps](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-f6e7aade6d40a10d>) — typescript-declaration; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [app/app-shell.tsx:1](<../../../../app/app-shell.tsx#L1>) | production | 54 |
| [app/layout.tsx:1](<../../../../app/layout.tsx#L1>) | production | 2 |
| [app/page.tsx:1](<../../../../app/page.tsx#L1>) | production | 1 |
| [components/shared/startup-progress.tsx:1](<../../../../components/shared/startup-progress.tsx#L1>) | production | 3 |
| [components/shared/status-bar.tsx:1](<../../../../components/shared/status-bar.tsx#L1>) | production | 1 |
| [components/shared/top-bar.tsx:1](<../../../../components/shared/top-bar.tsx#L1>) | production | 6 |
| [features/dialogs/use-confirmation.tsx:1](<../../../../features/dialogs/use-confirmation.tsx#L1>) | production | 14 |
