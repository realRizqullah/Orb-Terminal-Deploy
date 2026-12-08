# components/shared/top-bar.tsx: symbols

[Atlas](<atlas-index.md>) / [Portal shell](<atlas-module-portal-shell.md>) / [components/shared/top-bar.tsx:1](<../../../../components/shared/top-bar.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [components/shared/top-bar.tsx](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-34b13b9ce193dd3b>) (Module)
- [TopBar](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-22fc36d20af921f4>) (FunctionDeclaration)
- [TopBar.&lt;anonymous@11:17&gt;](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-d3b10524d5b6a391>) (FunctionType)
- [TopBar.&lt;anonymous@13:19&gt;](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-68bee0bc948c2360>) (FunctionType)
- [TopBar.&lt;anonymous@31:20&gt;](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-d251ca010200ecd3>) (ArrowFunction)
- [TopBar.&lt;anonymous@38:20&gt;](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-82253a5aec706911>) (ArrowFunction)
- [TopBar.&lt;anonymous@46:20&gt;](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-7f85dded6a208dd8>) (ArrowFunction)

<a id="s-34b13b9ce193dd3b"></a>

## components/shared/top-bar.tsx

[components/shared/top-bar.tsx:1](<../../../../components/shared/top-bar.tsx#L1>) · Module · production · [Portal shell](<atlas-module-portal-shell.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-22fc36d20af921f4"></a>

## TopBar

[components/shared/top-bar.tsx:4](<../../../../components/shared/top-bar.tsx#L4>) · FunctionDeclaration · production · [Portal shell](<atlas-module-portal-shell.md>)

Displays application version, primary navigation and settings controls.

Purpose evidence: jsdoc.

Exported as: TopBar ([components/shared/top-bar.tsx:1](<../../../../components/shared/top-bar.tsx#L1>)).

Lexical owner: [components/shared/top-bar.tsx](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-34b13b9ce193dd3b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   view,   onChangeView,   settingsOpen,   onOpenSettings, } | Readonly&lt;{ view: "workspace" &#124; "worldview" &#124; "agent"; onChangeView: (view: "workspace" &#124; "worldview" &#124; "agent") =&gt; void; settingsOpen: boolean; onOpenSettings: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- version.replace — external-or-dynamic-dispatch; [components/shared/top-bar.tsx:25](<../../../../components/shared/top-bar.tsx#L25>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d3b10524d5b6a391"></a>

## TopBar.&lt;anonymous@11:17&gt;

[components/shared/top-bar.tsx:11](<../../../../components/shared/top-bar.tsx#L11>) · FunctionType · production · [Portal shell](<atlas-module-portal-shell.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TopBar](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-22fc36d20af921f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| view | "workspace" &#124; "worldview" &#124; "agent" | annotation | required |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-68bee0bc948c2360"></a>

## TopBar.&lt;anonymous@13:19&gt;

[components/shared/top-bar.tsx:13](<../../../../components/shared/top-bar.tsx#L13>) · FunctionType · production · [Portal shell](<atlas-module-portal-shell.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TopBar](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-22fc36d20af921f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d251ca010200ecd3"></a>

## TopBar.&lt;anonymous@31:20&gt;

[components/shared/top-bar.tsx:31](<../../../../components/shared/top-bar.tsx#L31>) · ArrowFunction · production · [Portal shell](<atlas-module-portal-shell.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TopBar](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-22fc36d20af921f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onChangeView — external-or-dynamic-dispatch; [components/shared/top-bar.tsx:31](<../../../../components/shared/top-bar.tsx#L31>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-82253a5aec706911"></a>

## TopBar.&lt;anonymous@38:20&gt;

[components/shared/top-bar.tsx:38](<../../../../components/shared/top-bar.tsx#L38>) · ArrowFunction · production · [Portal shell](<atlas-module-portal-shell.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TopBar](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-22fc36d20af921f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onChangeView — external-or-dynamic-dispatch; [components/shared/top-bar.tsx:38](<../../../../components/shared/top-bar.tsx#L38>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7f85dded6a208dd8"></a>

## TopBar.&lt;anonymous@46:20&gt;

[components/shared/top-bar.tsx:46](<../../../../components/shared/top-bar.tsx#L46>) · ArrowFunction · production · [Portal shell](<atlas-module-portal-shell.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [TopBar](<atlas-symbol-file-components--shared--top-bar.tsx.md#s-22fc36d20af921f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onChangeView — external-or-dynamic-dispatch; [components/shared/top-bar.tsx:46](<../../../../components/shared/top-bar.tsx#L46>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
