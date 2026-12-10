# electron/ai/context-identity.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/context-identity.cjs](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-a5e3c396a74cd797>) (Module)
- [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>) (FunctionDeclaration)
- [contextIdentity.&lt;anonymous@12:7&gt;](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-3c5e97e79b9dedfc>) (ArrowFunction)
- [contextIdentity.&lt;anonymous@23:23&gt;](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-7ea7322533655fba>) (ArrowFunction)
- [contextIdentity.&lt;anonymous@24:23&gt;](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-3a99d9d6c2660ae3>) (ArrowFunction)
- [contextIdentity.&lt;anonymous@31:10&gt;](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-273cef79eb9d2410>) (ArrowFunction)
- [contextIdentity.&lt;anonymous@36:11&gt;](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-7055ce6ba53c5ea6>) (ArrowFunction)
- [validateContextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-074b8d05ecfc17f5>) (FunctionDeclaration)
- [validateContextIdentity.&lt;anonymous@51:27&gt;](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-a03bdc177abaf322>) (ArrowFunction)
- [standaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-d2582c2a265917a0>) (FunctionDeclaration)
- [validateStandaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-44cfdee56f13e54c>) (FunctionDeclaration)

<a id="s-a5e3c396a74cd797"></a>

## electron/ai/context-identity.cjs

[electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>)
- require — module-loader; [electron/ai/context-identity.cjs:2](<../../../../electron/ai/context-identity.cjs#L2>)

**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-9645374bbdc64d1f"></a>

## contextIdentity

[electron/ai/context-identity.cjs:4](<../../../../electron/ai/context-identity.cjs#L4>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: contextIdentity ([electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>)).

Lexical owner: [electron/ai/context-identity.cjs](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-a5e3c396a74cd797>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| scope | any | compiler-inferred | required |

Returns: { id: any; mode: any; sources: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/context-identity.cjs:26](<../../../../electron/ai/context-identity.cjs#L26>)

**Called by (statically resolved):**

- [validateContextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-074b8d05ecfc17f5>) — [electron/ai/context-identity.cjs:48](<../../../../electron/ai/context-identity.cjs#L48>)
- [integration](<atlas-symbol-file-electron--ai--dataset.test.cjs.md#s-0b06fdaf93e80ea7>) — [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>)
- [createContextOrchestrator.run](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-4123caf32650e820>) — [electron/ai/orchestrator.cjs:305](<../../../../electron/ai/orchestrator.cjs#L305>)

Unresolved / external call sites: 12.

- Array.isArray — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:8](<../../../../electron/ai/context-identity.cjs#L8>)
- input.some — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:11](<../../../../electron/ai/context-identity.cjs#L11>)
- Set — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:23](<../../../../electron/ai/context-identity.cjs#L23>)
- input.map — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:23](<../../../../electron/ai/context-identity.cjs#L23>)
- Set — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:24](<../../../../electron/ai/context-identity.cjs#L24>)
- input.map — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:24](<../../../../electron/ai/context-identity.cjs#L24>)
- input .map((source) =&gt; ({ sourceId: source.id, relativePath: source.relativePath, contentHash: source.contentHash, })) .sort — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:30](<../../../../electron/ai/context-identity.cjs#L30>)
- input .map — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:30](<../../../../electron/ai/context-identity.cjs#L30>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — static-call-site; coverage not established.
- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-3c5e97e79b9dedfc"></a>

## contextIdentity.&lt;anonymous@12:7&gt;

[electron/ai/context-identity.cjs:12](<../../../../electron/ai/context-identity.cjs#L12>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- SOURCE_TYPES.includes — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:14](<../../../../electron/ai/context-identity.cjs#L14>)
- /^&#91;a-f0-9&#93;{64}$/.test — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:21](<../../../../electron/ai/context-identity.cjs#L21>)

**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-7ea7322533655fba"></a>

## contextIdentity.&lt;anonymous@23:23&gt;

[electron/ai/context-identity.cjs:23](<../../../../electron/ai/context-identity.cjs#L23>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-3a99d9d6c2660ae3"></a>

## contextIdentity.&lt;anonymous@24:23&gt;

[electron/ai/context-identity.cjs:24](<../../../../electron/ai/context-identity.cjs#L24>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-273cef79eb9d2410"></a>

## contextIdentity.&lt;anonymous@31:10&gt;

[electron/ai/context-identity.cjs:31](<../../../../electron/ai/context-identity.cjs#L31>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-7055ce6ba53c5ea6"></a>

## contextIdentity.&lt;anonymous@36:11&gt;

[electron/ai/context-identity.cjs:36](<../../../../electron/ai/context-identity.cjs#L36>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: 0 &#124; 1 &#124; -1 (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-074b8d05ecfc17f5"></a>

## validateContextIdentity

[electron/ai/context-identity.cjs:47](<../../../../electron/ai/context-identity.cjs#L47>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: validateContextIdentity ([electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>)).

Lexical owner: [electron/ai/context-identity.cjs](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-a5e3c396a74cd797>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: { id: any; mode: any; sources: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>) — [electron/ai/context-identity.cjs:48](<../../../../electron/ai/context-identity.cjs#L48>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/context-identity.cjs:60](<../../../../electron/ai/context-identity.cjs#L60>)

**Called by (statically resolved):**

- [validateLegacySourceBinding](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-8fcc95a0b5a57e3e>) — [electron/ai/chat/conversation-store.cjs:35](<../../../../electron/ai/chat/conversation-store.cjs#L35>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:114](<../../../../electron/ai/run-store.cjs#L114>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:120](<../../../../electron/ai/run-store.cjs#L120>)

Unresolved / external call sites: 2.

- Array.isArray — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:50](<../../../../electron/ai/context-identity.cjs#L50>)
- value.sources.map — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:51](<../../../../electron/ai/context-identity.cjs#L51>)

**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-a03bdc177abaf322"></a>

## validateContextIdentity.&lt;anonymous@51:27&gt;

[electron/ai/context-identity.cjs:51](<../../../../electron/ai/context-identity.cjs#L51>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateContextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-074b8d05ecfc17f5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: { id: any; relativePath: any; contentHash: any; type: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- item?.relativePath?.split(".").pop()?.toLowerCase — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:55](<../../../../electron/ai/context-identity.cjs#L55>)
- item?.relativePath?.split(".").pop — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:55](<../../../../electron/ai/context-identity.cjs#L55>)
- item?.relativePath?.split — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:55](<../../../../electron/ai/context-identity.cjs#L55>)

**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-d2582c2a265917a0"></a>

## standaloneIdentity

[electron/ai/context-identity.cjs:66](<../../../../electron/ai/context-identity.cjs#L66>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: standaloneIdentity ([electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>)).

Lexical owner: [electron/ai/context-identity.cjs](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-a5e3c396a74cd797>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| agentId | any | compiler-inferred | required |

Returns: { id: any; mode: string; sources: {}; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ChatService.create.&lt;anonymous@126:27&gt;](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-6430fb8d3cb798d3>) — [electron/ai/chat/chat-service.cjs:152](<../../../../electron/ai/chat/chat-service.cjs#L152>)
- [validateStandaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-44cfdee56f13e54c>) — [electron/ai/context-identity.cjs:76](<../../../../electron/ai/context-identity.cjs#L76>)

Unresolved / external call sites: 4.

- createHash("sha256") .update(JSON.stringify({ mode: "standalone-chat", agentId })) .digest — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:68](<../../../../electron/ai/context-identity.cjs#L68>)
- createHash("sha256") .update — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:68](<../../../../electron/ai/context-identity.cjs#L68>)
- createHash — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:68](<../../../../electron/ai/context-identity.cjs#L68>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:69](<../../../../electron/ai/context-identity.cjs#L69>)

**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.

<a id="s-44cfdee56f13e54c"></a>

## validateStandaloneIdentity

[electron/ai/context-identity.cjs:75](<../../../../electron/ai/context-identity.cjs#L75>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: validateStandaloneIdentity ([electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>)).

Lexical owner: [electron/ai/context-identity.cjs](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-a5e3c396a74cd797>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |
| agentId | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [standaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-d2582c2a265917a0>) — [electron/ai/context-identity.cjs:76](<../../../../electron/ai/context-identity.cjs#L76>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/context-identity.cjs:77](<../../../../electron/ai/context-identity.cjs#L77>)

**Called by (statically resolved):**

- [validateConversation.&lt;anonymous@72:9&gt;](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-90cbf52038d92100>) — [electron/ai/chat/conversation-store.cjs:73](<../../../../electron/ai/chat/conversation-store.cjs#L73>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:116](<../../../../electron/ai/run-store.cjs#L116>)

Unresolved / external call sites: 2.

- JSON.stringify — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:76](<../../../../electron/ai/context-identity.cjs#L76>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/ai/context-identity.cjs:76](<../../../../electron/ai/context-identity.cjs#L76>)

**Related tests / acceptance harnesses:**

- [electron/ai/dataset.test.cjs:454](<../../../../electron/ai/dataset.test.cjs#L454>) — file-import-only; coverage not established.
