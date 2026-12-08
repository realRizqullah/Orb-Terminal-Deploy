# WorldView domain aggregate

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-worldview-domain.md>)

Owns membership, placement and connection invariants; coordinates authorized compatible persistence with Entity storage.

Owns: electron/domains/worldview/. This ownership is editorial; source locations and import edges below are generated facts.

10 source files; 110 callable declarations; 1 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [Connection](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-6d87363d28890a6c>) | [electron/domains/worldview/model/Connection.cjs:8](<../../../../electron/domains/worldview/model/Connection.cjs#L8>) | ClassDeclaration |
| [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>) | [electron/domains/worldview/model/WorldView.cjs:10](<../../../../electron/domains/worldview/model/WorldView.cjs#L10>) | ClassDeclaration |
| [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:10](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L10>) | ClassDeclaration |
| [WorldViewService](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-5140f5501e179efc>) | [electron/domains/worldview/services/WorldViewService.cjs:15](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L15>) | ClassDeclaration |
| [WorldView.addEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-0cd5cfb0b1a25a46>) | [electron/domains/worldview/model/WorldView.cjs:22](<../../../../electron/domains/worldview/model/WorldView.cjs#L22>) | MethodDeclaration |
| [WorldView.moveEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-83e62edbac47a530>) | [electron/domains/worldview/model/WorldView.cjs:32](<../../../../electron/domains/worldview/model/WorldView.cjs#L32>) | MethodDeclaration |
| [WorldView.removeEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-57727eecabf9c02c>) | [electron/domains/worldview/model/WorldView.cjs:41](<../../../../electron/domains/worldview/model/WorldView.cjs#L41>) | MethodDeclaration |
| [WorldView.connect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-b9d4b5be93e28587>) | [electron/domains/worldview/model/WorldView.cjs:48](<../../../../electron/domains/worldview/model/WorldView.cjs#L48>) | MethodDeclaration |
| [WorldView.disconnect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-41d563cccb4d493e>) | [electron/domains/worldview/model/WorldView.cjs:66](<../../../../electron/domains/worldview/model/WorldView.cjs#L66>) | MethodDeclaration |
| [WorldView.updateConnection](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-03ecb17a95699c7f>) | [electron/domains/worldview/model/WorldView.cjs:71](<../../../../electron/domains/worldview/model/WorldView.cjs#L71>) | MethodDeclaration |
| [WorldView.getDirectConnections](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-cb9a93bed2cc1e07>) | [electron/domains/worldview/model/WorldView.cjs:84](<../../../../electron/domains/worldview/model/WorldView.cjs#L84>) | MethodDeclaration |
| [WorldView.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-faf13c5bef6e06a9>) | [electron/domains/worldview/model/WorldView.cjs:94](<../../../../electron/domains/worldview/model/WorldView.cjs#L94>) | MethodDeclaration |
| [WorldViewRepository.read](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-343368327b030a47>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:18](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L18>) | MethodDeclaration |
| [WorldViewRepository.endpointWorld](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-7038e58f79622dd6>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:49](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L49>) | MethodDeclaration |
| [WorldViewRepository.saveEntity](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-e6def28894ad4362>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:62](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L62>) | MethodDeclaration |
| [WorldViewRepository.deleteEntity](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-ae542079e95e5e25>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:67](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L67>) | MethodDeclaration |
| [WorldViewRepository.createConnection](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-4b45ef931ee49868>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:72](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L72>) | MethodDeclaration |
| [WorldViewRepository.updateConnection](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-4c734ce14b4b9f80>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:77](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L77>) | MethodDeclaration |
| [WorldViewRepository.deleteConnection](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-e42b740e9c541c75>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:82](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L82>) | MethodDeclaration |
| [WorldViewRepository.findEntityConnections](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-79f1b3a12d10955a>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:87](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L87>) | MethodDeclaration |
| [WorldViewRepository.connectionEntities](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-52ee51150883830f>) | [electron/domains/worldview/repositories/WorldViewRepository.cjs:95](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L95>) | MethodDeclaration |
| [WorldViewService.permit](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-7eb083003411ca77>) | [electron/domains/worldview/services/WorldViewService.cjs:25](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L25>) | MethodDeclaration |
| [WorldViewService.load](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-11fa96ef9ba1adde>) | [electron/domains/worldview/services/WorldViewService.cjs:33](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L33>) | MethodDeclaration |
| [WorldViewService.entitySaveWorldView](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-7ad0a2a94d2b8de6>) | [electron/domains/worldview/services/WorldViewService.cjs:40](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L40>) | MethodDeclaration |
| [WorldViewService.entityValidateForDelete](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-b2904bb87bd16738>) | [electron/domains/worldview/services/WorldViewService.cjs:61](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L61>) | MethodDeclaration |
| [WorldViewService.entityConnectionFilterForDelete](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-77c1d7417733ac1e>) | [electron/domains/worldview/services/WorldViewService.cjs:67](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L67>) | MethodDeclaration |
| [WorldViewService.entityDeleteConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-fe78a73ad519c98f>) | [electron/domains/worldview/services/WorldViewService.cjs:71](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L71>) | MethodDeclaration |
| [WorldViewService.entityDeleteKnowledge](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-bf9efb3d2453cacd>) | [electron/domains/worldview/services/WorldViewService.cjs:75](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L75>) | MethodDeclaration |
| [WorldViewService.entityDeleteRecord](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-8bb4b64d302e964e>) | [electron/domains/worldview/services/WorldViewService.cjs:79](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L79>) | MethodDeclaration |
| [WorldViewService.entityDelete](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-c527967f163ed11f>) | [electron/domains/worldview/services/WorldViewService.cjs:85](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L85>) | MethodDeclaration |
| [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-cc7da6aab55975ad>) | [electron/domains/worldview/services/WorldViewService.cjs:98](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L98>) | MethodDeclaration |
| [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-05ca0fb58045c8fe>) | [electron/domains/worldview/services/WorldViewService.cjs:109](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L109>) | MethodDeclaration |
| [WorldViewService.disconnect](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-bd6052626c5c4f19>) | [electron/domains/worldview/services/WorldViewService.cjs:129](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L129>) | MethodDeclaration |
| [WorldViewService.listDirectConnections](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-15c8bfe28e94300e>) | [electron/domains/worldview/services/WorldViewService.cjs:140](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L140>) | MethodDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Application workflows](<atlas-module-application.md>): 1 import sites; example [electron/domains/worldview/services/WorldViewService.cjs:12](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L12>).
- [Connection relationships](<atlas-module-connection.md>): 10 import sites; example [electron/domains/worldview/contracts/worldview-schema.cjs:2](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L2>).
- [Entity domain](<atlas-module-entity-domain.md>): 1 import sites; example [electron/domains/worldview/repositories/WorldViewRepository.cjs:1](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L1>).
- [Knowledge indexing and source access](<atlas-module-knowledge.md>): 1 import sites; example [electron/domains/worldview/services/WorldViewService.cjs:9](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L9>).
- [Shared deterministic infrastructure](<atlas-module-shared.md>): 1 import sites; example [electron/domains/worldview/contracts/worldview-errors.cjs:2](<../../../../electron/domains/worldview/contracts/worldview-errors.cjs#L2>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [WorldView desktop IPC](<atlas-module-worldview.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:4](<../../../../electron/core/ipc/worldview-ipc.cjs#L4>).

## Contracts

- [position](<atlas-symbol-file-electron--domains--worldview--contracts--worldview-schema.cjs.md#s-02cbdd6b0b89cce7>) — zod-syntax-candidate; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/domains/worldview/contracts/worldview-errors.cjs:1](<../../../../electron/domains/worldview/contracts/worldview-errors.cjs#L1>) | production | 0 |
| [electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>) | production | 1 |
| [electron/domains/worldview/index.cjs:1](<../../../../electron/domains/worldview/index.cjs#L1>) | production | 0 |
| [electron/domains/worldview/model/Connection.cjs:1](<../../../../electron/domains/worldview/model/Connection.cjs#L1>) | production | 6 |
| [electron/domains/worldview/model/WorldView.cjs:1](<../../../../electron/domains/worldview/model/WorldView.cjs#L1>) | production | 16 |
| [electron/domains/worldview/queries/connection-queries.cjs:1](<../../../../electron/domains/worldview/queries/connection-queries.cjs#L1>) | production | 0 |
| [electron/domains/worldview/repositories/WorldViewRepository.cjs:1](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L1>) | production | 16 |
| [electron/domains/worldview/repositories/legacy-connection-store.cjs:1](<../../../../electron/domains/worldview/repositories/legacy-connection-store.cjs#L1>) | production | 0 |
| [electron/domains/worldview/services/WorldViewService.cjs:1](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L1>) | production | 23 |
| [electron/domains/worldview/tests/worldview-domain.test.cjs:1](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L1>) | test | 53 |
