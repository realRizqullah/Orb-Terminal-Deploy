# features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-ebad7a6f7101c174>) (Module)
- [IndexedDocument](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-48f08d536d12e987>) (FunctionDeclaration)
- [IndexedDocument.&lt;anonymous@26:23&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-1cf79a5cfaa88bd5>) (ArrowFunction)
- [IndexedDocument.&lt;anonymous@26:23&gt;.&lt;anonymous@37:37&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-b64748dc6a78ae7f>) (ArrowFunction)
- [IndexedDocument.&lt;anonymous@60:19&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-54bf84850bc46105>) (ArrowFunction)

<a id="s-ebad7a6f7101c174"></a>

## features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx

[features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-48f08d536d12e987"></a>

## IndexedDocument

[features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:8](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L8>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Presents explicit document sections as attributed widgets, with the complete original rendering available on demand.

Purpose evidence: jsdoc.

Exported as: IndexedDocument ([features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L1>)).

Lexical owner: [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-ebad7a6f7101c174>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   content,   filename,   sourceRef, } | Readonly&lt;{ content: string; filename: string; sourceRef: string; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [structureDocument](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document.ts.md#s-e77fab6e14333786>) — [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:17](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L17>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:18](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L18>)
- sections.map — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:26](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L26>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1cf79a5cfaa88bd5"></a>

## IndexedDocument.&lt;anonymous@26:23&gt;

[features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:26](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L26>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [IndexedDocument](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-48f08d536d12e987>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| section | any | compiler-inferred | required |
| index | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- section.fields.map — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:37](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L37>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b64748dc6a78ae7f"></a>

## IndexedDocument.&lt;anonymous@26:23&gt;.&lt;anonymous@37:37&gt;

[features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:37](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L37>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [IndexedDocument.&lt;anonymous@26:23&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-1cf79a5cfaa88bd5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| field | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-54bf84850bc46105"></a>

## IndexedDocument.&lt;anonymous@60:19&gt;

[features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:60](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L60>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [IndexedDocument](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--indexed-document-view.tsx.md#s-48f08d536d12e987>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setOriginalOpen — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx:60](<../../../../features/worldview/entity/knowledge/indexer/default/indexed-document-view.tsx#L60>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
