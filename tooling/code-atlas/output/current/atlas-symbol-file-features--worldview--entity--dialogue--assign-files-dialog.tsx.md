# features/worldview/entity/dialogue/assign-files-dialog.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/dialogue/assign-files-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/dialogue/assign-files-dialog.tsx](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-61be6d795c48e3ce>) (Module)
- [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>) (FunctionDeclaration)
- [AssignFilesDialog.&lt;anonymous@25:12&gt;](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-317f89863959b879>) (FunctionType)
- [AssignFilesDialog.sourceId](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-a6884c17bd8b70de>) (FunctionExpression)
- [AssignFilesDialog.openPicker](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-1374118fd6b49852>) (FunctionExpression)
- [AssignFilesDialog.openPicker.closePicker](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-6df7cc0fcb992151>) (FunctionExpression)
- [AssignFilesDialog.loadDirectory](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-4d820e1c49380c8e>) (FunctionExpression)
- [AssignFilesDialog.loadDirectory.listFiles](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-3884eb7f845651fe>) (FunctionDeclaration)
- [AssignFilesDialog.loadDirectory.cancelListing](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-e8392b0316cfb79a>) (FunctionExpression)
- [AssignFilesDialog.searchFiles](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-85d17decbf5ad7d8>) (FunctionDeclaration)
- [AssignFilesDialog.browseFolder](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-fc79ff6c2ff62caf>) (FunctionDeclaration)
- [AssignFilesDialog.toggleFile](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-5daeb9b594e20e4e>) (FunctionDeclaration)
- [AssignFilesDialog.confirmAssignment](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-fd5dd254c54dc75a>) (FunctionDeclaration)
- [AssignFilesDialog.cancelPicker](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-93e8ebacac4377c0>) (FunctionDeclaration)
- [AssignFilesDialog.retryListing](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-533e1b6f16ecf501>) (FunctionDeclaration)
- [AssignFilesDialog.renderEntry](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-d40830dd39e77ed0>) (FunctionExpression)

<a id="s-61be6d795c48e3ce"></a>

## features/worldview/entity/dialogue/assign-files-dialog.tsx

[features/worldview/entity/dialogue/assign-files-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2172eebee79aed12"></a>

## AssignFilesDialog

[features/worldview/entity/dialogue/assign-files-dialog.tsx:18](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L18>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Browses/searches the existing Universe using metadata only; confirmed selection creates file associations.

Purpose evidence: jsdoc.

Exported as: AssignFilesDialog ([features/worldview/entity/dialogue/assign-files-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L1>)).

Lexical owner: [features/worldview/entity/dialogue/assign-files-dialog.tsx](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-61be6d795c48e3ce>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entity,   vaultPath,   onClose, } | Readonly&lt;{ entity: WorldViewEntity; vaultPath: string; onClose: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 19.

- useRef — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:27](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L27>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:28](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L28>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:29](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L29>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:30](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L30>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:31](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L31>)
- Set — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:31](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L31>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:32](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L32>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:33](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L33>)
- 11 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-317f89863959b879"></a>

## AssignFilesDialog.&lt;anonymous@25:12&gt;

[features/worldview/entity/dialogue/assign-files-dialog.tsx:25](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L25>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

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

<a id="s-a6884c17bd8b70de"></a>

## AssignFilesDialog.sourceId

[features/worldview/entity/dialogue/assign-files-dialog.tsx:39](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L39>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Identifies existing memberships so the picker cannot create duplicates.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1374118fd6b49852"></a>

## AssignFilesDialog.openPicker

[features/worldview/entity/dialogue/assign-files-dialog.tsx:48](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L48>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- dialog.showModal — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:51](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L51>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6df7cc0fcb992151"></a>

## AssignFilesDialog.openPicker.closePicker

[features/worldview/entity/dialogue/assign-files-dialog.tsx:53](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L53>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Releases native modality and returns focus without changing camera position.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog.openPicker](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-1374118fd6b49852>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- dialog.close — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:54](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L54>)
- previous.focus — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:56](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L56>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4d820e1c49380c8e"></a>

## AssignFilesDialog.loadDirectory

[features/worldview/entity/dialogue/assign-files-dialog.tsx:62](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L62>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- setLoading — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:64](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L64>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:65](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L65>)
- setTimeout — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:85](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L85>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3884eb7f845651fe"></a>

## AssignFilesDialog.loadDirectory.listFiles

[features/worldview/entity/dialogue/assign-files-dialog.tsx:67](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L67>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Reads names/folders/stat sizes through the existing Universe root; no content is requested.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog.loadDirectory](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-4d820e1c49380c8e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/dialogue/assign-files-dialog.tsx:69](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L69>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- worldViewRequireBridge().request — declaration-without-runtime-body; [features/worldview/entity/dialogue/assign-files-dialog.tsx:69](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L69>)
- setListing — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:73](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L73>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:76](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L76>)
- setLoading — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:82](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L82>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e8392b0316cfb79a"></a>

## AssignFilesDialog.loadDirectory.cancelListing

[features/worldview/entity/dialogue/assign-files-dialog.tsx:87](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L87>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Cancels pending searches and makes in-flight results inert after unmount.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog.loadDirectory](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-4d820e1c49380c8e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- clearTimeout — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:89](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L89>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-85d17decbf5ad7d8"></a>

## AssignFilesDialog.searchFiles

[features/worldview/entity/dialogue/assign-files-dialog.tsx:96](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L96>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Changes search text while preserving selected files across folders.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setQuery — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:97](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L97>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fc79ff6c2ff62caf"></a>

## AssignFilesDialog.browseFolder

[features/worldview/entity/dialogue/assign-files-dialog.tsx:100](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L100>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Navigates a real Universe folder and exits global search mode.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | React.MouseEvent&lt;HTMLButtonElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setDirectory — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:101](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L101>)
- setQuery — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:102](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L102>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5daeb9b594e20e4e"></a>

## AssignFilesDialog.toggleFile

[features/worldview/entity/dialogue/assign-files-dialog.tsx:105](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L105>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Toggles a file reference in the staged multi-selection without writing metadata.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- Set — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:106](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L106>)
- next.add — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:107](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L107>)
- next.delete — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:108](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L108>)
- setSelected — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:109](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L109>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fd5dd254c54dc75a"></a>

## AssignFilesDialog.confirmAssignment

[features/worldview/entity/dialogue/assign-files-dialog.tsx:112](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L112>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Confirms the displayed selection, waits for entity persistence, and atomically registers only file metadata.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [sessionFlushWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-d4401df39706794c>) — [features/worldview/entity/dialogue/assign-files-dialog.tsx:118](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L118>)
- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/dialogue/assign-files-dialog.tsx:119](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L119>)
- [sessionReplaceEntitySources](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-c9d115e02544dfba>) — [features/worldview/entity/dialogue/assign-files-dialog.tsx:123](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L123>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- setBusy — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:115](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L115>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:116](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L116>)
- worldViewRequireBridge().request — declaration-without-runtime-body; [features/worldview/entity/dialogue/assign-files-dialog.tsx:119](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L119>)
- onClose — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:124](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L124>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:126](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L126>)
- setBusy — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:131](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L131>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-93e8ebacac4377c0"></a>

## AssignFilesDialog.cancelPicker

[features/worldview/entity/dialogue/assign-files-dialog.tsx:135](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L135>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Prevents closing only while a confirmed disk mutation is already running.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | SyntheticEvent&lt;HTMLDialogElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:136](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L136>)
- onClose — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:137](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L137>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-533e1b6f16ecf501"></a>

## AssignFilesDialog.retryListing

[features/worldview/entity/dialogue/assign-files-dialog.tsx:140](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L140>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Repeats a failed metadata listing without losing the staged selection.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setReload — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:141](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L141>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d40830dd39e77ed0"></a>

## AssignFilesDialog.renderEntry

[features/worldview/entity/dialogue/assign-files-dialog.tsx:196](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L196>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Renders folders as navigation containers and files as selectable metadata rows.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--worldview--entity--dialogue--assign-files-dialog.tsx.md#s-2172eebee79aed12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entry | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- assigned.has — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:214](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L214>)
- selected.has — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:220](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L220>)
- selected.has — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:225](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L225>)
- entry.sizeBytes.toLocaleString — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/assign-files-dialog.tsx:239](<../../../../features/worldview/entity/dialogue/assign-files-dialog.tsx#L239>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
