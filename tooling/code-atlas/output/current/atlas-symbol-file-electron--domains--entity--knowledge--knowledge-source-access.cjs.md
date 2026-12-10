# electron/domains/entity/knowledge/knowledge-source-access.cjs: symbols

[Atlas](<atlas-index.md>) / [Knowledge indexing and source access](<atlas-module-knowledge.md>) / [electron/domains/entity/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/entity/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-bdd1a37b03e1de8a>) (Module)
- [knowledgePath](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-7b05a832a27b6b3b>) (FunctionDeclaration)
- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) (FunctionDeclaration)
- [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>) (FunctionDeclaration)
- [resolveKnowledgeSource.&lt;anonymous@88:24&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-f2fced28921969d0>) (ArrowFunction)
- [resolveKnowledgeSource.&lt;anonymous@88:24&gt;.&lt;anonymous@89:46&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-543a23e6ce0c2654>) (ArrowFunction)
- [resolveKnowledgeSource.&lt;anonymous@95:36&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ff0a891f2207475d>) (ArrowFunction)
- [deleteKnowledgeRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-0a28ef825405353a>) (FunctionDeclaration)

<a id="s-bdd1a37b03e1de8a"></a>

## electron/domains/entity/knowledge/knowledge-source-access.cjs

[electron/domains/entity/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L1>) · Module · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L1>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:2](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L2>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:3](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L3>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:4](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L4>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:5](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L5>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:6](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L6>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:7](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L7>)
- require — module-loader; [electron/domains/entity/knowledge/knowledge-source-access.cjs:8](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L8>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-7b05a832a27b6b3b"></a>

## knowledgePath

[electron/domains/entity/knowledge/knowledge-source-access.cjs:11](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L11>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Resolves an entity-specific companion document inside the existing protected metadata namespace.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/entity/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-bdd1a37b03e1de8a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:17](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L17>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:20](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L20>)

**Called by (statically resolved):**

- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:26](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L26>)
- [deleteKnowledgeRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-0a28ef825405353a>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:107](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L107>)

Unresolved / external call sites: 5.

- /^&#91;a-zA-Z0-9_-&#93;{1,128}$/.test — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:12](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L12>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:13](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L13>)
- fs.realpath — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:14](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L14>)
- path.join — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:16](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L16>)
- path.join — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:19](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L19>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-ed0f3772de720841"></a>

## readRecord

[electron/domains/entity/knowledge/knowledge-source-access.cjs:25](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L25>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Reads a bounded manual-index companion with an optimistic version token; damaged records throw and are never overwritten.

Purpose evidence: jsdoc.

Exported as: readRecord ([electron/domains/entity/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-bdd1a37b03e1de8a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [knowledgePath](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-7b05a832a27b6b3b>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:26](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L26>)
- [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:64](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L64>)

**Called by (statically resolved):**

- [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:84](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L84>)
- [readKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-6610b00b030f86a1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:33](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L33>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-d88e113b3b29a9c1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:79](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L79>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-d88e113b3b29a9c1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:104](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L104>)
- [resolveKnowledgeCarousel](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-2717eaf1f262776b>) — [electron/domains/entity/knowledge/knowledge-store.cjs:119](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L119>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-338c1684970e54e4>) — [electron/domains/entity/knowledge/knowledge-store.cjs:145](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L145>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-338c1684970e54e4>) — [electron/domains/entity/knowledge/knowledge-store.cjs:161](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L161>)

Unresolved / external call sites: 12.

- fs.stat — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:29](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L29>)
- stats.isFile — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:30](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L30>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:31](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L31>)
- fs.readFile — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:34](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L34>)
- /^---\\r?\\n(&#91;\\s\\S&#93;*?)\\r?\\n---(?:\\r?\\n&#124;$)(&#91;\\s\\S&#93;*)$/.exec — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:47](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L47>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:51](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L51>)
- yaml.load — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:54](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L54>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:62](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L62>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-564f8d8d627e3d7a"></a>

## resolveKnowledgeSource

[electron/domains/entity/knowledge/knowledge-source-access.cjs:83](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L83>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Authorizes legacy or grouped applied references against current assignments for preview/locating. Broken references throw.

Purpose evidence: jsdoc.

Exported as: resolveKnowledgeSource ([electron/domains/entity/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L1>)), resolveKnowledgeSource ([electron/domains/entity/knowledge/knowledge-store.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-bdd1a37b03e1de8a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:84](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L84>)

**Called by (statically resolved):**

- [registerWorldViewIpc."knowledge-reveal"](<atlas-symbol-file-electron--core--ipc--worldview-ipc.cjs.md#s-d9d5ac184aac91df>) — [electron/core/ipc/worldview-ipc.cjs:95](<../../../../electron/core/ipc/worldview-ipc.cjs#L95>)
- [previewKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-63747c30d4a6d53d>) — [electron/domains/entity/knowledge/knowledge-store.cjs:130](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L130>)
- [previewKnowledgeSource.previewSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-420d99bac7ba60bc>) — [electron/domains/entity/knowledge/knowledge-store.cjs:134](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L134>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-338c1684970e54e4>) — [electron/domains/entity/knowledge/knowledge-store.cjs:144](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L144>)

Unresolved / external call sites: 6.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/entity/knowledge/knowledge-source-access.cjs:85](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L85>)
- record.menus.some — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:88](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L88>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:94](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L94>)
- chip.sources.find — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:95](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L95>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:97](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L97>)
- Error — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:101](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L101>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-f2fced28921969d0"></a>

## resolveKnowledgeSource.&lt;anonymous@88:24&gt;

[electron/domains/entity/knowledge/knowledge-source-access.cjs:88](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L88>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| menu | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;menu, ...(menu.carousels ?? &#91;&#93;)&#93;.some — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:89](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L89>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-543a23e6ce0c2654"></a>

## resolveKnowledgeSource.&lt;anonymous@88:24&gt;.&lt;anonymous@89:46&gt;

[electron/domains/entity/knowledge/knowledge-source-access.cjs:89](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L89>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource.&lt;anonymous@88:24&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-f2fced28921969d0>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| component | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- component.sourceIds.includes — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:90](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L90>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.

<a id="s-ff0a891f2207475d"></a>

## resolveKnowledgeSource.&lt;anonymous@95:36&gt;

[electron/domains/entity/knowledge/knowledge-source-access.cjs:95](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L95>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resolveKnowledgeSource](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-564f8d8d627e3d7a>).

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

<a id="s-0a28ef825405353a"></a>

## deleteKnowledgeRecord

[electron/domains/entity/knowledge/knowledge-source-access.cjs:106](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L106>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Deletes an entity-specific Knowledge companion safely and idempotently.

Purpose evidence: jsdoc.

Exported as: deleteKnowledgeRecord ([electron/domains/entity/knowledge/knowledge-source-access.cjs:1](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/knowledge-source-access.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-bdd1a37b03e1de8a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| rootPath | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [knowledgePath](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-7b05a832a27b6b3b>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:107](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L107>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:108](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L108>)

**Called by (statically resolved):**

- [deleteKnowledgeIndex.removeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-344720c1b60822ce>) — [electron/domains/entity/knowledge/knowledge-store.cjs:112](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L112>)

Unresolved / external call sites: 1.

- fs.unlink — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/knowledge-source-access.cjs:110](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L110>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:261](<../../../../tests/integration/architecture-contract.test.cjs#L261>) — file-import-only; coverage not established.
