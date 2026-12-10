# features/worldview/entity/entity-colors.ts: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/entity-colors.ts](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-d8027fe8d944fa2c>) (Module)
- [HsvColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-97b49cee6aaf2d61>) (TypeAliasDeclaration)
- [normalizeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-4b8bebb5398a89c2>) (FunctionDeclaration)
- [hsvToHex](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-1f22be1c6dd9f4be>) (FunctionDeclaration)
- [hexToHsv](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-714e2fecc9525e07>) (FunctionDeclaration)
- [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) (FunctionDeclaration)
- [entityTextColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-3223a153be2a9e58>) (FunctionDeclaration)

<a id="s-d8027fe8d944fa2c"></a>

## features/worldview/entity/entity-colors.ts

[features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:9](<../../../../features/worldview/entity/entity-colors.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-97b49cee6aaf2d61"></a>

## HsvColor

[features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>) · TypeAliasDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: HsvColor ([features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>)).

Lexical owner: [features/worldview/entity/entity-colors.ts](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-d8027fe8d944fa2c>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:9](<../../../../features/worldview/entity/entity-colors.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-4b8bebb5398a89c2"></a>

## normalizeEntityColor

[features/worldview/entity/entity-colors.ts:8](<../../../../features/worldview/entity/entity-colors.ts#L8>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Normalizes a six-digit CSS hex color; invalid input throws without side effects.

Purpose evidence: jsdoc.

Exported as: normalizeEntityColor ([features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>)).

Lexical owner: [features/worldview/entity/entity-colors.ts](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-d8027fe8d944fa2c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | string | annotation | required |

Returns: string (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [EntityDialog.handleSubmit](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-50c9c8b72a503137>) — [features/worldview/entity/dialogue/entity-dialog.tsx:102](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L102>)
- [&lt;anonymous@34:78&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-c8b9e5e5b515fd07>) — [features/worldview/entity/entity-colors.test.cjs:35](<../../../../features/worldview/entity/entity-colors.test.cjs#L35>)
- [&lt;anonymous@34:78&gt;.&lt;anonymous@37:19&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-a2f8254950434264>) — [features/worldview/entity/entity-colors.test.cjs:37](<../../../../features/worldview/entity/entity-colors.test.cjs#L37>)
- [hexToHsv](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-714e2fecc9525e07>) — [features/worldview/entity/entity-colors.ts:40](<../../../../features/worldview/entity/entity-colors.ts#L40>)
- [entityTextColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-3223a153be2a9e58>) — [features/worldview/entity/entity-colors.ts:68](<../../../../features/worldview/entity/entity-colors.ts#L68>)

Unresolved / external call sites: 4.

- input.trim — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:9](<../../../../features/worldview/entity/entity-colors.ts#L9>)
- /^#&#91;0-9a-f&#93;{6}$/i.test — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:10](<../../../../features/worldview/entity/entity-colors.ts#L10>)
- Error — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:11](<../../../../features/worldview/entity/entity-colors.ts#L11>)
- color.toLowerCase — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:12](<../../../../features/worldview/entity/entity-colors.ts#L12>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:35](<../../../../features/worldview/entity/entity-colors.test.cjs#L35>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:37](<../../../../features/worldview/entity/entity-colors.test.cjs#L37>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:9](<../../../../features/worldview/entity/entity-colors.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-1f22be1c6dd9f4be"></a>

## hsvToHex

[features/worldview/entity/entity-colors.ts:16](<../../../../features/worldview/entity/entity-colors.ts#L16>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Converts degrees and unit-range saturation/value into a clamped six-digit CSS color.

Purpose evidence: jsdoc.

Exported as: hsvToHex ([features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>)).

Lexical owner: [features/worldview/entity/entity-colors.ts](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-d8027fe8d944fa2c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| color | HsvColor | annotation | required |

Returns: string (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ColorWheel.updateColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-6b2020ad65191aff>) — [features/worldview/entity/dialogue/color-wheel.tsx:25](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L25>)
- [&lt;anonymous@13:84&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-786889ce0eb8b6eb>) — [features/worldview/entity/entity-colors.test.cjs:25](<../../../../features/worldview/entity/entity-colors.test.cjs#L25>)
- [&lt;anonymous@13:84&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-786889ce0eb8b6eb>) — [features/worldview/entity/entity-colors.test.cjs:27](<../../../../features/worldview/entity/entity-colors.test.cjs#L27>)
- [&lt;anonymous@13:84&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-786889ce0eb8b6eb>) — [features/worldview/entity/entity-colors.test.cjs:28](<../../../../features/worldview/entity/entity-colors.test.cjs#L28>)
- [&lt;anonymous@13:84&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-786889ce0eb8b6eb>) — [features/worldview/entity/entity-colors.test.cjs:29](<../../../../features/worldview/entity/entity-colors.test.cjs#L29>)
- [&lt;anonymous@13:84&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-786889ce0eb8b6eb>) — [features/worldview/entity/entity-colors.test.cjs:30](<../../../../features/worldview/entity/entity-colors.test.cjs#L30>)
- [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) — [features/worldview/entity/entity-colors.ts:63](<../../../../features/worldview/entity/entity-colors.ts#L63>)

Unresolved / external call sites: 9.

- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:18](<../../../../features/worldview/entity/entity-colors.ts#L18>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:18](<../../../../features/worldview/entity/entity-colors.ts#L18>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:19](<../../../../features/worldview/entity/entity-colors.ts#L19>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:19](<../../../../features/worldview/entity/entity-colors.ts#L19>)
- Math.abs — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:21](<../../../../features/worldview/entity/entity-colors.ts#L21>)
- Math.floor — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:31](<../../../../features/worldview/entity/entity-colors.ts#L31>)
- Math.round((channel + value - chroma) * 255) .toString(16) .padStart — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:32](<../../../../features/worldview/entity/entity-colors.ts#L32>)
- Math.round((channel + value - chroma) * 255) .toString — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:32](<../../../../features/worldview/entity/entity-colors.ts#L32>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:25](<../../../../features/worldview/entity/entity-colors.test.cjs#L25>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:27](<../../../../features/worldview/entity/entity-colors.test.cjs#L27>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:28](<../../../../features/worldview/entity/entity-colors.test.cjs#L28>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:29](<../../../../features/worldview/entity/entity-colors.test.cjs#L29>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:30](<../../../../features/worldview/entity/entity-colors.test.cjs#L30>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:9](<../../../../features/worldview/entity/entity-colors.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-714e2fecc9525e07"></a>

## hexToHsv

[features/worldview/entity/entity-colors.ts:39](<../../../../features/worldview/entity/entity-colors.ts#L39>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Converts validated CSS hex into HSV for wheel positioning; invalid colors throw.

Purpose evidence: jsdoc.

Exported as: hexToHsv ([features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>)).

Lexical owner: [features/worldview/entity/entity-colors.ts](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-d8027fe8d944fa2c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | string | annotation | required |

Returns: HsvColor (annotation). Implementation present.

**Calls (statically resolved):**

- [normalizeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-4b8bebb5398a89c2>) — [features/worldview/entity/entity-colors.ts:40](<../../../../features/worldview/entity/entity-colors.ts#L40>)

**Called by (statically resolved):**

- [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>) — [features/worldview/entity/dialogue/color-wheel.tsx:19](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L19>)
- [ColorWheel.changeHex](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-225f981472c67193>) — [features/worldview/entity/dialogue/color-wheel.tsx:119](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L119>)
- [&lt;anonymous@13:84&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-786889ce0eb8b6eb>) — [features/worldview/entity/entity-colors.test.cjs:25](<../../../../features/worldview/entity/entity-colors.test.cjs#L25>)
- [shadeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-114566e8ad265db6>) — [features/worldview/entity/entity-colors.ts:62](<../../../../features/worldview/entity/entity-colors.ts#L62>)

Unresolved / external call sites: 8.

- parseInt — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:41](<../../../../features/worldview/entity/entity-colors.ts#L41>)
- hex.slice — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:41](<../../../../features/worldview/entity/entity-colors.ts#L41>)
- parseInt — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:42](<../../../../features/worldview/entity/entity-colors.ts#L42>)
- hex.slice — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:42](<../../../../features/worldview/entity/entity-colors.ts#L42>)
- parseInt — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:43](<../../../../features/worldview/entity/entity-colors.ts#L43>)
- hex.slice — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:43](<../../../../features/worldview/entity/entity-colors.ts#L43>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:44](<../../../../features/worldview/entity/entity-colors.ts#L44>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:45](<../../../../features/worldview/entity/entity-colors.ts#L45>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:25](<../../../../features/worldview/entity/entity-colors.test.cjs#L25>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:9](<../../../../features/worldview/entity/entity-colors.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-114566e8ad265db6"></a>

## shadeEntityColor

[features/worldview/entity/entity-colors.ts:61](<../../../../features/worldview/entity/entity-colors.ts#L61>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Darkens the chosen top color for a side face; rejects invalid CSS colors.

Purpose evidence: jsdoc.

Exported as: shadeEntityColor ([features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>)).

Lexical owner: [features/worldview/entity/entity-colors.ts](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-d8027fe8d944fa2c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| color | string | annotation | required |
| amount | number | annotation | required |

Returns: string (annotation). Implementation present.

**Calls (statically resolved):**

- [hexToHsv](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-714e2fecc9525e07>) — [features/worldview/entity/entity-colors.ts:62](<../../../../features/worldview/entity/entity-colors.ts#L62>)
- [hsvToHex](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-1f22be1c6dd9f4be>) — [features/worldview/entity/entity-colors.ts:63](<../../../../features/worldview/entity/entity-colors.ts#L63>)

**Called by (statically resolved):**

- [&lt;anonymous@34:78&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-c8b9e5e5b515fd07>) — [features/worldview/entity/entity-colors.test.cjs:38](<../../../../features/worldview/entity/entity-colors.test.cjs#L38>)
- [&lt;anonymous@34:78&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-c8b9e5e5b515fd07>) — [features/worldview/entity/entity-colors.test.cjs:39](<../../../../features/worldview/entity/entity-colors.test.cjs#L39>)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/building-renderer.ts:132](<../../../../features/worldview/entity/interface/building-renderer.ts#L132>)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/building-renderer.ts:133](<../../../../features/worldview/entity/interface/building-renderer.ts#L133>)
- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) — [features/worldview/entity/interface/entity-renderer.ts:165](<../../../../features/worldview/entity/interface/entity-renderer.ts#L165>)
- [drawWorldEntities](<atlas-symbol-file-features--worldview--entity--interface--entity-renderer.ts.md#s-2ead06d04ba561b5>) — [features/worldview/entity/interface/entity-renderer.ts:175](<../../../../features/worldview/entity/interface/entity-renderer.ts#L175>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:38](<../../../../features/worldview/entity/entity-colors.test.cjs#L38>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:39](<../../../../features/worldview/entity/entity-colors.test.cjs#L39>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:9](<../../../../features/worldview/entity/entity-colors.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-3223a153be2a9e58"></a>

## entityTextColor

[features/worldview/entity/entity-colors.ts:67](<../../../../features/worldview/entity/entity-colors.ts#L67>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Chooses dark or light icon/name ink using relative luminance for readable custom tiles.

Purpose evidence: jsdoc.

Exported as: entityTextColor ([features/worldview/entity/entity-colors.ts:1](<../../../../features/worldview/entity/entity-colors.ts#L1>)).

Lexical owner: [features/worldview/entity/entity-colors.ts](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-d8027fe8d944fa2c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| color | string | annotation | required |

Returns: string (annotation). Implementation present.

**Calls (statically resolved):**

- [normalizeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-4b8bebb5398a89c2>) — [features/worldview/entity/entity-colors.ts:68](<../../../../features/worldview/entity/entity-colors.ts#L68>)

**Called by (statically resolved):**

- [&lt;anonymous@34:78&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-c8b9e5e5b515fd07>) — [features/worldview/entity/entity-colors.test.cjs:40](<../../../../features/worldview/entity/entity-colors.test.cjs#L40>)
- [&lt;anonymous@34:78&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-c8b9e5e5b515fd07>) — [features/worldview/entity/entity-colors.test.cjs:41](<../../../../features/worldview/entity/entity-colors.test.cjs#L41>)
- [&lt;anonymous@34:78&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-c8b9e5e5b515fd07>) — [features/worldview/entity/entity-colors.test.cjs:42](<../../../../features/worldview/entity/entity-colors.test.cjs#L42>)
- [&lt;anonymous@34:78&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-c8b9e5e5b515fd07>) — [features/worldview/entity/entity-colors.test.cjs:43](<../../../../features/worldview/entity/entity-colors.test.cjs#L43>)
- [drawFileBuildings](<atlas-symbol-file-features--worldview--entity--interface--building-renderer.ts.md#s-3859922ae1f89dc5>) — [features/worldview/entity/interface/building-renderer.ts:138](<../../../../features/worldview/entity/interface/building-renderer.ts#L138>)
- [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>) — [features/worldview/entity/interface/entity-actions.tsx:50](<../../../../features/worldview/entity/interface/entity-actions.tsx#L50>)
- [KnowledgeWorkspace](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-workspace.tsx.md#s-49729565c06c31d7>) — [features/worldview/entity/knowledge/indexer/default/knowledge-workspace.tsx:264](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-workspace.tsx#L264>)
- [WorldView.&lt;anonymous@1173:13&gt;](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-c21f20d1b654444f>) — [features/worldview/worldview.tsx:1175](<../../../../features/worldview/worldview.tsx#L1175>)

Unresolved / external call sites: 2.

- parseInt — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:72](<../../../../features/worldview/entity/entity-colors.ts#L72>)
- hex.slice — external-or-dynamic-dispatch; [features/worldview/entity/entity-colors.ts:72](<../../../../features/worldview/entity/entity-colors.ts#L72>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:40](<../../../../features/worldview/entity/entity-colors.test.cjs#L40>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:41](<../../../../features/worldview/entity/entity-colors.test.cjs#L41>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:42](<../../../../features/worldview/entity/entity-colors.test.cjs#L42>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:43](<../../../../features/worldview/entity/entity-colors.test.cjs#L43>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:9](<../../../../features/worldview/entity/entity-colors.test.cjs#L9>) — file-import-only; coverage not established.
