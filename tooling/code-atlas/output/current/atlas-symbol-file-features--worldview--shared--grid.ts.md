# features/worldview/shared/grid.ts: symbols

[Atlas](<atlas-index.md>) / [WorldView (Portal)](<atlas-module-portal-worldview.md>) / [features/worldview/shared/grid.ts:1](<../../../../features/worldview/shared/grid.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/shared/grid.ts](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-0fc9ed12eeaaaad4>) (Module)
- [drawWorldGrid](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-f64f279bb8f38ad5>) (FunctionDeclaration)
- [drawWorldGrid.addLine](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-84ea24a19d692066>) (FunctionDeclaration)

<a id="s-0fc9ed12eeaaaad4"></a>

## features/worldview/shared/grid.ts

[features/worldview/shared/grid.ts:1](<../../../../features/worldview/shared/grid.ts#L1>) · Module · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- WeakMap — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:12](<../../../../features/worldview/shared/grid.ts#L12>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f64f279bb8f38ad5"></a>

## drawWorldGrid

[features/worldview/shared/grid.ts:28](<../../../../features/worldview/shared/grid.ts#L28>) · FunctionDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Clears and draws visible integer-world grid lines plus a two-cell margin. Fades from invisible at minimum zoom to 10% opacity at 100% zoom, then remains capped. Composites an opaque scratch layer once so intersections cannot exceed the opacity cap. Inputs use CSS pixels; pixelRatio controls backing resolution, never geometry. Side effects: resizes/paints canvases and caches one scratch layer per viewport; restores drawing state. Throws if the browser cannot create the offscreen 2D context.

Purpose evidence: jsdoc.

Exported as: drawWorldGrid ([features/worldview/shared/grid.ts:1](<../../../../features/worldview/shared/grid.ts#L1>)).

Lexical owner: [features/worldview/shared/grid.ts](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-0fc9ed12eeaaaad4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| canvas | HTMLCanvasElement | annotation | required |
| context | CanvasRenderingContext2D | annotation | required |
| camera | WorldCamera | annotation | required |
| viewport | Viewport | annotation | required |
| pixelRatio | number | annotation | required |
| stroke | string | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [visibleWorldBounds](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-024fa29b3fb1179f>) — [features/worldview/shared/grid.ts:80](<../../../../features/worldview/shared/grid.ts#L80>)
- [drawWorldGrid.addLine](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-84ea24a19d692066>) — [features/worldview/shared/grid.ts:94](<../../../../features/worldview/shared/grid.ts#L94>)
- [drawWorldGrid.addLine](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-84ea24a19d692066>) — [features/worldview/shared/grid.ts:96](<../../../../features/worldview/shared/grid.ts#L96>)

**Called by (statically resolved):**

- [WorldView.connectWorldCanvas.paint](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-441780a604964a90>) — [features/worldview/worldview.tsx:289](<../../../../features/worldview/worldview.tsx#L289>)

Unresolved / external call sites: 18.

- Math.round — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:36](<../../../../features/worldview/shared/grid.ts#L36>)
- Math.round — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:37](<../../../../features/worldview/shared/grid.ts#L37>)
- context.setTransform — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:43](<../../../../features/worldview/shared/grid.ts#L43>)
- context.clearRect — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:51](<../../../../features/worldview/shared/grid.ts#L51>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:52](<../../../../features/worldview/shared/grid.ts#L52>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:54](<../../../../features/worldview/shared/grid.ts#L54>)
- gridLayers.get — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:57](<../../../../features/worldview/shared/grid.ts#L57>)
- OffscreenCanvas — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:59](<../../../../features/worldview/shared/grid.ts#L59>)
- 10 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-84ea24a19d692066"></a>

## drawWorldGrid.addLine

[features/worldview/shared/grid.ts:86](<../../../../features/worldview/shared/grid.ts#L86>) · FunctionDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Adds an unsnapped world segment, preserving subpixel camera motion.

Purpose evidence: jsdoc.

Lexical owner: [drawWorldGrid](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-f64f279bb8f38ad5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| start | Point | annotation | required |
| end | Point | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/shared/grid.ts:87](<../../../../features/worldview/shared/grid.ts#L87>)
- [worldToScreen](<atlas-symbol-file-features--worldview--shared--coordinates.ts.md#s-bf21044bb8688206>) — [features/worldview/shared/grid.ts:88](<../../../../features/worldview/shared/grid.ts#L88>)

**Called by (statically resolved):**

- [drawWorldGrid](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-f64f279bb8f38ad5>) — [features/worldview/shared/grid.ts:94](<../../../../features/worldview/shared/grid.ts#L94>)
- [drawWorldGrid](<atlas-symbol-file-features--worldview--shared--grid.ts.md#s-f64f279bb8f38ad5>) — [features/worldview/shared/grid.ts:96](<../../../../features/worldview/shared/grid.ts#L96>)

Unresolved / external call sites: 2.

- gridContext.moveTo — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:89](<../../../../features/worldview/shared/grid.ts#L89>)
- gridContext.lineTo — external-or-dynamic-dispatch; [features/worldview/shared/grid.ts:90](<../../../../features/worldview/shared/grid.ts#L90>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
