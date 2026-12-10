# features/worldview/entity/dialogue/entity-dialog.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/dialogue/entity-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/dialogue/entity-dialog.tsx](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-4381df0c9670803e>) (Module)
- [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>) (FunctionDeclaration)
- [EntityDialog.&lt;anonymous@32:11&gt;](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-872e6766908ffaca>) (FunctionType)
- [EntityDialog.&lt;anonymous@34:12&gt;](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-93f718f5fbf13a21>) (FunctionType)
- [EntityDialog.openDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-66c46cd49ff44320>) (FunctionExpression)
- [EntityDialog.openDialog.closeDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-ea3373ba231fee1a>) (FunctionExpression)
- [EntityDialog.closeDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-717d1b872317b4af>) (FunctionDeclaration)
- [EntityDialog.handleSubmit](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-50c9c8b72a503137>) (FunctionDeclaration)
- [EntityDialog.handleDialogCancel](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-82435e292a467110>) (FunctionDeclaration)
- [EntityDialog.clearError](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-1c9326e5eff9385d>) (FunctionDeclaration)
- [EntityDialog.handleGenerateTags](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-e11e6e6c968d92d8>) (FunctionDeclaration)
- [EntityDialog.handleGenerateTags.&lt;anonymous@141:81&gt;](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-d8f109ba7e30bc89>) (ArrowFunction)
- [EntityDialog.handleTagsChange](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-f8ba637803828b7d>) (FunctionDeclaration)
- [EntityDialog.handleIconUpload](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-3bd5379beedaba20>) (FunctionDeclaration)
- [EntityDialog.handleRemoveIcon](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-bfc86c376d76199f>) (FunctionDeclaration)

<a id="s-4381df0c9670803e"></a>

## features/worldview/entity/dialogue/entity-dialog.tsx

[features/worldview/entity/dialogue/entity-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-aa8474ad9344df5e"></a>

## EntityDialog

[features/worldview/entity/dialogue/entity-dialog.tsx:24](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L24>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Stages a stable entity key, editable local tag suggestions, icon and color before confirmed creation/editing.

Purpose evidence: jsdoc.

Exported as: EntityDialog ([features/worldview/entity/dialogue/entity-dialog.tsx:1](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L1>)).

Lexical owner: [features/worldview/entity/dialogue/entity-dialog.tsx](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-4381df0c9670803e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entity,   onSave,   onClose, } | Readonly&lt;{ /** Existing Entity when editing; absent when the parent opens the create flow. */ entity?: WorldViewEntity; /** Parent callback: WorldView routes this draft to its create or update action. */ onSave: (draft: EntityDraft) =&gt; void; /** Parent callback that closes the dialog without itself changing Entity data. */ onClose: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 13.

- useRef — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:37](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L37>)
- useRef — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:40](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L40>)
- useRef — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:43](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L43>)
- useRef — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:46](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L46>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:49](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L49>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:52](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L52>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:55](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L55>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:58](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L58>)
- 5 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-872e6766908ffaca"></a>

## EntityDialog.&lt;anonymous@32:11&gt;

[features/worldview/entity/dialogue/entity-dialog.tsx:32](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L32>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

Parent callback: WorldView routes this draft to its create or update action.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| draft | EntityDraft | annotation | required |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-93f718f5fbf13a21"></a>

## EntityDialog.&lt;anonymous@34:12&gt;

[features/worldview/entity/dialogue/entity-dialog.tsx:34](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L34>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

Parent callback that closes the dialog without itself changing Entity data.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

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

<a id="s-66c46cd49ff44320"></a>

## EntityDialog.openDialog

[features/worldview/entity/dialogue/entity-dialog.tsx:70](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L70>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- setEntityKey — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:73](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L73>)
- crypto.randomUUID — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:73](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L73>)
- dialog.showModal — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:74](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L74>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ea3373ba231fee1a"></a>

## EntityDialog.openDialog.closeDialog

[features/worldview/entity/dialogue/entity-dialog.tsx:75](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L75>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityDialog.openDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-66c46cd49ff44320>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- dialog.close — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:77](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L77>)
- previous.focus — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:79](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L79>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-717d1b872317b4af"></a>

## EntityDialog.closeDialog

[features/worldview/entity/dialogue/entity-dialog.tsx:84](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L84>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Button action shared by Cancel and native dialog cancellation.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [EntityDialog.handleSubmit](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-50c9c8b72a503137>) — [features/worldview/entity/dialogue/entity-dialog.tsx:113](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L113>)
- [EntityDialog.handleDialogCancel](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-82435e292a467110>) — [features/worldview/entity/dialogue/entity-dialog.tsx:125](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L125>)

Unresolved / external call sites: 1.

- onClose — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:85](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L85>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-50c9c8b72a503137"></a>

## EntityDialog.handleSubmit

[features/worldview/entity/dialogue/entity-dialog.tsx:89](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L89>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Submit action for Create Entity / Save Changes; passes the validated draft to the parent.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | FormEvent&lt;HTMLFormElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [normalizeEntityColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-4b8bebb5398a89c2>) — [features/worldview/entity/dialogue/entity-dialog.tsx:102](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L102>)
- [parseEntityTags](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-bf31ed887afc093a>) — [features/worldview/entity/dialogue/entity-dialog.tsx:111](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L111>)
- [EntityDialog.closeDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-717d1b872317b4af>) — [features/worldview/entity/dialogue/entity-dialog.tsx:113](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L113>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 13.

- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:90](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L90>)
- FormData — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:93](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L93>)
- String(data.get("name") ?? "").trim — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:94](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L94>)
- String — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:94](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L94>)
- data.get — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:94](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L94>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:96](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L96>)
- String — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:102](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L102>)
- data.get — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:102](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L102>)
- 5 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-82435e292a467110"></a>

## EntityDialog.handleDialogCancel

[features/worldview/entity/dialogue/entity-dialog.tsx:123](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L123>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Handles native dialog cancellation so the parent owns closing it.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | SyntheticEvent&lt;HTMLDialogElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [EntityDialog.closeDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-717d1b872317b4af>) — [features/worldview/entity/dialogue/entity-dialog.tsx:125](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L125>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:124](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L124>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1c9326e5eff9385d"></a>

## EntityDialog.clearError

[features/worldview/entity/dialogue/entity-dialog.tsx:129](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L129>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Clears a displayed validation error when the user edits the form.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:130](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L130>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e11e6e6c968d92d8"></a>

## EntityDialog.handleGenerateTags

[features/worldview/entity/dialogue/entity-dialog.tsx:134](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L134>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Generate tags button: updates the editable Tags field from form values and assigned filenames.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | MouseEvent&lt;HTMLButtonElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

- [parseEntityTags](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-bf31ed887afc093a>) — [features/worldview/entity/dialogue/entity-dialog.tsx:136](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L136>)
- [suggestEntityTags](<atlas-symbol-file-features--worldview--entity--entities.ts.md#s-4d619229289e4a9f>) — [features/worldview/entity/dialogue/entity-dialog.tsx:137](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L137>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- FormData — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:135](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L135>)
- String — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:138](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L138>)
- data.get — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:138](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L138>)
- String — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:139](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L139>)
- data.get — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:139](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L139>)
- entity?.sources?.map — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:140](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L140>)
- setTags — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:147](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L147>)
- next.join — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:147](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L147>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d8f109ba7e30bc89"></a>

## EntityDialog.handleGenerateTags.&lt;anonymous@141:81&gt;

[features/worldview/entity/dialogue/entity-dialog.tsx:141](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L141>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

Uses assigned filename metadata without loading source contents.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog.handleGenerateTags](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-e11e6e6c968d92d8>).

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

<a id="s-f8ba637803828b7d"></a>

## EntityDialog.handleTagsChange

[features/worldview/entity/dialogue/entity-dialog.tsx:157](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L157>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Tags input: stores manual edits and clears the previous suggestion status.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setTags — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:158](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L158>)
- setGenerationStatus — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:159](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L159>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3bd5379beedaba20"></a>

## EntityDialog.handleIconUpload

[features/worldview/entity/dialogue/entity-dialog.tsx:163](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L163>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Upload icon input: decodes locally and ignores results from stale or canceled reads.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | ChangeEvent&lt;HTMLInputElement&gt; | annotation | required |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [readChipIcon](<atlas-symbol-file-features--worldview--entity--dialogue--chip-icon.ts.md#s-fddeabb3b34d4ed4>) — [features/worldview/entity/dialogue/entity-dialog.tsx:173](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L173>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- setReadingImage — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:170](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L170>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:171](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L171>)
- setIconImage — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:174](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L174>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:177](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L177>)
- setReadingImage — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:181](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L181>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bfc86c376d76199f"></a>

## EntityDialog.handleRemoveIcon

[features/worldview/entity/dialogue/entity-dialog.tsx:186](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L186>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Remove image button: clears preview and input so the same file can be selected again.

Purpose evidence: jsdoc.

Lexical owner: [EntityDialog](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-aa8474ad9344df5e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setReadingImage — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:188](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L188>)
- setIconImage — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/entity-dialog.tsx:189](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L189>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
