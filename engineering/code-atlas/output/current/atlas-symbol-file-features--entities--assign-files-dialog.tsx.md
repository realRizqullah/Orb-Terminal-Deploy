# features/entities/assign-files-dialog.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/entities/assign-files-dialog.tsx:1](<../../../../features/entities/assign-files-dialog.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/entities/assign-files-dialog.tsx](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-952629dc2ba2de54>) (Module)
- [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>) (FunctionDeclaration)
- [AssignFilesDialog.&lt;anonymous@25:12&gt;](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-4fe0ddc7fcc3d947>) (FunctionType)
- [AssignFilesDialog.sourceId](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-d0296d6048e9bf32>) (FunctionExpression)
- [AssignFilesDialog.openPicker](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-e987c14c87402c66>) (FunctionExpression)
- [AssignFilesDialog.openPicker.closePicker](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-3deab09508241854>) (FunctionExpression)
- [AssignFilesDialog.loadDirectory](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-063e8701b118e903>) (FunctionExpression)
- [AssignFilesDialog.loadDirectory.listFiles](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-9eae5f299be8fc50>) (FunctionDeclaration)
- [AssignFilesDialog.loadDirectory.cancelListing](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-0e67d7c1abbca395>) (FunctionExpression)
- [AssignFilesDialog.searchFiles](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-ae90455ee31b4466>) (FunctionDeclaration)
- [AssignFilesDialog.browseFolder](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-5a61cd0d705d3f5a>) (FunctionDeclaration)
- [AssignFilesDialog.toggleFile](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-eac858ac602cb725>) (FunctionDeclaration)
- [AssignFilesDialog.confirmAssignment](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-8504533da2a28170>) (FunctionDeclaration)
- [AssignFilesDialog.cancelPicker](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-7fa695c4220bc626>) (FunctionDeclaration)
- [AssignFilesDialog.retryListing](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-e1910006ffc7c00b>) (FunctionDeclaration)
- [AssignFilesDialog.renderEntry](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-0989cb71e01e445d>) (FunctionExpression)

<a id="s-952629dc2ba2de54"></a>

## features/entities/assign-files-dialog.tsx

[features/entities/assign-files-dialog.tsx:1](<../../../../features/entities/assign-files-dialog.tsx#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-27e58f9de0368923"></a>

## AssignFilesDialog

[features/entities/assign-files-dialog.tsx:18](<../../../../features/entities/assign-files-dialog.tsx#L18>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Browses/searches the existing Universe using metadata only; confirmed selection creates file associations.

Purpose evidence: jsdoc.

Exported as: AssignFilesDialog ([features/entities/assign-files-dialog.tsx:1](<../../../../features/entities/assign-files-dialog.tsx#L1>)).

Lexical owner: [features/entities/assign-files-dialog.tsx](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-952629dc2ba2de54>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entity,   vaultPath,   onClose, } | Readonly&lt;{ entity: WorldViewEntity; vaultPath: string; onClose: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 19.

- useRef — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:27](<../../../../features/entities/assign-files-dialog.tsx#L27>)
- useState — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:28](<../../../../features/entities/assign-files-dialog.tsx#L28>)
- useState — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:29](<../../../../features/entities/assign-files-dialog.tsx#L29>)
- useState — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:30](<../../../../features/entities/assign-files-dialog.tsx#L30>)
- useState — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:31](<../../../../features/entities/assign-files-dialog.tsx#L31>)
- Set — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:31](<../../../../features/entities/assign-files-dialog.tsx#L31>)
- useState — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:32](<../../../../features/entities/assign-files-dialog.tsx#L32>)
- useState — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:33](<../../../../features/entities/assign-files-dialog.tsx#L33>)
- 11 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4fe0ddc7fcc3d947"></a>

## AssignFilesDialog.&lt;anonymous@25:12&gt;

[features/entities/assign-files-dialog.tsx:25](<../../../../features/entities/assign-files-dialog.tsx#L25>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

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

<a id="s-d0296d6048e9bf32"></a>

## AssignFilesDialog.sourceId

[features/entities/assign-files-dialog.tsx:39](<../../../../features/entities/assign-files-dialog.tsx#L39>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Identifies existing memberships so the picker cannot create duplicates.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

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

<a id="s-e987c14c87402c66"></a>

## AssignFilesDialog.openPicker

[features/entities/assign-files-dialog.tsx:48](<../../../../features/entities/assign-files-dialog.tsx#L48>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- dialog.showModal — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:51](<../../../../features/entities/assign-files-dialog.tsx#L51>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3deab09508241854"></a>

## AssignFilesDialog.openPicker.closePicker

[features/entities/assign-files-dialog.tsx:53](<../../../../features/entities/assign-files-dialog.tsx#L53>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Releases native modality and returns focus without changing camera position.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog.openPicker](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-e987c14c87402c66>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- dialog.close — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:54](<../../../../features/entities/assign-files-dialog.tsx#L54>)
- previous.focus — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:56](<../../../../features/entities/assign-files-dialog.tsx#L56>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-063e8701b118e903"></a>

## AssignFilesDialog.loadDirectory

[features/entities/assign-files-dialog.tsx:62](<../../../../features/entities/assign-files-dialog.tsx#L62>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- setLoading — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:64](<../../../../features/entities/assign-files-dialog.tsx#L64>)
- setError — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:65](<../../../../features/entities/assign-files-dialog.tsx#L65>)
- setTimeout — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:85](<../../../../features/entities/assign-files-dialog.tsx#L85>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9eae5f299be8fc50"></a>

## AssignFilesDialog.loadDirectory.listFiles

[features/entities/assign-files-dialog.tsx:67](<../../../../features/entities/assign-files-dialog.tsx#L67>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Reads names/folders/stat sizes through the existing Universe root; no content is requested.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog.loadDirectory](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-063e8701b118e903>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireWorldViewBridge](<atlas-symbol-file-features--worldview--entity-session.ts.md#s-afe22078436d1f7e>) — [features/entities/assign-files-dialog.tsx:69](<../../../../features/entities/assign-files-dialog.tsx#L69>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- requireWorldViewBridge().request — declaration-without-runtime-body; [features/entities/assign-files-dialog.tsx:69](<../../../../features/entities/assign-files-dialog.tsx#L69>)
- setListing — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:73](<../../../../features/entities/assign-files-dialog.tsx#L73>)
- setError — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:76](<../../../../features/entities/assign-files-dialog.tsx#L76>)
- setLoading — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:82](<../../../../features/entities/assign-files-dialog.tsx#L82>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0e67d7c1abbca395"></a>

## AssignFilesDialog.loadDirectory.cancelListing

[features/entities/assign-files-dialog.tsx:87](<../../../../features/entities/assign-files-dialog.tsx#L87>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Cancels pending searches and makes in-flight results inert after unmount.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog.loadDirectory](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-063e8701b118e903>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- clearTimeout — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:89](<../../../../features/entities/assign-files-dialog.tsx#L89>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ae90455ee31b4466"></a>

## AssignFilesDialog.searchFiles

[features/entities/assign-files-dialog.tsx:96](<../../../../features/entities/assign-files-dialog.tsx#L96>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Changes search text while preserving selected files across folders.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setQuery — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:97](<../../../../features/entities/assign-files-dialog.tsx#L97>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5a61cd0d705d3f5a"></a>

## AssignFilesDialog.browseFolder

[features/entities/assign-files-dialog.tsx:100](<../../../../features/entities/assign-files-dialog.tsx#L100>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Navigates a real Universe folder and exits global search mode.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | React.MouseEvent&lt;HTMLButtonElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setDirectory — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:101](<../../../../features/entities/assign-files-dialog.tsx#L101>)
- setQuery — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:102](<../../../../features/entities/assign-files-dialog.tsx#L102>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-eac858ac602cb725"></a>

## AssignFilesDialog.toggleFile

[features/entities/assign-files-dialog.tsx:105](<../../../../features/entities/assign-files-dialog.tsx#L105>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Toggles a file reference in the staged multi-selection without writing metadata.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- Set — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:106](<../../../../features/entities/assign-files-dialog.tsx#L106>)
- next.add — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:107](<../../../../features/entities/assign-files-dialog.tsx#L107>)
- next.delete — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:108](<../../../../features/entities/assign-files-dialog.tsx#L108>)
- setSelected — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:109](<../../../../features/entities/assign-files-dialog.tsx#L109>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8504533da2a28170"></a>

## AssignFilesDialog.confirmAssignment

[features/entities/assign-files-dialog.tsx:112](<../../../../features/entities/assign-files-dialog.tsx#L112>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Confirms the displayed selection, waits for entity persistence, and atomically registers only file metadata.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [flushWorldViewWrites](<atlas-symbol-file-features--worldview--entity-session.ts.md#s-0155ef19113675c9>) — [features/entities/assign-files-dialog.tsx:118](<../../../../features/entities/assign-files-dialog.tsx#L118>)
- [requireWorldViewBridge](<atlas-symbol-file-features--worldview--entity-session.ts.md#s-afe22078436d1f7e>) — [features/entities/assign-files-dialog.tsx:119](<../../../../features/entities/assign-files-dialog.tsx#L119>)
- [replaceEntitySources](<atlas-symbol-file-features--worldview--entity-session.ts.md#s-1d565abfb6649339>) — [features/entities/assign-files-dialog.tsx:123](<../../../../features/entities/assign-files-dialog.tsx#L123>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- setBusy — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:115](<../../../../features/entities/assign-files-dialog.tsx#L115>)
- setError — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:116](<../../../../features/entities/assign-files-dialog.tsx#L116>)
- requireWorldViewBridge().request — declaration-without-runtime-body; [features/entities/assign-files-dialog.tsx:119](<../../../../features/entities/assign-files-dialog.tsx#L119>)
- onClose — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:124](<../../../../features/entities/assign-files-dialog.tsx#L124>)
- setError — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:126](<../../../../features/entities/assign-files-dialog.tsx#L126>)
- setBusy — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:131](<../../../../features/entities/assign-files-dialog.tsx#L131>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7fa695c4220bc626"></a>

## AssignFilesDialog.cancelPicker

[features/entities/assign-files-dialog.tsx:135](<../../../../features/entities/assign-files-dialog.tsx#L135>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Prevents closing only while a confirmed disk mutation is already running.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | SyntheticEvent&lt;HTMLDialogElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- event.preventDefault — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:136](<../../../../features/entities/assign-files-dialog.tsx#L136>)
- onClose — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:137](<../../../../features/entities/assign-files-dialog.tsx#L137>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e1910006ffc7c00b"></a>

## AssignFilesDialog.retryListing

[features/entities/assign-files-dialog.tsx:140](<../../../../features/entities/assign-files-dialog.tsx#L140>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Repeats a failed metadata listing without losing the staged selection.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setReload — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:141](<../../../../features/entities/assign-files-dialog.tsx#L141>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0989cb71e01e445d"></a>

## AssignFilesDialog.renderEntry

[features/entities/assign-files-dialog.tsx:196](<../../../../features/entities/assign-files-dialog.tsx#L196>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

Renders folders as navigation containers and files as selectable metadata rows.

Purpose evidence: jsdoc.

Lexical owner: [AssignFilesDialog](<atlas-symbol-file-features--entities--assign-files-dialog.tsx.md#s-27e58f9de0368923>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entry | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- assigned.has — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:214](<../../../../features/entities/assign-files-dialog.tsx#L214>)
- selected.has — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:220](<../../../../features/entities/assign-files-dialog.tsx#L220>)
- selected.has — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:225](<../../../../features/entities/assign-files-dialog.tsx#L225>)
- entry.sizeBytes.toLocaleString — external-or-dynamic-dispatch; [features/entities/assign-files-dialog.tsx:239](<../../../../features/entities/assign-files-dialog.tsx#L239>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
