# Entity UI

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-portal-entities.md>)

Edits Entity metadata, source assignments and navigation; excludes its Knowledge and Assigned Agent subfeatures.

Owns: features/worldview/entity/ excluding knowledge/ and agents/. This ownership is editorial; source locations and import edges below are generated facts.

18 source files; 186 callable declarations; 11 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [MIN_BUILDING_HEIGHT](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-06dba618dd2dbd4b>) | [features/worldview/entity/buildings.ts:4](<../../../../features/worldview/entity/buildings.ts#L4>) | VariableDeclaration |
| [MAX_BUILDING_HEIGHT](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-8b87ae99b1a05fa5>) | [features/worldview/entity/buildings.ts:5](<../../../../features/worldview/entity/buildings.ts#L5>) | VariableDeclaration |
| [MODERATE_BUILDING_HEIGHT](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-89ff7711bce28dd3>) | [features/worldview/entity/buildings.ts:6](<../../../../features/worldview/entity/buildings.ts#L6>) | VariableDeclaration |
| [BUILDING_FOOTPRINT](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-7897fb13d105bdfc>) | [features/worldview/entity/buildings.ts:8](<../../../../features/worldview/entity/buildings.ts#L8>) | VariableDeclaration |
| [MAX_VISIBLE_BUILDINGS](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-a504963435507f8e>) | [features/worldview/entity/buildings.ts:9](<../../../../features/worldview/entity/buildings.ts#L9>) | VariableDeclaration |
| [BUILDING_EXTENT](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-ebaff26281dc9e4e>) | [features/worldview/entity/buildings.ts:10](<../../../../features/worldview/entity/buildings.ts#L10>) | VariableDeclaration |
| [FileBuilding](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-ef8a8a34187b11ee>) | [features/worldview/entity/buildings.ts:11](<../../../../features/worldview/entity/buildings.ts#L11>) | TypeAliasDeclaration |
| [OverflowBuilding](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-e79920765464c0d0>) | [features/worldview/entity/buildings.ts:18](<../../../../features/worldview/entity/buildings.ts#L18>) | TypeAliasDeclaration |
| [WorldBuilding](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-dc8b56b505b32fd1>) | [features/worldview/entity/buildings.ts:26](<../../../../features/worldview/entity/buildings.ts#L26>) | TypeAliasDeclaration |
| [sourceByteSummary](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-db88d3eb7282e496>) | [features/worldview/entity/buildings.ts:33](<../../../../features/worldview/entity/buildings.ts#L33>) | FunctionDeclaration |
| [sourceSizeLabel](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-79e1293329522672>) | [features/worldview/entity/buildings.ts:52](<../../../../features/worldview/entity/buildings.ts#L52>) | FunctionDeclaration |
| [fileBuildingColor](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-711bc2faebeb4d13>) | [features/worldview/entity/buildings.ts:99](<../../../../features/worldview/entity/buildings.ts#L99>) | FunctionDeclaration |
| [normalizedBuildingHeights](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-24a8ffa569a6df84>) | [features/worldview/entity/buildings.ts:119](<../../../../features/worldview/entity/buildings.ts#L119>) | FunctionDeclaration |
| [layoutFileBuildings](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-aa5cf5f062ef824b>) | [features/worldview/entity/buildings.ts:159](<../../../../features/worldview/entity/buildings.ts#L159>) | FunctionDeclaration |
| [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>) | [features/worldview/entity/dialogue/assign-files-dialog.tsx:18](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L18>) | FunctionDeclaration |
| [readChipIcon](<atlas-symbol-file-features--worldview--entity--dialogue--chip-icon.ts.md#s-fddeabb3b34d4ed4>) | [features/worldview/entity/dialogue/chip-icon.ts:8](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L8>) | FunctionDeclaration |
| [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>) | [features/worldview/entity/dialogue/color-wheel.tsx:13](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L13>) | FunctionDeclaration |
| [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>) | [features/worldview/entity/dialogue/entity-dialog.tsx:24](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L24>) | FunctionDeclaration |
| [ENTITY_HALF_SIZE](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-707b526e3c05f706>) | [features/worldview/entity/entities.ts:5](<../../../../features/worldview/entity/entities.ts#L5>) | VariableDeclaration |
| [ENTITY_THICKNESS](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-4b8075261827e1c8>) | [features/worldview/entity/entities.ts:6](<../../../../features/worldview/entity/entities.ts#L6>) | VariableDeclaration |
| [DEFAULT_ENTITY_COLOR](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-e2954311764d0e00>) | [features/worldview/entity/entities.ts:7](<../../../../features/worldview/entity/entities.ts#L7>) | VariableDeclaration |
| [KnowledgeMenu](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-7e7aaeb03fa4967a>) | [features/worldview/entity/entities.ts:8](<../../../../features/worldview/entity/entities.ts#L8>) | TypeAliasDeclaration |
| [DEFAULT_KNOWLEDGE_MENUS](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-32a912cd304f0b83>) | [features/worldview/entity/entities.ts:9](<../../../../features/worldview/entity/entities.ts#L9>) | VariableDeclaration |
| [WorldViewEntity](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-f17de7e43de6275c>) | [features/worldview/entity/entities.ts:12](<../../../../features/worldview/entity/entities.ts#L12>) | TypeAliasDeclaration |
| [EntityDraft](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-35ebc55252ea5c5e>) | [features/worldview/entity/entities.ts:28](<../../../../features/worldview/entity/entities.ts#L28>) | TypeAliasDeclaration |
| [suggestEntityTags](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-4d619229289e4a9f>) | [features/worldview/entity/entities.ts:45](<../../../../features/worldview/entity/entities.ts#L45>) | FunctionDeclaration |
| [parseEntityTags](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-bf31ed887afc093a>) | [features/worldview/entity/entities.ts:101](<../../../../features/worldview/entity/entities.ts#L101>) | FunctionDeclaration |
| [snapEntityPosition](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-e0a3e8a76c6bd527>) | [features/worldview/entity/entities.ts:111](<../../../../features/worldview/entity/entities.ts#L111>) | FunctionDeclaration |
| [entityPositionsOverlap](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-1506a8316ec995dc>) | [features/worldview/entity/entities.ts:116](<../../../../features/worldview/entity/entities.ts#L116>) | FunctionDeclaration |
| [findAvailableEntityPosition](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-131e19ddb43a6bbc>) | [features/worldview/entity/entities.ts:128](<../../../../features/worldview/entity/entities.ts#L128>) | FunctionDeclaration |
| [HsvColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-97b49cee6aaf2d61>) | [features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>) | TypeAliasDeclaration |
| [normalizeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-4b8bebb5398a89c2>) | [features/worldview/entity/entity-colors.ts:8](<../../../../features/worldview/entity/entity-colors.ts#L8>) | FunctionDeclaration |
| [hsvToHex](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-1f22be1c6dd9f4be>) | [features/worldview/entity/entity-colors.ts:16](<../../../../features/worldview/entity/entity-colors.ts#L16>) | FunctionDeclaration |
| [hexToHsv](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-714e2fecc9525e07>) | [features/worldview/entity/entity-colors.ts:39](<../../../../features/worldview/entity/entity-colors.ts#L39>) | FunctionDeclaration |
| [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) | [features/worldview/entity/entity-colors.ts:61](<../../../../features/worldview/entity/entity-colors.ts#L61>) | FunctionDeclaration |
| [entityTextColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-3223a153be2a9e58>) | [features/worldview/entity/entity-colors.ts:67](<../../../../features/worldview/entity/entity-colors.ts#L67>) | FunctionDeclaration |
| [createEntityImageCache](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-00dfd6dc325544b2>) | [features/worldview/entity/entity-images.ts:7](<../../../../features/worldview/entity/entity-images.ts#L7>) | FunctionDeclaration |
| [BuildingTarget](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-86c0e19649a48d7b>) | [features/worldview/entity/interface/building-renderer.ts:16](<../../../../features/worldview/entity/interface/building-renderer.ts#L16>) | TypeAliasDeclaration |
| [buildingFaces](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-48290495b2615d44>) | [features/worldview/entity/interface/building-renderer.ts:23](<../../../../features/worldview/entity/interface/building-renderer.ts#L23>) | FunctionDeclaration |
| [hitTestFileBuilding](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-22498937a9dc1634>) | [features/worldview/entity/interface/building-renderer.ts:62](<../../../../features/worldview/entity/interface/building-renderer.ts#L62>) | FunctionDeclaration |
| [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) | [features/worldview/entity/interface/building-renderer.ts:103](<../../../../features/worldview/entity/interface/building-renderer.ts#L103>) | FunctionDeclaration |
| [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>) | [features/worldview/entity/interface/entity-actions.tsx:8](<../../../../features/worldview/entity/interface/entity-actions.tsx#L8>) | FunctionDeclaration |
| [entityLabelAnchor](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-aee597480eec0826>) | [features/worldview/entity/interface/entity-labels.ts:15](<../../../../features/worldview/entity/interface/entity-labels.ts#L15>) | FunctionDeclaration |
| [entityAgentControlClear](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-e94055a28d9677e3>) | [features/worldview/entity/interface/entity-labels.ts:33](<../../../../features/worldview/entity/interface/entity-labels.ts#L33>) | FunctionDeclaration |
| [entityAgentAnchor](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-9d8509486003c2cf>) | [features/worldview/entity/interface/entity-labels.ts:93](<../../../../features/worldview/entity/interface/entity-labels.ts#L93>) | FunctionDeclaration |
| [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>) | [features/worldview/entity/interface/entity-labels.ts:115](<../../../../features/worldview/entity/interface/entity-labels.ts#L115>) | FunctionDeclaration |
| [EntityPreview](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-c94b3e8d3bce8d97>) | [features/worldview/entity/interface/entity-renderer.ts:26](<../../../../features/worldview/entity/interface/entity-renderer.ts#L26>) | TypeAliasDeclaration |
| [orderEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-8cc1155fec9ef0f8>) | [features/worldview/entity/interface/entity-renderer.ts:29](<../../../../features/worldview/entity/interface/entity-renderer.ts#L29>) | FunctionDeclaration |
| [hitTestEntity](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-e4fc182e65c3b669>) | [features/worldview/entity/interface/entity-renderer.ts:55](<../../../../features/worldview/entity/interface/entity-renderer.ts#L55>) | FunctionDeclaration |
| [hitTestWorld](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-3cf31e4b56c5b93c>) | [features/worldview/entity/interface/entity-renderer.ts:65](<../../../../features/worldview/entity/interface/entity-renderer.ts#L65>) | FunctionDeclaration |
| [draggedEntityPosition](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-0040a8e85c5e97cd>) | [features/worldview/entity/interface/entity-renderer.ts:93](<../../../../features/worldview/entity/interface/entity-renderer.ts#L93>) | FunctionDeclaration |
| [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) | [features/worldview/entity/interface/entity-renderer.ts:125](<../../../../features/worldview/entity/interface/entity-renderer.ts#L125>) | FunctionDeclaration |
| [EntitySidebar](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-75cb0e0db7a742df>) | [features/worldview/entity/interface/entity-sidebar.tsx:7](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L7>) | FunctionDeclaration |
| [BackendIdentityWindow](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-f8b05938862f0d8c>) | [features/worldview/entity/interface/identity-window.tsx:68](<../../../../features/worldview/entity/interface/identity-window.tsx#L68>) | FunctionDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Conversation presentation](<atlas-module-portal-chat.md>): 1 import sites; example [features/worldview/entity/interface/identity-window.tsx:17](<../../../../features/worldview/entity/interface/identity-window.tsx#L17>).
- [WorldView (Portal)](<atlas-module-portal-worldview.md>): 7 import sites; example [features/worldview/entity/dialogue/assign-files-dialog.tsx:11](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L11>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>): 2 import sites; example [features/worldview/entity/knowledge/indexer/default/knowledge-workspace.tsx:10](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-workspace.tsx#L10>).
- [WorldView (Portal)](<atlas-module-portal-worldview.md>): 11 import sites; example [features/worldview/worldview.tsx:28](<../../../../features/worldview/worldview.tsx#L28>).

## Contracts

- [FileBuilding](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-ef8a8a34187b11ee>) — typescript-declaration; exported.
- [OverflowBuilding](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-e79920765464c0d0>) — typescript-declaration; exported.
- [WorldBuilding](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-dc8b56b505b32fd1>) — typescript-declaration; exported.
- [KnowledgeMenu](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-7e7aaeb03fa4967a>) — typescript-declaration; exported.
- [WorldViewEntity](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-f17de7e43de6275c>) — typescript-declaration; exported.
- [EntityDraft](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-35ebc55252ea5c5e>) — typescript-declaration; exported.
- [HsvColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-97b49cee6aaf2d61>) — typescript-declaration; exported.
- [BuildingTarget](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-86c0e19649a48d7b>) — typescript-declaration; exported.
- [Faces](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-b609dff21affd522>) — typescript-declaration; local schema/type.
- [EntityPreview](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-c94b3e8d3bce8d97>) — typescript-declaration; exported.
- [Tab](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-7663e32c25365a03>) — typescript-declaration; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [features/worldview/entity/buildings.test.cjs:1](<../../../../features/worldview/entity/buildings.test.cjs#L1>) | test | 15 |
| [features/worldview/entity/buildings.ts:1](<../../../../features/worldview/entity/buildings.ts#L1>) | production | 20 |
| [features/worldview/entity/dialogue/assign-files-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L1>) | production | 15 |
| [features/worldview/entity/dialogue/chip-icon.ts:1](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L1>) | production | 1 |
| [features/worldview/entity/dialogue/color-wheel.tsx:1](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L1>) | production | 10 |
| [features/worldview/entity/dialogue/entity-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L1>) | production | 14 |
| [features/worldview/entity/entities.test.cjs:1](<../../../../features/worldview/entity/entities.test.cjs#L1>) | test | 11 |
| [features/worldview/entity/entities.ts:1](<../../../../features/worldview/entity/entities.ts#L1>) | production | 15 |
| [features/worldview/entity/entity-colors.test.cjs:1](<../../../../features/worldview/entity/entity-colors.test.cjs#L1>) | test | 4 |
| [features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>) | production | 6 |
| [features/worldview/entity/entity-images.ts:1](<../../../../features/worldview/entity/entity-images.ts#L1>) | production | 7 |
| [features/worldview/entity/interface/building-renderer.ts:1](<../../../../features/worldview/entity/interface/building-renderer.ts#L1>) | production | 8 |
| [features/worldview/entity/interface/entity-actions.tsx:1](<../../../../features/worldview/entity/interface/entity-actions.tsx#L1>) | production | 16 |
| [features/worldview/entity/interface/entity-labels.test.cjs:1](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L1>) | test | 5 |
| [features/worldview/entity/interface/entity-labels.ts:1](<../../../../features/worldview/entity/interface/entity-labels.ts#L1>) | production | 8 |
| [features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>) | production | 8 |
| [features/worldview/entity/interface/entity-sidebar.tsx:1](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L1>) | production | 5 |
| [features/worldview/entity/interface/identity-window.tsx:1](<../../../../features/worldview/entity/interface/identity-window.tsx#L1>) | production | 39 |
