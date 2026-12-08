# electron/engines/backend-identity/snapshot-store.cjs: symbols

[Atlas](<atlas-index.md>) / [Backend Identity](<atlas-module-identity.md>) / [electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>) (Module)
- [pointerSchema](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-54b13e0b708e3a62>) (SchemaBinding)
- [attemptSchema](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-81c22d420ab24fb4>) (SchemaBinding)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) (FunctionDeclaration)
- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) (FunctionDeclaration)
- [readVersion](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-bf113fde6aa08bd0>) (FunctionDeclaration)
- [current](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6d2922d2d787c59a>) (FunctionDeclaration)
- [current.&lt;anonymous@104:47&gt;](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-d352b1388de7f853>) (ArrowFunction)
- [current.&lt;anonymous@109:49&gt;](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-46fc5ff63d50b150>) (ArrowFunction)
- [index](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-96f36b0a631c8e86>) (FunctionDeclaration)
- [index.schema](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-00137ee6382cfaef>) (SchemaBinding)
- [index.&lt;anonymous@139:16&gt;](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-ac2cf2c7cfa84014>) (ArrowFunction)
- [getChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-b1a942f95dc3351a>) (FunctionDeclaration)
- [putChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-ffdd018c5d7fbd65>) (FunctionDeclaration)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) (FunctionDeclaration)
- [publish.&lt;anonymous@182:5&gt;](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-1a14483469b18bbf>) (ArrowFunction)
- [recordAttempt](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-e76f6c9bde9d35ab>) (FunctionDeclaration)
- [lastAttempt](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-8fb02e949871697f>) (FunctionDeclaration)

<a id="s-92351d084d994c00"></a>

## electron/engines/backend-identity/snapshot-store.cjs

[electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>) · Module · production · [Backend Identity](<atlas-module-identity.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- require — module-loader; [electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)
- require — module-loader; [electron/engines/backend-identity/snapshot-store.cjs:2](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L2>)
- require — module-loader; [electron/engines/backend-identity/snapshot-store.cjs:3](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L3>)
- require — module-loader; [electron/engines/backend-identity/snapshot-store.cjs:7](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L7>)
- require — module-loader; [electron/engines/backend-identity/snapshot-store.cjs:19](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L19>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-54b13e0b708e3a62"></a>

## pointerSchema

[electron/engines/backend-identity/snapshot-store.cjs:20](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L20>) · SchemaBinding · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- z .object({ schemaVersion: z.literal(1), identityVersion: hashSchema, manifestHash: hashSchema, }) .strict — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:20](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L20>)
- z .object — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:20](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L20>)
- z.literal — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:22](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L22>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-81c22d420ab24fb4"></a>

## attemptSchema

[electron/engines/backend-identity/snapshot-store.cjs:27](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L27>) · SchemaBinding · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- z .object({ at: z.string().datetime(), outcome: z.enum(&#91;"succeeded", "reused", "failed"&#93;), identityVersion: hashSchema.nullable(), error: z.string().max(2000).nullable(), }) .stric — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:27](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L27>)
- z .object — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:27](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L27>)
- z.string().datetime — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:29](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L29>)
- z.string — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:29](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L29>)
- z.enum — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:30](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L30>)
- hashSchema.nullable — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:31](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L31>)
- z.string().max(2000).nullable — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:32](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L32>)
- z.string().max — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:32](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L32>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-7a0279f7b55844de"></a>

## location

[electron/engines/backend-identity/snapshot-store.cjs:37](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L37>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Resolves only fixed engine paths and validated ID/hash segments, rejecting links at every existing parent.

Purpose evidence: jsdoc.

Exported as: location ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| parts | {} | compiler-inferred | required, rest |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/engines/backend-identity/snapshot-store.cjs:43](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L43>)

**Called by (statically resolved):**

- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:49](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L49>)
- [putChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-ffdd018c5d7fbd65>) — [electron/engines/backend-identity/snapshot-store.cjs:173](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L173>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:199](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L199>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:201](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L201>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:204](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L204>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:234](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L234>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:243](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L243>)
- [recordAttempt](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-e76f6c9bde9d35ab>) — [electron/engines/backend-identity/snapshot-store.cjs:256](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L256>)

Unresolved / external call sites: 4.

- fs.realpath — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:38](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L38>)
- /^&#91;a-zA-Z0-9_.-&#93;+$/.test — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:40](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L40>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:41](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L41>)
- path.join — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:42](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L42>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-6de7bd9923da9ee8"></a>

## read

[electron/engines/backend-identity/snapshot-store.cjs:48](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L48>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Reads bounded engine-owned JSON. Missing optional records remain absent; corruption is explicit and never silently overwritten.

Purpose evidence: jsdoc.

Exported as: read ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| parts | any | compiler-inferred | required |
| schema | any | compiler-inferred | required |
| missing | boolean | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:49](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L49>)

**Called by (statically resolved):**

- [readVersion](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-bf113fde6aa08bd0>) — [electron/engines/backend-identity/snapshot-store.cjs:66](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L66>)
- [current](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6d2922d2d787c59a>) — [electron/engines/backend-identity/snapshot-store.cjs:89](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L89>)
- [index](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-96f36b0a631c8e86>) — [electron/engines/backend-identity/snapshot-store.cjs:123](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L123>)
- [getChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-b1a942f95dc3351a>) — [electron/engines/backend-identity/snapshot-store.cjs:148](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L148>)
- [putChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-ffdd018c5d7fbd65>) — [electron/engines/backend-identity/snapshot-store.cjs:165](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L165>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:212](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L212>)
- [lastAttempt](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-8fb02e949871697f>) — [electron/engines/backend-identity/snapshot-store.cjs:263](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L263>)

Unresolved / external call sites: 7.

- fs.stat — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:51](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L51>)
- stat.isFile — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:52](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L52>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:53](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L53>)
- schema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:54](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L54>)
- JSON.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:54](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L54>)
- fs.readFile — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:54](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L54>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:57](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L57>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-bf113fde6aa08bd0"></a>

## readVersion

[electron/engines/backend-identity/snapshot-store.cjs:63](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L63>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Returns a validated immutable version, without exposing absolute filesystem paths in its public manifest.

Purpose evidence: jsdoc.

Exported as: readVersion ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |
| version | any | compiler-inferred | required |
| missing | boolean | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:66](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L66>)

**Called by (statically resolved):**

- [generate.compileIdentity](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-06dcf38dc3b100c8>) — [electron/engines/backend-identity/identity-compiler.cjs:335](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L335>)
- [current](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6d2922d2d787c59a>) — [electron/engines/backend-identity/snapshot-store.cjs:96](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L96>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:192](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L192>)

Unresolved / external call sites: 4.

- idSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:64](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L64>)
- hashSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:65](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L65>)
- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:77](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L77>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:83](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L83>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-6d2922d2d787c59a"></a>

## current

[electron/engines/backend-identity/snapshot-store.cjs:87](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L87>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Follows an integrity-checked current pointer. No record is created just by opening an inspector.

Purpose evidence: jsdoc.

Exported as: current ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:89](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L89>)
- [readVersion](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-bf113fde6aa08bd0>) — [electron/engines/backend-identity/snapshot-store.cjs:96](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L96>)

**Called by (statically resolved):**

- [&lt;anonymous@183:122&gt;.&lt;anonymous@184:17&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-432a7be95c4ed388>) — [electron/backend-identity.test.cjs:211](<../../../../electron/backend-identity.test.cjs#L211>)
- [&lt;anonymous@225:102&gt;.&lt;anonymous@226:17&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-1b95b79904848bb5>) — [electron/backend-identity.test.cjs:286](<../../../../electron/backend-identity.test.cjs#L286>)
- [&lt;anonymous@593:116&gt;.&lt;anonymous@594:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-6360dcc0635f9f15>) — [electron/backend-identity.test.cjs:617](<../../../../electron/backend-identity.test.cjs#L617>)
- [status](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-1d61d04d4313288f>) — [electron/engines/backend-identity/identity-compiler.cjs:444](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L444>)

Unresolved / external call sites: 5.

- idSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:88](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L88>)
- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:97](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L97>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:98](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L98>)
- manifest.connections.inputs.map — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:104](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L104>)
- manifest.connections.outputs.map — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:109](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L109>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:211](<../../../../electron/backend-identity.test.cjs#L211>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:286](<../../../../electron/backend-identity.test.cjs#L286>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:617](<../../../../electron/backend-identity.test.cjs#L617>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-d352b1388de7f853"></a>

## current.&lt;anonymous@104:47&gt;

[electron/engines/backend-identity/snapshot-store.cjs:104](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L104>) · ArrowFunction · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [current](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6d2922d2d787c59a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connection | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-46fc5ff63d50b150"></a>

## current.&lt;anonymous@109:49&gt;

[electron/engines/backend-identity/snapshot-store.cjs:109](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L109>) · ArrowFunction · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [current](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6d2922d2d787c59a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connection | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-96f36b0a631c8e86"></a>

## index

[electron/engines/backend-identity/snapshot-store.cjs:118](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L118>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Retrieves compact chunk descriptors or full capability contracts from an immutable, hash-checked snapshot.

Purpose evidence: jsdoc.

Exported as: index ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| manifest | any | compiler-inferred | required |
| kind | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:123](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L123>)

**Called by (statically resolved):**

- [&lt;anonymous@183:122&gt;.&lt;anonymous@184:17&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-432a7be95c4ed388>) — [electron/backend-identity.test.cjs:193](<../../../../electron/backend-identity.test.cjs#L193>)
- [&lt;anonymous@183:122&gt;.&lt;anonymous@184:17&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-432a7be95c4ed388>) — [electron/backend-identity.test.cjs:194](<../../../../electron/backend-identity.test.cjs#L194>)
- [createIdentityRuntime.getChunk](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-29a452afb89fd235>) — [electron/engines/backend-identity/identity-runtime.cjs:78](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L78>)
- [createIdentityRuntime.searchChunks](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-20cff2901c3b4e03>) — [electron/engines/backend-identity/identity-runtime.cjs:101](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L101>)
- [createIdentityRuntime.listTopics](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-ce2a3585d4984a6b>) — [electron/engines/backend-identity/identity-runtime.cjs:154](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L154>)
- [createIdentityRuntime.listCapabilities](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-3148355880ff347e>) — [electron/engines/backend-identity/identity-runtime.cjs:189](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L189>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:208](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L208>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:209](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L209>)

Unresolved / external call sites: 3.

- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:135](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L135>)
- value.some — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:139](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L139>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:141](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L141>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:193](<../../../../electron/backend-identity.test.cjs#L193>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:194](<../../../../electron/backend-identity.test.cjs#L194>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-00137ee6382cfaef"></a>

## index.schema

[electron/engines/backend-identity/snapshot-store.cjs:120](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L120>) · SchemaBinding · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [index](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-96f36b0a631c8e86>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- z .array(capabilities ? capabilitySchema : chunkReference) .max — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:120](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L120>)
- z .array — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:120](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L120>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-ac2cf2c7cfa84014"></a>

## index.&lt;anonymous@139:16&gt;

[electron/engines/backend-identity/snapshot-store.cjs:139](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L139>) · ArrowFunction · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [index](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-96f36b0a631c8e86>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-b1a942f95dc3351a"></a>

## getChunk

[electron/engines/backend-identity/snapshot-store.cjs:145](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L145>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Reads one content-addressed chunk after its manifest membership was checked by the runtime.

Purpose evidence: jsdoc.

Exported as: getChunk ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |
| reference | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:148](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L148>)

**Called by (statically resolved):**

- [createIdentityRuntime.getChunk](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-29a452afb89fd235>) — [electron/engines/backend-identity/identity-runtime.cjs:82](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L82>)
- [createIdentityRuntime.searchChunks](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-20cff2901c3b4e03>) — [electron/engines/backend-identity/identity-runtime.cjs:113](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L113>)
- [createIdentityRuntime.searchChunks](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-20cff2901c3b4e03>) — [electron/engines/backend-identity/identity-runtime.cjs:132](<../../../../electron/engines/backend-identity/identity-runtime.cjs#L132>)

Unresolved / external call sites: 6.

- idSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:146](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L146>)
- hashSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:147](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L147>)
- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:156](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L156>)
- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:157](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L157>)
- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:157](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L157>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:159](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L159>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-ffdd018c5d7fbd65"></a>

## putChunk

[electron/engines/backend-identity/snapshot-store.cjs:163](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L163>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Writes a new content-addressed chunk once, reusing validated unchanged knowledge across snapshot versions.

Purpose evidence: jsdoc.

Exported as: putChunk ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| chunk | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:165](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L165>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/engines/backend-identity/snapshot-store.cjs:173](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L173>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:173](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L173>)

**Called by (statically resolved):**

- [&lt;anonymous@593:116&gt;.&lt;anonymous@594:11&gt;.&lt;anonymous@598:24&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-e7affe5b81ca05cd>) — [electron/backend-identity.test.cjs:599](<../../../../electron/backend-identity.test.cjs#L599>)
- [generate.compileIdentity.encodeSource](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-80e161a08d14a00f>) — [electron/engines/backend-identity/identity-compiler.cjs:305](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L305>)

Unresolved / external call sites: 3.

- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:167](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L167>)
- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:167](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L167>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:168](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L168>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:599](<../../../../electron/backend-identity.test.cjs#L599>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-820d46294866145e"></a>

## publish

[electron/engines/backend-identity/snapshot-store.cjs:176](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L176>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Publishes metadata only after all validated chunks and both indexes are durable. Existing versions remain immutable.

Purpose evidence: jsdoc.

Exported as: publish ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| manifest | any | compiler-inferred | required |
| chunks | any | compiler-inferred | required |
| capabilities | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readVersion](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-bf113fde6aa08bd0>) — [electron/engines/backend-identity/snapshot-store.cjs:192](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L192>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/engines/backend-identity/snapshot-store.cjs:199](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L199>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:199](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L199>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/engines/backend-identity/snapshot-store.cjs:200](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L200>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:201](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L201>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/engines/backend-identity/snapshot-store.cjs:204](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L204>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:204](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L204>)
- [index](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-96f36b0a631c8e86>) — [electron/engines/backend-identity/snapshot-store.cjs:208](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L208>)
- [index](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-96f36b0a631c8e86>) — [electron/engines/backend-identity/snapshot-store.cjs:209](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L209>)
- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:212](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L212>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/engines/backend-identity/snapshot-store.cjs:234](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L234>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:234](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L234>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/engines/backend-identity/snapshot-store.cjs:242](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L242>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:243](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L243>)

**Called by (statically resolved):**

- [&lt;anonymous@183:122&gt;.&lt;anonymous@184:17&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-432a7be95c4ed388>) — [electron/backend-identity.test.cjs:199](<../../../../electron/backend-identity.test.cjs#L199>)
- [generate.compileIdentity](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-06dcf38dc3b100c8>) — [electron/engines/backend-identity/identity-compiler.cjs:403](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L403>)

Unresolved / external call sites: 12.

- manifestSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:177](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L177>)
- Object.values — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:178](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L178>)
- Array.isArray — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:179](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L179>)
- connectionSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:180](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L180>)
- &#91;manifest, chunks, capabilities&#93;.some — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:181](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L181>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:185](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L185>)
- Error — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:207](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L207>)
- digest — signature-only-candidate; [electron/engines/backend-identity/snapshot-store.cjs:220](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L220>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:199](<../../../../electron/backend-identity.test.cjs#L199>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-1a14483469b18bbf"></a>

## publish.&lt;anonymous@182:5&gt;

[electron/engines/backend-identity/snapshot-store.cjs:182](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L182>) · ArrowFunction · production · [Backend Identity](<atlas-module-identity.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- Buffer.byteLength — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:182](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L182>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:182](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L182>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-e76f6c9bde9d35ab"></a>

## recordAttempt

[electron/engines/backend-identity/snapshot-store.cjs:253](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L253>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Records the latest explicit compilation attempt separately so a failure cannot replace a good immutable snapshot.

Purpose evidence: jsdoc.

Exported as: recordAttempt ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |
| attempt | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/engines/backend-identity/snapshot-store.cjs:255](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L255>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:256](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L256>)

**Called by (statically resolved):**

- [generate.compileIdentity](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-06dcf38dc3b100c8>) — [electron/engines/backend-identity/identity-compiler.cjs:410](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L410>)
- [generate.compileIdentity](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-06dcf38dc3b100c8>) — [electron/engines/backend-identity/identity-compiler.cjs:423](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L423>)

Unresolved / external call sites: 2.

- idSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:254](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L254>)
- attemptSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:257](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L257>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-8fb02e949871697f"></a>

## lastAttempt

[electron/engines/backend-identity/snapshot-store.cjs:261](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L261>) · FunctionDeclaration · production · [Backend Identity](<atlas-module-identity.md>)

Returns only the most recent manual attempt; this read does not create metadata or compile anything.

Purpose evidence: jsdoc.

Exported as: lastAttempt ([electron/engines/backend-identity/snapshot-store.cjs:1](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L1>)).

Lexical owner: [electron/engines/backend-identity/snapshot-store.cjs](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-92351d084d994c00>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [read](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-6de7bd9923da9ee8>) — [electron/engines/backend-identity/snapshot-store.cjs:263](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L263>)

**Called by (statically resolved):**

- [status](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-1d61d04d4313288f>) — [electron/engines/backend-identity/identity-compiler.cjs:454](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L454>)

Unresolved / external call sites: 1.

- idSchema.parse — external-or-dynamic-dispatch; [electron/engines/backend-identity/snapshot-store.cjs:262](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L262>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:24](<../../../../electron/backend-identity.test.cjs#L24>) — file-import-only; coverage not established.
