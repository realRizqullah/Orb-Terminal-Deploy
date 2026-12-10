# features/worldview/connector/connector-labels.ts: symbols

[Atlas](<atlas-index.md>) / [WorldView (Portal)](<atlas-module-portal-worldview.md>) / [features/worldview/connector/connector-labels.ts:1](<../../../../features/worldview/connector/connector-labels.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/connector/connector-labels.ts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-b4fce93416834a1f>) (Module)
- [LabelBounds](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-2f320c78af176b9b>) (TypeAliasDeclaration)
- [ConnectorLabel](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-4d23f1f33d416b1a>) (TypeAliasDeclaration)
- [overlaps](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-cb67e1c465d26041>) (FunctionDeclaration)
- [connectorLabelLayouts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-522452fd3bac49fc>) (FunctionDeclaration)
- [connectorLabelLayouts.&lt;anonymous@73:30&gt;](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-6753f5346100f201>) (ArrowFunction)
- [updateConnectorLabels](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-8d1094ba3aeb9647>) (FunctionDeclaration)
- [updateConnectorLabels.&lt;anonymous@116:7&gt;](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-e7587f65dc739eff>) (ArrowFunction)
- [updateConnectorLabels.&lt;anonymous@132:5&gt;](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-413035445b514a17>) (ArrowFunction)
- [updateConnectorLabels.&lt;anonymous@155:5&gt;](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-e4dd801ccb27bad5>) (ArrowFunction)

<a id="s-b4fce93416834a1f"></a>

## features/worldview/connector/connector-labels.ts

[features/worldview/connector/connector-labels.ts:1](<../../../../features/worldview/connector/connector-labels.ts#L1>) · Module · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-2f320c78af176b9b"></a>

## LabelBounds

[features/worldview/connector/connector-labels.ts:12](<../../../../features/worldview/connector/connector-labels.ts#L12>) · TypeAliasDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: LabelBounds ([features/worldview/connector/connector-labels.ts:1](<../../../../features/worldview/connector/connector-labels.ts#L1>)).

Lexical owner: [features/worldview/connector/connector-labels.ts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-b4fce93416834a1f>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-4d23f1f33d416b1a"></a>

## ConnectorLabel

[features/worldview/connector/connector-labels.ts:18](<../../../../features/worldview/connector/connector-labels.ts#L18>) · TypeAliasDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ConnectorLabel ([features/worldview/connector/connector-labels.ts:1](<../../../../features/worldview/connector/connector-labels.ts#L1>)).

Lexical owner: [features/worldview/connector/connector-labels.ts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-b4fce93416834a1f>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-cb67e1c465d26041"></a>

## overlaps

[features/worldview/connector/connector-labels.ts:22](<../../../../features/worldview/connector/connector-labels.ts#L22>) · FunctionDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Checks padded label/platform rectangles to reserve readable space. Pure.

Purpose evidence: jsdoc.

Lexical owner: [features/worldview/connector/connector-labels.ts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-b4fce93416834a1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| first | LabelBounds | annotation | required |
| second | LabelBounds | annotation | required |

Returns: boolean (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [connectorLabelLayouts.&lt;anonymous@73:30&gt;](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-6753f5346100f201>) — [features/worldview/connector/connector-labels.ts:73](<../../../../features/worldview/connector/connector-labels.ts#L73>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-522452fd3bac49fc"></a>

## connectorLabelLayouts

[features/worldview/connector/connector-labels.ts:32](<../../../../features/worldview/connector/connector-labels.ts#L32>) · FunctionDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Places labels near their own curves, searching nearby viewport space around already placed labels and entities. Dense views may exhaust available space. Pure.

Purpose evidence: jsdoc.

Exported as: connectorLabelLayouts ([features/worldview/connector/connector-labels.ts:1](<../../../../features/worldview/connector/connector-labels.ts#L1>)).

Lexical owner: [features/worldview/connector/connector-labels.ts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-b4fce93416834a1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entries | readonly Readonly&lt;{ id: string; anchor: Point; width: number; height: number; }&gt;&#91;&#93; | annotation | required |
| obstacles | readonly LabelBounds&#91;&#93; | annotation | required |
| viewport | Viewport | annotation | required |

Returns: ConnectorLabel&#91;&#93; (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [updateConnectorLabels](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-8d1094ba3aeb9647>) — [features/worldview/connector/connector-labels.ts:184](<../../../../features/worldview/connector/connector-labels.ts#L184>)
- [&lt;anonymous@217:91&gt;](<atlas-symbol-file-features--worldview--connector--connectors.test.cjs.md#s-8e8a610814ef08b8>) — [features/worldview/connector/connectors.test.cjs:225](<../../../../features/worldview/connector/connectors.test.cjs#L225>)
- [&lt;anonymous@217:91&gt;](<atlas-symbol-file-features--worldview--connector--connectors.test.cjs.md#s-8e8a610814ef08b8>) — [features/worldview/connector/connectors.test.cjs:229](<../../../../features/worldview/connector/connectors.test.cjs#L229>)

Unresolved / external call sites: 16.

- Math.ceil — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:44](<../../../../features/worldview/connector/connector-labels.ts#L44>)
- Math.sqrt — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:44](<../../../../features/worldview/connector/connector-labels.ts#L44>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:54](<../../../../features/worldview/connector/connector-labels.ts#L54>)
- Math.abs — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:54](<../../../../features/worldview/connector/connector-labels.ts#L54>)
- Math.abs — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:54](<../../../../features/worldview/connector/connector-labels.ts#L54>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:56](<../../../../features/worldview/connector/connector-labels.ts#L56>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:58](<../../../../features/worldview/connector/connector-labels.ts#L58>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:63](<../../../../features/worldview/connector/connector-labels.ts#L63>)
- 8 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:225](<../../../../features/worldview/connector/connectors.test.cjs#L225>) — static-call-site; coverage not established.
- [features/worldview/connector/connectors.test.cjs:229](<../../../../features/worldview/connector/connectors.test.cjs#L229>) — static-call-site; coverage not established.
- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-6753f5346100f201"></a>

## connectorLabelLayouts.&lt;anonymous@73:30&gt;

[features/worldview/connector/connector-labels.ts:73](<../../../../features/worldview/connector/connector-labels.ts#L73>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [connectorLabelLayouts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-522452fd3bac49fc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| bounds | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [overlaps](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-cb67e1c465d26041>) — [features/worldview/connector/connector-labels.ts:73](<../../../../features/worldview/connector/connector-labels.ts#L73>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-8d1094ba3aeb9647"></a>

## updateConnectorLabels

[features/worldview/connector/connector-labels.ts:92](<../../../../features/worldview/connector/connector-labels.ts#L92>) · FunctionDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Positions bubbles using their scaled bounds: size follows zoom below 170% and caps there. Bubbles/leaders fade below 130% and become hidden/inert at minimum zoom.

Purpose evidence: jsdoc.

Exported as: updateConnectorLabels ([features/worldview/connector/connector-labels.ts:1](<../../../../features/worldview/connector/connector-labels.ts#L1>)).

Lexical owner: [features/worldview/connector/connector-labels.ts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-b4fce93416834a1f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   container,   context,   routes,   entities,   camera,   viewport,   preview, } | Readonly&lt;{ container: HTMLDivElement &#124; null; context: CanvasRenderingContext2D; routes: readonly ConnectorRoute&#91;&#93;; entities: readonly WorldViewEntity&#91;&#93;; camera: WorldCamera; viewport: Viewport; preview?: EntityPreview &#124; null; }&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [connectorLabelLayouts](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-522452fd3bac49fc>) — [features/worldview/connector/connector-labels.ts:184](<../../../../features/worldview/connector/connector-labels.ts#L184>)

**Called by (statically resolved):**

- [WorldView.connectWorldCanvas.paint](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-441780a604964a90>) — [features/worldview/worldview.tsx:316](<../../../../features/worldview/worldview.tsx#L316>)

Unresolved / external call sites: 27.

- Math.min — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:110](<../../../../features/worldview/connector/connector-labels.ts#L110>)
- Map — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:111](<../../../../features/worldview/connector/connector-labels.ts#L111>)
- Array.from( container.querySelectorAll&lt;HTMLButtonElement&gt;("&#91;data-connector-id&#93;"), ).map — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:112](<../../../../features/worldview/connector/connector-labels.ts#L112>)
- Array.from — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:112](<../../../../features/worldview/connector/connector-labels.ts#L112>)
- container.querySelectorAll — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:113](<../../../../features/worldview/connector/connector-labels.ts#L113>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:119](<../../../../features/worldview/connector/connector-labels.ts#L119>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:121](<../../../../features/worldview/connector/connector-labels.ts#L121>)
- String — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:123](<../../../../features/worldview/connector/connector-labels.ts#L123>)
- 19 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-e7587f65dc739eff"></a>

## updateConnectorLabels.&lt;anonymous@116:7&gt;

[features/worldview/connector/connector-labels.ts:116](<../../../../features/worldview/connector/connector-labels.ts#L116>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Indexes rendered labels by their independent relationship identity.

Purpose evidence: jsdoc.

Lexical owner: [updateConnectorLabels](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-8d1094ba3aeb9647>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| element | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-413035445b514a17"></a>

## updateConnectorLabels.&lt;anonymous@132:5&gt;

[features/worldview/connector/connector-labels.ts:132](<../../../../features/worldview/connector/connector-labels.ts#L132>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Measures labels only when their curve anchor is inside the world viewport.

Purpose evidence: jsdoc.

Lexical owner: [updateConnectorLabels](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-8d1094ba3aeb9647>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| route | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [routePoint](<atlas-symbol-file-features--worldview--connector--connectors.ts.md#s-e6d3fcb6a66062fd>) — [features/worldview/connector/connector-labels.ts:134](<../../../../features/worldview/connector/connector-labels.ts#L134>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- elements.get — external-or-dynamic-dispatch; [features/worldview/connector/connector-labels.ts:133](<../../../../features/worldview/connector/connector-labels.ts#L133>)

**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.

<a id="s-e4dd801ccb27bad5"></a>

## updateConnectorLabels.&lt;anonymous@155:5&gt;

[features/worldview/connector/connector-labels.ts:155](<../../../../features/worldview/connector/connector-labels.ts#L155>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Reserves the projected platform and its exact ports, including live entity movement.

Purpose evidence: jsdoc.

Lexical owner: [updateConnectorLabels](<atlas-symbol-file-features--worldview--connector--connector-labels.ts.md#s-8d1094ba3aeb9647>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: { x: number; y: number; width: number; height: number; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/connector/connector-labels.ts:156](<../../../../features/worldview/connector/connector-labels.ts#L156>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/connector/connectors.test.cjs:24](<../../../../features/worldview/connector/connectors.test.cjs#L24>) — file-import-only; coverage not established.
