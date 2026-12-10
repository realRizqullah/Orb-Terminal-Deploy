# features/worldview/entity/interface/building-renderer.ts: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/interface/building-renderer.ts:1](<../../../../features/worldview/entity/interface/building-renderer.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>) (Module)
- [BuildingTarget](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-86c0e19649a48d7b>) (TypeAliasDeclaration)
- [Faces](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-b609dff21affd522>) (TypeAliasDeclaration)
- [buildingFaces](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-48290495b2615d44>) (FunctionDeclaration)
- [pointInFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-6c1c1b9010f9a183>) (FunctionDeclaration)
- [hitTestFileBuilding](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-22498937a9dc1634>) (FunctionDeclaration)
- [paintFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-86fd32119c234756>) (FunctionDeclaration)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) (FunctionDeclaration)
- [drawFileBuildings.&lt;anonymous@119:34&gt;](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-4b0d2bb46bd8b91d>) (ArrowFunction)

<a id="s-fe17ca8d5a2e1461"></a>

## features/worldview/entity/interface/building-renderer.ts

[features/worldview/entity/interface/building-renderer.ts:1](<../../../../features/worldview/entity/interface/building-renderer.ts#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-86c0e19649a48d7b"></a>

## BuildingTarget

[features/worldview/entity/interface/building-renderer.ts:16](<../../../../features/worldview/entity/interface/building-renderer.ts#L16>) · TypeAliasDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: BuildingTarget ([features/worldview/entity/interface/building-renderer.ts:1](<../../../../features/worldview/entity/interface/building-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b609dff21affd522"></a>

## Faces

[features/worldview/entity/interface/building-renderer.ts:20](<../../../../features/worldview/entity/interface/building-renderer.ts#L20>) · TypeAliasDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-48290495b2615d44"></a>

## buildingFaces

[features/worldview/entity/interface/building-renderer.ts:23](<../../../../features/worldview/entity/interface/building-renderer.ts#L23>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Projects a fixed world footprint and vertical CSS-unit height into entity-local isometric faces.

Purpose evidence: jsdoc.

Exported as: buildingFaces ([features/worldview/entity/interface/building-renderer.ts:1](<../../../../features/worldview/entity/interface/building-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| building | WorldBuilding | annotation | required |

Returns: Faces (annotation). Implementation present.

**Calls (statically resolved):**

- [projectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-de7f8c1bc7c0d557>) — [features/worldview/entity/interface/building-renderer.ts:26](<../../../../features/worldview/entity/interface/building-renderer.ts#L26>)
- [projectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-de7f8c1bc7c0d557>) — [features/worldview/entity/interface/building-renderer.ts:27](<../../../../features/worldview/entity/interface/building-renderer.ts#L27>)
- [projectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-de7f8c1bc7c0d557>) — [features/worldview/entity/interface/building-renderer.ts:28](<../../../../features/worldview/entity/interface/building-renderer.ts#L28>)
- [projectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-de7f8c1bc7c0d557>) — [features/worldview/entity/interface/building-renderer.ts:29](<../../../../features/worldview/entity/interface/building-renderer.ts#L29>)

**Called by (statically resolved):**

- [hitTestFileBuilding](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-22498937a9dc1634>) — [features/worldview/entity/interface/building-renderer.ts:75](<../../../../features/worldview/entity/interface/building-renderer.ts#L75>)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/building-renderer.ts:130](<../../../../features/worldview/entity/interface/building-renderer.ts#L130>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6c1c1b9010f9a183"></a>

## pointInFace

[features/worldview/entity/interface/building-renderer.ts:43](<../../../../features/worldview/entity/interface/building-renderer.ts#L43>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Returns whether a entity-local pointer lies inside a convex rendered face.

Purpose evidence: jsdoc.

Lexical owner: [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| point | Point | annotation | required |
| vertices | readonly Point&#91;&#93; | annotation | required |

Returns: boolean (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [hitTestFileBuilding](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-22498937a9dc1634>) — [features/worldview/entity/interface/building-renderer.ts:77](<../../../../features/worldview/entity/interface/building-renderer.ts#L77>)
- [hitTestFileBuilding](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-22498937a9dc1634>) — [features/worldview/entity/interface/building-renderer.ts:78](<../../../../features/worldview/entity/interface/building-renderer.ts#L78>)
- [hitTestFileBuilding](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-22498937a9dc1634>) — [features/worldview/entity/interface/building-renderer.ts:79](<../../../../features/worldview/entity/interface/building-renderer.ts#L79>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-22498937a9dc1634"></a>

## hitTestFileBuilding

[features/worldview/entity/interface/building-renderer.ts:62](<../../../../features/worldview/entity/interface/building-renderer.ts#L62>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Returns the frontmost building under a viewport-local pointer using the exact painted faces.

Purpose evidence: jsdoc.

Exported as: hitTestFileBuilding ([features/worldview/entity/interface/building-renderer.ts:1](<../../../../features/worldview/entity/interface/building-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| point | Point | annotation | required |
| entity | WorldViewEntity | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |

Returns: WorldBuilding &#124; null (annotation). Implementation present.

**Calls (statically resolved):**

- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/entity/interface/building-renderer.ts:68](<../../../../features/worldview/entity/interface/building-renderer.ts#L68>)
- [layoutFileBuildings](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-aa5cf5f062ef824b>) — [features/worldview/entity/interface/building-renderer.ts:73](<../../../../features/worldview/entity/interface/building-renderer.ts#L73>)
- [buildingFaces](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-48290495b2615d44>) — [features/worldview/entity/interface/building-renderer.ts:75](<../../../../features/worldview/entity/interface/building-renderer.ts#L75>)
- [pointInFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-6c1c1b9010f9a183>) — [features/worldview/entity/interface/building-renderer.ts:77](<../../../../features/worldview/entity/interface/building-renderer.ts#L77>)
- [pointInFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-6c1c1b9010f9a183>) — [features/worldview/entity/interface/building-renderer.ts:78](<../../../../features/worldview/entity/interface/building-renderer.ts#L78>)
- [pointInFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-6c1c1b9010f9a183>) — [features/worldview/entity/interface/building-renderer.ts:79](<../../../../features/worldview/entity/interface/building-renderer.ts#L79>)

**Called by (statically resolved):**

- [hitTestWorld](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-3cf31e4b56c5b93c>) — [features/worldview/entity/interface/entity-renderer.ts:74](<../../../../features/worldview/entity/interface/entity-renderer.ts#L74>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-86fd32119c234756"></a>

## paintFace

[features/worldview/entity/interface/building-renderer.ts:87](<../../../../features/worldview/entity/interface/building-renderer.ts#L87>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Fills/strokes one visible prism face in the existing entity-local Canvas transform.

Purpose evidence: jsdoc.

Lexical owner: [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | CanvasRenderingContext2D | annotation | required |
| points | readonly Point&#91;&#93; | annotation | required |
| fill | string | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/building-renderer.ts:132](<../../../../features/worldview/entity/interface/building-renderer.ts#L132>)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/building-renderer.ts:133](<../../../../features/worldview/entity/interface/building-renderer.ts#L133>)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/building-renderer.ts:135](<../../../../features/worldview/entity/interface/building-renderer.ts#L135>)

Unresolved / external call sites: 6.

- context.beginPath — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:92](<../../../../features/worldview/entity/interface/building-renderer.ts#L92>)
- context.moveTo — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:93](<../../../../features/worldview/entity/interface/building-renderer.ts#L93>)
- context.lineTo — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:95](<../../../../features/worldview/entity/interface/building-renderer.ts#L95>)
- context.closePath — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:96](<../../../../features/worldview/entity/interface/building-renderer.ts#L96>)
- context.fill — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:98](<../../../../features/worldview/entity/interface/building-renderer.ts#L98>)
- context.stroke — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:99](<../../../../features/worldview/entity/interface/building-renderer.ts#L99>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3859922ae1f89dc5"></a>

## drawFileBuildings

[features/worldview/entity/interface/building-renderer.ts:103](<../../../../features/worldview/entity/interface/building-renderer.ts#L103>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Draws file-type prisms with shaded sides, active outlines and IBM Plex Sans status markers while preserving caller transforms.

Purpose evidence: jsdoc.

Exported as: drawFileBuildings ([features/worldview/entity/interface/building-renderer.ts:1](<../../../../features/worldview/entity/interface/building-renderer.ts#L1>)).

Lexical owner: [features/worldview/entity/interface/building-renderer.ts](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-fe17ca8d5a2e1461>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| context | CanvasRenderingContext2D | annotation | required |
| entity | WorldViewEntity | annotation | required |
| selected | BuildingTarget &#124; null | annotation | required |
| hovered | BuildingTarget &#124; null | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [layoutFileBuildings](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-aa5cf5f062ef824b>) — [features/worldview/entity/interface/building-renderer.ts:110](<../../../../features/worldview/entity/interface/building-renderer.ts#L110>)
- [fileBuildingColor](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-711bc2faebeb4d13>) — [features/worldview/entity/interface/building-renderer.ts:126](<../../../../features/worldview/entity/interface/building-renderer.ts#L126>)
- [buildingFaces](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-48290495b2615d44>) — [features/worldview/entity/interface/building-renderer.ts:130](<../../../../features/worldview/entity/interface/building-renderer.ts#L130>)
- [paintFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-86fd32119c234756>) — [features/worldview/entity/interface/building-renderer.ts:132](<../../../../features/worldview/entity/interface/building-renderer.ts#L132>)
- [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) — [features/worldview/entity/interface/building-renderer.ts:132](<../../../../features/worldview/entity/interface/building-renderer.ts#L132>)
- [paintFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-86fd32119c234756>) — [features/worldview/entity/interface/building-renderer.ts:133](<../../../../features/worldview/entity/interface/building-renderer.ts#L133>)
- [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) — [features/worldview/entity/interface/building-renderer.ts:133](<../../../../features/worldview/entity/interface/building-renderer.ts#L133>)
- [paintFace](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-86fd32119c234756>) — [features/worldview/entity/interface/building-renderer.ts:135](<../../../../features/worldview/entity/interface/building-renderer.ts#L135>)
- [projectWorld](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-de7f8c1bc7c0d557>) — [features/worldview/entity/interface/building-renderer.ts:137](<../../../../features/worldview/entity/interface/building-renderer.ts#L137>)
- [entityTextColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-3223a153be2a9e58>) — [features/worldview/entity/interface/building-renderer.ts:138](<../../../../features/worldview/entity/interface/building-renderer.ts#L138>)

**Called by (statically resolved):**

- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) — [features/worldview/entity/interface/entity-renderer.ts:181](<../../../../features/worldview/entity/interface/entity-renderer.ts#L181>)

Unresolved / external call sites: 5.

- context.save — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:109](<../../../../features/worldview/entity/interface/building-renderer.ts#L109>)
- Set — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:118](<../../../../features/worldview/entity/interface/building-renderer.ts#L118>)
- building.sources.map — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:119](<../../../../features/worldview/entity/interface/building-renderer.ts#L119>)
- context.fillText — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:141](<../../../../features/worldview/entity/interface/building-renderer.ts#L141>)
- context.restore — external-or-dynamic-dispatch; [features/worldview/entity/interface/building-renderer.ts:148](<../../../../features/worldview/entity/interface/building-renderer.ts#L148>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4b0d2bb46bd8b91d"></a>

## drawFileBuildings.&lt;anonymous@119:34&gt;

[features/worldview/entity/interface/building-renderer.ts:119](<../../../../features/worldview/entity/interface/building-renderer.ts#L119>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: string (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [fileBuildingColor](<atlas-symbol-file-features--worldview--entity--buildings.ts.md#s-711bc2faebeb4d13>) — [features/worldview/entity/interface/building-renderer.ts:120](<../../../../features/worldview/entity/interface/building-renderer.ts#L120>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
