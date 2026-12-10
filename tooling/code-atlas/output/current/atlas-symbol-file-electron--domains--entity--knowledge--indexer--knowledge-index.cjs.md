# electron/domains/entity/knowledge/indexer/knowledge-index.cjs: symbols

[Atlas](<atlas-index.md>) / [Knowledge indexing and source access](<atlas-module-knowledge.md>) / [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:1](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/entity/knowledge/indexer/knowledge-index.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-ef56af655f81cde4>) (Module)
- [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>) (FunctionDeclaration)
- [parseKnowledgeIndex.addSource](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-595e2e76c1dbb7c4>) (FunctionDeclaration)
- [parseKnowledgeIndex.addSource.&lt;anonymous@14:32&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-3e62cfae451b32ec>) (ArrowFunction)
- [parseKnowledgeIndex.&lt;anonymous@98:11&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-18ec4823c381b59b>) (ArrowFunction)

<a id="s-ef56af655f81cde4"></a>

## electron/domains/entity/knowledge/indexer/knowledge-index.cjs

[electron/domains/entity/knowledge/indexer/knowledge-index.cjs:1](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L1>) · Module · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:1](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L1>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:6](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-04fa85e16deafa52"></a>

## parseKnowledgeIndex

[electron/domains/entity/knowledge/indexer/knowledge-index.cjs:3](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L3>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Parses headings, assigned file references and image views with line errors. Parsing produces data and performs no network or code execution.

Purpose evidence: jsdoc.

Exported as: parseKnowledgeIndex ([electron/domains/entity/knowledge/indexer/knowledge-index.cjs:1](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L1>)).

Lexical owner: [electron/domains/entity/knowledge/indexer/knowledge-index.cjs](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-ef56af655f81cde4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| text | any | compiler-inferred | required |
| { allowLegacyParsing = false } | { allowLegacyParsing?: boolean; } | compiler-inferred | optional, default present |

Returns: { menus: {}; errors: {}; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseKnowledgeIndex.addSource](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-595e2e76c1dbb7c4>) — [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:76](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L76>)
- [parseKnowledgeIndex.addSource](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-595e2e76c1dbb7c4>) — [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:151](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L151>)

**Called by (statically resolved):**

- [readRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-ed0f3772de720841>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:64](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L64>)
- [validateKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-833f84ff395cb858>) — [electron/domains/entity/knowledge/knowledge-store.cjs:38](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L38>)
- [&lt;anonymous@63:67&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-2faa766570186d39>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:64](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L64>)
- [&lt;anonymous@63:67&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-2faa766570186d39>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:77](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L77>)
- [&lt;anonymous@63:67&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-2faa766570186d39>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:89](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L89>)
- [&lt;anonymous@63:67&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-2faa766570186d39>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:91](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L91>)
- [&lt;anonymous@63:67&gt;](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.test.cjs.md#s-2faa766570186d39>) — [electron/domains/entity/knowledge/knowledge-store.test.cjs:95](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L95>)

Unresolved / external call sites: 46.

- Set — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:6](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L6>)
- Buffer.byteLength — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:32](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L32>)
- text.replace(/^\\uFEFF/, "").split — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:39](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L39>)
- text.replace — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:39](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L39>)
- lines&#91;index&#93;.trim — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:41](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L41>)
- /^#\\s+(&#91;^#&#93;.*?)\\s*$/.exec — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:43](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L43>)
- /^source:\\s*(.+)$/.exec — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:44](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L44>)
- line.startsWith — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:46](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L46>)
- 38 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:64](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L64>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:77](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L77>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:89](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L89>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:91](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L91>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:95](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L95>) — static-call-site; coverage not established.
- [electron/domains/entity/knowledge/knowledge-store.test.cjs:6](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-595e2e76c1dbb7c4"></a>

## parseKnowledgeIndex.addSource

[electron/domains/entity/knowledge/indexer/knowledge-index.cjs:10](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L10>) · FunctionDeclaration · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

Adds one validated portable reference to its own source/group container, preserving legacy duplicate rules.

Purpose evidence: jsdoc.

Lexical owner: [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| container | any | compiler-inferred | required |
| sourceId | any | compiler-inferred | required |
| line | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>) — [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:76](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L76>)
- [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>) — [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:151](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L151>)

Unresolved / external call sites: 8.

- /&#91;\\\\:\\0&#93;/.test — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:13](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L13>)
- sourceId.split("/").some — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:14](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L14>)
- sourceId.split — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:14](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L14>)
- errors.push — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:16](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L16>)
- container.sourceIds.includes — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:22](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L22>)
- errors.push — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:23](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L23>)
- container.sourceIds.push — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:29](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L29>)
- container.sourceLines.push — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:30](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L30>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:6](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-3e62cfae451b32ec"></a>

## parseKnowledgeIndex.addSource.&lt;anonymous@14:32&gt;

[electron/domains/entity/knowledge/indexer/knowledge-index.cjs:14](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L14>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [parseKnowledgeIndex.addSource](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-595e2e76c1dbb7c4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| part | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:6](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-18ec4823c381b59b"></a>

## parseKnowledgeIndex.&lt;anonymous@98:11&gt;

[electron/domains/entity/knowledge/indexer/knowledge-index.cjs:98](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L98>) · ArrowFunction · production · [Knowledge indexing and source access](<atlas-module-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [parseKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--indexer--knowledge-index.cjs.md#s-04fa85e16deafa52>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- item.name.toLowerCase — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:98](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L98>)
- name.toLowerCase — external-or-dynamic-dispatch; [electron/domains/entity/knowledge/indexer/knowledge-index.cjs:98](<../../../../electron/domains/entity/knowledge/indexer/knowledge-index.cjs#L98>)

**Related tests / acceptance harnesses:**

- [electron/domains/entity/knowledge/knowledge-store.test.cjs:6](<../../../../electron/domains/entity/knowledge/knowledge-store.test.cjs#L6>) — file-import-only; coverage not established.
