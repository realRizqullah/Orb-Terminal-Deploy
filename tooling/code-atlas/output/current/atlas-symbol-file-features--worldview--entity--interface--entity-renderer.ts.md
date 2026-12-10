# features/worldview/entity/interface/entity-renderer.ts: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>) (Module)
- [EntityPreview](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-c94b3e8d3bce8d97>) (TypeAliasDeclaration)
- [orderEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-8cc1155fec9ef0f8>) (FunctionDeclaration)
- [orderEntities.compareDepth](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-66dbaf4a1641ffb8>) (FunctionExpression)
- [hitTestEntity](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-e4fc182e65c3b669>) (FunctionDeclaration)
- [hitTestWorld](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-3cf31e4b56c5b93c>) (FunctionDeclaration)
- [draggedEntityPosition](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-0040a8e85c5e97cd>) (FunctionDeclaration)
- [drawPolygon](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-e64445b752a6a46f>) (FunctionDeclaration)
- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) (FunctionDeclaration)

<a id="s-ded5adf65918361d"></a>

## features/worldview/entity/interface/entity-renderer.ts

[features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c94b3e8d3bce8d97"></a>

## EntityPreview

[features/worldview/entity/interface/entity-renderer.ts:26](<../../../../features/worldview/entity/interface/entity-renderer.ts#L26>) · TypeAliasDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: EntityPreview ([features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8cc1155fec9ef0f8"></a>

## orderEntities

[features/worldview/entity/interface/entity-renderer.ts:29](<../../../../features/worldview/entity/interface/entity-renderer.ts#L29>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Orders opaque platforms from the back of the world to the front; hit testing reverses this order.

Purpose evidence: jsdoc.

Exported as: orderEntities ([features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |
| preview | EntityPreview &#124; null | annotation | optional |

Returns: WorldViewEntity&#91;&#93; (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [hitTestWorld](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-3cf31e4b56c5b93c>) — [features/worldview/entity/interface/entity-renderer.ts:71](<../../../../features/worldview/entity/interface/entity-renderer.ts#L71>)
- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) — [features/worldview/entity/interface/entity-renderer.ts:136](<../../../../features/worldview/entity/interface/entity-renderer.ts#L136>)

Unresolved / external call sites: 2.

- ordered.push — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:35](<../../../../features/worldview/entity/interface/entity-renderer.ts#L35>)
- ordered.sort — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:41](<../../../../features/worldview/entity/interface/entity-renderer.ts#L41>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-66dbaf4a1641ffb8"></a>

## orderEntities.compareDepth

[features/worldview/entity/interface/entity-renderer.ts:41](<../../../../features/worldview/entity/interface/entity-renderer.ts#L41>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [orderEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-8cc1155fec9ef0f8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| first | any | compiler-inferred | required |
| second | any | compiler-inferred | required |

Returns: number (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e4fc182e65c3b669"></a>

## hitTestEntity

[features/worldview/entity/interface/entity-renderer.ts:55](<../../../../features/worldview/entity/interface/entity-renderer.ts#L55>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Returns the frontmost entity under viewport-local CSS pixels, including its thin side faces. Callers resolve geometric connection ports separately before testing platform selection.

Purpose evidence: jsdoc.

Exported as: hitTestEntity ([features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| point | Point | annotation | required |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |

Returns: WorldViewEntity &#124; null (annotation). Implementation present.

**Calls (statically resolved):**

- [hitTestWorld](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-3cf31e4b56c5b93c>) — [features/worldview/entity/interface/entity-renderer.ts:61](<../../../../features/worldview/entity/interface/entity-renderer.ts#L61>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3cf31e4b56c5b93c"></a>

## hitTestWorld

[features/worldview/entity/interface/entity-renderer.ts:65](<../../../../features/worldview/entity/interface/entity-renderer.ts#L65>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Resolves buildings before their own platform, following the reverse of the scene's painter order.

Purpose evidence: jsdoc.

Exported as: hitTestWorld ([features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| point | Point | annotation | required |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |

Returns: { entity: WorldViewEntity; building: WorldBuilding &#124; null } &#124; null (annotation). Implementation present.

**Calls (statically resolved):**

- [orderEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-8cc1155fec9ef0f8>) — [features/worldview/entity/interface/entity-renderer.ts:71](<../../../../features/worldview/entity/interface/entity-renderer.ts#L71>)
- [hitTestFileBuilding](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-22498937a9dc1634>) — [features/worldview/entity/interface/entity-renderer.ts:74](<../../../../features/worldview/entity/interface/entity-renderer.ts#L74>)
- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/entity/interface/entity-renderer.ts:76](<../../../../features/worldview/entity/interface/entity-renderer.ts#L76>)

**Called by (statically resolved):**

- [entityAgentControlClear](<atlas-symbol-file-features--worldview--entity--interface--entity-labels.ts.md#s-e94055a28d9677e3>) — [features/worldview/entity/interface/entity-labels.ts:43](<../../../../features/worldview/entity/interface/entity-labels.ts#L43>)
- [hitTestEntity](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-e4fc182e65c3b669>) — [features/worldview/entity/interface/entity-renderer.ts:61](<../../../../features/worldview/entity/interface/entity-renderer.ts#L61>)
- [WorldView.connectWorldCanvas.visiblePort](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-aad62adbda461ca0>) — [features/worldview/worldview.tsx:464](<../../../../features/worldview/worldview.tsx#L464>)
- [WorldView.connectWorldCanvas.startDrag](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-2800785fdff0cb38>) — [features/worldview/worldview.tsx:498](<../../../../features/worldview/worldview.tsx#L498>)
- [WorldView.connectWorldCanvas.moveDrag](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-4fbd5d39ca2fa48d>) — [features/worldview/worldview.tsx:591](<../../../../features/worldview/worldview.tsx#L591>)

Unresolved / external call sites: 1.

- Math.abs — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:78](<../../../../features/worldview/entity/interface/entity-renderer.ts#L78>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0040a8e85c5e97cd"></a>

## draggedEntityPosition

[features/worldview/entity/interface/entity-renderer.ts:93](<../../../../features/worldview/entity/interface/entity-renderer.ts#L93>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Returns a drag preview preserving the pointer's world offset from the entity center.

Purpose evidence: jsdoc.

Exported as: draggedEntityPosition ([features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| pointer | Point | annotation | required |
| offset | Point | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |

Returns: Point (annotation). Implementation present.

**Calls (statically resolved):**

- [screenToWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-d1c92dfe7693cad8>) — [features/worldview/entity/interface/entity-renderer.ts:99](<../../../../features/worldview/entity/interface/entity-renderer.ts#L99>)

**Called by (statically resolved):**

- [WorldView.connectWorldCanvas.moveDrag](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-4fbd5d39ca2fa48d>) — [features/worldview/worldview.tsx:636](<../../../../features/worldview/worldview.tsx#L636>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e64445b752a6a46f"></a>

## drawPolygon

[features/worldview/entity/interface/entity-renderer.ts:104](<../../../../features/worldview/entity/interface/entity-renderer.ts#L104>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Strokes and fills a closed polygon in the canvas's current local coordinate system.

Purpose evidence: jsdoc.

Lexical owner: [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | CanvasRenderingContext2D | annotation | required |
| vertices | readonly Point&#91;&#93; | annotation | required |
| fill | string | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) — [features/worldview/entity/interface/entity-renderer.ts:157](<../../../../features/worldview/entity/interface/entity-renderer.ts#L157>)
- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) — [features/worldview/entity/interface/entity-renderer.ts:167](<../../../../features/worldview/entity/interface/entity-renderer.ts#L167>)
- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) — [features/worldview/entity/interface/entity-renderer.ts:178](<../../../../features/worldview/entity/interface/entity-renderer.ts#L178>)

Unresolved / external call sites: 6.

- context.beginPath — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:109](<../../../../features/worldview/entity/interface/entity-renderer.ts#L109>)
- context.moveTo — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:110](<../../../../features/worldview/entity/interface/entity-renderer.ts#L110>)
- context.lineTo — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:112](<../../../../features/worldview/entity/interface/entity-renderer.ts#L112>)
- context.closePath — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:113](<../../../../features/worldview/entity/interface/entity-renderer.ts#L113>)
- context.fill — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:115](<../../../../features/worldview/entity/interface/entity-renderer.ts#L115>)
- context.stroke — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:116](<../../../../features/worldview/entity/interface/entity-renderer.ts#L116>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2ead06d04ba561b5"></a>

## drawWorldEntities

[features/worldview/entity/interface/entity-renderer.ts:125](<../../../../features/worldview/entity/interface/entity-renderer.ts#L125>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Paints equal-sized custom-colored entities after the grid, culling offscreen platforms. Uploaded icons remain centered as foreground badges even with file buildings; the canvas owner supplies images and positions floating DOM titles separately. Uses the same camera and CSS-pixel projection; only Canvas 2D drawing state is changed.

Purpose evidence: jsdoc.

Exported as: drawWorldEntities ([features/worldview/entity/interface/entity-renderer.ts:1](<../../../../features/worldview/entity/interface/entity-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-ded5adf65918361d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | CanvasRenderingContext2D | annotation | required |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |
| selectedId | string &#124; null | annotation | required |
| preview | EntityPreview &#124; null | annotation | optional |
| icons | ReadonlyMap&lt;string, CanvasImageSource&gt; | annotation | optional |
| selectedBuilding | BuildingTarget &#124; null | annotation | optional, default present |
| hoveredBuilding | BuildingTarget &#124; null | annotation | optional, default present |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [orderEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-8cc1155fec9ef0f8>) — [features/worldview/entity/interface/entity-renderer.ts:136](<../../../../features/worldview/entity/interface/entity-renderer.ts#L136>)
- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/entity/interface/entity-renderer.ts:137](<../../../../features/worldview/entity/interface/entity-renderer.ts#L137>)
- [drawPolygon](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-e64445b752a6a46f>) — [features/worldview/entity/interface/entity-renderer.ts:157](<../../../../features/worldview/entity/interface/entity-renderer.ts#L157>)
- [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) — [features/worldview/entity/interface/entity-renderer.ts:165](<../../../../features/worldview/entity/interface/entity-renderer.ts#L165>)
- [drawPolygon](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-e64445b752a6a46f>) — [features/worldview/entity/interface/entity-renderer.ts:167](<../../../../features/worldview/entity/interface/entity-renderer.ts#L167>)
- [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) — [features/worldview/entity/interface/entity-renderer.ts:175](<../../../../features/worldview/entity/interface/entity-renderer.ts#L175>)
- [drawPolygon](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-e64445b752a6a46f>) — [features/worldview/entity/interface/entity-renderer.ts:178](<../../../../features/worldview/entity/interface/entity-renderer.ts#L178>)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/entity-renderer.ts:181](<../../../../features/worldview/entity/interface/entity-renderer.ts#L181>)
- [projectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-de7f8c1bc7c0d557>) — [features/worldview/entity/interface/entity-renderer.ts:184](<../../../../features/worldview/entity/interface/entity-renderer.ts#L184>)

**Called by (statically resolved):**

- [WorldView.connectWorldCanvas.paint](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-441780a604964a90>) — [features/worldview/worldview.tsx:325](<../../../../features/worldview/worldview.tsx#L325>)

Unresolved / external call sites: 11.

- context.save — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:147](<../../../../features/worldview/entity/interface/entity-renderer.ts#L147>)
- context.translate — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:148](<../../../../features/worldview/entity/interface/entity-renderer.ts#L148>)
- context.scale — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:149](<../../../../features/worldview/entity/interface/entity-renderer.ts#L149>)
- icons?.get — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:180](<../../../../features/worldview/entity/interface/entity-renderer.ts#L180>)
- context.drawImage — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:182](<../../../../features/worldview/entity/interface/entity-renderer.ts#L182>)
- Object.values — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:183](<../../../../features/worldview/entity/interface/entity-renderer.ts#L183>)
- context.beginPath — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:185](<../../../../features/worldview/entity/interface/entity-renderer.ts#L185>)
- context.arc — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-renderer.ts:186](<../../../../features/worldview/entity/interface/entity-renderer.ts#L186>)
- 3 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
