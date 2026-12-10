# features/worldview/entity/knowledge/carousel/carousel-source.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/carousel/carousel-source.tsx:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/carousel/carousel-source.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-93cd3480cb3bdc4f>) (Module)
- [useCarouselSource](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-71c95c821594f8a4>) (FunctionDeclaration)
- [useCarouselSource.loadOriginal](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-bcbfbf00f06f8728>) (FunctionExpression)
- [useCarouselSource.loadOriginal.&lt;anonymous@26:69&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-308eda8e33b1b6e8>) (ArrowFunction)
- [useCarouselSource.loadOriginal.&lt;anonymous@32:77&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-81dc5cd39c593789>) (ArrowFunction)
- [useCarouselSource.loadOriginal.discardOriginal](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-9967d819f143acb6>) (FunctionExpression)
- [CarouselImage](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-3efb96fe42c7eeb7>) (FunctionDeclaration)
- [CarouselImage.failedImage](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-d002130715e4cd73>) (FunctionDeclaration)

<a id="s-93cd3480cb3bdc4f"></a>

## features/worldview/entity/knowledge/carousel/carousel-source.tsx

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-71c95c821594f8a4"></a>

## useCarouselSource

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:7](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L7>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Resolves one applied source through the existing read-only Vault preview boundary. Discards stale results and performs no processing.

Purpose evidence: jsdoc.

Exported as: useCarouselSource ([features/worldview/entity/knowledge/carousel/carousel-source.tsx:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L1>)).

Lexical owner: [features/worldview/entity/knowledge/carousel/carousel-source.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-93cd3480cb3bdc4f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| vaultPath | string | annotation | required |
| entityId | string | annotation | required |
| sourceId | string | annotation | required |

Returns: { preview: any; error: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [CarouselImage](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-3efb96fe42c7eeb7>) — [features/worldview/entity/knowledge/carousel/carousel-source.tsx:60](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L60>)

Unresolved / external call sites: 3.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:12](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L12>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:13](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L13>)
- useEffect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:14](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L14>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bcbfbf00f06f8728"></a>

## useCarouselSource.loadOriginal

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:15](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L15>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [useCarouselSource](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-71c95c821594f8a4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/knowledge/carousel/carousel-source.tsx:19](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L19>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- setPreview — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:17](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L17>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:18](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L18>)
- worldViewRequireBridge() .request&lt;KnowledgeSourcePreview&gt;("knowledge-preview", { vaultPath, id: entityId, sourceId, }) .then — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:19](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L19>)
- worldViewRequireBridge() .request — declaration-without-runtime-body; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:19](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L19>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-308eda8e33b1b6e8"></a>

## useCarouselSource.loadOriginal.&lt;anonymous@26:69&gt;

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:26](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L26>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Accepts original image data for the current slide.

Purpose evidence: jsdoc.

Lexical owner: [useCarouselSource.loadOriginal](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-bcbfbf00f06f8728>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setPreview — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:28](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L28>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:29](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L29>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-81dc5cd39c593789"></a>

## useCarouselSource.loadOriginal.&lt;anonymous@32:77&gt;

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:32](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L32>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Reports unavailable originals independently of navigation.

Purpose evidence: jsdoc.

Lexical owner: [useCarouselSource.loadOriginal](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-bcbfbf00f06f8728>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| cause | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:35](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L35>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9967d819f143acb6"></a>

## useCarouselSource.loadOriginal.discardOriginal

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:39](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L39>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Ignores an earlier slide response after switching or unmounting.

Purpose evidence: jsdoc.

Lexical owner: [useCarouselSource.loadOriginal](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-bcbfbf00f06f8728>).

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

<a id="s-3efb96fe42c7eeb7"></a>

## CarouselImage

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:49](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L49>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Renders a resolved original with browser decoding feedback. Source access stays in the dedicated resolver hook.

Purpose evidence: jsdoc.

Exported as: CarouselImage ([features/worldview/entity/knowledge/carousel/carousel-source.tsx:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L1>)).

Lexical owner: [features/worldview/entity/knowledge/carousel/carousel-source.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-93cd3480cb3bdc4f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   vaultPath,   entityId,   sourceId,   name, } | Readonly&lt;{ vaultPath: string; entityId: string; sourceId: string; name: string; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [useCarouselSource](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-71c95c821594f8a4>) — [features/worldview/entity/knowledge/carousel/carousel-source.tsx:60](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L60>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:61](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L61>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d002130715e4cd73"></a>

## CarouselImage.failedImage

[features/worldview/entity/knowledge/carousel/carousel-source.tsx:63](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L63>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Reports browser decoding failure while keeping other slides usable.

Purpose evidence: jsdoc.

Lexical owner: [CarouselImage](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-source.tsx.md#s-3efb96fe42c7eeb7>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setDecodeError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-source.tsx:64](<../../../../features/worldview/entity/knowledge/carousel/carousel-source.tsx#L64>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
