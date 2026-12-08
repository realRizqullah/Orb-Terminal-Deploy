# features/knowledge/source-preview.tsx: symbols

[Atlas](<atlas-index.md>) / [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/knowledge/source-preview.tsx:1](<../../../../features/knowledge/source-preview.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/knowledge/source-preview.tsx](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-7a89ca781eb7ca3b>) (Module)
- [SourcePreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-0aafa558ae8afa6a>) (FunctionDeclaration)
- [SourcePreview.loadPreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-299ec1552e114374>) (FunctionExpression)
- [SourcePreview.loadPreview.loaded](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-68da7140e10e272b>) (FunctionExpression)
- [SourcePreview.loadPreview.failed](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-20cf47533c4e24eb>) (FunctionExpression)
- [SourcePreview.loadPreview.&lt;anonymous@56:14&gt;](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-a51ca69d54416601>) (ArrowFunction)
- [SourcePreview.locateOriginal](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-bfeb218a6cfd2986>) (FunctionDeclaration)
- [SourcePreview.&lt;anonymous@139:20&gt;](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-c7006df408841b57>) (ArrowFunction)
- [SourcePreview.&lt;anonymous@153:20&gt;](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-95e4547d8beb0155>) (ArrowFunction)
- [SourcePreview.&lt;anonymous@159:42&gt;](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-516578096f4248eb>) (ArrowFunction)

<a id="s-7a89ca781eb7ca3b"></a>

## features/knowledge/source-preview.tsx

[features/knowledge/source-preview.tsx:1](<../../../../features/knowledge/source-preview.tsx#L1>) · Module · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0aafa558ae8afa6a"></a>

## SourcePreview

[features/knowledge/source-preview.tsx:14](<../../../../features/knowledge/source-preview.tsx#L14>) · FunctionDeclaration · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Resolves an applied source through the guarded preview API, rendering attributed document widgets and read-only original viewers.

Purpose evidence: jsdoc.

Exported as: SourcePreview ([features/knowledge/source-preview.tsx:1](<../../../../features/knowledge/source-preview.tsx#L1>)).

Lexical owner: [features/knowledge/source-preview.tsx](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-7a89ca781eb7ca3b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entityId,   vaultPath,   sourceId,   assigned, } | Readonly&lt;{ entityId: string; vaultPath: string; sourceId: string; assigned?: WorldViewSource; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- useState — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:25](<../../../../features/knowledge/source-preview.tsx#L25>)
- useState — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:26](<../../../../features/knowledge/source-preview.tsx#L26>)
- useState — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:27](<../../../../features/knowledge/source-preview.tsx#L27>)
- useState — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:28](<../../../../features/knowledge/source-preview.tsx#L28>)
- useEffect — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:30](<../../../../features/knowledge/source-preview.tsx#L30>)
- &#91;".md", ".markdown"&#93;.includes — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:124](<../../../../features/knowledge/source-preview.tsx#L124>)
- file.extension.toLowerCase — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:124](<../../../../features/knowledge/source-preview.tsx#L124>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-299ec1552e114374"></a>

## SourcePreview.loadPreview

[features/knowledge/source-preview.tsx:31](<../../../../features/knowledge/source-preview.tsx#L31>) · FunctionExpression · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-0aafa558ae8afa6a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireWorldViewBridge](<atlas-symbol-file-features--worldview--entity-session.ts.md#s-afe22078436d1f7e>) — [features/knowledge/source-preview.tsx:36](<../../../../features/knowledge/source-preview.tsx#L36>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- setFile — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:33](<../../../../features/knowledge/source-preview.tsx#L33>)
- setError — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:34](<../../../../features/knowledge/source-preview.tsx#L34>)
- requireWorldViewBridge() .request&lt;KnowledgeSourcePreview&gt;("knowledge-preview", { vaultPath, id: entityId, sourceId, }) .then — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:36](<../../../../features/knowledge/source-preview.tsx#L36>)
- requireWorldViewBridge() .request — declaration-without-runtime-body; [features/knowledge/source-preview.tsx:36](<../../../../features/knowledge/source-preview.tsx#L36>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-68da7140e10e272b"></a>

## SourcePreview.loadPreview.loaded

[features/knowledge/source-preview.tsx:43](<../../../../features/knowledge/source-preview.tsx#L43>) · FunctionExpression · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview.loadPreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-299ec1552e114374>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setFile — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:44](<../../../../features/knowledge/source-preview.tsx#L44>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-20cf47533c4e24eb"></a>

## SourcePreview.loadPreview.failed

[features/knowledge/source-preview.tsx:46](<../../../../features/knowledge/source-preview.tsx#L46>) · FunctionExpression · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview.loadPreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-299ec1552e114374>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| cause | unknown | annotation | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setError — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:48](<../../../../features/knowledge/source-preview.tsx#L48>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a51ca69d54416601"></a>

## SourcePreview.loadPreview.&lt;anonymous@56:14&gt;

[features/knowledge/source-preview.tsx:56](<../../../../features/knowledge/source-preview.tsx#L56>) · ArrowFunction · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview.loadPreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-299ec1552e114374>).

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

<a id="s-bfeb218a6cfd2986"></a>

## SourcePreview.locateOriginal

[features/knowledge/source-preview.tsx:72](<../../../../features/knowledge/source-preview.tsx#L72>) · FunctionDeclaration · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Reveals an authorized original through the existing shell and surfaces any file availability failure.

Purpose evidence: jsdoc.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-0aafa558ae8afa6a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [requireWorldViewBridge](<atlas-symbol-file-features--worldview--entity-session.ts.md#s-afe22078436d1f7e>) — [features/knowledge/source-preview.tsx:75](<../../../../features/knowledge/source-preview.tsx#L75>)

**Called by (statically resolved):**

- [SourcePreview.&lt;anonymous@153:20&gt;](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-95e4547d8beb0155>) — [features/knowledge/source-preview.tsx:153](<../../../../features/knowledge/source-preview.tsx#L153>)

Unresolved / external call sites: 4.

- setLocating — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:73](<../../../../features/knowledge/source-preview.tsx#L73>)
- requireWorldViewBridge().request — declaration-without-runtime-body; [features/knowledge/source-preview.tsx:75](<../../../../features/knowledge/source-preview.tsx#L75>)
- setError — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:81](<../../../../features/knowledge/source-preview.tsx#L81>)
- setLocating — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:87](<../../../../features/knowledge/source-preview.tsx#L87>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c7006df408841b57"></a>

## SourcePreview.&lt;anonymous@139:20&gt;

[features/knowledge/source-preview.tsx:139](<../../../../features/knowledge/source-preview.tsx#L139>) · ArrowFunction · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-0aafa558ae8afa6a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setError — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:140](<../../../../features/knowledge/source-preview.tsx#L140>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-95e4547d8beb0155"></a>

## SourcePreview.&lt;anonymous@153:20&gt;

[features/knowledge/source-preview.tsx:153](<../../../../features/knowledge/source-preview.tsx#L153>) · ArrowFunction · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-0aafa558ae8afa6a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [SourcePreview.locateOriginal](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-bfeb218a6cfd2986>) — [features/knowledge/source-preview.tsx:153](<../../../../features/knowledge/source-preview.tsx#L153>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-516578096f4248eb"></a>

## SourcePreview.&lt;anonymous@159:42&gt;

[features/knowledge/source-preview.tsx:159](<../../../../features/knowledge/source-preview.tsx#L159>) · ArrowFunction · production · [Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [SourcePreview](<atlas-symbol-file-features--knowledge--source-preview.tsx.md#s-0aafa558ae8afa6a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setRetry — external-or-dynamic-dispatch; [features/knowledge/source-preview.tsx:159](<../../../../features/knowledge/source-preview.tsx#L159>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
