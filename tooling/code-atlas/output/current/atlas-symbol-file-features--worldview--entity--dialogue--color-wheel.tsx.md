# features/worldview/entity/dialogue/color-wheel.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/dialogue/color-wheel.tsx:1](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/dialogue/color-wheel.tsx](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-df5ffb397675ad04>) (Module)
- [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>) (FunctionDeclaration)
- [ColorWheel.&lt;anonymous@16:40&gt;](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-bc610266059dad38>) (FunctionType)
- [ColorWheel.updateColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-6b2020ad65191aff>) (FunctionDeclaration)
- [ColorWheel.pickColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-dc016cb903b3d72d>) (FunctionDeclaration)
- [ColorWheel.startPicking](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-a1738125a9d12767>) (FunctionDeclaration)
- [ColorWheel.movePicking](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-89c9c179a55055fd>) (FunctionDeclaration)
- [ColorWheel.stopPicking](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-78200477bf497dfe>) (FunctionDeclaration)
- [ColorWheel.keyboardPick](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-5376e539e83a2c45>) (FunctionDeclaration)
- [ColorWheel.changeBrightness](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-10cd44d103108272>) (FunctionDeclaration)
- [ColorWheel.changeHex](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-225f981472c67193>) (FunctionDeclaration)

<a id="s-df5ffb397675ad04"></a>

## features/worldview/entity/dialogue/color-wheel.tsx

[features/worldview/entity/dialogue/color-wheel.tsx:1](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-249f262249245d26"></a>

## ColorWheel

[features/worldview/entity/dialogue/color-wheel.tsx:13](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L13>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Provides a compact keyboard/pointer hue-saturation wheel, brightness slider, and validated hex field.

Purpose evidence: jsdoc.

Exported as: ColorWheel ([features/worldview/entity/dialogue/color-wheel.tsx:1](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L1>)).

Lexical owner: [features/worldview/entity/dialogue/color-wheel.tsx](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-df5ffb397675ad04>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   value,   onChange, } | Readonly&lt;{ value: string; onChange: (color: string) =&gt; void }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [hexToHsv](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-714e2fecc9525e07>) — [features/worldview/entity/dialogue/color-wheel.tsx:19](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L19>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:17](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L17>)
- useId — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:18](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L18>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:19](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L19>)
- Math.round — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:134](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L134>)
- Math.round — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:135](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L135>)
- Math.cos — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:151](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L151>)
- Math.sin — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:152](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L152>)
- Math.round — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:164](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L164>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bc610266059dad38"></a>

## ColorWheel.&lt;anonymous@16:40&gt;

[features/worldview/entity/dialogue/color-wheel.tsx:16](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L16>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| color | string | annotation | required |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6b2020ad65191aff"></a>

## ColorWheel.updateColor

[features/worldview/entity/dialogue/color-wheel.tsx:23](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L23>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Publishes a valid wheel color and synchronizes the editable hex field.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| next | HsvColor | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [hsvToHex](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-1f22be1c6dd9f4be>) — [features/worldview/entity/dialogue/color-wheel.tsx:25](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L25>)

**Called by (statically resolved):**

- [ColorWheel.pickColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-dc016cb903b3d72d>) — [features/worldview/entity/dialogue/color-wheel.tsx:38](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L38>)
- [ColorWheel.keyboardPick](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-5376e539e83a2c45>) — [features/worldview/entity/dialogue/color-wheel.tsx:81](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L81>)
- [ColorWheel.changeBrightness](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-10cd44d103108272>) — [features/worldview/entity/dialogue/color-wheel.tsx:111](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L111>)

Unresolved / external call sites: 3.

- setHsv — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:26](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L26>)
- setHex — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:27](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L27>)
- onChange — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:28](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L28>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-dc016cb903b3d72d"></a>

## ColorWheel.pickColor

[features/worldview/entity/dialogue/color-wheel.tsx:32](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L32>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Converts a pointer's local polar coordinates to clamped hue/saturation without moving the world.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | PointerEvent&lt;HTMLDivElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ColorWheel.updateColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-6b2020ad65191aff>) — [features/worldview/entity/dialogue/color-wheel.tsx:38](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L38>)

**Called by (statically resolved):**

- [ColorWheel.startPicking](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-a1738125a9d12767>) — [features/worldview/entity/dialogue/color-wheel.tsx:51](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L51>)
- [ColorWheel.movePicking](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-89c9c179a55055fd>) — [features/worldview/entity/dialogue/color-wheel.tsx:57](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L57>)

Unresolved / external call sites: 4.

- event.currentTarget.getBoundingClientRect — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:33](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L33>)
- Math.atan2 — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:40](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L40>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:41](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L41>)
- Math.hypot — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:41](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L41>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a1738125a9d12767"></a>

## ColorWheel.startPicking

[features/worldview/entity/dialogue/color-wheel.tsx:46](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L46>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Captures a primary left-pointer wheel gesture and focuses its keyboard control.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | PointerEvent&lt;HTMLDivElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ColorWheel.pickColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-dc016cb903b3d72d>) — [features/worldview/entity/dialogue/color-wheel.tsx:51](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L51>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:48](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L48>)
- event.currentTarget.focus — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:49](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L49>)
- event.currentTarget.setPointerCapture — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:50](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L50>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-89c9c179a55055fd"></a>

## ColorWheel.movePicking

[features/worldview/entity/dialogue/color-wheel.tsx:55](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L55>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Continues picking only while this wheel owns the pointer capture.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | PointerEvent&lt;HTMLDivElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ColorWheel.pickColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-dc016cb903b3d72d>) — [features/worldview/entity/dialogue/color-wheel.tsx:57](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L57>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- event.currentTarget.hasPointerCapture — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:56](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L56>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-78200477bf497dfe"></a>

## ColorWheel.stopPicking

[features/worldview/entity/dialogue/color-wheel.tsx:61](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L61>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Releases a completed or canceled color gesture without committing any chip edit.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | PointerEvent&lt;HTMLDivElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- event.currentTarget.hasPointerCapture — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:62](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L62>)
- event.currentTarget.releasePointerCapture — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:63](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L63>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5376e539e83a2c45"></a>

## ColorWheel.keyboardPick

[features/worldview/entity/dialogue/color-wheel.tsx:67](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L67>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Adjusts hue with left/right, saturation with up/down, and supports wheel endpoints.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | KeyboardEvent&lt;HTMLDivElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ColorWheel.updateColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-6b2020ad65191aff>) — [features/worldview/entity/dialogue/color-wheel.tsx:81](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L81>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- &#91; "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", &#93;.includes — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:69](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L69>)
- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:79](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L79>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:94](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L94>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:96](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L96>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-10cd44d103108272"></a>

## ColorWheel.changeBrightness

[features/worldview/entity/dialogue/color-wheel.tsx:110](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L110>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Updates wheel brightness from its native accessible range input.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [ColorWheel.updateColor](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-6b2020ad65191aff>) — [features/worldview/entity/dialogue/color-wheel.tsx:111](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L111>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Number — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:111](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L111>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-225f981472c67193"></a>

## ColorWheel.changeHex

[features/worldview/entity/dialogue/color-wheel.tsx:115](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L115>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Keeps partial hex input local; publishes only complete valid colors.

Purpose evidence: jsdoc.

Lexical owner: [ColorWheel](<atlas-symbol-file-features--worldview--entity--dialogue--color-wheel.tsx.md#s-249f262249245d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [hexToHsv](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-714e2fecc9525e07>) — [features/worldview/entity/dialogue/color-wheel.tsx:119](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L119>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- setHex — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:117](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L117>)
- /^#&#91;0-9a-f&#93;{6}$/i.test — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:118](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L118>)
- setHsv — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:119](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L119>)
- onChange — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:120](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L120>)
- next.toLowerCase — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/color-wheel.tsx:120](<../../../../features/worldview/entity/dialogue/color-wheel.tsx#L120>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
