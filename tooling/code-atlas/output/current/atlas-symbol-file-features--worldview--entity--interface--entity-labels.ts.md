# features/worldview/entity/interface/entity-labels.ts: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/interface/entity-labels.ts:1](<../../../../features/worldview/entity/interface/entity-labels.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/interface/entity-labels.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-63e57d7884ece410>) (Module)
- [entityLabelAnchor](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-aee597480eec0826>) (FunctionDeclaration)
- [entityAgentControlClear](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-e94055a28d9677e3>) (FunctionDeclaration)
- [entityScreenBuckets](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-a6affcff8e58c597>) (FunctionDeclaration)
- [entityAgentAnchor](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-9d8509486003c2cf>) (FunctionDeclaration)
- [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>) (FunctionDeclaration)
- [updateEntityLabels.&lt;anonymous@123:45&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-1c732ebf680b1dc9>) (ArrowFunction)
- [updateEntityLabels.&lt;anonymous@125:20&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-c1504211d53e7ebc>) (ArrowFunction)
- [updateEntityLabels.&lt;anonymous@136:5&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-e4075f3e0291bbbc>) (ArrowFunction)

<a id="s-63e57d7884ece410"></a>

## features/worldview/entity/interface/entity-labels.ts

[features/worldview/entity/interface/entity-labels.ts:1](<../../../../features/worldview/entity/interface/entity-labels.ts#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-aee597480eec0826"></a>

## entityLabelAnchor

[features/worldview/entity/interface/entity-labels.ts:15](<../../../../features/worldview/entity/interface/entity-labels.ts#L15>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Projects the floating title's top-center anchor ten CSS pixels below the entity's bottom face, including camera scale and live dragging. Pure.

Purpose evidence: jsdoc.

Exported as: entityLabelAnchor ([features/worldview/entity/interface/entity-labels.ts:1](<../../../../features/worldview/entity/interface/entity-labels.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-labels.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-63e57d7884ece410>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | WorldViewEntity | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |
| preview | EntityPreview &#124; null | annotation | optional |

Returns: Point (annotation). Implementation present.

**Calls (statically resolved):**

- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/entity/interface/entity-labels.ts:21](<../../../../features/worldview/entity/interface/entity-labels.ts#L21>)

**Called by (statically resolved):**

- [&lt;anonymous@61:69&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.test.cjs.md#s-2bd360e303d57ed4>) — [features/worldview/entity/interface/entity-labels.test.cjs:80](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L80>)
- [&lt;anonymous@61:69&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.test.cjs.md#s-2bd360e303d57ed4>) — [features/worldview/entity/interface/entity-labels.test.cjs:86](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L86>)
- [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>) — [features/worldview/entity/interface/entity-labels.ts:148](<../../../../features/worldview/entity/interface/entity-labels.ts#L148>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:80](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L80>) — static-call-site; coverage not established.
- [features/worldview/entity/interface/entity-labels.test.cjs:86](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L86>) — static-call-site; coverage not established.
- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-e94055a28d9677e3"></a>

## entityAgentControlClear

[features/worldview/entity/interface/entity-labels.ts:33](<../../../../features/worldview/entity/interface/entity-labels.ts#L33>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Tests a control's nine hit-area samples against nearby canvas geometry and connector handles. Occluded controls yield to the existing world interactions. Pure.

Purpose evidence: jsdoc.

Exported as: entityAgentControlClear ([features/worldview/entity/interface/entity-labels.ts:1](<../../../../features/worldview/entity/interface/entity-labels.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-labels.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-63e57d7884ece410>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| anchor | Point | annotation | required |
| nearby | readonly WorldViewEntity&#91;&#93; | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |

Returns: boolean (annotation). Implementation present.

**Calls (statically resolved):**

- [hitTestWorld](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-3cf31e4b56c5b93c>) — [features/worldview/entity/interface/entity-labels.ts:43](<../../../../features/worldview/entity/interface/entity-labels.ts#L43>)
- [hitTestPort](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-113454925b5e5f9e>) — [features/worldview/entity/interface/entity-labels.ts:44](<../../../../features/worldview/entity/interface/entity-labels.ts#L44>)

**Called by (statically resolved):**

- [&lt;anonymous@26:80&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.test.cjs.md#s-dafa032b4a98c4c5>) — [features/worldview/entity/interface/entity-labels.test.cjs:33](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L33>)
- [&lt;anonymous@26:80&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.test.cjs.md#s-dafa032b4a98c4c5>) — [features/worldview/entity/interface/entity-labels.test.cjs:37](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L37>)
- [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>) — [features/worldview/entity/interface/entity-labels.ts:182](<../../../../features/worldview/entity/interface/entity-labels.ts#L182>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:33](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L33>) — static-call-site; coverage not established.
- [features/worldview/entity/interface/entity-labels.test.cjs:37](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L37>) — static-call-site; coverage not established.
- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-a6affcff8e58c597"></a>

## entityScreenBuckets

[features/worldview/entity/interface/entity-labels.ts:52](<../../../../features/worldview/entity/interface/entity-labels.ts#L52>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Indexes visible entity/building bounds in screen-space buckets once per paint, limiting assignment-control collision checks to local neighbors.

Purpose evidence: jsdoc.

Lexical owner: [features/worldview/entity/interface/entity-labels.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-63e57d7884ece410>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |

Returns: Map&lt;string, WorldViewEntity&#91;&#93;&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/entity/interface/entity-labels.ts:59](<../../../../features/worldview/entity/interface/entity-labels.ts#L59>)

**Called by (statically resolved):**

- [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>) — [features/worldview/entity/interface/entity-labels.ts:131](<../../../../features/worldview/entity/interface/entity-labels.ts#L131>)

Unresolved / external call sites: 14.

- Map — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:57](<../../../../features/worldview/entity/interface/entity-labels.ts#L57>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:60](<../../../../features/worldview/entity/interface/entity-labels.ts#L60>)
- Math.floor — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:62](<../../../../features/worldview/entity/interface/entity-labels.ts#L62>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:64](<../../../../features/worldview/entity/interface/entity-labels.ts#L64>)
- Math.floor — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:65](<../../../../features/worldview/entity/interface/entity-labels.ts#L65>)
- Math.floor — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:66](<../../../../features/worldview/entity/interface/entity-labels.ts#L66>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:68](<../../../../features/worldview/entity/interface/entity-labels.ts#L68>)
- Math.floor — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:70](<../../../../features/worldview/entity/interface/entity-labels.ts#L70>)
- 6 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-9d8509486003c2cf"></a>

## entityAgentAnchor

[features/worldview/entity/interface/entity-labels.ts:93](<../../../../features/worldview/entity/interface/entity-labels.ts#L93>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Anchors the 22px assignment control below the bottom-right side face, reserving the bottom output port's hit area at every zoom level. Pure.

Purpose evidence: jsdoc.

Exported as: entityAgentAnchor ([features/worldview/entity/interface/entity-labels.ts:1](<../../../../features/worldview/entity/interface/entity-labels.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-labels.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-63e57d7884ece410>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | WorldViewEntity | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |
| preview | EntityPreview &#124; null | annotation | optional |

Returns: Point (annotation). Implementation present.

**Calls (statically resolved):**

- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/entity/interface/entity-labels.ts:99](<../../../../features/worldview/entity/interface/entity-labels.ts#L99>)

**Called by (statically resolved):**

- [&lt;anonymous@26:80&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.test.cjs.md#s-dafa032b4a98c4c5>) — [features/worldview/entity/interface/entity-labels.test.cjs:31](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L31>)
- [&lt;anonymous@43:84&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.test.cjs.md#s-f2d8449e3471bfa5>) — [features/worldview/entity/interface/entity-labels.test.cjs:50](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L50>)
- [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>) — [features/worldview/entity/interface/entity-labels.ts:168](<../../../../features/worldview/entity/interface/entity-labels.ts#L168>)

Unresolved / external call sites: 1.

- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:109](<../../../../features/worldview/entity/interface/entity-labels.ts#L109>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:31](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L31>) — static-call-site; coverage not established.
- [features/worldview/entity/interface/entity-labels.test.cjs:50](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L50>) — static-call-site; coverage not established.
- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-252fb101d9d13dbc"></a>

## updateEntityLabels

[features/worldview/entity/interface/entity-labels.ts:115](<../../../../features/worldview/entity/interface/entity-labels.ts#L115>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Positions titles and attached assignment controls with the live camera/drag preview, culling offscreen elements without React updates per frame.

Purpose evidence: jsdoc.

Exported as: updateEntityLabels ([features/worldview/entity/interface/entity-labels.ts:1](<../../../../features/worldview/entity/interface/entity-labels.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-labels.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-63e57d7884ece410>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| container | HTMLDivElement &#124; null | annotation | required |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |
| preview | EntityPreview &#124; null | annotation | optional |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [entityScreenBuckets](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-a6affcff8e58c597>) — [features/worldview/entity/interface/entity-labels.ts:131](<../../../../features/worldview/entity/interface/entity-labels.ts#L131>)
- [entityLabelAnchor](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-aee597480eec0826>) — [features/worldview/entity/interface/entity-labels.ts:148](<../../../../features/worldview/entity/interface/entity-labels.ts#L148>)
- [entityAgentAnchor](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-9d8509486003c2cf>) — [features/worldview/entity/interface/entity-labels.ts:168](<../../../../features/worldview/entity/interface/entity-labels.ts#L168>)
- [entityAgentControlClear](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-e94055a28d9677e3>) — [features/worldview/entity/interface/entity-labels.ts:182](<../../../../features/worldview/entity/interface/entity-labels.ts#L182>)

**Called by (statically resolved):**

- [WorldView.connectWorldCanvas.paint](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-441780a604964a90>) — [features/worldview/worldview.tsx:301](<../../../../features/worldview/worldview.tsx#L301>)

Unresolved / external call sites: 13.

- Map — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:123](<../../../../features/worldview/entity/interface/entity-labels.ts#L123>)
- entities.map — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:123](<../../../../features/worldview/entity/interface/entity-labels.ts#L123>)
- entities.map — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:125](<../../../../features/worldview/entity/interface/entity-labels.ts#L125>)
- Array.from( container.querySelectorAll&lt;HTMLButtonElement&gt;("&#91;data-entity-id&#93;"), ).map — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:132](<../../../../features/worldview/entity/interface/entity-labels.ts#L132>)
- Array.from — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:132](<../../../../features/worldview/entity/interface/entity-labels.ts#L132>)
- container.querySelectorAll — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:133](<../../../../features/worldview/entity/interface/entity-labels.ts#L133>)
- container.querySelectorAll — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:160](<../../../../features/worldview/entity/interface/entity-labels.ts#L160>)
- entitiesById.get — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:163](<../../../../features/worldview/entity/interface/entity-labels.ts#L163>)
- 5 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-1c732ebf680b1dc9"></a>

## updateEntityLabels.&lt;anonymous@123:45&gt;

[features/worldview/entity/interface/entity-labels.ts:123](<../../../../features/worldview/entity/interface/entity-labels.ts#L123>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-c1504211d53e7ebc"></a>

## updateEntityLabels.&lt;anonymous@125:20&gt;

[features/worldview/entity/interface/entity-labels.ts:125](<../../../../features/worldview/entity/interface/entity-labels.ts#L125>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.

<a id="s-e4075f3e0291bbbc"></a>

## updateEntityLabels.&lt;anonymous@136:5&gt;

[features/worldview/entity/interface/entity-labels.ts:136](<../../../../features/worldview/entity/interface/entity-labels.ts#L136>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

Measures the full wrapped title against its current stable entity identity.

Purpose evidence: jsdoc.

Lexical owner: [updateEntityLabels](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-252fb101d9d13dbc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| element | any | compiler-inferred | required |

Returns: { element: any; entity: any; width: any; height: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- entitiesById.get — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-labels.ts:138](<../../../../features/worldview/entity/interface/entity-labels.ts#L138>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/interface/entity-labels.test.cjs:19](<../../../../features/worldview/entity/interface/entity-labels.test.cjs#L19>) — file-import-only; coverage not established.
