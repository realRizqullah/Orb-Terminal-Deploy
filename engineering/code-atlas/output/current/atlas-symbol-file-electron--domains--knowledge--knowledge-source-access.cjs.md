# electron/domains/knowledge/knowledge-source-access.cjs: symbols

[Atlas](<atlas-index.md>) / [Knowledge indexing and source access](<atlas-module-knowledge.md>) / [electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>) (Module)
- [knowledgePath](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-f2bed2cb27d00d6c>) (FunctionDeclaration)
- [readRecord](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-d8c5c682d9f225f2>) (FunctionDeclaration)
- [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-c27268a43e77c109>) (FunctionDeclaration)
- [resolveKnowledgeSource.&lt;anonymous@88:24&gt;](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-aa940849eab7f5d6>) (ArrowFunction)
- [resolveKnowledgeSource.&lt;anonymous@88:24&gt;.&lt;anonymous@89:46&gt;](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-9830b17667fdad3d>) (ArrowFunction)
- [resolveKnowledgeSource.&lt;anonymous@95:36&gt;](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-9e83342dfb7836c7>) (ArrowFunction)
- [deleteKnowledgeRecord](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-3cf12bfe7e4a6863>) (FunctionDeclaration)

<a id="s-6adcb9bb250cbec8"></a>

## electron/domains/knowledge/knowledge-source-access.cjs

[electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>) · Module · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:2](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L2>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:3](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L3>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:4](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L4>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:5](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L5>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:6](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L6>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:7](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L7>)
- require — module-loader; [electron/domains/knowledge/knowledge-source-access.cjs:8](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L8>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-f2bed2cb27d00d6c"></a>

## knowledgePath

[electron/domains/knowledge/knowledge-source-access.cjs:11](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L11>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Resolves an entity-specific companion document inside the existing protected metadata namespace.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/knowledge/knowledge-source-access.cjs:17](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L17>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/knowledge/knowledge-source-access.cjs:20](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L20>)

**Called by (statically resolved):**

- [readRecord](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-d8c5c682d9f225f2>) — [electron/domains/knowledge/knowledge-source-access.cjs:26](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L26>)
- [deleteKnowledgeRecord](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-3cf12bfe7e4a6863>) — [electron/domains/knowledge/knowledge-source-access.cjs:107](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L107>)

Unresolved / external call sites: 5.

- /^&#91;a-zA-Z0-9_-&#93;{1,128}$/.test — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:12](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L12>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:13](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L13>)
- fs.realpath — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:14](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L14>)
- path.join — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:16](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L16>)
- path.join — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:19](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L19>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-d8c5c682d9f225f2"></a>

## readRecord

[electron/domains/knowledge/knowledge-source-access.cjs:25](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L25>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Reads a bounded manual-index companion with an optimistic version token; damaged records throw and are never overwritten.

Purpose evidence: jsdoc.

Exported as: readRecord ([electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [knowledgePath](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-f2bed2cb27d00d6c>) — [electron/domains/knowledge/knowledge-source-access.cjs:26](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L26>)
- [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--indexing--knowledge-index.cjs.md#s-3df08f93105e7e65>) — [electron/domains/knowledge/knowledge-source-access.cjs:64](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L64>)

**Called by (statically resolved):**

- [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-c27268a43e77c109>) — [electron/domains/knowledge/knowledge-source-access.cjs:84](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L84>)
- [readKnowledgeIndex](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-7395d24d20646c7a>) — [electron/domains/knowledge/knowledge-store.cjs:33](<../../../../electron/domains/knowledge/knowledge-store.cjs#L33>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-45acb8de03a75926>) — [electron/domains/knowledge/knowledge-store.cjs:79](<../../../../electron/domains/knowledge/knowledge-store.cjs#L79>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-45acb8de03a75926>) — [electron/domains/knowledge/knowledge-store.cjs:104](<../../../../electron/domains/knowledge/knowledge-store.cjs#L104>)
- [resolveKnowledgeCarousel](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-98fa0b84abd08bc3>) — [electron/domains/knowledge/knowledge-store.cjs:119](<../../../../electron/domains/knowledge/knowledge-store.cjs#L119>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-5138d1a0fb5520db>) — [electron/domains/knowledge/knowledge-store.cjs:145](<../../../../electron/domains/knowledge/knowledge-store.cjs#L145>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-5138d1a0fb5520db>) — [electron/domains/knowledge/knowledge-store.cjs:161](<../../../../electron/domains/knowledge/knowledge-store.cjs#L161>)

Unresolved / external call sites: 12.

- fs.stat — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:29](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L29>)
- stats.isFile — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:30](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L30>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:31](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L31>)
- fs.readFile — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:34](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L34>)
- /^---\\r?\\n(&#91;\\s\\S&#93;*?)\\r?\\n---(?:\\r?\\n&#124;$)(&#91;\\s\\S&#93;*)$/.exec — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:47](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L47>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:51](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L51>)
- yaml.load — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:54](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L54>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:62](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L62>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-c27268a43e77c109"></a>

## resolveKnowledgeSource

[electron/domains/knowledge/knowledge-source-access.cjs:83](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L83>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Authorizes legacy or grouped applied references against current assignments for preview/locating. Broken references throw.

Purpose evidence: jsdoc.

Exported as: resolveKnowledgeSource ([electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)), resolveKnowledgeSource ([electron/domains/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-d8c5c682d9f225f2>) — [electron/domains/knowledge/knowledge-source-access.cjs:84](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L84>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-reveal"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-d9d5ac184aac91df>) — [electron/core/ipc/worldview-ipc.cjs:95](<../../../../electron/core/ipc/worldview-ipc.cjs#L95>)
- [previewKnowledgeSource](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-f5a258117f2bc1c2>) — [electron/domains/knowledge/knowledge-store.cjs:130](<../../../../electron/domains/knowledge/knowledge-store.cjs#L130>)
- [previewKnowledgeSource.previewSource](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-4291ad6c43deafce>) — [electron/domains/knowledge/knowledge-store.cjs:134](<../../../../electron/domains/knowledge/knowledge-store.cjs#L134>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-5138d1a0fb5520db>) — [electron/domains/knowledge/knowledge-store.cjs:144](<../../../../electron/domains/knowledge/knowledge-store.cjs#L144>)

Unresolved / external call sites: 6.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/knowledge/knowledge-source-access.cjs:85](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L85>)
- record.menus.some — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:88](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L88>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:94](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L94>)
- chip.sources.find — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:95](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L95>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:97](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L97>)
- Error — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:101](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L101>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-aa940849eab7f5d6"></a>

## resolveKnowledgeSource.&lt;anonymous@88:24&gt;

[electron/domains/knowledge/knowledge-source-access.cjs:88](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L88>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-c27268a43e77c109>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| menu | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;menu, ...(menu.carousels ?? &#91;&#93;)&#93;.some — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:89](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L89>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-9830b17667fdad3d"></a>

## resolveKnowledgeSource.&lt;anonymous@88:24&gt;.&lt;anonymous@89:46&gt;

[electron/domains/knowledge/knowledge-source-access.cjs:89](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L89>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource.&lt;anonymous@88:24&gt;](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-aa940849eab7f5d6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| component | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- component.sourceIds.includes — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:90](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L90>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-9e83342dfb7836c7"></a>

## resolveKnowledgeSource.&lt;anonymous@95:36&gt;

[electron/domains/knowledge/knowledge-source-access.cjs:95](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L95>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-c27268a43e77c109>).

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

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-3cf12bfe7e4a6863"></a>

## deleteKnowledgeRecord

[electron/domains/knowledge/knowledge-source-access.cjs:106](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L106>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Deletes an entity-specific Knowledge companion safely and idempotently.

Purpose evidence: jsdoc.

Exported as: deleteKnowledgeRecord ([electron/domains/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L1>)).

Lexical owner: [electron/domains/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-6adcb9bb250cbec8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [knowledgePath](<atlas-symbol-file-electron--domains--knowledge--knowledge-source-access.cjs.md#s-f2bed2cb27d00d6c>) — [electron/domains/knowledge/knowledge-source-access.cjs:107](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L107>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/knowledge/knowledge-source-access.cjs:108](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L108>)

**Called by (statically resolved):**

- [deleteKnowledgeIndex.removeIndex](<atlas-symbol-file-electron--domains--knowledge--knowledge-store.cjs.md#s-3670626750f80bbb>) — [electron/domains/knowledge/knowledge-store.cjs:112](<../../../../electron/domains/knowledge/knowledge-store.cjs#L112>)

Unresolved / external call sites: 1.

- fs.unlink — external-or-dynamic-dispatch; [electron/domains/knowledge/knowledge-source-access.cjs:110](<../../../../electron/domains/knowledge/knowledge-source-access.cjs#L110>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.
