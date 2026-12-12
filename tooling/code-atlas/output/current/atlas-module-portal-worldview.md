# WorldView (Portal)

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-portal-worldview.md>)

Presents Entities, relationships and WorldView navigation.

Owns: features/worldview/ excluding features/worldview/entity/. This ownership is editorial; source locations and import edges below are generated facts.

11 source files; 232 callable declarations; 13 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [sessionGetConnectors](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-27158f8a90fd6973>) | [features/worldview/backend/worldview-session.ts:13](<../../../../features/worldview/backend/worldview-session.ts#L13>) | FunctionDeclaration |
| [serverGetConnectors](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-c1bc1b4c6cbd0270>) | [features/worldview/backend/worldview-session.ts:17](<../../../../features/worldview/backend/worldview-session.ts#L17>) | FunctionDeclaration |
| [sessionAddConnector](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-89e4e141bcc037b4>) | [features/worldview/backend/worldview-session.ts:22](<../../../../features/worldview/backend/worldview-session.ts#L22>) | FunctionDeclaration |
| [sessionUpdateConnector](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-ecb6e188192fa5d5>) | [features/worldview/backend/worldview-session.ts:48](<../../../../features/worldview/backend/worldview-session.ts#L48>) | FunctionDeclaration |
| [sessionRemoveConnector](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-12350be11dd4b7e1>) | [features/worldview/backend/worldview-session.ts:81](<../../../../features/worldview/backend/worldview-session.ts#L81>) | FunctionDeclaration |
| [sessionGetWorldViewPersistence](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-4e1a95e122892d83>) | [features/worldview/backend/worldview-session.ts:128](<../../../../features/worldview/backend/worldview-session.ts#L128>) | FunctionDeclaration |
| [serverGetWorldViewPersistence](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-0ca1676e25862c1d>) | [features/worldview/backend/worldview-session.ts:132](<../../../../features/worldview/backend/worldview-session.ts#L132>) | FunctionDeclaration |
| [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) | [features/worldview/backend/worldview-session.ts:142](<../../../../features/worldview/backend/worldview-session.ts#L142>) | FunctionDeclaration |
| [sessionReplaceEntitySources](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-c9d115e02544dfba>) | [features/worldview/backend/worldview-session.ts:152](<../../../../features/worldview/backend/worldview-session.ts#L152>) | FunctionDeclaration |
| [sessionFlushWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-d4401df39706794c>) | [features/worldview/backend/worldview-session.ts:215](<../../../../features/worldview/backend/worldview-session.ts#L215>) | FunctionDeclaration |
| [sessionLoadWorldView](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-e45733ebea67bfb9>) | [features/worldview/backend/worldview-session.ts:225](<../../../../features/worldview/backend/worldview-session.ts#L225>) | FunctionDeclaration |
| [sessionRetryWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-4851fe6d0cf98d60>) | [features/worldview/backend/worldview-session.ts:272](<../../../../features/worldview/backend/worldview-session.ts#L272>) | FunctionDeclaration |
| [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) | [features/worldview/backend/worldview-session.ts:288](<../../../../features/worldview/backend/worldview-session.ts#L288>) | FunctionDeclaration |
| [serverGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-ace32b95d277be4e>) | [features/worldview/backend/worldview-session.ts:293](<../../../../features/worldview/backend/worldview-session.ts#L293>) | FunctionDeclaration |
| [sessionSubscribeEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-565cc0213a4a273a>) | [features/worldview/backend/worldview-session.ts:298](<../../../../features/worldview/backend/worldview-session.ts#L298>) | FunctionDeclaration |
| [sessionAddEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1d19d583c34523ae>) | [features/worldview/backend/worldview-session.ts:313](<../../../../features/worldview/backend/worldview-session.ts#L313>) | FunctionDeclaration |
| [sessionMoveEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-526ba425d6b1304a>) | [features/worldview/backend/worldview-session.ts:322](<../../../../features/worldview/backend/worldview-session.ts#L322>) | FunctionDeclaration |
| [sessionUpdateKnowledgeMenus](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-3e5de6096e5b40c0>) | [features/worldview/backend/worldview-session.ts:337](<../../../../features/worldview/backend/worldview-session.ts#L337>) | FunctionDeclaration |
| [sessionUpdateEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-38548dc2ca3c2902>) | [features/worldview/backend/worldview-session.ts:349](<../../../../features/worldview/backend/worldview-session.ts#L349>) | FunctionDeclaration |
| [sessionRemoveEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-db8f2d53c7f70c72>) | [features/worldview/backend/worldview-session.ts:372](<../../../../features/worldview/backend/worldview-session.ts#L372>) | FunctionDeclaration |
| [ConnectorDialog](<atlas-symbol-file-features--worldview--connector--connector-dialog.tsx.md#s-bb4d28d895985db1>) | [features/worldview/connector/connector-dialog.tsx:13](<../../../../features/worldview/connector/connector-dialog.tsx#L13>) | FunctionDeclaration |
| [LabelBounds](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-2f320c78af176b9b>) | [features/worldview/connector/connector-labels.ts:12](<../../../../features/worldview/connector/connector-labels.ts#L12>) | TypeAliasDeclaration |
| [ConnectorLabel](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-4d23f1f33d416b1a>) | [features/worldview/connector/connector-labels.ts:18](<../../../../features/worldview/connector/connector-labels.ts#L18>) | TypeAliasDeclaration |
| [connectorLabelLayouts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-522452fd3bac49fc>) | [features/worldview/connector/connector-labels.ts:32](<../../../../features/worldview/connector/connector-labels.ts#L32>) | FunctionDeclaration |
| [updateConnectorLabels](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-8d1094ba3aeb9647>) | [features/worldview/connector/connector-labels.ts:92](<../../../../features/worldview/connector/connector-labels.ts#L92>) | FunctionDeclaration |
| [PORT_OFFSETS](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-83bb4f3cd65ef648>) | [features/worldview/connector/connectors.ts:11](<../../../../features/worldview/connector/connectors.ts#L11>) | VariableDeclaration |
| [PortId](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-94cf95db55b66710>) | [features/worldview/connector/connectors.ts:15](<../../../../features/worldview/connector/connectors.ts#L15>) | TypeAliasDeclaration |
| [PortEndpoint](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-1692f9b221b053d0>) | [features/worldview/connector/connectors.ts:16](<../../../../features/worldview/connector/connectors.ts#L16>) | TypeAliasDeclaration |
| [WorldConnector](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-5948e7e9d0720e7f>) | [features/worldview/connector/connectors.ts:17](<../../../../features/worldview/connector/connectors.ts#L17>) | TypeAliasDeclaration |
| [ConnectorRoute](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-55cab6cffaa68205>) | [features/worldview/connector/connectors.ts:27](<../../../../features/worldview/connector/connectors.ts#L27>) | TypeAliasDeclaration |
| [portPoint](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-14c24483700dfb69>) | [features/worldview/connector/connectors.ts:44](<../../../../features/worldview/connector/connectors.ts#L44>) | FunctionDeclaration |
| [hitTestPort](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-113454925b5e5f9e>) | [features/worldview/connector/connectors.ts:62](<../../../../features/worldview/connector/connectors.ts#L62>) | FunctionDeclaration |
| [connectorRoutes](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-f45bb777837bee49>) | [features/worldview/connector/connectors.ts:86](<../../../../features/worldview/connector/connectors.ts#L86>) | FunctionDeclaration |
| [routePoint](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-e6d3fcb6a66062fd>) | [features/worldview/connector/connectors.ts:211](<../../../../features/worldview/connector/connectors.ts#L211>) | FunctionDeclaration |
| [hitTestConnectors](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-a1aad41dd66d6418>) | [features/worldview/connector/connectors.ts:239](<../../../../features/worldview/connector/connectors.ts#L239>) | FunctionDeclaration |
| [drawConnectors](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-cf040f16c6a872c6>) | [features/worldview/connector/connectors.ts:301](<../../../../features/worldview/connector/connectors.ts#L301>) | FunctionDeclaration |
| [TILE_WIDTH](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-54631409a9abb4e0>) | [features/worldview/shared/coordinates.ts:2](<../../../../features/worldview/shared/coordinates.ts#L2>) | VariableDeclaration |
| [TILE_HEIGHT](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-1682c695e653f20e>) | [features/worldview/shared/coordinates.ts:3](<../../../../features/worldview/shared/coordinates.ts#L3>) | VariableDeclaration |
| [MIN_ZOOM](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-96d2877cb16b15de>) | [features/worldview/shared/coordinates.ts:4](<../../../../features/worldview/shared/coordinates.ts#L4>) | VariableDeclaration |
| [MAX_ZOOM](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-b9397b13dfb846f8>) | [features/worldview/shared/coordinates.ts:5](<../../../../features/worldview/shared/coordinates.ts#L5>) | VariableDeclaration |
| [Point](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-9d9fc712a8adb795>) | [features/worldview/shared/coordinates.ts:7](<../../../../features/worldview/shared/coordinates.ts#L7>) | TypeAliasDeclaration |
| [Viewport](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-a3f3bdbe1aad3c04>) | [features/worldview/shared/coordinates.ts:8](<../../../../features/worldview/shared/coordinates.ts#L8>) | TypeAliasDeclaration |
| [WorldCamera](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-4678f7f6a71db6d7>) | [features/worldview/shared/coordinates.ts:10](<../../../../features/worldview/shared/coordinates.ts#L10>) | TypeAliasDeclaration |
| [DEFAULT_CAMERA](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-66d51599492853f7>) | [features/worldview/shared/coordinates.ts:11](<../../../../features/worldview/shared/coordinates.ts#L11>) | VariableDeclaration |
| [projectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-de7f8c1bc7c0d557>) | [features/worldview/shared/coordinates.ts:14](<../../../../features/worldview/shared/coordinates.ts#L14>) | FunctionDeclaration |
| [unprojectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-61dc78d8de8c075b>) | [features/worldview/shared/coordinates.ts:22](<../../../../features/worldview/shared/coordinates.ts#L22>) | FunctionDeclaration |
| [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) | [features/worldview/shared/coordinates.ts:30](<../../../../features/worldview/shared/coordinates.ts#L30>) | FunctionDeclaration |
| [screenToWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-d1c92dfe7693cad8>) | [features/worldview/shared/coordinates.ts:46](<../../../../features/worldview/shared/coordinates.ts#L46>) | FunctionDeclaration |
| [panCamera](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-61b357d60e7b2638>) | [features/worldview/shared/coordinates.ts:59](<../../../../features/worldview/shared/coordinates.ts#L59>) | FunctionDeclaration |
| [zoomCameraAt](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-6e5c3f0517557b57>) | [features/worldview/shared/coordinates.ts:71](<../../../../features/worldview/shared/coordinates.ts#L71>) | FunctionDeclaration |
| [visibleWorldBounds](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-024fa29b3fb1179f>) | [features/worldview/shared/coordinates.ts:93](<../../../../features/worldview/shared/coordinates.ts#L93>) | FunctionDeclaration |
| [drawWorldGrid](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-f64f279bb8f38ad5>) | [features/worldview/shared/grid.ts:28](<../../../../features/worldview/shared/grid.ts#L28>) | FunctionDeclaration |
| [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>) | [features/worldview/world-search.tsx:11](<../../../../features/worldview/world-search.tsx#L11>) | FunctionDeclaration |
| [WorldView](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-1a1eb8dc3dc1c4aa>) | [features/worldview/worldview.tsx:125](<../../../../features/worldview/worldview.tsx#L125>) | FunctionDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Agent workspace and construction (Portal)](<atlas-module-portal-agents.md>): 1 import sites; example [features/worldview/worldview.tsx:37](<../../../../features/worldview/worldview.tsx#L37>).
- [Entity UI](<atlas-module-portal-entities.md>): 11 import sites; example [features/worldview/worldview.tsx:28](<../../../../features/worldview/worldview.tsx#L28>).
- [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>): 2 import sites; example [features/worldview/worldview.tsx:33](<../../../../features/worldview/worldview.tsx#L33>).
- [Portal shell](<atlas-module-portal-shell.md>): 1 import sites; example [features/worldview/worldview.tsx:56](<../../../../features/worldview/worldview.tsx#L56>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Agent workspace and construction (Portal)](<atlas-module-portal-agents.md>): 1 import sites; example [features/agents/agent-workspace.tsx:17](<../../../../features/agents/agent-workspace.tsx#L17>).
- [Entity UI](<atlas-module-portal-entities.md>): 7 import sites; example [features/worldview/entity/dialogue/assign-files-dialog.tsx:11](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L11>).
- [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>): 5 import sites; example [features/worldview/entity/knowledge/carousel/carousel-source.tsx:4](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L4>).
- [Portal shell](<atlas-module-portal-shell.md>): 1 import sites; example [app/app-shell.tsx:21](<../../../../app/app-shell.tsx#L21>).

## Contracts

- [PersistenceState](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1a6faa18f00495fb>) — typescript-declaration; local schema/type.
- [LabelBounds](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-2f320c78af176b9b>) — typescript-declaration; exported.
- [ConnectorLabel](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-4d23f1f33d416b1a>) — typescript-declaration; exported.
- [PortId](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-94cf95db55b66710>) — typescript-declaration; exported.
- [PortEndpoint](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-1692f9b221b053d0>) — typescript-declaration; exported.
- [WorldConnector](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-5948e7e9d0720e7f>) — typescript-declaration; exported.
- [ConnectorRoute](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-55cab6cffaa68205>) — typescript-declaration; exported.
- [Point](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-9d9fc712a8adb795>) — typescript-declaration; exported.
- [Viewport](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-a3f3bdbe1aad3c04>) — typescript-declaration; exported.
- [WorldCamera](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-4678f7f6a71db6d7>) — typescript-declaration; exported.
- [CameraControls](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-5ac06a0893fdfcbe>) — typescript-declaration; local schema/type.
- [Drag](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-0b4644ce8ef692d2>) — typescript-declaration; local schema/type.
- [HoverInfo](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-84a9ca482fc168f6>) — typescript-declaration; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [features/worldview/backend/worldview-session.ts:1](<../../../../features/worldview/backend/worldview-session.ts#L1>) | production | 45 |
| [features/worldview/connector/connector-dialog.tsx:1](<../../../../features/worldview/connector/connector-dialog.tsx#L1>) | production | 7 |
| [features/worldview/connector/connector-labels.ts:1](<../../../../features/worldview/connector/connector-labels.ts#L1>) | production | 9 |
| [features/worldview/connector/connectors.test.cjs:1](<../../../../features/worldview/connector/connectors.test.cjs#L1>) | test | 12 |
| [features/worldview/connector/connectors.ts:1](<../../../../features/worldview/connector/connectors.ts#L1>) | production | 17 |
| [features/worldview/entity-persistence.test.cjs:1](<../../../../features/worldview/entity-persistence.test.cjs#L1>) | test | 11 |
| [features/worldview/shared/coordinates.test.cjs:1](<../../../../features/worldview/shared/coordinates.test.cjs#L1>) | test | 5 |
| [features/worldview/shared/coordinates.ts:1](<../../../../features/worldview/shared/coordinates.ts#L1>) | production | 19 |
| [features/worldview/shared/grid.ts:1](<../../../../features/worldview/shared/grid.ts#L1>) | production | 2 |
| [features/worldview/world-search.tsx:1](<../../../../features/worldview/world-search.tsx#L1>) | production | 12 |
| [features/worldview/worldview.tsx:1](<../../../../features/worldview/worldview.tsx#L1>) | production | 112 |
