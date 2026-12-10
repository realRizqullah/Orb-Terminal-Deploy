# features/worldview/entity/knowledge/carousel/image-carousel.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/carousel/image-carousel.tsx:1](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/carousel/image-carousel.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-f556eb3cc40c23e1>) (Module)
- [TimelineScrubber](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-da2dac4f73033a71>) (FunctionDeclaration)
- [TimelineScrubber.&lt;anonymous@32:13&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-a8fdb15b0bf6962b>) (FunctionType)
- [TimelineScrubber.revealObservation](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-07de95ba26ba0b84>) (FunctionExpression)
- [TimelineScrubber.scrub](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-e73cc2e87d6767a7>) (FunctionDeclaration)
- [TimelineScrubber.selectMarker](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-d81c7d00966ccec8>) (FunctionDeclaration)
- [TimelineScrubber.&lt;anonymous@104:25&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-a6a1256f097e1003>) (ArrowFunction)
- [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>) (FunctionDeclaration)
- [ImageCarousel.&lt;anonymous@144:18&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-13123136e9c7a3ad>) (FunctionType)
- [ImageCarousel.&lt;anonymous@155:29&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-2f8f52c20f92b399>) (ArrowFunction)
- [ImageCarousel.&lt;anonymous@164:17&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-9da48be93f8ddbec>) (ArrowFunction)
- [ImageCarousel.selectSlide](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-26762e5b09978f14>) (FunctionDeclaration)
- [ImageCarousel.previous](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-2d661f6fe12ba55c>) (FunctionDeclaration)
- [ImageCarousel.next](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-7b34734030b6702a>) (FunctionDeclaration)
- [ImageCarousel.selectThumbnail](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-226733a213885e53>) (FunctionDeclaration)
- [ImageCarousel.navigate](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-36a98257c3b6adff>) (FunctionDeclaration)
- [ImageCarousel.locate](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-0e4b41f0b23abf19>) (FunctionDeclaration)
- [ImageCarousel.saveNotes](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-2dd4db3246bd325b>) (FunctionDeclaration)
- [ImageCarousel.&lt;anonymous@309:23&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-8f0dd060ae647b90>) (ArrowFunction)
- [ImageCarousel.&lt;anonymous@382:25&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-d5e80fbe34ae984b>) (ArrowFunction)

<a id="s-f556eb3cc40c23e1"></a>

## features/worldview/entity/knowledge/carousel/image-carousel.tsx

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:1](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-da2dac4f73033a71"></a>

## TimelineScrubber

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:25](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L25>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Selects discrete observation indices with a native range and explicit-date markers, keeping the active marker visible in long collections.

Purpose evidence: jsdoc.

Lexical owner: [features/worldview/entity/knowledge/carousel/image-carousel.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-f556eb3cc40c23e1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   slides,   position,   onSelect, } | Readonly&lt;{ slides: readonly CarouselSlide&#91;&#93;; position: number; onSelect: (position: number) =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:38](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L38>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- useId — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:34](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L34>)
- useRef — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:35](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L35>)
- useEffect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:43](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L43>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:81](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L81>)
- slides.map — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:104](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L104>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a8fdb15b0bf6962b"></a>

## TimelineScrubber.&lt;anonymous@32:13&gt;

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:32](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L32>) · FunctionType · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TimelineScrubber](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-da2dac4f73033a71>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| position | number | annotation | required |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-07de95ba26ba0b84"></a>

## TimelineScrubber.revealObservation

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:44](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L44>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TimelineScrubber](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-da2dac4f73033a71>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- strip?.querySelector — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:46](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L46>)
- strip?.querySelector — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:47](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L47>)
- marker.getBoundingClientRect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:51](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L51>)
- strip.getBoundingClientRect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:54](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L54>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e73cc2e87d6767a7"></a>

## TimelineScrubber.scrub

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:62](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L62>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Publishes the native range's integer observation index immediately while scrubbing.

Purpose evidence: jsdoc.

Lexical owner: [TimelineScrubber](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-da2dac4f73033a71>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onSelect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:63](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L63>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d81c7d00966ccec8"></a>

## TimelineScrubber.selectMarker

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:66](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L66>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Selects the exact observation associated with a dated or undated marker.

Purpose evidence: jsdoc.

Lexical owner: [TimelineScrubber](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-da2dac4f73033a71>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | MouseEvent&lt;HTMLButtonElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- onSelect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:67](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L67>)
- Number — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:67](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L67>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a6a1256f097e1003"></a>

## TimelineScrubber.&lt;anonymous@104:25&gt;

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:104](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L104>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TimelineScrubber](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-da2dac4f73033a71>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| slide | any | compiler-inferred | required |
| number | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:116](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L116>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c8dc5097df37e32e"></a>

## ImageCarousel

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:131](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L131>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Presents Collection/Timeline originals with shared navigation, an observation-index scrubber, source metadata and human notes in the existing entity companion.

Purpose evidence: jsdoc.

Exported as: ImageCarousel ([features/worldview/entity/knowledge/carousel/image-carousel.tsx:1](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L1>)).

Lexical owner: [features/worldview/entity/knowledge/carousel/image-carousel.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-f556eb3cc40c23e1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entityId,   vaultPath,   group,   sources,   index,   onIndexChange, } | Readonly&lt;{ entityId: string; vaultPath: string; group: KnowledgeCarousel; sources: readonly WorldViewSource&#91;&#93;; index: KnowledgeIndexState; onIndexChange: (value: KnowledgeIndexState) =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [carouselSlides](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-4bf524eaccc61bd5>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:146](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L146>)
- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:350](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L350>)
- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:354](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L354>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 11.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:147](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L147>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:148](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L148>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:149](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L149>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:150](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L150>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:151](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L151>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:151](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L151>)
- index.sourceNotes?.find — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:155](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L155>)
- slides.some — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:164](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L164>)
- 3 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-13123136e9c7a3ad"></a>

## ImageCarousel.&lt;anonymous@144:18&gt;

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:144](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L144>) · FunctionType · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | KnowledgeIndexState | annotation | required |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2f8f52c20f92b399"></a>

## ImageCarousel.&lt;anonymous@155:29&gt;

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:155](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L155>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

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

No direct static call/import association found; coverage unknown.

<a id="s-9da48be93f8ddbec"></a>

## ImageCarousel.&lt;anonymous@164:17&gt;

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:164](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L164>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| slide | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:164](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L164>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-26762e5b09978f14"></a>

## ImageCarousel.selectSlide

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:166](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L166>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Selects a bounded slide and preserves note drafts under their source IDs.

Purpose evidence: jsdoc.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| next | number | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ImageCarousel.previous](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-2d661f6fe12ba55c>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:172](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L172>)
- [ImageCarousel.next](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-7b34734030b6702a>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:176](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L176>)
- [ImageCarousel.selectThumbnail](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-226733a213885e53>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:180](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L180>)
- [ImageCarousel.navigate](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-36a98257c3b6adff>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:188](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L188>)

Unresolved / external call sites: 4.

- setPosition — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:167](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L167>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:167](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L167>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:167](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L167>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:168](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L168>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2d661f6fe12ba55c"></a>

## ImageCarousel.previous

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:171](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L171>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Selects the preceding image.

Purpose evidence: jsdoc.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ImageCarousel.selectSlide](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-26762e5b09978f14>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:172](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L172>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7b34734030b6702a"></a>

## ImageCarousel.next

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:175](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L175>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Selects the following image.

Purpose evidence: jsdoc.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ImageCarousel.selectSlide](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-26762e5b09978f14>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:176](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L176>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-226733a213885e53"></a>

## ImageCarousel.selectThumbnail

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:179](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L179>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Selects a thumbnail or observation directly.

Purpose evidence: jsdoc.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | MouseEvent&lt;HTMLButtonElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ImageCarousel.selectSlide](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-26762e5b09978f14>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:180](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L180>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Number — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:180](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L180>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-36a98257c3b6adff"></a>

## ImageCarousel.navigate

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:183](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L183>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Handles arrows only for a focused viewer, preserving editing keys and isolating canvas shortcuts.

Purpose evidence: jsdoc.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | KeyboardEvent&lt;HTMLElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ImageCarousel.selectSlide](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-26762e5b09978f14>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:188](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L188>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- (event.target as Element).closest — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:184](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L184>)
- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:186](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L186>)
- event.stopPropagation — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:187](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L187>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0e4b41f0b23abf19"></a>

## ImageCarousel.locate

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:192](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L192>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Reveals the active original through existing assignment authorization.

Purpose evidence: jsdoc.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:194](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L194>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- worldViewRequireBridge().request — declaration-without-runtime-body; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:194](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L194>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:200](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L200>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2dd4db3246bd325b"></a>

## ImageCarousel.saveNotes

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:208](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L208>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Saves bounded human notes with optimistic concurrency, updating the parent's revision after success.

Purpose evidence: jsdoc.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:213](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L213>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- setSaving — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:210](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L210>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:211](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L211>)
- worldViewRequireBridge().request — declaration-without-runtime-body; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:213](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L213>)
- onIndexChange — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:223](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L223>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:225](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L225>)
- setSaving — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:229](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L229>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8f0dd060ae647b90"></a>

## ImageCarousel.&lt;anonymous@309:23&gt;

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:309](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L309>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| slide | any | compiler-inferred | required |
| number | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d5e80fbe34ae984b"></a>

## ImageCarousel.&lt;anonymous@382:25&gt;

[features/worldview/entity/knowledge/carousel/image-carousel.tsx:382](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L382>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setDrafts — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/image-carousel.tsx:383](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L383>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
