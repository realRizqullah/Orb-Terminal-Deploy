# features/chat/conversation-history.tsx: symbols

[Atlas](<atlas-index.md>) / [Conversation presentation](<atlas-module-portal-chat.md>) / [features/chat/conversation-history.tsx:1](<../../../../features/chat/conversation-history.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/chat/conversation-history.tsx](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-cf5589fb4953d43a>) (Module)
- [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>) (FunctionDeclaration)
- [ConversationHistory.&lt;anonymous@12:14&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-655c57f71cd7818e>) (FunctionType)
- [ConversationHistory.&lt;anonymous@17:5&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-0b0a3a149107b9fd>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@27:13&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-f1e62c64a22bc9ed>) (ArrowFunction)
- [ConversationHistory.startRename](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-9b25b23a4f473016>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@49:22&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-f1d7b2d425675ea2>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@65:52&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-ae9ef1ea088c1dcf>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@73:21&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-e9b6867f56c6a047>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@85:25&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-6dee45eb1bf3cba0>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@86:26&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-ad5c1c2c590afef4>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@95:42&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-1f4f664fd2feca9f>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@106:23&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-c9ca9bc14d5e72d0>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@112:24&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-f9f874b6688940b1>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@126:21&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-18c9fda6ea10065a>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@127:18&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-8bc5ed9ecae56e1b>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@127:18&gt;.&lt;anonymous@142:28&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-6df0f4c591b249e6>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@127:18&gt;.&lt;anonymous@156:28&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-40c9b8f4eae747ce>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@127:18&gt;.&lt;anonymous@163:28&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-4ba40fd19f36fc3c>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@183:19&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-c586f44d12599960>) (ArrowFunction)
- [ConversationHistory.&lt;anonymous@195:22&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-e35b9a39e362d397>) (ArrowFunction)

<a id="s-cf5589fb4953d43a"></a>

## features/chat/conversation-history.tsx

[features/chat/conversation-history.tsx:1](<../../../../features/chat/conversation-history.tsx#L1>) · Module · production · [Conversation presentation](<atlas-module-portal-chat.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-529600d3aeea79a9"></a>

## ConversationHistory

[features/chat/conversation-history.tsx:6](<../../../../features/chat/conversation-history.tsx#L6>) · FunctionDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ConversationHistory ([features/chat/conversation-history.tsx:1](<../../../../features/chat/conversation-history.tsx#L1>)).

Lexical owner: [features/chat/conversation-history.tsx](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-cf5589fb4953d43a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   chat,   onCompose,   workspace = false, } | { chat: ChatController; onCompose: () =&gt; void; workspace?: boolean; } | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [useConfirmation](<atlas-symbol-file-features--dialogs--use-confirmation.tsx.md#s-68cb241f4bfc872f>) — [features/chat/conversation-history.tsx:26](<../../../../features/chat/conversation-history.tsx#L26>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 12.

- chat.conversations.filter — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:16](<../../../../features/chat/conversation-history.tsx#L16>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:19](<../../../../features/chat/conversation-history.tsx#L19>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:20](<../../../../features/chat/conversation-history.tsx#L20>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:21](<../../../../features/chat/conversation-history.tsx#L21>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:22](<../../../../features/chat/conversation-history.tsx#L22>)
- useState — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:23](<../../../../features/chat/conversation-history.tsx#L23>)
- useRef — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:24](<../../../../features/chat/conversation-history.tsx#L24>)
- useRef — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:25](<../../../../features/chat/conversation-history.tsx#L25>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-655c57f71cd7818e"></a>

## ConversationHistory.&lt;anonymous@12:14&gt;

[features/chat/conversation-history.tsx:12](<../../../../features/chat/conversation-history.tsx#L12>) · FunctionType · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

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

<a id="s-0b0a3a149107b9fd"></a>

## ConversationHistory.&lt;anonymous@17:5&gt;

[features/chat/conversation-history.tsx:17](<../../../../features/chat/conversation-history.tsx#L17>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| c | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f1e62c64a22bc9ed"></a>

## ConversationHistory.&lt;anonymous@27:13&gt;

[features/chat/conversation-history.tsx:27](<../../../../features/chat/conversation-history.tsx#L27>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- crypto.randomUUID — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:29](<../../../../features/chat/conversation-history.tsx#L29>)
- dialog.current?.showModal — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:30](<../../../../features/chat/conversation-history.tsx#L30>)
- dialog.current?.close — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:32](<../../../../features/chat/conversation-history.tsx#L32>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9b25b23a4f473016"></a>

## ConversationHistory.startRename

[features/chat/conversation-history.tsx:35](<../../../../features/chat/conversation-history.tsx#L35>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | string | annotation | required |
| value | string | annotation | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ConversationHistory.&lt;anonymous@49:22&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-f1d7b2d425675ea2>) — [features/chat/conversation-history.tsx:50](<../../../../features/chat/conversation-history.tsx#L50>)
- [ConversationHistory.&lt;anonymous@127:18&gt;.&lt;anonymous@156:28&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-40c9b8f4eae747ce>) — [features/chat/conversation-history.tsx:156](<../../../../features/chat/conversation-history.tsx#L156>)

Unresolved / external call sites: 3.

- setEditId — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:36](<../../../../features/chat/conversation-history.tsx#L36>)
- setName — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:37](<../../../../features/chat/conversation-history.tsx#L37>)
- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:38](<../../../../features/chat/conversation-history.tsx#L38>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f1d7b2d425675ea2"></a>

## ConversationHistory.&lt;anonymous@49:22&gt;

[features/chat/conversation-history.tsx:49](<../../../../features/chat/conversation-history.tsx#L49>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ConversationHistory.startRename](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-9b25b23a4f473016>) — [features/chat/conversation-history.tsx:50](<../../../../features/chat/conversation-history.tsx#L50>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ae9ef1ea088c1dcf"></a>

## ConversationHistory.&lt;anonymous@65:52&gt;

[features/chat/conversation-history.tsx:65](<../../../../features/chat/conversation-history.tsx#L65>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setHistory — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:65](<../../../../features/chat/conversation-history.tsx#L65>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e9b6867f56c6a047"></a>

## ConversationHistory.&lt;anonymous@73:21&gt;

[features/chat/conversation-history.tsx:73](<../../../../features/chat/conversation-history.tsx#L73>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- e.preventDefault — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:74](<../../../../features/chat/conversation-history.tsx#L74>)
- chat.rename — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:75](<../../../../features/chat/conversation-history.tsx#L75>)
- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:76](<../../../../features/chat/conversation-history.tsx#L76>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6dee45eb1bf3cba0"></a>

## ConversationHistory.&lt;anonymous@85:25&gt;

[features/chat/conversation-history.tsx:85](<../../../../features/chat/conversation-history.tsx#L85>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setName — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:85](<../../../../features/chat/conversation-history.tsx#L85>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ad5c1c2c590afef4"></a>

## ConversationHistory.&lt;anonymous@86:26&gt;

[features/chat/conversation-history.tsx:86](<../../../../features/chat/conversation-history.tsx#L86>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- e.preventDefault — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:88](<../../../../features/chat/conversation-history.tsx#L88>)
- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:89](<../../../../features/chat/conversation-history.tsx#L89>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1f4f664fd2feca9f"></a>

## ConversationHistory.&lt;anonymous@95:42&gt;

[features/chat/conversation-history.tsx:95](<../../../../features/chat/conversation-history.tsx#L95>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setEdit — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:95](<../../../../features/chat/conversation-history.tsx#L95>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c9ca9bc14d5e72d0"></a>

## ConversationHistory.&lt;anonymous@106:23&gt;

[features/chat/conversation-history.tsx:106](<../../../../features/chat/conversation-history.tsx#L106>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setQuery — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:106](<../../../../features/chat/conversation-history.tsx#L106>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f9f874b6688940b1"></a>

## ConversationHistory.&lt;anonymous@112:24&gt;

[features/chat/conversation-history.tsx:112](<../../../../features/chat/conversation-history.tsx#L112>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- confirm — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:114](<../../../../features/chat/conversation-history.tsx#L114>)
- chat.remove — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:119](<../../../../features/chat/conversation-history.tsx#L119>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-18c9fda6ea10065a"></a>

## ConversationHistory.&lt;anonymous@126:21&gt;

[features/chat/conversation-history.tsx:126](<../../../../features/chat/conversation-history.tsx#L126>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| c | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- c.title.toLowerCase().includes — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:126](<../../../../features/chat/conversation-history.tsx#L126>)
- c.title.toLowerCase — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:126](<../../../../features/chat/conversation-history.tsx#L126>)
- query.toLowerCase — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:126](<../../../../features/chat/conversation-history.tsx#L126>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8bc5ed9ecae56e1b"></a>

## ConversationHistory.&lt;anonymous@127:18&gt;

[features/chat/conversation-history.tsx:127](<../../../../features/chat/conversation-history.tsx#L127>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| c | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- new Date(c.updatedAt).toLocaleString — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:150](<../../../../features/chat/conversation-history.tsx#L150>)
- Date — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:150](<../../../../features/chat/conversation-history.tsx#L150>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6df0f4c591b249e6"></a>

## ConversationHistory.&lt;anonymous@127:18&gt;.&lt;anonymous@142:28&gt;

[features/chat/conversation-history.tsx:142](<../../../../features/chat/conversation-history.tsx#L142>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory.&lt;anonymous@127:18&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-8bc5ed9ecae56e1b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- chat.selectChat — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:143](<../../../../features/chat/conversation-history.tsx#L143>)
- setHistory — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:144](<../../../../features/chat/conversation-history.tsx#L144>)
- onCompose — declaration-without-runtime-body; [features/chat/conversation-history.tsx:145](<../../../../features/chat/conversation-history.tsx#L145>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-40c9b8f4eae747ce"></a>

## ConversationHistory.&lt;anonymous@127:18&gt;.&lt;anonymous@156:28&gt;

[features/chat/conversation-history.tsx:156](<../../../../features/chat/conversation-history.tsx#L156>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory.&lt;anonymous@127:18&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-8bc5ed9ecae56e1b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ConversationHistory.startRename](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-9b25b23a4f473016>) — [features/chat/conversation-history.tsx:156](<../../../../features/chat/conversation-history.tsx#L156>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4ba40fd19f36fc3c"></a>

## ConversationHistory.&lt;anonymous@127:18&gt;.&lt;anonymous@163:28&gt;

[features/chat/conversation-history.tsx:163](<../../../../features/chat/conversation-history.tsx#L163>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory.&lt;anonymous@127:18&gt;](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-8bc5ed9ecae56e1b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- confirm — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:165](<../../../../features/chat/conversation-history.tsx#L165>)
- chat.remove — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:170](<../../../../features/chat/conversation-history.tsx#L170>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c586f44d12599960"></a>

## ConversationHistory.&lt;anonymous@183:19&gt;

[features/chat/conversation-history.tsx:183](<../../../../features/chat/conversation-history.tsx#L183>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| e | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- e.preventDefault — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:184](<../../../../features/chat/conversation-history.tsx#L184>)
- chat.cancelCreation — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:185](<../../../../features/chat/conversation-history.tsx#L185>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e35b9a39e362d397"></a>

## ConversationHistory.&lt;anonymous@195:22&gt;

[features/chat/conversation-history.tsx:195](<../../../../features/chat/conversation-history.tsx#L195>) · ArrowFunction · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ConversationHistory](<atlas-symbol-file-features--chat--conversation-history.tsx.md#s-529600d3aeea79a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- chat.createChat(creationId.current).then — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:196](<../../../../features/chat/conversation-history.tsx#L196>)
- chat.createChat — external-or-dynamic-dispatch; [features/chat/conversation-history.tsx:196](<../../../../features/chat/conversation-history.tsx#L196>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
