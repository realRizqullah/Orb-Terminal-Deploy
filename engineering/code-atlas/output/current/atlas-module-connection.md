# Connection relationships

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-connection.md>)

Owns relationship identity, endpoint semantics, metadata persistence and direct relationship queries.

Owns: electron/domains/connection/. This ownership is editorial; source locations and import edges below are generated facts.

4 source files; 23 callable declarations; 5 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [identifier](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-d0a919e5ca1c329b>) | [electron/domains/connection/contracts/connection-schema.cjs:3](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L3>) | SchemaBinding |
| [connectorSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-05f4c152e1abcd4e>) | [electron/domains/connection/contracts/connection-schema.cjs:28](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L28>) | SchemaBinding |
| [legacyConnectorSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-e779206b98040372>) | [electron/domains/connection/contracts/connection-schema.cjs:32](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L32>) | VariableDeclaration |
| [connectionSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8cd930870f019417>) | [electron/domains/connection/contracts/connection-schema.cjs:36](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L36>) | SchemaBinding |
| [Connection](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-e0721758694ed71c>) | [electron/domains/connection/model/Connection.cjs:8](<../../../../electron/domains/connection/model/Connection.cjs#L8>) | ClassDeclaration |
| [directConnections](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-1252758896e0c5f5>) | [electron/domains/connection/queries/connection-queries.cjs:5](<../../../../electron/domains/connection/queries/connection-queries.cjs#L5>) | FunctionDeclaration |
| [Connection.fromRecord](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-b51a59c65841423b>) | [electron/domains/connection/model/Connection.cjs:20](<../../../../electron/domains/connection/model/Connection.cjs#L20>) | MethodDeclaration |
| [Connection.getSnapshot](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-bce81fd6fd579b73>) | [electron/domains/connection/model/Connection.cjs:37](<../../../../electron/domains/connection/model/Connection.cjs#L37>) | MethodDeclaration |
| [Connection.withMetadata](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-5a9e7a221eb11823>) | [electron/domains/connection/model/Connection.cjs:41](<../../../../electron/domains/connection/model/Connection.cjs#L41>) | MethodDeclaration |
| [Connection.toRecord](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-1ec1180ee79a29ad>) | [electron/domains/connection/model/Connection.cjs:45](<../../../../electron/domains/connection/model/Connection.cjs#L45>) | MethodDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Entity domain](<atlas-module-entity-domain.md>): 1 import sites; example [electron/domains/connection/repositories/connection-store.cjs:13](<../../../../electron/domains/connection/repositories/connection-store.cjs#L13>).
- [Shared deterministic infrastructure](<atlas-module-shared.md>): 4 import sites; example [electron/domains/connection/model/Connection.cjs:5](<../../../../electron/domains/connection/model/Connection.cjs#L5>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Connectors](<atlas-module-connectors.md>): 1 import sites; example [electron/domains/entity/connector-store.cjs:2](<../../../../electron/domains/entity/connector-store.cjs#L2>).
- [WorldView domain aggregate](<atlas-module-worldview-domain.md>): 10 import sites; example [electron/domains/worldview/contracts/worldview-schema.cjs:2](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L2>).

## Contracts

- [identifier](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-d0a919e5ca1c329b>) — zod-syntax-candidate; exported.
- [legacyAnchorId](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-2409e3eff815c976>) — zod-syntax-candidate; local schema/type.
- [connectorFields](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-08bd9904d2abdd24>) — zod-syntax-candidate; local schema/type.
- [connectorSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-05f4c152e1abcd4e>) — zod-syntax-candidate; exported.
- [connectionSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8cd930870f019417>) — zod-syntax-candidate; exported.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>) | production | 8 |
| [electron/domains/connection/model/Connection.cjs:1](<../../../../electron/domains/connection/model/Connection.cjs#L1>) | production | 6 |
| [electron/domains/connection/queries/connection-queries.cjs:1](<../../../../electron/domains/connection/queries/connection-queries.cjs#L1>) | production | 3 |
| [electron/domains/connection/repositories/connection-store.cjs:1](<../../../../electron/domains/connection/repositories/connection-store.cjs#L1>) | production | 13 |
