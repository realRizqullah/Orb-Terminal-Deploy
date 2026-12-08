# electron/ai/model-access.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/model-access.cjs:1](<../../../../electron/ai/model-access.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/model-access.cjs](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-874296a0413b3682>) (Module)
- [connectionInput](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-03ff6b5224c01fcc>) (SchemaBinding)
- [identifyProvider](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-72f115f35f99d257>) (FunctionDeclaration)
- [ModelAccess](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a5e4ab561a2312db>) (ClassDeclaration)
- [ModelAccess.constructor](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-d0a09a6c05cbaf6a>) (Constructor)
- [ModelAccess.recordCheck](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-5be169bc4793bdd6>) (MethodDeclaration)
- [ModelAccess.failedCheck](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-5239bbe48f0f3078>) (MethodDeclaration)
- [ModelAccess.clearChecks](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a2ac5a4876fcbcc9>) (MethodDeclaration)
- [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>) (MethodDeclaration)
- [ModelAccess.connect.get](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-1f2ac6a9e3f96874>) (ArrowFunction)
- [ModelAccess.connect.&lt;anonymous@91:47&gt;](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-497a5447729a2598>) (ArrowFunction)

<a id="s-874296a0413b3682"></a>

## electron/ai/model-access.cjs

[electron/ai/model-access.cjs:1](<../../../../electron/ai/model-access.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [electron/ai/model-access.cjs:2](<../../../../electron/ai/model-access.cjs#L2>)
- require — module-loader; [electron/ai/model-access.cjs:3](<../../../../electron/ai/model-access.cjs#L3>)
- require — module-loader; [electron/ai/model-access.cjs:4](<../../../../electron/ai/model-access.cjs#L4>)
- require — module-loader; [electron/ai/model-access.cjs:5](<../../../../electron/ai/model-access.cjs#L5>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-03ff6b5224c01fcc"></a>

## connectionInput

[electron/ai/model-access.cjs:7](<../../../../electron/ai/model-access.cjs#L7>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/model-access.cjs](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-874296a0413b3682>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- z .object({ apiKey: z .string() .trim() .min(10) .max(512) .regex(/^&#91;A-Za-z0-9._-&#93;+$/), }) .strict — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:7](<../../../../electron/ai/model-access.cjs#L7>)
- z .object — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:7](<../../../../electron/ai/model-access.cjs#L7>)
- z .string() .trim() .min(10) .max(512) .regex — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:9](<../../../../electron/ai/model-access.cjs#L9>)
- z .string() .trim() .min(10) .max — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:9](<../../../../electron/ai/model-access.cjs#L9>)
- z .string() .trim() .min — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:9](<../../../../electron/ai/model-access.cjs#L9>)
- z .string() .trim — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:9](<../../../../electron/ai/model-access.cjs#L9>)
- z .string — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:9](<../../../../electron/ai/model-access.cjs#L9>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-72f115f35f99d257"></a>

## identifyProvider

[electron/ai/model-access.cjs:20](<../../../../electron/ai/model-access.cjs#L20>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Detect the issuer in the main process before making any request. Unknown formats stop here: probing unrelated services would disclose the secret.

Purpose evidence: jsdoc.

Exported as: identifyProvider ([electron/ai/model-access.cjs:1](<../../../../electron/ai/model-access.cjs#L1>)).

Lexical owner: [electron/ai/model-access.cjs](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-874296a0413b3682>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| apiKey | any | compiler-inferred | required |

Returns: { state: string; providerId: string; message: string; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>) — [electron/ai/model-access.cjs:58](<../../../../electron/ai/model-access.cjs#L58>)
- [&lt;anonymous@18:73&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-0b1e0b965328ac44>) — [electron/ai/model-access.test.cjs:20](<../../../../electron/ai/model-access.test.cjs#L20>)
- [&lt;anonymous@18:73&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-0b1e0b965328ac44>) — [electron/ai/model-access.test.cjs:21](<../../../../electron/ai/model-access.test.cjs#L21>)
- [&lt;anonymous@18:73&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-0b1e0b965328ac44>) — [electron/ai/model-access.test.cjs:22](<../../../../electron/ai/model-access.test.cjs#L22>)

Unresolved / external call sites: 3.

- apiKey.startsWith — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:21](<../../../../electron/ai/model-access.cjs#L21>)
- apiKey.startsWith — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:23](<../../../../electron/ai/model-access.cjs#L23>)
- /^(AIza&#124;AQ\\.)/.test — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:25](<../../../../electron/ai/model-access.cjs#L25>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:20](<../../../../electron/ai/model-access.test.cjs#L20>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:21](<../../../../electron/ai/model-access.test.cjs#L21>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:22](<../../../../electron/ai/model-access.test.cjs#L22>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-a5e4ab561a2312db"></a>

## ModelAccess

[electron/ai/model-access.cjs:38](<../../../../electron/ai/model-access.cjs#L38>) · ClassDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ModelAccess ([electron/ai/model-access.cjs:1](<../../../../electron/ai/model-access.cjs#L1>)).

Lexical owner: [electron/ai/model-access.cjs](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-874296a0413b3682>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-d0a09a6c05cbaf6a"></a>

## ModelAccess.constructor

[electron/ai/model-access.cjs:39](<../../../../electron/ai/model-access.cjs#L39>) · Constructor · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelAccess](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a5e4ab561a2312db>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| credentials | any | compiler-inferred | required |
| { fetchImpl = fetch, now = Date.now } | { fetchImpl?: ((url: any, init?: {}) =&gt; any) &#124; ((url: any, init?: {}) =&gt; any) &#124; ((url: any, init?: {}) =&gt; any); now?: any; } | compiler-inferred | optional, default present |

Returns: ModelAccess (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [registerAiIpc](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-72b9bbec8be3a0eb>) — [electron/ai/ipc.cjs:48](<../../../../electron/ai/ipc.cjs#L48>)
- [harness](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-13c1dd8e8b8e509e>) — [electron/ai/model-access.test.cjs:11](<../../../../electron/ai/model-access.test.cjs#L11>)

Unresolved / external call sites: 1.

- Map — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:44](<../../../../electron/ai/model-access.cjs#L44>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:11](<../../../../electron/ai/model-access.test.cjs#L11>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-5be169bc4793bdd6"></a>

## ModelAccess.recordCheck

[electron/ai/model-access.cjs:46](<../../../../electron/ai/model-access.cjs#L46>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelAccess](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a5e4ab561a2312db>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| result | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [registerAiIpc.&lt;anonymous@245:30&gt;.&lt;anonymous@259:30&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-722c0141bd43e255>) — [electron/ai/ipc.cjs:274](<../../../../electron/ai/ipc.cjs#L274>)

Unresolved / external call sites: 1.

- this.modelChecks.set — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:47](<../../../../electron/ai/model-access.cjs#L47>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-5239bbe48f0f3078"></a>

## ModelAccess.failedCheck

[electron/ai/model-access.cjs:49](<../../../../electron/ai/model-access.cjs#L49>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelAccess](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a5e4ab561a2312db>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| deploymentId | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- this.modelChecks.get — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:50](<../../../../electron/ai/model-access.cjs#L50>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-a2ac5a4876fcbcc9"></a>

## ModelAccess.clearChecks

[electron/ai/model-access.cjs:52](<../../../../electron/ai/model-access.cjs#L52>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelAccess](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a5e4ab561a2312db>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| providerId | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [registerAiIpc.&lt;anonymous@288:28&gt;.&lt;anonymous@289:23&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-0178a032d2ce45a2>) — [electron/ai/ipc.cjs:292](<../../../../electron/ai/ipc.cjs#L292>)
- [registerAiIpc.&lt;anonymous@298:30&gt;.&lt;anonymous@299:23&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-73b1623a5e96d137>) — [electron/ai/ipc.cjs:302](<../../../../electron/ai/ipc.cjs#L302>)
- [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>) — [electron/ai/model-access.cjs:97](<../../../../electron/ai/model-access.cjs#L97>)

Unresolved / external call sites: 3.

- this.modelChecks.keys — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:53](<../../../../electron/ai/model-access.cjs#L53>)
- id.startsWith — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:54](<../../../../electron/ai/model-access.cjs#L54>)
- this.modelChecks.delete — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:54](<../../../../electron/ai/model-access.cjs#L54>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-3cf8d263269c28d9"></a>

## ModelAccess.connect

[electron/ai/model-access.cjs:56](<../../../../electron/ai/model-access.cjs#L56>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelAccess](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a5e4ab561a2312db>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/model-access.cjs:57](<../../../../electron/ai/model-access.cjs#L57>)
- [identifyProvider](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-72f115f35f99d257>) — [electron/ai/model-access.cjs:58](<../../../../electron/ai/model-access.cjs#L58>)
- [parseCredential](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-b69a42e30e64ae53>) — [electron/ai/model-access.cjs:70](<../../../../electron/ai/model-access.cjs#L70>)
- [ModelAccess.clearChecks](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a2ac5a4876fcbcc9>) — [electron/ai/model-access.cjs:97](<../../../../electron/ai/model-access.cjs#L97>)

**Called by (statically resolved):**

- [registerAiIpc.&lt;anonymous@154:31&gt;.&lt;anonymous@155:23&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-905e4a770e66acb4>) — [electron/ai/ipc.cjs:156](<../../../../electron/ai/ipc.cjs#L156>)
- [&lt;anonymous@18:73&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-0b1e0b965328ac44>) — [electron/ai/model-access.test.cjs:24](<../../../../electron/ai/model-access.test.cjs#L24>)
- [&lt;anonymous@30:90&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-8f56f6e4bce9460d>) — [electron/ai/model-access.test.cjs:43](<../../../../electron/ai/model-access.test.cjs#L43>)
- [&lt;anonymous@30:90&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-8f56f6e4bce9460d>) — [electron/ai/model-access.test.cjs:52](<../../../../electron/ai/model-access.test.cjs#L52>)
- [&lt;anonymous@56:99&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-1a060f3770a81a7b>) — [electron/ai/model-access.test.cjs:64](<../../../../electron/ai/model-access.test.cjs#L64>)
- [&lt;anonymous@72:88&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-261b675056116022>) — [electron/ai/model-access.test.cjs:77](<../../../../electron/ai/model-access.test.cjs#L77>)
- [&lt;anonymous@83:72&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-ce297297ca93551a>) — [electron/ai/model-access.test.cjs:94](<../../../../electron/ai/model-access.test.cjs#L94>)
- [&lt;anonymous@102:102&gt;](<atlas-symbol-file-electron--ai--model-access.test.cjs.md#s-91a4f5220217b51c>) — [electron/ai/model-access.test.cjs:111](<../../../../electron/ai/model-access.test.cjs#L111>)

Unresolved / external call sites: 6.

- this.now — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:62](<../../../../electron/ai/model-access.cjs#L62>)
- this.now — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:69](<../../../../electron/ai/model-access.cjs#L69>)
- Adapter — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:87](<../../../../electron/ai/model-access.cjs#L87>)
- adapter.request — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:91](<../../../../electron/ai/model-access.cjs#L91>)
- adapter.listModels — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:95](<../../../../electron/ai/model-access.cjs#L95>)
- this.credentials.save — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:96](<../../../../electron/ai/model-access.cjs#L96>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:24](<../../../../electron/ai/model-access.test.cjs#L24>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:43](<../../../../electron/ai/model-access.test.cjs#L43>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:52](<../../../../electron/ai/model-access.test.cjs#L52>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:64](<../../../../electron/ai/model-access.test.cjs#L64>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:77](<../../../../electron/ai/model-access.test.cjs#L77>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:94](<../../../../electron/ai/model-access.test.cjs#L94>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:111](<../../../../electron/ai/model-access.test.cjs#L111>) — static-call-site; coverage not established.
- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-1f2ac6a9e3f96874"></a>

## ModelAccess.connect.get

[electron/ai/model-access.cjs:75](<../../../../electron/ai/model-access.cjs#L75>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | string | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Error — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:76](<../../../../electron/ai/model-access.cjs#L76>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-497a5447729a2598"></a>

## ModelAccess.connect.&lt;anonymous@91:47&gt;

[electron/ai/model-access.cjs:91](<../../../../electron/ai/model-access.cjs#L91>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| response | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- response.body?.cancel — external-or-dynamic-dispatch; [electron/ai/model-access.cjs:92](<../../../../electron/ai/model-access.cjs#L92>)

**Related tests / acceptance harnesses:**

- [electron/ai/model-access.test.cjs:3](<../../../../electron/ai/model-access.test.cjs#L3>) — file-import-only; coverage not established.
