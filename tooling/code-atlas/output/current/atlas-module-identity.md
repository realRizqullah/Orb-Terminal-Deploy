# Backend Identity

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-identity.md>)

Compiles versioned Entity identity and knowledge snapshots with scoped retrieval.

Owns: electron/engines/backend-identity/ and electron/domains/entity/knowledge/backend-identity-service.cjs. This ownership is editorial; source locations and import edges below are generated facts.

10 source files; 113 callable declarations; 20 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [inspect](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-ebd4d51cf2982e51>) | [electron/domains/entity/knowledge/backend-identity-service.cjs:22](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L22>) | FunctionDeclaration |
| [discoverCapabilities](<atlas-symbol-file-electron--engines--backend-identity--capability-registry.cjs.md#s-68c0a769302d6068>) | [electron/engines/backend-identity/capability-registry.cjs:2](<../../../../electron/engines/backend-identity/capability-registry.cjs#L2>) | FunctionDeclaration |
| [executeCapability](<atlas-symbol-file-electron--engines--backend-identity--capability-registry.cjs.md#s-2c8e0b5c5514fd41>) | [electron/engines/backend-identity/capability-registry.cjs:6](<../../../../electron/engines/backend-identity/capability-registry.cjs#L6>) | FunctionDeclaration |
| [isReadOnlyOperation](<atlas-symbol-file-electron--engines--backend-identity--capability-registry.cjs.md#s-c06d3614cc2ff2dc>) | [electron/engines/backend-identity/capability-registry.cjs:10](<../../../../electron/engines/backend-identity/capability-registry.cjs#L10>) | FunctionDeclaration |
| [encodeConnections](<atlas-symbol-file-electron--engines--backend-identity--connector-encoder.cjs.md#s-4cb717248b131954>) | [electron/engines/backend-identity/connector-encoder.cjs:2](<../../../../electron/engines/backend-identity/connector-encoder.cjs#L2>) | FunctionDeclaration |
| [capture](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-1f99e7da5df73158>) | [electron/engines/backend-identity/identity-compiler.cjs:150](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L150>) | FunctionDeclaration |
| [generate](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-f539d3e969846edf>) | [electron/engines/backend-identity/identity-compiler.cjs:254](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L254>) | FunctionDeclaration |
| [status](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-1d61d04d4313288f>) | [electron/engines/backend-identity/identity-compiler.cjs:442](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L442>) | FunctionDeclaration |
| [createIdentityRuntime](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-f3672ac091501d51>) | [electron/engines/backend-identity/identity-runtime.cjs:14](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L14>) | FunctionDeclaration |
| [chunkMarkdown](<atlas-symbol-file-electron--engines--backend-identity--markdown-chunker.cjs.md#s-647ff3dd5dad92e8>) | [electron/engines/backend-identity/markdown-chunker.cjs:5](<../../../../electron/engines/backend-identity/markdown-chunker.cjs#L5>) | FunctionDeclaration |
| [describePackageSources](<atlas-symbol-file-electron--engines--backend-identity--package-sources.cjs.md#s-c0728523774959cf>) | [electron/engines/backend-identity/package-sources.cjs:2](<../../../../electron/engines/backend-identity/package-sources.cjs#L2>) | FunctionDeclaration |
| [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) | [electron/engines/backend-identity/snapshot-store.cjs:37](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L37>) | FunctionDeclaration |
| [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) | [electron/engines/backend-identity/snapshot-store.cjs:48](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L48>) | FunctionDeclaration |
| [readVersion](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-bf113fde6aa08bd0>) | [electron/engines/backend-identity/snapshot-store.cjs:63](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L63>) | FunctionDeclaration |
| [current](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6d2922d2d787c59a>) | [electron/engines/backend-identity/snapshot-store.cjs:87](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L87>) | FunctionDeclaration |
| [index](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-96f36b0a631c8e86>) | [electron/engines/backend-identity/snapshot-store.cjs:118](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L118>) | FunctionDeclaration |
| [getChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-b1a942f95dc3351a>) | [electron/engines/backend-identity/snapshot-store.cjs:145](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L145>) | FunctionDeclaration |
| [putChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-ffdd018c5d7fbd65>) | [electron/engines/backend-identity/snapshot-store.cjs:163](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L163>) | FunctionDeclaration |
| [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) | [electron/engines/backend-identity/snapshot-store.cjs:176](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L176>) | FunctionDeclaration |
| [recordAttempt](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-e76f6c9bde9d35ab>) | [electron/engines/backend-identity/snapshot-store.cjs:253](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L253>) | FunctionDeclaration |
| [lastAttempt](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-8fb02e949871697f>) | [electron/engines/backend-identity/snapshot-store.cjs:261](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L261>) | FunctionDeclaration |
| [inspect.authorize](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-e0e1dacd9037cd06>) | [electron/domains/entity/knowledge/backend-identity-service.cjs:28](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L28>) | MethodDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Connectors](<atlas-module-connectors.md>): 1 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:12](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L12>).
- [Entity domain](<atlas-module-entity-domain.md>): 2 import sites; example [electron/domains/entity/knowledge/backend-identity-service.cjs:7](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L7>).
- [Knowledge indexing and source access](<atlas-module-knowledge.md>): 1 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:11](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L11>).
- [Shared deterministic infrastructure](<atlas-module-shared.md>): 3 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:5](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L5>).
- [Vault and OCR](<atlas-module-vault.md>): 1 import sites; example [electron/engines/backend-identity/identity-compiler.cjs:13](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L13>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Assigned Agents and jurisdiction](<atlas-module-agents.md>): 1 import sites; example [electron/ai/agents/entity-agents.cjs:44](<../../../../electron/ai/agents/entity-agents.cjs#L44>).
- [WorldView desktop IPC](<atlas-module-worldview.md>): 1 import sites; example [electron/core/ipc/worldview-ipc.cjs:18](<../../../../electron/core/ipc/worldview-ipc.cjs#L18>).

## Contracts

- [inputSchema](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-e8135b21c80ea439>) — zod-syntax-candidate; local schema/type.
- [scopeSchema](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-cb16f882fe7b60d6>) — zod-syntax-candidate; local schema/type.
- [createIdentityRuntime.searchChunks.{       query = "",       offset = 0,       limit = 10,     }](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-d786cad21d488cd8>) — zod-syntax-candidate; local schema/type.
- [createIdentityRuntime.listTopics.{ offset = 0, limit = 100 }](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-b0a182287303d229>) — zod-syntax-candidate; local schema/type.
- [id](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-1bfe98485f0c4d72>) — zod-syntax-candidate; local schema/type.
- [hash](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-d1d72cee1bd5a7d9>) — zod-syntax-candidate; local schema/type.
- [sourceId](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-deebf62f18607b91>) — zod-syntax-candidate; local schema/type.
- [connectionSchema](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-1fd2e5bacacc138b>) — zod-syntax-candidate; local schema/type.
- [historicalConnectionSchema](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-df6e5783b8f39962>) — zod-syntax-candidate; local schema/type.
- [storedConnectionSchema.current](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-91841d8ba84f39e4>) — zod-syntax-candidate; local schema/type.
- [storedConnectionSchema.historical](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-e25da7a5d56a0de2>) — zod-syntax-candidate; local schema/type.
- [chunkReference](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-7ebc09bd775b4690>) — zod-syntax-candidate; local schema/type.
- [chunkSchema](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-f0f76f989914bc85>) — zod-syntax-candidate; local schema/type.
- [sourceSchema](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-7cf1cf91443f7b03>) — zod-syntax-candidate; local schema/type.
- [capabilitySchema](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-951458099c264c47>) — zod-syntax-candidate; local schema/type.
- [logSchema](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-603ee83497cdb137>) — zod-syntax-candidate; local schema/type.
- [manifestSchema](<atlas-symbol-file-electron--engines--backend-identity--schema.cjs.md#s-7c2508329d2eb74e>) — zod-syntax-candidate; local schema/type.
- [pointerSchema](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-54b13e0b708e3a62>) — zod-syntax-candidate; local schema/type.
- [attemptSchema](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-81c22d420ab24fb4>) — zod-syntax-candidate; local schema/type.
- [index.schema](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-00137ee6382cfaef>) — zod-syntax-candidate; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/backend-identity.test.cjs:1](<../../../../electron/backend-identity.test.cjs#L1>) | test | 49 |
| [electron/domains/entity/knowledge/backend-identity-service.cjs:1](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L1>) | production | 3 |
| [electron/engines/backend-identity/capability-registry.cjs:1](<../../../../electron/engines/backend-identity/capability-registry.cjs#L1>) | production | 3 |
| [electron/engines/backend-identity/connector-encoder.cjs:1](<../../../../electron/engines/backend-identity/connector-encoder.cjs#L1>) | production | 2 |
| [electron/engines/backend-identity/identity-compiler.cjs:1](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L1>) | production | 20 |
| [electron/engines/backend-identity/identity-runtime.cjs:1](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L1>) | production | 19 |
| [electron/engines/backend-identity/markdown-chunker.cjs:1](<../../../../electron/engines/backend-identity/markdown-chunker.cjs#L1>) | production | 3 |
| [electron/engines/backend-identity/package-sources.cjs:1](<../../../../electron/engines/backend-identity/package-sources.cjs#L1>) | production | 1 |
| [electron/engines/backend-identity/schema.cjs:1](<../../../../electron/engines/backend-identity/schema.cjs#L1>) | production | 16 |
| [electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>) | production | 17 |
