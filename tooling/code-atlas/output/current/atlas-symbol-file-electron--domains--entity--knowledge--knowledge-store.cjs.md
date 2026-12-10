# electron/domains/entity/knowledge/knowledge-store.cjs: symbols

[Atlas](<atlas-index.md>) / [Knowledge indexing and source access](<atlas-module-knowledge.md>) / [electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>) (Module)
- [publicState](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-18af9a917d00c6f6>) (FunctionDeclaration)
- [readKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-6610b00b030f86a1>) (FunctionDeclaration)
- [validateKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-833f84ff395cb858>) (FunctionDeclaration)
- [validateKnowledgeIndex.&lt;anonymous@41:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-6e8b631569446bbc>) (ArrowFunction)
- [validateKnowledgeIndex.&lt;anonymous@45:35&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-e3d6ac7b9ee7fd95>) (ArrowFunction)
- [saveKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-f4860bd4ffb7b4c8>) (FunctionDeclaration)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-d88e113b3b29a9c1>) (FunctionExpression)
- [deleteKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-0e31be6fecf30362>) (FunctionDeclaration)
- [deleteKnowledgeIndex.removeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-344720c1b60822ce>) (FunctionExpression)
- [resolveKnowledgeCarousel](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-2717eaf1f262776b>) (FunctionDeclaration)
- [resolveKnowledgeCarousel.&lt;anonymous@121:14&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-c18ea3998852998f>) (ArrowFunction)
- [resolveKnowledgeCarousel.&lt;anonymous@122:11&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-fc4574cef25fb318>) (ArrowFunction)
- [previewKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-63747c30d4a6d53d>) (FunctionDeclaration)
- [previewKnowledgeSource.previewSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-420d99bac7ba60bc>) (FunctionExpression)
- [saveKnowledgeNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-f833b60afe9d4cc0>) (FunctionDeclaration)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-338c1684970e54e4>) (FunctionExpression)
- [saveKnowledgeNote.saveSourceNote.&lt;anonymous@154:23&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-c62714cfbe3b1262>) (ArrowFunction)

<a id="s-8f3e2d81a5a1eca8"></a>

## electron/domains/entity/knowledge/knowledge-store.cjs

[electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>) · Module · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- require — module-loader; [electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-store.cjs:2](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L2>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-store.cjs:3](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L3>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-store.cjs:7](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L7>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-store.cjs:8](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L8>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-store.cjs:9](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L9>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-store.cjs:15](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L15>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-18af9a917d00c6f6"></a>

## publicState

[electron/domains/entity/knowledge/knowledge-store.cjs:18](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L18>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Returns only logical editor state, excluding filesystem paths and internal serialization fields.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| record | any | compiler-inferred | required |

Returns: { sourceNotes?: any; draft: any; applied: any; menus: any; revision: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [readKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-6610b00b030f86a1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:33](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L33>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-d88e113b3b29a9c1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:87](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L87>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-d88e113b3b29a9c1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:104](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L104>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-338c1684970e54e4>) — [electron/domains/entity/knowledge/knowledge-store.cjs:161](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L161>)

Unresolved / external call sites: 1.

- Array.isArray — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:24](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L24>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-6610b00b030f86a1"></a>

## readKnowledgeIndex

[electron/domains/entity/knowledge/knowledge-store.cjs:31](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L31>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Loads the logical index only for an existing entity; absent companion files resolve to an empty landing state.

Purpose evidence: jsdoc.

Exported as: readKnowledgeIndex ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [publicState](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-18af9a917d00c6f6>) — [electron/domains/entity/knowledge/knowledge-store.cjs:33](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L33>)
- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-store.cjs:33](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L33>)

**Called by (statically resolved):**

- [&lt;anonymous@438:94&gt;.&lt;anonymous@439:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-969338440acbc07b>) — [electron/backend-identity.test.cjs:443](<../../../../electron/backend-identity.test.cjs#L443>)
- [&lt;anonymous@512:103&gt;.&lt;anonymous@513:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-eddf0fdc04bd3e31>) — [electron/backend-identity.test.cjs:515](<../../../../electron/backend-identity.test.cjs#L515>)
- [&lt;anonymous@638:111&gt;.&lt;anonymous@639:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-422d521e80502c05>) — [electron/backend-identity.test.cjs:649](<../../../../electron/backend-identity.test.cjs#L649>)
- [registerWorldViewIpc."knowledge-load"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-2bb19c8279179d3a>) — [electron/core/ipc/worldview-ipc.cjs:73](<../../../../electron/core/ipc/worldview-ipc.cjs#L73>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-151035bffe01203a>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:109](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L109>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-151035bffe01203a>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:137](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L137>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-151035bffe01203a>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:138](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L138>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-151035bffe01203a>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:149](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L149>)
- [&lt;anonymous@200:99&gt;.&lt;anonymous@201:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-5dc64c67869e9623>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:250](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L250>)
- [&lt;anonymous@262:91&gt;.&lt;anonymous@263:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-3315048bdc83fb40>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:272](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L272>)
- [&lt;anonymous@262:91&gt;.&lt;anonymous@263:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-3315048bdc83fb40>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:273](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L273>)
- [&lt;anonymous@262:91&gt;.&lt;anonymous@263:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-3315048bdc83fb40>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:276](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L276>)
- [&lt;anonymous@286:86&gt;.&lt;anonymous@287:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-cf1f764d3233fadc>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:307](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L307>)
- [capture](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-1f99e7da5df73158>) — [electron/engines/backend-identity/identity-compiler.cjs:153](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L153>)

Unresolved / external call sites: 1.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:32](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L32>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:443](<../../../../electron/backend-identity.test.cjs#L443>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:515](<../../../../electron/backend-identity.test.cjs#L515>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:649](<../../../../electron/backend-identity.test.cjs#L649>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:109](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L109>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:137](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L137>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:138](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L138>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:149](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L149>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:250](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L250>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:272](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L272>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:273](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L273>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:276](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L276>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:307](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L307>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-833f84ff395cb858"></a>

## validateKnowledgeIndex

[electron/domains/entity/knowledge/knowledge-store.cjs:37](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L37>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Validates file assignments and parsed source declarations without external provider access.

Purpose evidence: jsdoc.

Exported as: validateKnowledgeIndex ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| draft | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>) — [electron/domains/entity/knowledge/knowledge-store.cjs:38](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L38>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-validate"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-eb1d10ef06ef9eb4>) — [electron/core/ipc/worldview-ipc.cjs:83](<../../../../electron/core/ipc/worldview-ipc.cjs#L83>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-d88e113b3b29a9c1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:85](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L85>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-eb4abbdfa74a6ebf>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:192](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L192>)

Unresolved / external call sites: 4.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:39](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L39>)
- Map — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:40](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L40>)
- chip.sources.map — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:41](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L41>)
- component.sourceIds.forEach — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:45](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L45>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:192](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L192>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-6e8b631569446bbc"></a>

## validateKnowledgeIndex.&lt;anonymous@41:22&gt;

[electron/domains/entity/knowledge/knowledge-store.cjs:41](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L41>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-833f84ff395cb858>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-e3d6ac7b9ee7fd95"></a>

## validateKnowledgeIndex.&lt;anonymous@45:35&gt;

[electron/domains/entity/knowledge/knowledge-store.cjs:45](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L45>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [validateKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-833f84ff395cb858>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sourceId | any | compiler-inferred | required |
| index | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- assigned.get — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:46](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L46>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:48](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L48>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:53](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L53>)
- &#91;".png", ".jpg", ".jpeg"&#93;.includes — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:59](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L59>)
- source.extension.toLowerCase — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:59](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L59>)
- parsed.errors.push — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:61](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L61>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-f4860bd4ffb7b4c8"></a>

## saveKnowledgeIndex

[electron/domains/entity/knowledge/knowledge-store.cjs:71](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L71>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Saves draft or applies a fully valid index atomically under the same queue as entity-source mutations. Conflicts reject without writes.

Purpose evidence: jsdoc.

Exported as: saveKnowledgeIndex ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| draft | any | compiler-inferred | required |
| revision | any | compiler-inferred | required |
| apply | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [fixture](<atlas-symbol-file-electron--ai--agents--entity-agents.test.cjs.md#s-39743f661bbe6aa8>) — [electron/ai/agents/entity-agents.test.cjs:74](<../../../../electron/ai/agents/entity-agents.test.cjs#L74>)
- [fixture](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-8455a03243db10fa>) — [electron/backend-identity.test.cjs:326](<../../../../electron/backend-identity.test.cjs#L326>)
- [&lt;anonymous@512:103&gt;.&lt;anonymous@513:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-eddf0fdc04bd3e31>) — [electron/backend-identity.test.cjs:516](<../../../../electron/backend-identity.test.cjs#L516>)
- [&lt;anonymous@638:111&gt;.&lt;anonymous@639:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-422d521e80502c05>) — [electron/backend-identity.test.cjs:650](<../../../../electron/backend-identity.test.cjs#L650>)
- [registerWorldViewIpc."knowledge-draft"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-bb64e400e354446a>) — [electron/core/ipc/worldview-ipc.cjs:75](<../../../../electron/core/ipc/worldview-ipc.cjs#L75>)
- [registerWorldViewIpc."knowledge-apply"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-aa07b89b433bc713>) — [electron/core/ipc/worldview-ipc.cjs:85](<../../../../electron/core/ipc/worldview-ipc.cjs#L85>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-151035bffe01203a>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:116](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L116>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-151035bffe01203a>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:125](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L125>)
- [&lt;anonymous@99:86&gt;.&lt;anonymous@100:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-151035bffe01203a>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:140](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L140>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-eb4abbdfa74a6ebf>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:159](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L159>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-eb4abbdfa74a6ebf>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:169](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L169>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-eb4abbdfa74a6ebf>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:181](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L181>)
- [&lt;anonymous@157:76&gt;.&lt;anonymous@158:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-eb4abbdfa74a6ebf>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:186](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L186>)
- [&lt;anonymous@200:99&gt;.&lt;anonymous@201:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-5dc64c67869e9623>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:202](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L202>)
- [&lt;anonymous@262:91&gt;.&lt;anonymous@263:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-3315048bdc83fb40>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:265](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L265>)
- [&lt;anonymous@262:91&gt;.&lt;anonymous@263:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-3315048bdc83fb40>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:266](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L266>)
- [&lt;anonymous@262:91&gt;.&lt;anonymous@263:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-3315048bdc83fb40>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:278](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L278>)
- [&lt;anonymous@286:86&gt;.&lt;anonymous@287:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-cf1f764d3233fadc>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:288](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L288>)
- [&lt;anonymous@246:99&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-12ca09692c726d6a>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:299](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L299>)
- [&lt;anonymous@337:92&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-37b77d0ef3fbac3b>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:342](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L342>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-backend-reset-smoke.cjs.md#s-648eff2573c5a425>) — [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-3663b4aaa801fb5b>) — [scripts/acceptance/electron-entity-runtime-live.cjs:36](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L36>)

Unresolved / external call sites: 3.

- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:74](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L74>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:76](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L76>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:77](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L77>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:74](<../../../../electron/ai/agents/entity-agents.test.cjs#L74>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:326](<../../../../electron/backend-identity.test.cjs#L326>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:516](<../../../../electron/backend-identity.test.cjs#L516>) — static-call-site; coverage not established.
- [electron/backend-identity.test.cjs:650](<../../../../electron/backend-identity.test.cjs#L650>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:116](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L116>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:125](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L125>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:140](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L140>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:159](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L159>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:169](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L169>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:181](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L181>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:186](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L186>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:202](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L202>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:265](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L265>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:266](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L266>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:278](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L278>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:288](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L288>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:299](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L299>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:342](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L342>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:36](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L36>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-d88e113b3b29a9c1"></a>

## saveKnowledgeIndex.writeIndex

[electron/domains/entity/knowledge/knowledge-store.cjs:77](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L77>) · FunctionExpression · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-f4860bd4ffb7b4c8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-store.cjs:79](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L79>)
- [validateKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-833f84ff395cb858>) — [electron/domains/entity/knowledge/knowledge-store.cjs:85](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L85>)
- [publicState](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-18af9a917d00c6f6>) — [electron/domains/entity/knowledge/knowledge-store.cjs:87](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L87>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/domains/entity/knowledge/knowledge-store.cjs:103](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L103>)
- [publicState](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-18af9a917d00c6f6>) — [electron/domains/entity/knowledge/knowledge-store.cjs:104](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L104>)
- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-store.cjs:104](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L104>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:78](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L78>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:81](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L81>)
- yaml.dump — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:98](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L98>)
- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:99](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L99>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:100](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L100>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-0e31be6fecf30362"></a>

## deleteKnowledgeIndex

[electron/domains/entity/knowledge/knowledge-store.cjs:109](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L109>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Deletes only an existing Entity's companion Knowledge Index; repeated deletes are safe.

Purpose evidence: jsdoc.

Exported as: deleteKnowledgeIndex ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@286:86&gt;.&lt;anonymous@287:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-cf1f764d3233fadc>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:304](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L304>)
- [&lt;anonymous@286:86&gt;.&lt;anonymous@287:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-cf1f764d3233fadc>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:314](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L314>)
- [&lt;anonymous@286:86&gt;.&lt;anonymous@287:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-cf1f764d3233fadc>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:315](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L315>)
- [WorldViewService.entityDeleteKnowledge](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-76a3fe6511508c2e>) — [electron/domains/worldview/services/WorldViewService.cjs:78](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L78>)

Unresolved / external call sites: 1.

- withWorldViewMutation — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:110](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L110>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:304](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L304>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:314](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L314>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:315](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L315>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-344720c1b60822ce"></a>

## deleteKnowledgeIndex.removeIndex

[electron/domains/entity/knowledge/knowledge-store.cjs:110](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L110>) · FunctionExpression · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [deleteKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-0e31be6fecf30362>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [deleteKnowledgeRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-0a28ef825405353a>) — [electron/domains/entity/knowledge/knowledge-store.cjs:112](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L112>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:111](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L111>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-2717eaf1f262776b"></a>

## resolveKnowledgeCarousel

[electron/domains/entity/knowledge/knowledge-store.cjs:117](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L117>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Resolves one applied named carousel using stable entity/group IDs. Never processes its sources.

Purpose evidence: jsdoc.

Exported as: resolveKnowledgeCarousel ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| carouselId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-store.cjs:119](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L119>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:118](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L118>)
- record.menus .flatMap((menu) =&gt; menu.carousels ?? &#91;&#93;) .find — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:120](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L120>)
- record.menus .flatMap — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:120](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L120>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:124](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L124>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-c18ea3998852998f"></a>

## resolveKnowledgeCarousel.&lt;anonymous@121:14&gt;

[electron/domains/entity/knowledge/knowledge-store.cjs:121](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L121>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeCarousel](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-2717eaf1f262776b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| menu | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-fc4574cef25fb318"></a>

## resolveKnowledgeCarousel.&lt;anonymous@122:11&gt;

[electron/domains/entity/knowledge/knowledge-store.cjs:122](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L122>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeCarousel](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-2717eaf1f262776b>).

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

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-63747c30d4a6d53d"></a>

## previewKnowledgeSource

[electron/domains/entity/knowledge/knowledge-store.cjs:129](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L129>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Reads a referenced original through guarded viewers.

Purpose evidence: jsdoc.

Exported as: previewKnowledgeSource ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>) — [electron/domains/entity/knowledge/knowledge-store.cjs:130](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L130>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-preview"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-5df02e211aac09f3>) — [electron/core/ipc/worldview-ipc.cjs:93](<../../../../electron/core/ipc/worldview-ipc.cjs#L93>)
- [&lt;anonymous@200:99&gt;.&lt;anonymous@201:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-5dc64c67869e9623>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:220](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L220>)
- [&lt;anonymous@200:99&gt;.&lt;anonymous@201:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-5dc64c67869e9623>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:237](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L237>)
- [&lt;anonymous@200:99&gt;.&lt;anonymous@201:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-5dc64c67869e9623>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:241](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L241>)
- [&lt;anonymous@200:99&gt;.&lt;anonymous@201:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-5dc64c67869e9623>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:246](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L246>)
- [&lt;anonymous@200:99&gt;.&lt;anonymous@201:22&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-5dc64c67869e9623>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:255](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L255>)

Unresolved / external call sites: 4.

- path.extname(source.sourceRef).toLowerCase — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:131](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L131>)
- path.extname — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:131](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L131>)
- path.basename — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:132](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L132>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:133](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L133>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:220](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L220>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:237](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L237>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:241](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L241>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:246](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L246>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:255](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L255>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-420d99bac7ba60bc"></a>

## previewKnowledgeSource.previewSource

[electron/domains/entity/knowledge/knowledge-store.cjs:133](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L133>) · FunctionExpression · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [previewKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-63747c30d4a6d53d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>) — [electron/domains/entity/knowledge/knowledge-store.cjs:134](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L134>)
- [readVaultPreview](<atlas-symbol-file-electron--domains--universe--vault-service.cjs.md#s-b88ac2fefff76362>) — [electron/domains/entity/knowledge/knowledge-store.cjs:135](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L135>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-f833b60afe9d4cc0"></a>

## saveKnowledgeNote

[electron/domains/entity/knowledge/knowledge-store.cjs:140](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L140>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Saves bounded human notes in the existing entity companion using revision checks and current source authorization. No source file is written.

Purpose evidence: jsdoc.

Exported as: saveKnowledgeNote ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-store.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-8f3e2d81a5a1eca8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |
| text | any | compiler-inferred | required |
| revision | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@438:94&gt;.&lt;anonymous@439:11&gt;](<atlas-symbol-file-electron--backend-identity.test.cjs.md#s-969338440acbc07b>) — [electron/backend-identity.test.cjs:446](<../../../../electron/backend-identity.test.cjs#L446>)
- [registerWorldViewIpc."knowledge-note"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-902dc15ba0cab745>) — [electron/core/ipc/worldview-ipc.cjs:55](<../../../../electron/core/ipc/worldview-ipc.cjs#L55>)

Unresolved / external call sites: 2.

- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:142](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L142>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-store.cjs:143](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L143>)

**Related tests / acceptance harnesses:**

- [electron/backend-identity.test.cjs:446](<../../../../electron/backend-identity.test.cjs#L446>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-338c1684970e54e4"></a>

## saveKnowledgeNote.saveSourceNote

[electron/domains/entity/knowledge/knowledge-store.cjs:143](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L143>) · FunctionExpression · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-f833b60afe9d4cc0>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>) — [electron/domains/entity/knowledge/knowledge-store.cjs:144](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L144>)
- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-store.cjs:145](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L145>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/domains/entity/knowledge/knowledge-store.cjs:160](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L160>)
- [publicState](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-18af9a917d00c6f6>) — [electron/domains/entity/knowledge/knowledge-store.cjs:161](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L161>)
- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-store.cjs:161](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L161>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:147](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L147>)
- Array.isArray — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:150](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L150>)
- notes.filter — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:154](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L154>)
- yaml.dump — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:157](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L157>)
- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:158](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L158>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-store.cjs:159](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L159>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.

<a id="s-c62714cfbe3b1262"></a>

## saveKnowledgeNote.saveSourceNote.&lt;anonymous@154:23&gt;

[electron/domains/entity/knowledge/knowledge-store.cjs:154](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L154>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-338c1684970e54e4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| note | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:16](<../../../../electron/ai/agents/entity-agents.test.cjs#L16>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:15](<../../../../electron/backend-identity.test.cjs#L15>) — file-import-only; coverage not established.
- [electron/backend-identity.test.cjs:442](<../../../../electron/backend-identity.test.cjs#L442>) — file-import-only; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L13>) — file-import-only; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:19](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L19>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:44](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L44>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:259](<../../../../tests/integration/architecture-contract.test.cjs#L259>) — file-import-only; coverage not established.
