# features/worldview/entity/knowledge/indexer/default/source-preview.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/indexer/default/source-preview.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-bb61c1f05bdfea39>) (Module)
- [SourcePreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-c5510b06d6ce8556>) (FunctionDeclaration)
- [SourcePreview.loadPreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-1ec3e9a065de02ab>) (FunctionExpression)
- [SourcePreview.loadPreview.loaded](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-5e4cff043dc0c520>) (FunctionExpression)
- [SourcePreview.loadPreview.failed](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-7f4583f8463cb1ea>) (FunctionExpression)
- [SourcePreview.loadPreview.&lt;anonymous@59:14&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-6da1c6f0b06952bc>) (ArrowFunction)
- [SourcePreview.locateOriginal](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-adfdd8e950a9e216>) (FunctionDeclaration)
- [SourcePreview.&lt;anonymous@142:20&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-cf9662769eb3c123>) (ArrowFunction)
- [SourcePreview.&lt;anonymous@156:20&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-03c966266ba97241>) (ArrowFunction)
- [SourcePreview.&lt;anonymous@162:42&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-0cb72455a0c1e35a>) (ArrowFunction)

<a id="s-bb61c1f05bdfea39"></a>

## features/worldview/entity/knowledge/indexer/default/source-preview.tsx

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c5510b06d6ce8556"></a>

## SourcePreview

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:17](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L17>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Resolves an applied source through the guarded preview API, rendering attributed document widgets and read-only original viewers.

Purpose evidence: jsdoc.

Exported as: SourcePreview ([features/worldview/entity/knowledge/indexer/default/source-preview.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L1>)).

Lexical owner: [features/worldview/entity/knowledge/indexer/default/source-preview.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-bb61c1f05bdfea39>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entityId,   vaultPath,   sourceId,   assigned, } | Readonly&lt;{ entityId: string; vaultPath: string; sourceId: string; assigned?: WorldViewSource; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:28](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L28>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:29](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L29>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:30](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L30>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:31](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L31>)
- useEffect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:33](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L33>)
- &#91;".md", ".markdown"&#93;.includes — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:127](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L127>)
- file.extension.toLowerCase — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:127](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L127>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1ec3e9a065de02ab"></a>

## SourcePreview.loadPreview

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:34](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L34>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-c5510b06d6ce8556>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:39](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L39>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- setFile — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:36](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L36>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:37](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L37>)
- worldViewRequireBridge() .request&lt;KnowledgeSourcePreview&gt;("knowledge-preview", { vaultPath, id: entityId, sourceId, }) .then — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:39](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L39>)
- worldViewRequireBridge() .request — declaration-without-runtime-body; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:39](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L39>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5e4cff043dc0c520"></a>

## SourcePreview.loadPreview.loaded

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:46](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L46>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview.loadPreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-1ec3e9a065de02ab>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setFile — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:47](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L47>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7f4583f8463cb1ea"></a>

## SourcePreview.loadPreview.failed

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:49](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L49>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview.loadPreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-1ec3e9a065de02ab>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| cause | unknown | annotation | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:51](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L51>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6da1c6f0b06952bc"></a>

## SourcePreview.loadPreview.&lt;anonymous@59:14&gt;

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:59](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L59>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview.loadPreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-1ec3e9a065de02ab>).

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

No direct static call/import association found; coverage unknown.

<a id="s-adfdd8e950a9e216"></a>

## SourcePreview.locateOriginal

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:75](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L75>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Reveals an authorized original through the existing shell and surfaces any file availability failure.

Purpose evidence: jsdoc.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-c5510b06d6ce8556>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:78](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L78>)

**Called by (statically resolved):**

- [SourcePreview.&lt;anonymous@156:20&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-03c966266ba97241>) — [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:156](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L156>)

Unresolved / external call sites: 4.

- setLocating — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:76](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L76>)
- worldViewRequireBridge().request — declaration-without-runtime-body; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:78](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L78>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:84](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L84>)
- setLocating — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:90](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L90>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-cf9662769eb3c123"></a>

## SourcePreview.&lt;anonymous@142:20&gt;

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:142](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L142>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-c5510b06d6ce8556>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:143](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L143>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-03c966266ba97241"></a>

## SourcePreview.&lt;anonymous@156:20&gt;

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:156](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L156>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-c5510b06d6ce8556>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [SourcePreview.locateOriginal](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-adfdd8e950a9e216>) — [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:156](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L156>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0cb72455a0c1e35a"></a>

## SourcePreview.&lt;anonymous@162:42&gt;

[features/worldview/entity/knowledge/indexer/default/source-preview.tsx:162](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L162>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--source-preview.tsx.md#s-c5510b06d6ce8556>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setRetry — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/source-preview.tsx:162](<../../../../features/worldview/entity/knowledge/indexer/default/source-preview.tsx#L162>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
