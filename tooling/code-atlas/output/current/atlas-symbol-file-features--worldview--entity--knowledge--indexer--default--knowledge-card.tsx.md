# features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-0bbd3ec53dc97924>) (Module)
- [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>) (FunctionDeclaration)
- [KnowledgeCard.&lt;anonymous@25:11&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-be01a691c1dc2a07>) (FunctionType)
- [KnowledgeCard.focusCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-2e0c50f54d332cc0>) (FunctionExpression)
- [KnowledgeCard.fitWindow](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-1bb9142012c39a0f>) (FunctionExpression)
- [KnowledgeCard.fitWindow.containWindow](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-23dd06787b3b2534>) (FunctionExpression)
- [KnowledgeCard.fitWindow.containWindow.&lt;anonymous@50:19&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-bacf4755a524e97e>) (ArrowFunction)
- [KnowledgeCard.fitWindow.&lt;anonymous@63:12&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-8ec6ff27b967e062>) (ArrowFunction)
- [KnowledgeCard.startWindowDrag](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-d334a9577c2d8f4f>) (FunctionDeclaration)
- [KnowledgeCard.moveWindow](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-6b49d3bd3b2ec1c8>) (FunctionDeclaration)
- [KnowledgeCard.stopWindowDrag](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-e2444c6445902adb>) (FunctionDeclaration)
- [KnowledgeCard.moveWindowByKey](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-9b51cc52a9780f6c>) (FunctionDeclaration)
- [KnowledgeCard.moveWindowByKey.&lt;anonymous@131:17&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-e2148e3ffec831c9>) (ArrowFunction)
- [KnowledgeCard.closeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-3e1259c632e0adec>) (FunctionDeclaration)
- [KnowledgeCard.&lt;anonymous@179:20&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-fb40220dfa5d86b7>) (ArrowFunction)

<a id="s-0bbd3ec53dc97924"></a>

## features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-48c64672b356224b"></a>

## KnowledgeCard

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:16](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L16>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Hosts explicit index editing and source previews in a movable, entity-ID scoped floating window with an unsaved-draft close guard.

Purpose evidence: jsdoc.

Exported as: KnowledgeCard ([features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:1](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L1>)).

Lexical owner: [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-0bbd3ec53dc97924>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entity,   disabled,   vaultPath,   onBack, } | Readonly&lt;{ entity: WorldViewEntity; disabled: boolean; vaultPath: string &#124; null; onBack: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [useConfirmation](<atlas-symbol-file-features--dialogs--use-confirmation.tsx.md#s-68cb241f4bfc872f>) — [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:33](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L33>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:27](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L27>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:28](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L28>)
- useRef — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:29](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L29>)
- useRef — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:30](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L30>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:31](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L31>)
- useRef — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:32](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L32>)
- useEffect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:36](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L36>)
- useLayoutEffect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:41](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L41>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-be01a691c1dc2a07"></a>

## KnowledgeCard.&lt;anonymous@25:11&gt;

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:25](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L25>) · FunctionType · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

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

<a id="s-2e0c50f54d332cc0"></a>

## KnowledgeCard.focusCard

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:36](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L36>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- backRef.current?.focus — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:37](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L37>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1bb9142012c39a0f"></a>

## KnowledgeCard.fitWindow

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:41](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L41>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: () =&gt; any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- setPosition — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:48](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L48>)
- ResizeObserver — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:49](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L49>)
- observer.observe — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:61](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L61>)
- observer.observe — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:62](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L62>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-23dd06787b3b2534"></a>

## KnowledgeCard.fitWindow.containWindow

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:49](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L49>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard.fitWindow](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-1bb9142012c39a0f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setPosition — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:50](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L50>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bacf4755a524e97e"></a>

## KnowledgeCard.fitWindow.containWindow.&lt;anonymous@50:19&gt;

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:50](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L50>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard.fitWindow.containWindow](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-23dd06787b3b2534>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| previous | any | compiler-inferred | required |

Returns: { x: any; y: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:51](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L51>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:53](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L53>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:55](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L55>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:57](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L57>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8ec6ff27b967e062"></a>

## KnowledgeCard.fitWindow.&lt;anonymous@63:12&gt;

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:63](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L63>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard.fitWindow](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-1bb9142012c39a0f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- observer.disconnect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:63](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L63>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d334a9577c2d8f4f"></a>

## KnowledgeCard.startWindowDrag

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:67](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L67>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Starts a title-bar drag using viewport pixels while leaving close-button activation to the button.

Purpose evidence: jsdoc.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | PointerEvent&lt;HTMLElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- (event.target as Element).closest — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:71](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L71>)
- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:74](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L74>)
- event.currentTarget.focus — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:75](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L75>)
- windowRef.current!.getBoundingClientRect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:76](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L76>)
- event.currentTarget.setPointerCapture — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:82](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L82>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6b49d3bd3b2ec1c8"></a>

## KnowledgeCard.moveWindow

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:86](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L86>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Moves the floating window within its parent bounds using the captured pointer offset.

Purpose evidence: jsdoc.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | PointerEvent&lt;HTMLElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- parent.getBoundingClientRect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:90](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L90>)
- setPosition — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:91](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L91>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:92](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L92>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:94](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L94>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:99](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L99>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:101](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L101>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e2444c6445902adb"></a>

## KnowledgeCard.stopWindowDrag

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:110](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L110>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Releases title-bar capture at the end of a move or pointer cancellation.

Purpose evidence: jsdoc.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | PointerEvent&lt;HTMLElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- event.currentTarget.hasPointerCapture — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:112](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L112>)
- event.currentTarget.releasePointerCapture — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:113](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L113>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9b51cc52a9780f6c"></a>

## KnowledgeCard.moveWindowByKey

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:117](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L117>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Supports arrow-key window movement and Home centering from the focused title bar.

Purpose evidence: jsdoc.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | KeyboardEvent&lt;HTMLElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- event.preventDefault — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:126](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L126>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:129](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L129>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:130](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L130>)
- setPosition — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:131](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L131>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e2148e3ffec831c9"></a>

## KnowledgeCard.moveWindowByKey.&lt;anonymous@131:17&gt;

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:131](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L131>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard.moveWindowByKey](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-9b51cc52a9780f6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| previous | any | compiler-inferred | required |

Returns: { x: any; y: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:135](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L135>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:135](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L135>)
- Math.max — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:136](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L136>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:136](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L136>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3e1259c632e0adec"></a>

## KnowledgeCard.closeCard

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:142](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L142>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Confirms discarding unsaved declaration edits before closing the floating workspace.

Purpose evidence: jsdoc.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [KnowledgeCard.&lt;anonymous@179:20&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-fb40220dfa5d86b7>) — [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:179](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L179>)

Unresolved / external call sites: 2.

- confirm — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:145](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L145>)
- onBack — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:150](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L150>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fb40220dfa5d86b7"></a>

## KnowledgeCard.&lt;anonymous@179:20&gt;

[features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:179](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L179>) · ArrowFunction · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [KnowledgeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-48c64672b356224b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [KnowledgeCard.closeCard](<atlas-symbol-file-features--worldview--entity--knowledge--indexer--default--knowledge-card.tsx.md#s-3e1259c632e0adec>) — [features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx:179](<../../../../features/worldview/entity/knowledge/indexer/default/knowledge-card.tsx#L179>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
