# electron/ai/research-knowledge.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/research-knowledge.cjs:1](<../../../../electron/ai/research-knowledge.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/research-knowledge.cjs](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-1fb1b950f217e787>) (Module)
- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) (FunctionDeclaration)
- [readResearchSource](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-deae9769ed5bd877>) (FunctionDeclaration)
- [ResearchKnowledge](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-9939f92b58f29e69>) (ClassDeclaration)
- [ResearchKnowledge.constructor](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-c0372901bd161975>) (Constructor)
- [ResearchKnowledge.store](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-6fbf2f659a7d620c>) (MethodDeclaration)
- [ResearchKnowledge.propose](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-88f64500fb8787bf>) (MethodDeclaration)
- [ResearchKnowledge.propose.&lt;anonymous@55:31&gt;](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-74c8ba3a4e82366c>) (ArrowFunction)
- [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>) (MethodDeclaration)
- [ResearchKnowledge.retrieve.&lt;anonymous@68:9&gt;](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-c5aef88723e83912>) (ArrowFunction)
- [ResearchKnowledge.retrieve.&lt;anonymous@93:7&gt;](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-555a752d6f81abd6>) (ArrowFunction)
- [ResearchKnowledge.retrieve.&lt;anonymous@102:25&gt;](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-f4054b2832ea3b3c>) (ArrowFunction)

<a id="s-1fb1b950f217e787"></a>

## electron/ai/research-knowledge.cjs

[electron/ai/research-knowledge.cjs:1](<../../../../electron/ai/research-knowledge.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 10.

- require — module-loader; [electron/ai/research-knowledge.cjs:1](<../../../../electron/ai/research-knowledge.cjs#L1>)
- require — module-loader; [electron/ai/research-knowledge.cjs:2](<../../../../electron/ai/research-knowledge.cjs#L2>)
- require — module-loader; [electron/ai/research-knowledge.cjs:3](<../../../../electron/ai/research-knowledge.cjs#L3>)
- require — module-loader; [electron/ai/research-knowledge.cjs:4](<../../../../electron/ai/research-knowledge.cjs#L4>)
- require — module-loader; [electron/ai/research-knowledge.cjs:5](<../../../../electron/ai/research-knowledge.cjs#L5>)
- require — module-loader; [electron/ai/research-knowledge.cjs:6](<../../../../electron/ai/research-knowledge.cjs#L6>)
- require — module-loader; [electron/ai/research-knowledge.cjs:10](<../../../../electron/ai/research-knowledge.cjs#L10>)
- require — module-loader; [electron/ai/research-knowledge.cjs:11](<../../../../electron/ai/research-knowledge.cjs#L11>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-118799706633e2a7"></a>

## readCompletedRun

[electron/ai/research-knowledge.cjs:17](<../../../../electron/ai/research-knowledge.cjs#L17>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: readCompletedRun ([electron/ai/research-knowledge.cjs:1](<../../../../electron/ai/research-knowledge.cjs#L1>)).

Lexical owner: [electron/ai/research-knowledge.cjs](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-1fb1b950f217e787>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| vault | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validId](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-36a89a201df01e48>) — [electron/ai/research-knowledge.cjs:18](<../../../../electron/ai/research-knowledge.cjs#L18>)
- [memoryPath](<atlas-symbol-file-electron--infrastructure--filesystem--vault-paths.cjs.md#s-5fbee69fab58d235>) — [electron/ai/research-knowledge.cjs:20](<../../../../electron/ai/research-knowledge.cjs#L20>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/ai/research-knowledge.cjs:22](<../../../../electron/ai/research-knowledge.cjs#L22>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/ai/research-knowledge.cjs:23](<../../../../electron/ai/research-knowledge.cjs#L23>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/ai/research-knowledge.cjs:25](<../../../../electron/ai/research-knowledge.cjs#L25>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/research-knowledge.cjs:28](<../../../../electron/ai/research-knowledge.cjs#L28>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/research-knowledge.cjs:34](<../../../../electron/ai/research-knowledge.cjs#L34>)

**Called by (statically resolved):**

- [ResearchKnowledge.propose](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-88f64500fb8787bf>) — [electron/ai/research-knowledge.cjs:61](<../../../../electron/ai/research-knowledge.cjs#L61>)
- [main](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-e25f39a38e6fc23d>) — [scripts/operator/knowledge-review.cjs:53](<../../../../scripts/operator/knowledge-review.cjs#L53>)

Unresolved / external call sites: 7.

- fs.realpath — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:19](<../../../../electron/ai/research-knowledge.cjs#L19>)
- path.join — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:22](<../../../../electron/ai/research-knowledge.cjs#L22>)
- path.join — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:24](<../../../../electron/ai/research-knowledge.cjs#L24>)
- fs.stat — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:26](<../../../../electron/ai/research-knowledge.cjs#L26>)
- Error — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:27](<../../../../electron/ai/research-knowledge.cjs#L27>)
- JSON.parse — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:28](<../../../../electron/ai/research-knowledge.cjs#L28>)
- fs.readFile — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:28](<../../../../electron/ai/research-knowledge.cjs#L28>)

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-deae9769ed5bd877"></a>

## readResearchSource

[electron/ai/research-knowledge.cjs:40](<../../../../electron/ai/research-knowledge.cjs#L40>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: readResearchSource ([electron/ai/research-knowledge.cjs:1](<../../../../electron/ai/research-knowledge.cjs#L1>)).

Lexical owner: [electron/ai/research-knowledge.cjs](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-1fb1b950f217e787>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| vault | any | compiler-inferred | required |
| relativePath | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readIndexedPdfText](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-e3d3602f35b64c0f>) — [electron/ai/research-knowledge.cjs:42](<../../../../electron/ai/research-knowledge.cjs#L42>)
- [readVaultFile](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-c97db00534a5762f>) — [electron/ai/research-knowledge.cjs:43](<../../../../electron/ai/research-knowledge.cjs#L43>)

**Called by (statically resolved):**

- [fixture.approve.&lt;anonymous@61:7&gt;](<atlas-symbol-file-electron--ai--knowledge-store.test.cjs.md#s-4013ad47801b3725>) — [electron/ai/knowledge-store.test.cjs:61](<../../../../electron/ai/knowledge-store.test.cjs#L61>)
- [main.&lt;anonymous@50:7&gt;](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-18daef71583c0008>) — [scripts/operator/knowledge-review.cjs:50](<../../../../scripts/operator/knowledge-review.cjs#L50>)
- [main](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-e25f39a38e6fc23d>) — [scripts/operator/knowledge-review.cjs:58](<../../../../scripts/operator/knowledge-review.cjs#L58>)

Unresolved / external call sites: 1.

- /\\.pdf$/i.test — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:41](<../../../../electron/ai/research-knowledge.cjs#L41>)

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:61](<../../../../electron/ai/knowledge-store.test.cjs#L61>) — static-call-site; coverage not established.
- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-9939f92b58f29e69"></a>

## ResearchKnowledge

[electron/ai/research-knowledge.cjs:45](<../../../../electron/ai/research-knowledge.cjs#L45>) · ClassDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ResearchKnowledge ([electron/ai/research-knowledge.cjs:1](<../../../../electron/ai/research-knowledge.cjs#L1>)).

Lexical owner: [electron/ai/research-knowledge.cjs](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-1fb1b950f217e787>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-c0372901bd161975"></a>

## ResearchKnowledge.constructor

[electron/ai/research-knowledge.cjs:46](<../../../../electron/ai/research-knowledge.cjs#L46>) · Constructor · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-9939f92b58f29e69>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| appData | any | compiler-inferred | required |

Returns: ResearchKnowledge (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@420:98&gt;](<atlas-symbol-file-electron--ai--knowledge-store.test.cjs.md#s-3ae3f4d1568a7dfe>) — [electron/ai/knowledge-store.test.cjs:440](<../../../../electron/ai/knowledge-store.test.cjs#L440>)
- [&lt;anonymous@155:22&gt;](<atlas-symbol-file-electron--main.cjs.md#s-636c9c969938dc30>) — [electron/main.cjs:235](<../../../../electron/main.cjs#L235>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:440](<../../../../electron/ai/knowledge-store.test.cjs#L440>) — static-call-site; coverage not established.
- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-6fbf2f659a7d620c"></a>

## ResearchKnowledge.store

[electron/ai/research-knowledge.cjs:49](<../../../../electron/ai/research-knowledge.cjs#L49>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-9939f92b58f29e69>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| vault | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [KnowledgeStore.constructor](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-50b83f55aadf1e17>) — [electron/ai/research-knowledge.cjs:50](<../../../../electron/ai/research-knowledge.cjs#L50>)

**Called by (statically resolved):**

- [ResearchKnowledge.propose](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-88f64500fb8787bf>) — [electron/ai/research-knowledge.cjs:62](<../../../../electron/ai/research-knowledge.cjs#L62>)
- [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>) — [electron/ai/research-knowledge.cjs:100](<../../../../electron/ai/research-knowledge.cjs#L100>)

Unresolved / external call sites: 1.

- fs.realpath — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:50](<../../../../electron/ai/research-knowledge.cjs#L50>)

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-88f64500fb8787bf"></a>

## ResearchKnowledge.propose

[electron/ai/research-knowledge.cjs:52](<../../../../electron/ai/research-knowledge.cjs#L52>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-9939f92b58f29e69>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| vault | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/research-knowledge.cjs:57](<../../../../electron/ai/research-knowledge.cjs#L57>)
- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) — [electron/ai/research-knowledge.cjs:61](<../../../../electron/ai/research-knowledge.cjs#L61>)
- [ResearchKnowledge.store](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-6fbf2f659a7d620c>) — [electron/ai/research-knowledge.cjs:62](<../../../../electron/ai/research-knowledge.cjs#L62>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- Object.keys(input).some — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:55](<../../../../electron/ai/research-knowledge.cjs#L55>)
- Object.keys — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:55](<../../../../electron/ai/research-knowledge.cjs#L55>)
- (await this.store(vault)).propose — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:62](<../../../../electron/ai/research-knowledge.cjs#L62>)

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-74c8ba3a4e82366c"></a>

## ResearchKnowledge.propose.&lt;anonymous@55:31&gt;

[electron/ai/research-knowledge.cjs:55](<../../../../electron/ai/research-knowledge.cjs#L55>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge.propose](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-88f64500fb8787bf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| key | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;"runId", "extraction"&#93;.includes — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:55](<../../../../electron/ai/research-knowledge.cjs#L55>)

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-d664e1a2d1fe971e"></a>

## ResearchKnowledge.retrieve

[electron/ai/research-knowledge.cjs:64](<../../../../electron/ai/research-knowledge.cjs#L64>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-9939f92b58f29e69>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| vault | any | compiler-inferred | required |
| input | any | compiler-inferred | required |
| service | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/research-knowledge.cjs:71](<../../../../electron/ai/research-knowledge.cjs#L71>)
- [validId](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-36a89a201df01e48>) — [electron/ai/research-knowledge.cjs:75](<../../../../electron/ai/research-knowledge.cjs#L75>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/research-knowledge.cjs:79](<../../../../electron/ai/research-knowledge.cjs#L79>)
- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/research-knowledge.cjs:88](<../../../../electron/ai/research-knowledge.cjs#L88>)
- [ResearchKnowledge.store](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-6fbf2f659a7d620c>) — [electron/ai/research-knowledge.cjs:100](<../../../../electron/ai/research-knowledge.cjs#L100>)

**Called by (statically resolved):**

- [&lt;anonymous@420:98&gt;](<atlas-symbol-file-electron--ai--knowledge-store.test.cjs.md#s-3ae3f4d1568a7dfe>) — [electron/ai/knowledge-store.test.cjs:442](<../../../../electron/ai/knowledge-store.test.cjs#L442>)
- [&lt;anonymous@420:98&gt;](<atlas-symbol-file-electron--ai--knowledge-store.test.cjs.md#s-3ae3f4d1568a7dfe>) — [electron/ai/knowledge-store.test.cjs:447](<../../../../electron/ai/knowledge-store.test.cjs#L447>)

Unresolved / external call sites: 13.

- Object.keys(input).some — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:67](<../../../../electron/ai/research-knowledge.cjs#L67>)
- Object.keys — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:67](<../../../../electron/ai/research-knowledge.cjs#L67>)
- service.store — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:76](<../../../../electron/ai/research-knowledge.cjs#L76>)
- store.read — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:77](<../../../../electron/ai/research-knowledge.cjs#L77>)
- service.boundScope — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:83](<../../../../electron/ai/research-knowledge.cjs#L83>)
- randomUUID — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:84](<../../../../electron/ai/research-knowledge.cjs#L84>)
- require — module-loader; [electron/ai/research-knowledge.cjs:86](<../../../../electron/ai/research-knowledge.cjs#L86>)
- require — module-loader; [electron/ai/research-knowledge.cjs:87](<../../../../electron/ai/research-knowledge.cjs#L87>)
- 5 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:442](<../../../../electron/ai/knowledge-store.test.cjs#L442>) — static-call-site; coverage not established.
- [electron/ai/knowledge-store.test.cjs:447](<../../../../electron/ai/knowledge-store.test.cjs#L447>) — static-call-site; coverage not established.
- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-c5aef88723e83912"></a>

## ResearchKnowledge.retrieve.&lt;anonymous@68:9&gt;

[electron/ai/research-knowledge.cjs:68](<../../../../electron/ai/research-knowledge.cjs#L68>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| key | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;"conversationId", "query"&#93;.includes — external-or-dynamic-dispatch; [electron/ai/research-knowledge.cjs:68](<../../../../electron/ai/research-knowledge.cjs#L68>)

**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-555a752d6f81abd6"></a>

## ResearchKnowledge.retrieve.&lt;anonymous@93:7&gt;

[electron/ai/research-knowledge.cjs:93](<../../../../electron/ai/research-knowledge.cjs#L93>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.

<a id="s-f4054b2832ea3b3c"></a>

## ResearchKnowledge.retrieve.&lt;anonymous@102:25&gt;

[electron/ai/research-knowledge.cjs:102](<../../../../electron/ai/research-knowledge.cjs#L102>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| s | any | compiler-inferred | required |

Returns: { sourceId: any; relativePath: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/knowledge-store.test.cjs:9](<../../../../electron/ai/knowledge-store.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/knowledge-store.test.cjs:423](<../../../../electron/ai/knowledge-store.test.cjs#L423>) — file-import-only; coverage not established.
