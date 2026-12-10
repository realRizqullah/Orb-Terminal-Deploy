# electron/ai/run-store.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>) (Module)
- [RUN_SCHEMA_VERSION](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-54c229e1df7e4ffb>) (VariableDeclaration)
- [runsDirectory](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-183a42b8eb887634>) (ArrowFunction)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) (FunctionDeclaration)
- [validateError](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-885eb8c509224ee9>) (FunctionDeclaration)
- [validateSource](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2b0fc80bbe77411f>) (FunctionDeclaration)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) (FunctionDeclaration)
- [validateRunRecord.&lt;anonymous@103:45&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-aa61e68a494007af>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@190:7&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-8b915ead403d3ae5>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@223:9&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-28064be88d4c8bed>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@263:50&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-6c2355512b7f0c56>) (ArrowFunction)
- [validateRunRecord.&lt;anonymous@266:56&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2903c96159d91eae>) (ArrowFunction)
- [runPath](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-8434b8d2d331c44f>) (FunctionDeclaration)
- [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) (FunctionDeclaration)
- [createModelRun.&lt;anonymous@322:51&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-7c6324875ca1ee13>) (ArrowFunction)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) (FunctionDeclaration)
- [listModelRuns](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b445f5fb6e6f7c13>) (FunctionDeclaration)
- [listModelRuns.&lt;anonymous@361:13&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-c9599517b5792faa>) (ArrowFunction)
- [listModelRuns.&lt;anonymous@362:11&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b30e951c0b281d64>) (ArrowFunction)
- [listModelRuns.&lt;anonymous@365:5&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-fcf89713cd568a60>) (ArrowFunction)

<a id="s-bb384cdf10526916"></a>

## electron/ai/run-store.cjs

[electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- require — module-loader; [electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>)
- require — module-loader; [electron/ai/run-store.cjs:2](<../../../../electron/ai/run-store.cjs#L2>)
- require — module-loader; [electron/ai/run-store.cjs:3](<../../../../electron/ai/run-store.cjs#L3>)
- require — module-loader; [electron/ai/run-store.cjs:4](<../../../../electron/ai/run-store.cjs#L4>)
- require — module-loader; [electron/ai/run-store.cjs:5](<../../../../electron/ai/run-store.cjs#L5>)
- require — module-loader; [electron/ai/run-store.cjs:6](<../../../../electron/ai/run-store.cjs#L6>)
- require — module-loader; [electron/ai/run-store.cjs:7](<../../../../electron/ai/run-store.cjs#L7>)
- require — module-loader; [electron/ai/run-store.cjs:8](<../../../../electron/ai/run-store.cjs#L8>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-54c229e1df7e4ffb"></a>

## RUN_SCHEMA_VERSION

[electron/ai/run-store.cjs:10](<../../../../electron/ai/run-store.cjs#L10>) · VariableDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: RUN_SCHEMA_VERSION ([electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-183a42b8eb887634"></a>

## runsDirectory

[electron/ai/run-store.cjs:14](<../../../../electron/ai/run-store.cjs#L14>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [memoryPath](<atlas-symbol-file-electron--infrastructure--filesystem--vault-paths.cjs.md#s-5fbee69fab58d235>) — [electron/ai/run-store.cjs:15](<../../../../electron/ai/run-store.cjs#L15>)

**Called by (statically resolved):**

- [runPath](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-8434b8d2d331c44f>) — [electron/ai/run-store.cjs:279](<../../../../electron/ai/run-store.cjs#L279>)
- [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) — [electron/ai/run-store.cjs:284](<../../../../electron/ai/run-store.cjs#L284>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:328](<../../../../electron/ai/run-store.cjs#L328>)
- [listModelRuns](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b445f5fb6e6f7c13>) — [electron/ai/run-store.cjs:352](<../../../../electron/ai/run-store.cjs#L352>)

Unresolved / external call sites: 1.

- path.resolve — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:15](<../../../../electron/ai/run-store.cjs#L15>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-a1893e755dd136a5"></a>

## invalidRecord

[electron/ai/run-store.cjs:17](<../../../../electron/ai/run-store.cjs#L17>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| message | any | compiler-inferred | required |
| details | {} | compiler-inferred | optional, default present |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:18](<../../../../electron/ai/run-store.cjs#L18>)

**Called by (statically resolved):**

- [validateError](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-885eb8c509224ee9>) — [electron/ai/run-store.cjs:37](<../../../../electron/ai/run-store.cjs#L37>)
- [validateSource](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2b0fc80bbe77411f>) — [electron/ai/run-store.cjs:47](<../../../../electron/ai/run-store.cjs#L47>)
- [validateSource](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2b0fc80bbe77411f>) — [electron/ai/run-store.cjs:50](<../../../../electron/ai/run-store.cjs#L50>)
- [validateSource](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2b0fc80bbe77411f>) — [electron/ai/run-store.cjs:60](<../../../../electron/ai/run-store.cjs#L60>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:74](<../../../../electron/ai/run-store.cjs#L74>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:105](<../../../../electron/ai/run-store.cjs#L105>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:129](<../../../../electron/ai/run-store.cjs#L129>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:135](<../../../../electron/ai/run-store.cjs#L135>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:144](<../../../../electron/ai/run-store.cjs#L144>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:146](<../../../../electron/ai/run-store.cjs#L146>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:154](<../../../../electron/ai/run-store.cjs#L154>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:162](<../../../../electron/ai/run-store.cjs#L162>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:164](<../../../../electron/ai/run-store.cjs#L164>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:171](<../../../../electron/ai/run-store.cjs#L171>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:173](<../../../../electron/ai/run-store.cjs#L173>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:178](<../../../../electron/ai/run-store.cjs#L178>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:193](<../../../../electron/ai/run-store.cjs#L193>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:195](<../../../../electron/ai/run-store.cjs#L195>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:208](<../../../../electron/ai/run-store.cjs#L208>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:215](<../../../../electron/ai/run-store.cjs#L215>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:229](<../../../../electron/ai/run-store.cjs#L229>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:235](<../../../../electron/ai/run-store.cjs#L235>)
- [runPath](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-8434b8d2d331c44f>) — [electron/ai/run-store.cjs:278](<../../../../electron/ai/run-store.cjs#L278>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-885eb8c509224ee9"></a>

## validateError

[electron/ai/run-store.cjs:25](<../../../../electron/ai/run-store.cjs#L25>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: { code: any; message: any; details: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:37](<../../../../electron/ai/run-store.cjs#L37>)

**Called by (statically resolved):**

- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:272](<../../../../electron/ai/run-store.cjs#L272>)

Unresolved / external call sites: 3.

- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:30](<../../../../electron/ai/run-store.cjs#L30>)
- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:35](<../../../../electron/ai/run-store.cjs#L35>)
- structuredClone — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:41](<../../../../electron/ai/run-store.cjs#L41>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-2b0fc80bbe77411f"></a>

## validateSource

[electron/ai/run-store.cjs:45](<../../../../electron/ai/run-store.cjs#L45>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |
| field | any | compiler-inferred | required |
| allowMissingHash | boolean | compiler-inferred | optional, default present |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:47](<../../../../electron/ai/run-store.cjs#L47>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:50](<../../../../electron/ai/run-store.cjs#L50>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:60](<../../../../electron/ai/run-store.cjs#L60>)

**Called by (statically resolved):**

- [validateRunRecord.&lt;anonymous@263:50&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-6c2355512b7f0c56>) — [electron/ai/run-store.cjs:264](<../../../../electron/ai/run-store.cjs#L264>)
- [validateRunRecord.&lt;anonymous@266:56&gt;](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2903c96159d91eae>) — [electron/ai/run-store.cjs:267](<../../../../electron/ai/run-store.cjs#L267>)

Unresolved / external call sites: 3.

- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:46](<../../../../electron/ai/run-store.cjs#L46>)
- CONTENT_HASH_PATTERN.test — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:54](<../../../../electron/ai/run-store.cjs#L54>)
- CONTENT_HASH_PATTERN.test — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:58](<../../../../electron/ai/run-store.cjs#L58>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-40ab78bba416cb5e"></a>

## validateRunRecord

[electron/ai/run-store.cjs:68](<../../../../electron/ai/run-store.cjs#L68>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: validateRunRecord ([electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateLegacyExperimentRun](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-a7716fb96886c07a>) — [electron/ai/run-store.cjs:70](<../../../../electron/ai/run-store.cjs#L70>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:74](<../../../../electron/ai/run-store.cjs#L74>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:105](<../../../../electron/ai/run-store.cjs#L105>)
- [validateContextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-074b8d05ecfc17f5>) — [electron/ai/run-store.cjs:114](<../../../../electron/ai/run-store.cjs#L114>)
- [validateStandaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-44cfdee56f13e54c>) — [electron/ai/run-store.cjs:116](<../../../../electron/ai/run-store.cjs#L116>)
- [validateContextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-074b8d05ecfc17f5>) — [electron/ai/run-store.cjs:120](<../../../../electron/ai/run-store.cjs#L120>)
- [validateSettings](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-f1f9d1092d51054a>) — [electron/ai/run-store.cjs:121](<../../../../electron/ai/run-store.cjs#L121>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:129](<../../../../electron/ai/run-store.cjs#L129>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:135](<../../../../electron/ai/run-store.cjs#L135>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:144](<../../../../electron/ai/run-store.cjs#L144>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:146](<../../../../electron/ai/run-store.cjs#L146>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:154](<../../../../electron/ai/run-store.cjs#L154>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:162](<../../../../electron/ai/run-store.cjs#L162>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:164](<../../../../electron/ai/run-store.cjs#L164>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:171](<../../../../electron/ai/run-store.cjs#L171>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:173](<../../../../electron/ai/run-store.cjs#L173>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:178](<../../../../electron/ai/run-store.cjs#L178>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:193](<../../../../electron/ai/run-store.cjs#L193>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:195](<../../../../electron/ai/run-store.cjs#L195>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:208](<../../../../electron/ai/run-store.cjs#L208>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:215](<../../../../electron/ai/run-store.cjs#L215>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:229](<../../../../electron/ai/run-store.cjs#L229>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:235](<../../../../electron/ai/run-store.cjs#L235>)
- [validateError](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-885eb8c509224ee9>) — [electron/ai/run-store.cjs:272](<../../../../electron/ai/run-store.cjs#L272>)

**Called by (statically resolved):**

- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) — [electron/ai/research-knowledge.cjs:28](<../../../../electron/ai/research-knowledge.cjs#L28>)
- [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) — [electron/ai/run-store.cjs:283](<../../../../electron/ai/run-store.cjs#L283>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:330](<../../../../electron/ai/run-store.cjs#L330>)
- [&lt;anonymous@139:55&gt;.&lt;anonymous@143:5&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-4ca8ee0e18e6e75c>) — [electron/ai/run-store.test.cjs:143](<../../../../electron/ai/run-store.test.cjs#L143>)
- [&lt;anonymous@139:55&gt;.&lt;anonymous@147:5&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-e28f3e244e4dd72a>) — [electron/ai/run-store.test.cjs:148](<../../../../electron/ai/run-store.test.cjs#L148>)
- [&lt;anonymous@139:55&gt;.&lt;anonymous@152:5&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-a7cf7653b3ecac77>) — [electron/ai/run-store.test.cjs:152](<../../../../electron/ai/run-store.test.cjs#L152>)
- [&lt;anonymous@139:55&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-f63e55db0e0beef0>) — [electron/ai/run-store.test.cjs:155](<../../../../electron/ai/run-store.test.cjs#L155>)

Unresolved / external call sites: 33.

- require — module-loader; [electron/ai/run-store.cjs:70](<../../../../electron/ai/run-store.cjs#L70>)
- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:73](<../../../../electron/ai/run-store.cjs#L73>)
- Set — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:75](<../../../../electron/ai/run-store.cjs#L75>)
- Object.keys(value).filter — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:103](<../../../../electron/ai/run-store.cjs#L103>)
- Object.keys — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:103](<../../../../electron/ai/run-store.cjs#L103>)
- Error — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:112](<../../../../electron/ai/run-store.cjs#L112>)
- require — module-loader; [electron/ai/run-store.cjs:116](<../../../../electron/ai/run-store.cjs#L116>)
- Array.isArray — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:125](<../../../../electron/ai/run-store.cjs#L125>)
- 25 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:143](<../../../../electron/ai/run-store.test.cjs#L143>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:148](<../../../../electron/ai/run-store.test.cjs#L148>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:152](<../../../../electron/ai/run-store.test.cjs#L152>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:155](<../../../../electron/ai/run-store.test.cjs#L155>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-aa61e68a494007af"></a>

## validateRunRecord.&lt;anonymous@103:45&gt;

[electron/ai/run-store.cjs:103](<../../../../electron/ai/run-store.cjs#L103>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| field | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- allowed.has — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:103](<../../../../electron/ai/run-store.cjs#L103>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-8b915ead403d3ae5"></a>

## validateRunRecord.&lt;anonymous@190:7&gt;

[electron/ai/run-store.cjs:190](<../../../../electron/ai/run-store.cjs#L190>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>).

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

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-28064be88d4c8bed"></a>

## validateRunRecord.&lt;anonymous@223:9&gt;

[electron/ai/run-store.cjs:223](<../../../../electron/ai/run-store.cjs#L223>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| field | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;"promptTokens", "completionTokens", "totalDurationNs"&#93;.includes — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:224](<../../../../electron/ai/run-store.cjs#L224>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-6c2355512b7f0c56"></a>

## validateRunRecord.&lt;anonymous@263:50&gt;

[electron/ai/run-store.cjs:263](<../../../../electron/ai/run-store.cjs#L263>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateSource](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2b0fc80bbe77411f>) — [electron/ai/run-store.cjs:264](<../../../../electron/ai/run-store.cjs#L264>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-2903c96159d91eae"></a>

## validateRunRecord.&lt;anonymous@266:56&gt;

[electron/ai/run-store.cjs:266](<../../../../electron/ai/run-store.cjs#L266>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateSource](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-2b0fc80bbe77411f>) — [electron/ai/run-store.cjs:267](<../../../../electron/ai/run-store.cjs#L267>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-8434b8d2d331c44f"></a>

## runPath

[electron/ai/run-store.cjs:276](<../../../../electron/ai/run-store.cjs#L276>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| runId | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:278](<../../../../electron/ai/run-store.cjs#L278>)
- [runsDirectory](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-183a42b8eb887634>) — [electron/ai/run-store.cjs:279](<../../../../electron/ai/run-store.cjs#L279>)

**Called by (statically resolved):**

- [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) — [electron/ai/run-store.cjs:286](<../../../../electron/ai/run-store.cjs#L286>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:329](<../../../../electron/ai/run-store.cjs#L329>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:331](<../../../../electron/ai/run-store.cjs#L331>)

Unresolved / external call sites: 2.

- RUN_ID_PATTERN.test — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:277](<../../../../electron/ai/run-store.cjs#L277>)
- path.join — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:279](<../../../../electron/ai/run-store.cjs#L279>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-0fa704e3ff2a1999"></a>

## createModelRun

[electron/ai/run-store.cjs:282](<../../../../electron/ai/run-store.cjs#L282>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: createModelRun ([electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| rawRecord | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:283](<../../../../electron/ai/run-store.cjs#L283>)
- [runsDirectory](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-183a42b8eb887634>) — [electron/ai/run-store.cjs:284](<../../../../electron/ai/run-store.cjs#L284>)
- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/ai/run-store.cjs:285](<../../../../electron/ai/run-store.cjs#L285>)
- [runPath](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-8434b8d2d331c44f>) — [electron/ai/run-store.cjs:286](<../../../../electron/ai/run-store.cjs#L286>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:303](<../../../../electron/ai/run-store.cjs#L303>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:313](<../../../../electron/ai/run-store.cjs#L313>)

**Called by (statically resolved):**

- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:77](<../../../../electron/ai/run-store.test.cjs#L77>)
- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:78](<../../../../electron/ai/run-store.test.cjs#L78>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:110](<../../../../electron/ai/run-store.test.cjs#L110>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:111](<../../../../electron/ai/run-store.test.cjs#L111>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;.&lt;anonymous@129:7&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-ba1006fcffa13769>) — [electron/ai/run-store.test.cjs:129](<../../../../electron/ai/run-store.test.cjs#L129>)

Unresolved / external call sites: 12.

- path.join — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:287](<../../../../electron/ai/run-store.cjs#L287>)
- crypto.randomUUID — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:289](<../../../../electron/ai/run-store.cjs#L289>)
- fs.open — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:292](<../../../../electron/ai/run-store.cjs#L292>)
- file.writeFile — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:294](<../../../../electron/ai/run-store.cjs#L294>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:294](<../../../../electron/ai/run-store.cjs#L294>)
- file.sync — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:295](<../../../../electron/ai/run-store.cjs#L295>)
- file.close — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:297](<../../../../electron/ai/run-store.cjs#L297>)
- fs.link — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:300](<../../../../electron/ai/run-store.cjs#L300>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:77](<../../../../electron/ai/run-store.test.cjs#L77>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:78](<../../../../electron/ai/run-store.test.cjs#L78>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:110](<../../../../electron/ai/run-store.test.cjs#L110>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:111](<../../../../electron/ai/run-store.test.cjs#L111>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:129](<../../../../electron/ai/run-store.test.cjs#L129>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-7c6324875ca1ee13"></a>

## createModelRun.&lt;anonymous@322:51&gt;

[electron/ai/run-store.cjs:322](<../../../../electron/ai/run-store.cjs#L322>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-35a03a82587e8b57"></a>

## readModelRun

[electron/ai/run-store.cjs:326](<../../../../electron/ai/run-store.cjs#L326>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: readModelRun ([electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| runId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/ai/run-store.cjs:328](<../../../../electron/ai/run-store.cjs#L328>)
- [runsDirectory](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-183a42b8eb887634>) — [electron/ai/run-store.cjs:328](<../../../../electron/ai/run-store.cjs#L328>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/ai/run-store.cjs:329](<../../../../electron/ai/run-store.cjs#L329>)
- [runPath](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-8434b8d2d331c44f>) — [electron/ai/run-store.cjs:329](<../../../../electron/ai/run-store.cjs#L329>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:330](<../../../../electron/ai/run-store.cjs#L330>)
- [runPath](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-8434b8d2d331c44f>) — [electron/ai/run-store.cjs:331](<../../../../electron/ai/run-store.cjs#L331>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:336](<../../../../electron/ai/run-store.cjs#L336>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/run-store.cjs:341](<../../../../electron/ai/run-store.cjs#L341>)

**Called by (statically resolved):**

- [ChatService.store.&lt;anonymous@32:24&gt;.&lt;anonymous@33:51&gt;](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-c05c44a2f7c1d6f0>) — [electron/ai/chat/chat-service.cjs:34](<../../../../electron/ai/chat/chat-service.cjs#L34>)
- [listModelRuns](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b445f5fb6e6f7c13>) — [electron/ai/run-store.cjs:363](<../../../../electron/ai/run-store.cjs#L363>)
- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:79](<../../../../electron/ai/run-store.test.cjs#L79>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:125](<../../../../electron/ai/run-store.test.cjs#L125>)
- [&lt;anonymous@105:78&gt;.&lt;anonymous@106:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-f7325814822f8385>) — [electron/ai/run-store.test.cjs:133](<../../../../electron/ai/run-store.test.cjs#L133>)
- [&lt;anonymous@170:68&gt;.&lt;anonymous@171:19&gt;.&lt;anonymous@173:7&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-e18281127ff1e0b2>) — [electron/ai/run-store.test.cjs:173](<../../../../electron/ai/run-store.test.cjs#L173>)
- [&lt;anonymous@170:68&gt;.&lt;anonymous@171:19&gt;.&lt;anonymous@180:7&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-2c5f65cba25e0d2c>) — [electron/ai/run-store.test.cjs:180](<../../../../electron/ai/run-store.test.cjs#L180>)
- [main](<atlas-symbol-file-scripts--diagnostics--nvidia-agent-live.cjs.md#s-8bd08512379374a1>) — [scripts/diagnostics/nvidia-agent-live.cjs:130](<../../../../scripts/diagnostics/nvidia-agent-live.cjs#L130>)

Unresolved / external call sites: 2.

- JSON.parse — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:331](<../../../../electron/ai/run-store.cjs#L331>)
- fs.readFile — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:331](<../../../../electron/ai/run-store.cjs#L331>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:79](<../../../../electron/ai/run-store.test.cjs#L79>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:125](<../../../../electron/ai/run-store.test.cjs#L125>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:133](<../../../../electron/ai/run-store.test.cjs#L133>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:173](<../../../../electron/ai/run-store.test.cjs#L173>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:180](<../../../../electron/ai/run-store.test.cjs#L180>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-b445f5fb6e6f7c13"></a>

## listModelRuns

[electron/ai/run-store.cjs:349](<../../../../electron/ai/run-store.cjs#L349>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: listModelRuns ([electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>)).

Lexical owner: [electron/ai/run-store.cjs](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-bb384cdf10526916>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [runsDirectory](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-183a42b8eb887634>) — [electron/ai/run-store.cjs:352](<../../../../electron/ai/run-store.cjs#L352>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:363](<../../../../electron/ai/run-store.cjs#L363>)

**Called by (statically resolved):**

- [&lt;anonymous@67:90&gt;.&lt;anonymous@68:19&gt;](<atlas-symbol-file-electron--ai--run-store.test.cjs.md#s-5d6ef5752ae8c7f2>) — [electron/ai/run-store.test.cjs:81](<../../../../electron/ai/run-store.test.cjs#L81>)

Unresolved / external call sites: 6.

- fs.readdir — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:352](<../../../../electron/ai/run-store.cjs#L352>)
- entries .filter((item) =&gt; item.isFile() && item.name.endsWith(".json")) .sort — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:360](<../../../../electron/ai/run-store.cjs#L360>)
- entries .filter — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:360](<../../../../electron/ai/run-store.cjs#L360>)
- records.push — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:363](<../../../../electron/ai/run-store.cjs#L363>)
- entry.name.slice — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:363](<../../../../electron/ai/run-store.cjs#L363>)
- records.sort — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:364](<../../../../electron/ai/run-store.cjs#L364>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:81](<../../../../electron/ai/run-store.test.cjs#L81>) — static-call-site; coverage not established.
- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-c9599517b5792faa"></a>

## listModelRuns.&lt;anonymous@361:13&gt;

[electron/ai/run-store.cjs:361](<../../../../electron/ai/run-store.cjs#L361>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [listModelRuns](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b445f5fb6e6f7c13>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- item.isFile — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:361](<../../../../electron/ai/run-store.cjs#L361>)
- item.name.endsWith — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:361](<../../../../electron/ai/run-store.cjs#L361>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-b30e951c0b281d64"></a>

## listModelRuns.&lt;anonymous@362:11&gt;

[electron/ai/run-store.cjs:362](<../../../../electron/ai/run-store.cjs#L362>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [listModelRuns](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b445f5fb6e6f7c13>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- a.name.localeCompare — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:362](<../../../../electron/ai/run-store.cjs#L362>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-fcf89713cd568a60"></a>

## listModelRuns.&lt;anonymous@365:5&gt;

[electron/ai/run-store.cjs:365](<../../../../electron/ai/run-store.cjs#L365>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [listModelRuns](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b445f5fb6e6f7c13>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- b.startedAt.localeCompare — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:366](<../../../../electron/ai/run-store.cjs#L366>)
- a.runId.localeCompare — external-or-dynamic-dispatch; [electron/ai/run-store.cjs:366](<../../../../electron/ai/run-store.cjs#L366>)

**Related tests / acceptance harnesses:**

- [electron/ai/run-store.test.cjs:13](<../../../../electron/ai/run-store.test.cjs#L13>) — file-import-only; coverage not established.
