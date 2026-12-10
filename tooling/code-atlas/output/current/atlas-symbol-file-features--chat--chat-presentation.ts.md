# features/chat/chat-presentation.ts: symbols

[Atlas](<atlas-index.md>) / [Conversation presentation](<atlas-module-portal-chat.md>) / [features/chat/chat-presentation.ts:1](<../../../../features/chat/chat-presentation.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/chat/chat-presentation.ts](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-60dc794827d13c91>) (Module)
- [bannerStyle](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-2b77ce68d12bd519>) (FunctionDeclaration)
- [chatReadingSize](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-d1401d6d0629913e>) (FunctionDeclaration)
- [wallpaperStyle](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-f651f5a4d6934160>) (FunctionDeclaration)

<a id="s-60dc794827d13c91"></a>

## features/chat/chat-presentation.ts

[features/chat/chat-presentation.ts:1](<../../../../features/chat/chat-presentation.ts#L1>) · Module · production · [Conversation presentation](<atlas-module-portal-chat.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2b77ce68d12bd519"></a>

## bannerStyle

[features/chat/chat-presentation.ts:3](<../../../../features/chat/chat-presentation.ts#L3>) · FunctionDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: bannerStyle ([features/chat/chat-presentation.ts:1](<../../../../features/chat/chat-presentation.ts#L1>)).

Lexical owner: [features/chat/chat-presentation.ts](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-60dc794827d13c91>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| url | string &#124; null | annotation | optional |

Returns: CSSProperties &#124; undefined (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [AgentContact](<atlas-symbol-file-features--agents--agent-contacts.tsx.md#s-16068e8068d745fb>) — [features/agents/agent-contacts.tsx:66](<../../../../features/agents/agent-contacts.tsx#L66>)
- [ChatPanel](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-35bf3892eae2ee75>) — [features/chat/chat-panel.tsx:531](<../../../../features/chat/chat-panel.tsx#L531>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d1401d6d0629913e"></a>

## chatReadingSize

[features/chat/chat-presentation.ts:16](<../../../../features/chat/chat-presentation.ts#L16>) · FunctionDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: chatReadingSize ([features/chat/chat-presentation.ts:1](<../../../../features/chat/chat-presentation.ts#L1>)).

Lexical owner: [features/chat/chat-presentation.ts](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-60dc794827d13c91>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| size | number | compiler-inferred | optional, default present |

Returns: number (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [AgentConstruction.&lt;anonymous@478:39&gt;](<atlas-symbol-file-features--agents--agent-construction.tsx.md#s-5dafc80a03e05c8c>) — [features/agents/agent-construction.tsx:480](<../../../../features/agents/agent-construction.tsx#L480>)
- [wallpaperStyle](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-f651f5a4d6934160>) — [features/chat/chat-presentation.ts:21](<../../../../features/chat/chat-presentation.ts#L21>)

Unresolved / external call sites: 1.

- Math.max — external-or-dynamic-dispatch; [features/chat/chat-presentation.ts:17](<../../../../features/chat/chat-presentation.ts#L17>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f651f5a4d6934160"></a>

## wallpaperStyle

[features/chat/chat-presentation.ts:19](<../../../../features/chat/chat-presentation.ts#L19>) · FunctionDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: wallpaperStyle ([features/chat/chat-presentation.ts:1](<../../../../features/chat/chat-presentation.ts#L1>)).

Lexical owner: [features/chat/chat-presentation.ts](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-60dc794827d13c91>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| appearance | AgentAppearance | annotation | optional |

Returns: CSSProperties (annotation). Implementation present.

**Calls (statically resolved):**

- [chatReadingSize](<atlas-symbol-file-features--chat--chat-presentation.ts.md#s-d1401d6d0629913e>) — [features/chat/chat-presentation.ts:21](<../../../../features/chat/chat-presentation.ts#L21>)

**Called by (statically resolved):**

- [AgentConstruction](<atlas-symbol-file-features--agents--agent-construction.tsx.md#s-91b661086b6e04b7>) — [features/agents/agent-construction.tsx:490](<../../../../features/agents/agent-construction.tsx#L490>)
- [ChatPanel](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-35bf3892eae2ee75>) — [features/chat/chat-panel.tsx:555](<../../../../features/chat/chat-panel.tsx#L555>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
