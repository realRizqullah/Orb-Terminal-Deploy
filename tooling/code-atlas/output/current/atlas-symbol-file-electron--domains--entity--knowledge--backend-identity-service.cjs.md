# electron/domains/entity/knowledge/backend-identity-service.cjs: symbols

[Atlas](<atlas-index.md>) / [Backend Identity](<atlas-module-identity.md>) / [electron/domains/entity/knowledge/backend-identity-service.cjs:1](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/entity/knowledge/backend-identity-service.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-a933e1809adef89a>) (Module)
- [inputSchema](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-e8135b21c80ea439>) (SchemaBinding)
- [inspect](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-ebd4d51cf2982e51>) (FunctionDeclaration)
- [inspect.authorize](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-e0e1dacd9037cd06>) (MethodDeclaration)

<a id="s-a933e1809adef89a"></a>

## electron/domains/entity/knowledge/backend-identity-service.cjs

[electron/domains/entity/knowledge/backend-identity-service.cjs:1](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L1>) · Module · production · [Backend Identity](<atlas-module-identity.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- require — module-loader; [electron/domains/entity/knowledge/backend-identity-service.cjs:1](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L1>)
- require — module-loader; [electron/domains/entity/knowledge/backend-identity-service.cjs:2](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L2>)
- require — module-loader; [electron/domains/entity/knowledge/backend-identity-service.cjs:6](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L6>)
- require — module-loader; [electron/domains/entity/knowledge/backend-identity-service.cjs:7](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L7>)
- require — module-loader; [electron/domains/entity/knowledge/backend-identity-service.cjs:10](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L10>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:27](<../../../../electron/backend-identity.test.cjs#L27>) — file-import-only; coverage not established.

<a id="s-e8135b21c80ea439"></a>

## inputSchema

[electron/domains/entity/knowledge/backend-identity-service.cjs:11](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L11>) · SchemaBinding · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/entity/knowledge/backend-identity-service.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-a933e1809adef89a>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 17.

- z .object({ vaultPath: z.string(), id: idSchema, version: hashSchema.optional(), query: z.string().max(200).optional(), offset: z.number().int().min(0).max(2048).optional(), limit: — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:11](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L11>)
- z .object — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:11](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L11>)
- z.string — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:13](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L13>)
- hashSchema.optional — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:15](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L15>)
- z.string().max(200).optional — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:16](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L16>)
- z.string().max — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:16](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L16>)
- z.string — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:16](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L16>)
- z.number().int().min(0).max(2048).optional — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:17](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L17>)
- 9 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:27](<../../../../electron/backend-identity.test.cjs#L27>) — file-import-only; coverage not established.

<a id="s-ebd4d51cf2982e51"></a>

## inspect

[electron/domains/entity/knowledge/backend-identity-service.cjs:22](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L22>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Restricts the inspector to local reading/manual compilation. There is deliberately no renderer capability-execution or caller-supplied permission endpoint.

Purpose evidence: jsdoc.

Exported as: inspect ([electron/domains/entity/knowledge/backend-identity-service.cjs:1](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/backend-identity-service.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-a933e1809adef89a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| operation | any | compiler-inferred | required |
| raw | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [createIdentityRuntime](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-f3672ac091501d51>) — [electron/domains/entity/knowledge/backend-identity-service.cjs:26](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L26>)

**Called by (statically resolved):**

- [&lt;anonymous@638:111&gt;.&lt;anonymous@639:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-422d521e80502c05>) — [electron/backend-identity.test.cjs:676](<../../../../electron/backend-identity.test.cjs#L676>)
- [&lt;anonymous@638:111&gt;.&lt;anonymous@639:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-422d521e80502c05>) — [electron/backend-identity.test.cjs:680](<../../../../electron/backend-identity.test.cjs#L680>)
- [registerWorldViewIpc.inspectIdentity](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-4e290dddd18d93d9>) — [electron/core/ipc/worldview-ipc.cjs:18](<../../../../electron/core/ipc/worldview-ipc.cjs#L18>)

Unresolved / external call sites: 9.

- inputSchema.parse — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:23](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L23>)
- path.resolve — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:24](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L24>)
- path.resolve — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:24](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L24>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:25](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L25>)
- runtime.getIdentity — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:48](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L48>)
- runtime.generate — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:49](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L49>)
- runtime.searchChunks — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:50](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L50>)
- runtime.listCapabilities — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:51](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L51>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:676](<../../../../electron/backend-identity.test.cjs#L676>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:680](<../../../../electron/backend-identity.test.cjs#L680>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:27](<../../../../electron/backend-identity.test.cjs#L27>) — file-import-only; coverage not established.

<a id="s-e0e1dacd9037cd06"></a>

## inspect.authorize

[electron/domains/entity/knowledge/backend-identity-service.cjs:28](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L28>) · MethodDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

The outer trusted IPC verifies the active root; this policy additionally verifies entity existence on every operation.

Purpose evidence: jsdoc.

Lexical owner: [inspect](<atlas-symbol-file-electron--domains--entity--knowledge--backend-identity-service.cjs.md#s-ebd4d51cf2982e51>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { root: requestedRoot, entityId, permission } | { root: any; entityId: any; permission: any; } | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- &#91;"entity:read", "knowledge:read", "identity:compile"&#93;.includes — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/backend-identity-service.cjs:31](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L31>)
- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/entity/knowledge/backend-identity-service.cjs:36](<../../../../electron/domains/entity/knowledge/backend-identity-service.cjs#L36>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:27](<../../../../electron/backend-identity.test.cjs#L27>) — file-import-only; coverage not established.
