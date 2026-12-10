# electron/ai/legacy/experiment-records.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/legacy/experiment-records.cjs:1](<../../../../electron/ai/legacy/experiment-records.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/legacy/experiment-records.cjs](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-b6a7616d294c4110>) (Module)
- [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>) (FunctionDeclaration)
- [validateLegacyExperimentConversation.&lt;anonymous@18:28&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-12ab26f20c6217ec>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@19:28&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-a958040b305ac256>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@20:28&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-889fedb594955e56>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@21:21&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-5870c91ed6e58710>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@23:7&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-55cd21859b06f40f>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@23:7&gt;.&lt;anonymous@24:26&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-a863b77a6ed21eb8>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@27:15&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-4eb7722f2eb6d81d>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@29:9&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-b33eeb4375a27c9b>) (ArrowFunction)
- [validateLegacyExperimentConversation.&lt;anonymous@29:9&gt;.&lt;anonymous@31:13&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-5b4ab2205048c8df>) (ArrowFunction)
- [runSchema](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-999bfee7910a475e>) (SchemaBinding)
- [validateLegacyExperimentRun](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-a7716fb96886c07a>) (FunctionDeclaration)

<a id="s-b6a7616d294c4110"></a>

## electron/ai/legacy/experiment-records.cjs

[electron/ai/legacy/experiment-records.cjs:1](<../../../../electron/ai/legacy/experiment-records.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- require — module-loader; [electron/ai/legacy/experiment-records.cjs:10](<../../../../electron/ai/legacy/experiment-records.cjs#L10>)
- require — module-loader; [electron/ai/legacy/experiment-records.cjs:11](<../../../../electron/ai/legacy/experiment-records.cjs#L11>)
- require — module-loader; [electron/ai/legacy/experiment-records.cjs:12](<../../../../electron/ai/legacy/experiment-records.cjs#L12>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-32cc93939a1e6d6e"></a>

## validateLegacyExperimentConversation

[electron/ai/legacy/experiment-records.cjs:15](<../../../../electron/ai/legacy/experiment-records.cjs#L15>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Validate mode isolation, unique identities and successful answer-to-attempt relationships.

Purpose evidence: jsdoc.

Exported as: validateLegacyExperimentConversation ([electron/ai/legacy/experiment-records.cjs:1](<../../../../electron/ai/legacy/experiment-records.cjs#L1>)).

Lexical owner: [electron/ai/legacy/experiment-records.cjs](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-b6a7616d294c4110>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/legacy/experiment-records.cjs:16](<../../../../electron/ai/legacy/experiment-records.cjs#L16>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/legacy/experiment-records.cjs:38](<../../../../electron/ai/legacy/experiment-records.cjs#L38>)

**Called by (statically resolved):**

- [validateConversation](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-7afaf5159b6decbb>) — [electron/ai/chat/conversation-store.cjs:43](<../../../../electron/ai/chat/conversation-store.cjs#L43>)

Unresolved / external call sites: 10.

- Set — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:18](<../../../../electron/ai/legacy/experiment-records.cjs#L18>)
- v.messages.map — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:18](<../../../../electron/ai/legacy/experiment-records.cjs#L18>)
- Set — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:19](<../../../../electron/ai/legacy/experiment-records.cjs#L19>)
- v.attempts.map — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:19](<../../../../electron/ai/legacy/experiment-records.cjs#L19>)
- Set — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:20](<../../../../electron/ai/legacy/experiment-records.cjs#L20>)
- v.attempts.map — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:20](<../../../../electron/ai/legacy/experiment-records.cjs#L20>)
- v.messages.some — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:21](<../../../../electron/ai/legacy/experiment-records.cjs#L21>)
- v.attempts.some — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:22](<../../../../electron/ai/legacy/experiment-records.cjs#L22>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-12ab26f20c6217ec"></a>

## validateLegacyExperimentConversation.&lt;anonymous@18:28&gt;

[electron/ai/legacy/experiment-records.cjs:18](<../../../../electron/ai/legacy/experiment-records.cjs#L18>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a958040b305ac256"></a>

## validateLegacyExperimentConversation.&lt;anonymous@19:28&gt;

[electron/ai/legacy/experiment-records.cjs:19](<../../../../electron/ai/legacy/experiment-records.cjs#L19>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-889fedb594955e56"></a>

## validateLegacyExperimentConversation.&lt;anonymous@20:28&gt;

[electron/ai/legacy/experiment-records.cjs:20](<../../../../electron/ai/legacy/experiment-records.cjs#L20>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5870c91ed6e58710"></a>

## validateLegacyExperimentConversation.&lt;anonymous@21:21&gt;

[electron/ai/legacy/experiment-records.cjs:21](<../../../../electron/ai/legacy/experiment-records.cjs#L21>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-55cd21859b06f40f"></a>

## validateLegacyExperimentConversation.&lt;anonymous@23:7&gt;

[electron/ai/legacy/experiment-records.cjs:23](<../../../../electron/ai/legacy/experiment-records.cjs#L23>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- v.messages.some — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:24](<../../../../electron/ai/legacy/experiment-records.cjs#L24>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a863b77a6ed21eb8"></a>

## validateLegacyExperimentConversation.&lt;anonymous@23:7&gt;.&lt;anonymous@24:26&gt;

[electron/ai/legacy/experiment-records.cjs:24](<../../../../electron/ai/legacy/experiment-records.cjs#L24>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation.&lt;anonymous@23:7&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-55cd21859b06f40f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4eb7722f2eb6d81d"></a>

## validateLegacyExperimentConversation.&lt;anonymous@27:15&gt;

[electron/ai/legacy/experiment-records.cjs:27](<../../../../electron/ai/legacy/experiment-records.cjs#L27>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b33eeb4375a27c9b"></a>

## validateLegacyExperimentConversation.&lt;anonymous@29:9&gt;

[electron/ai/legacy/experiment-records.cjs:29](<../../../../electron/ai/legacy/experiment-records.cjs#L29>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- v.attempts.some — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:30](<../../../../electron/ai/legacy/experiment-records.cjs#L30>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5b4ab2205048c8df"></a>

## validateLegacyExperimentConversation.&lt;anonymous@29:9&gt;.&lt;anonymous@31:13&gt;

[electron/ai/legacy/experiment-records.cjs:31](<../../../../electron/ai/legacy/experiment-records.cjs#L31>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateLegacyExperimentConversation.&lt;anonymous@29:9&gt;](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-b33eeb4375a27c9b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-999bfee7910a475e"></a>

## runSchema

[electron/ai/legacy/experiment-records.cjs:44](<../../../../electron/ai/legacy/experiment-records.cjs#L44>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/legacy/experiment-records.cjs](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-b6a7616d294c4110>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 83.

- z .object({ schemaVersion: z.literal(3), mode: z.literal("front-office"), runId: id, conversationId: id, requestId: id, status: z.enum(&#91;"succeeded", "failed", "cancelled"&#93;), starte — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:44](<../../../../electron/ai/legacy/experiment-records.cjs#L44>)
- z .object — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:44](<../../../../electron/ai/legacy/experiment-records.cjs#L44>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:46](<../../../../electron/ai/legacy/experiment-records.cjs#L46>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:47](<../../../../electron/ai/legacy/experiment-records.cjs#L47>)
- z.enum — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:51](<../../../../electron/ai/legacy/experiment-records.cjs#L51>)
- z.iso.datetime — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:52](<../../../../electron/ai/legacy/experiment-records.cjs#L52>)
- z.iso.datetime — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:53](<../../../../electron/ai/legacy/experiment-records.cjs#L53>)
- z.number().finite().nonnegative — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:54](<../../../../electron/ai/legacy/experiment-records.cjs#L54>)
- 75 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a7716fb96886c07a"></a>

## validateLegacyExperimentRun

[electron/ai/legacy/experiment-records.cjs:117](<../../../../electron/ai/legacy/experiment-records.cjs#L117>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Experimental runs have no scope, agent or source fields; ordinary run schemas stay separate.

Purpose evidence: jsdoc.

Exported as: validateLegacyExperimentRun ([electron/ai/legacy/experiment-records.cjs:1](<../../../../electron/ai/legacy/experiment-records.cjs#L1>)).

Lexical owner: [electron/ai/legacy/experiment-records.cjs](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-b6a7616d294c4110>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/legacy/experiment-records.cjs:118](<../../../../electron/ai/legacy/experiment-records.cjs#L118>)
- [validateConfig](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-5177487a7bfde5e7>) — [electron/ai/legacy/experiment-records.cjs:119](<../../../../electron/ai/legacy/experiment-records.cjs#L119>)
- [validateLegacyTrace](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-f5cb367248c8b615>) — [electron/ai/legacy/experiment-records.cjs:120](<../../../../electron/ai/legacy/experiment-records.cjs#L120>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/legacy/experiment-records.cjs:130](<../../../../electron/ai/legacy/experiment-records.cjs#L130>)

**Called by (statically resolved):**

- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:70](<../../../../electron/ai/run-store.cjs#L70>)

Unresolved / external call sites: 2.

- Date.parse — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:125](<../../../../electron/ai/legacy/experiment-records.cjs#L125>)
- Date.parse — external-or-dynamic-dispatch; [electron/ai/legacy/experiment-records.cjs:125](<../../../../electron/ai/legacy/experiment-records.cjs#L125>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
