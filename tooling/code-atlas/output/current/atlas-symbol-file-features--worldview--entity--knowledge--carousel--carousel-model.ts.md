# features/worldview/entity/knowledge/carousel/carousel-model.ts: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/carousel/carousel-model.ts:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/carousel/carousel-model.ts](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-d23838fd6f0fcf46>) (Module)
- [CarouselSlide](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-8ed9b4bb02c556e2>) (TypeAliasDeclaration)
- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) (FunctionDeclaration)
- [carouselSlides](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-4bf524eaccc61bd5>) (FunctionDeclaration)
- [carouselSlides.&lt;anonymous@33:38&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-8928874d02a65036>) (ArrowFunction)
- [carouselSlides.&lt;anonymous@33:38&gt;.&lt;anonymous@34:33&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-eff3901fcacaae0e>) (ArrowFunction)
- [carouselSlides.&lt;anonymous@33:38&gt;.&lt;anonymous@36:26&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-f4fe0cf22c9eb003>) (ArrowFunction)
- [carouselSlides.&lt;anonymous@41:18&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-5bd9060d3ebe43e1>) (ArrowFunction)
- [carouselSlides.&lt;anonymous@44:7&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-ed52084ca891717e>) (ArrowFunction)

<a id="s-d23838fd6f0fcf46"></a>

## features/worldview/entity/knowledge/carousel/carousel-model.ts

[features/worldview/entity/knowledge/carousel/carousel-model.ts:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-8ed9b4bb02c556e2"></a>

## CarouselSlide

[features/worldview/entity/knowledge/carousel/carousel-model.ts:6](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L6>) · TypeAliasDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: CarouselSlide ([features/worldview/entity/knowledge/carousel/carousel-model.ts:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L1>)).

Lexical owner: [features/worldview/entity/knowledge/carousel/carousel-model.ts](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-d23838fd6f0fcf46>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-3dc99af80f65e516"></a>

## observationTime

[features/worldview/entity/knowledge/carousel/carousel-model.ts:10](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L10>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Validates explicitly supplied ISO observation dates, including calendar-day validation. Never uses filenames or filesystem dates.

Purpose evidence: jsdoc.

Exported as: observationTime ([features/worldview/entity/knowledge/carousel/carousel-model.ts:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L1>)).

Lexical owner: [features/worldview/entity/knowledge/carousel/carousel-model.ts](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-d23838fd6f0fcf46>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | string | annotation | optional |

Returns: number &#124; null (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [carouselSlides.&lt;anonymous@41:18&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-5bd9060d3ebe43e1>) — [features/worldview/entity/knowledge/carousel/carousel-model.ts:41](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L41>)
- [carouselSlides.&lt;anonymous@44:7&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-ed52084ca891717e>) — [features/worldview/entity/knowledge/carousel/carousel-model.ts:44](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L44>)
- [carouselSlides.&lt;anonymous@44:7&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-ed52084ca891717e>) — [features/worldview/entity/knowledge/carousel/carousel-model.ts:44](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L44>)
- [&lt;anonymous@36:70&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.test.cjs.md#s-f2fa837c1f510dc9>) — [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:93](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L93>)
- [TimelineScrubber](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-da2dac4f73033a71>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:38](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L38>)
- [TimelineScrubber.&lt;anonymous@104:25&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-a6a1256f097e1003>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:116](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L116>)
- [ImageCarousel.&lt;anonymous@164:17&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-9da48be93f8ddbec>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:164](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L164>)
- [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:350](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L350>)
- [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:354](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L354>)

Unresolved / external call sites: 10.

- /^\\d{4}-\\d{2}-\\d{2}(?:T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?(?:Z&#124;&#91;+-&#93;\\d{2}:\\d{2}))?$/.test — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:13](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L13>)
- Date — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:18](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L18>)
- value.slice — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:18](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L18>)
- Number.isFinite — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:20](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L20>)
- day.getTime — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:20](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L20>)
- day.toISOString().slice — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:21](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L21>)
- day.toISOString — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:21](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L21>)
- value.slice — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:21](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L21>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:93](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L93>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-4bf524eaccc61bd5"></a>

## carouselSlides

[features/worldview/entity/knowledge/carousel/carousel-model.ts:29](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L29>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Resolves viewer metadata. Timeline sorts only fully dated sets, otherwise retaining declared order. Pure.

Purpose evidence: jsdoc.

Exported as: carouselSlides ([features/worldview/entity/knowledge/carousel/carousel-model.ts:1](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L1>)).

Lexical owner: [features/worldview/entity/knowledge/carousel/carousel-model.ts](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-d23838fd6f0fcf46>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| group | KnowledgeCarousel | annotation | required |
| sources | readonly WorldViewSource&#91;&#93; | annotation | required |

Returns: CarouselSlide&#91;&#93; (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@36:70&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.test.cjs.md#s-f2fa837c1f510dc9>) — [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:88](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L88>)
- [&lt;anonymous@36:70&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.test.cjs.md#s-f2fa837c1f510dc9>) — [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:115](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L115>)
- [&lt;anonymous@36:70&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.test.cjs.md#s-f2fa837c1f510dc9>) — [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:119](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L119>)
- [ImageCarousel](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--image-carousel.tsx.md#s-c8dc5097df37e32e>) — [features/worldview/entity/knowledge/carousel/image-carousel.tsx:146](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.tsx#L146>)

Unresolved / external call sites: 3.

- group.sourceIds.map — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:33](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L33>)
- slides.every — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:41](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L41>)
- slides.sort — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:43](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L43>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:88](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L88>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:115](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L115>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:119](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L119>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-8928874d02a65036"></a>

## carouselSlides.&lt;anonymous@33:38&gt;

[features/worldview/entity/knowledge/carousel/carousel-model.ts:33](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L33>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [carouselSlides](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-4bf524eaccc61bd5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sourceId | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- group.observations?.find — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:34](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L34>)
- sources.find — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/carousel/carousel-model.ts:36](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L36>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-eff3901fcacaae0e"></a>

## carouselSlides.&lt;anonymous@33:38&gt;.&lt;anonymous@34:33&gt;

[features/worldview/entity/knowledge/carousel/carousel-model.ts:34](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L34>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [carouselSlides.&lt;anonymous@33:38&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-8928874d02a65036>).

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

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-f4fe0cf22c9eb003"></a>

## carouselSlides.&lt;anonymous@33:38&gt;.&lt;anonymous@36:26&gt;

[features/worldview/entity/knowledge/carousel/carousel-model.ts:36](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L36>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [carouselSlides.&lt;anonymous@33:38&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-8928874d02a65036>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-5bd9060d3ebe43e1"></a>

## carouselSlides.&lt;anonymous@41:18&gt;

[features/worldview/entity/knowledge/carousel/carousel-model.ts:41](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L41>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [carouselSlides](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-4bf524eaccc61bd5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| slide | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/carousel-model.ts:41](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L41>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-ed52084ca891717e"></a>

## carouselSlides.&lt;anonymous@44:7&gt;

[features/worldview/entity/knowledge/carousel/carousel-model.ts:44](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L44>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [carouselSlides](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-4bf524eaccc61bd5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: number (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/carousel-model.ts:44](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L44>)
- [observationTime](<atlas-symbol-file-features--worldview--entity--knowledge--carousel--carousel-model.ts.md#s-3dc99af80f65e516>) — [features/worldview/entity/knowledge/carousel/carousel-model.ts:44](<../../../../features/worldview/entity/knowledge/carousel/carousel-model.ts#L44>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/carousel/image-carousel.test.cjs:9](<../../../../features/worldview/entity/knowledge/carousel/image-carousel.test.cjs#L9>) — file-import-only; coverage not established.
