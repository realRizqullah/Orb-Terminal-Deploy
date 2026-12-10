# features/chat/panel-geometry.ts: symbols

[Atlas](<atlas-index.md>) / [Conversation presentation](<atlas-module-portal-chat.md>) / [features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/chat/panel-geometry.ts](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-ce08fd5262246ad4>) (Module)
- [PanelGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-f648e0795a6a7f4a>) (TypeAliasDeclaration)
- [ResizeDirection](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-ad459a37377747d8>) (TypeAliasDeclaration)
- [clampGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-5a5a3109a00ef650>) (FunctionDeclaration)
- [defaultFloatingChatGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-79f95f5f7edab50e>) (FunctionDeclaration)
- [resizeGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-b6ba271c6aecd584>) (FunctionDeclaration)

<a id="s-ce08fd5262246ad4"></a>

## features/chat/panel-geometry.ts

[features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>) · Module · production · [Conversation presentation](<atlas-module-portal-chat.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/chat/panel-geometry.test.cjs:3](<../../../../features/chat/panel-geometry.test.cjs#L3>) — file-import-only; coverage not established.
- [features/chat/panel-geometry.test.cjs:39](<../../../../features/chat/panel-geometry.test.cjs#L39>) — file-import-only; coverage not established.

<a id="s-f648e0795a6a7f4a"></a>

## PanelGeometry

[features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>) · TypeAliasDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: PanelGeometry ([features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>)).

Lexical owner: [features/chat/panel-geometry.ts](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-ce08fd5262246ad4>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/chat/panel-geometry.test.cjs:3](<../../../../features/chat/panel-geometry.test.cjs#L3>) — file-import-only; coverage not established.
- [features/chat/panel-geometry.test.cjs:39](<../../../../features/chat/panel-geometry.test.cjs#L39>) — file-import-only; coverage not established.

<a id="s-ad459a37377747d8"></a>

## ResizeDirection

[features/chat/panel-geometry.ts:7](<../../../../features/chat/panel-geometry.ts#L7>) · TypeAliasDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ResizeDirection ([features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>)).

Lexical owner: [features/chat/panel-geometry.ts](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-ce08fd5262246ad4>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/chat/panel-geometry.test.cjs:3](<../../../../features/chat/panel-geometry.test.cjs#L3>) — file-import-only; coverage not established.
- [features/chat/panel-geometry.test.cjs:39](<../../../../features/chat/panel-geometry.test.cjs#L39>) — file-import-only; coverage not established.

<a id="s-5a5a3109a00ef650"></a>

## clampGeometry

[features/chat/panel-geometry.ts:8](<../../../../features/chat/panel-geometry.ts#L8>) · FunctionDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: clampGeometry ([features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>)).

Lexical owner: [features/chat/panel-geometry.ts](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-ce08fd5262246ad4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| g | PanelGeometry | annotation | required |
| width | number | annotation | required |
| height | number | annotation | required |

Returns: PanelGeometry (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ChatPanel.&lt;anonymous@261:13&gt;](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-346a28e2af98477c>) — [features/chat/chat-panel.tsx:274](<../../../../features/chat/chat-panel.tsx#L274>)
- [ChatPanel.&lt;anonymous@261:13&gt;.&lt;anonymous@284:41&gt;](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-e94c9be7557923cb>) — [features/chat/chat-panel.tsx:289](<../../../../features/chat/chat-panel.tsx#L289>)
- [ChatPanel.&lt;anonymous@454:22&gt;](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-7102717a39a913cb>) — [features/chat/chat-panel.tsx:459](<../../../../features/chat/chat-panel.tsx#L459>)
- [&lt;anonymous@32:73&gt;](<atlas-symbol-file-features--chat--panel-geometry.test.cjs.md#s-2d475c1756b1ccd7>) — [features/chat/panel-geometry.test.cjs:34](<../../../../features/chat/panel-geometry.test.cjs#L34>)
- [defaultFloatingChatGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-79f95f5f7edab50e>) — [features/chat/panel-geometry.ts:26](<../../../../features/chat/panel-geometry.ts#L26>)
- [resizeGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-b6ba271c6aecd584>) — [features/chat/panel-geometry.ts:65](<../../../../features/chat/panel-geometry.ts#L65>)
- [BackendIdentityWindow.containWindow](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-6400423c79ab5a39>) — [features/worldview/entity/interface/identity-window.tsx:111](<../../../../features/worldview/entity/interface/identity-window.tsx#L111>)
- [BackendIdentityWindow.containWindow.&lt;anonymous@117:41&gt;.&lt;anonymous@118:19&gt;](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-76e621bca008b2ea>) — [features/worldview/entity/interface/identity-window.tsx:119](<../../../../features/worldview/entity/interface/identity-window.tsx#L119>)
- [BackendIdentityWindow.move](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-abca23fafd3cb53f>) — [features/worldview/entity/interface/identity-window.tsx:314](<../../../../features/worldview/entity/interface/identity-window.tsx#L314>)
- [BackendIdentityWindow.positionByKey.&lt;anonymous@348:17&gt;](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-9d0d7aac56ae362d>) — [features/worldview/entity/interface/identity-window.tsx:350](<../../../../features/worldview/entity/interface/identity-window.tsx#L350>)
- [BackendIdentityWindow.positionByKey.&lt;anonymous@348:17&gt;](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-9d0d7aac56ae362d>) — [features/worldview/entity/interface/identity-window.tsx:368](<../../../../features/worldview/entity/interface/identity-window.tsx#L368>)

Unresolved / external call sites: 10.

- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:13](<../../../../features/chat/panel-geometry.ts#L13>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:13](<../../../../features/chat/panel-geometry.ts#L13>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:13](<../../../../features/chat/panel-geometry.ts#L13>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:14](<../../../../features/chat/panel-geometry.ts#L14>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:14](<../../../../features/chat/panel-geometry.ts#L14>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:14](<../../../../features/chat/panel-geometry.ts#L14>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:16](<../../../../features/chat/panel-geometry.ts#L16>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:16](<../../../../features/chat/panel-geometry.ts#L16>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/chat/panel-geometry.test.cjs:34](<../../../../features/chat/panel-geometry.test.cjs#L34>) — static-call-site; coverage not established.
- [features/chat/panel-geometry.test.cjs:3](<../../../../features/chat/panel-geometry.test.cjs#L3>) — file-import-only; coverage not established.
- [features/chat/panel-geometry.test.cjs:39](<../../../../features/chat/panel-geometry.test.cjs#L39>) — file-import-only; coverage not established.

<a id="s-79f95f5f7edab50e"></a>

## defaultFloatingChatGeometry

[features/chat/panel-geometry.ts:22](<../../../../features/chat/panel-geometry.ts#L22>) · FunctionDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: defaultFloatingChatGeometry ([features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>)).

Lexical owner: [features/chat/panel-geometry.ts](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-ce08fd5262246ad4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| width | number | annotation | required |
| height | number | annotation | required |

Returns: PanelGeometry (annotation). Implementation present.

**Calls (statically resolved):**

- [clampGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-5a5a3109a00ef650>) — [features/chat/panel-geometry.ts:26](<../../../../features/chat/panel-geometry.ts#L26>)

**Called by (statically resolved):**

- [ChatPanel.resetGeometry](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-be6fdaccd77dc264>) — [features/chat/chat-panel.tsx:254](<../../../../features/chat/chat-panel.tsx#L254>)
- [ChatPanel.&lt;anonymous@261:13&gt;](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-346a28e2af98477c>) — [features/chat/chat-panel.tsx:277](<../../../../features/chat/chat-panel.tsx#L277>)
- [&lt;anonymous@40:80&gt;](<atlas-symbol-file-features--chat--panel-geometry.test.cjs.md#s-59d307ca215603d1>) — [features/chat/panel-geometry.test.cjs:47](<../../../../features/chat/panel-geometry.test.cjs#L47>)
- [&lt;anonymous@40:80&gt;](<atlas-symbol-file-features--chat--panel-geometry.test.cjs.md#s-59d307ca215603d1>) — [features/chat/panel-geometry.test.cjs:57](<../../../../features/chat/panel-geometry.test.cjs#L57>)

Unresolved / external call sites: 5.

- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:31](<../../../../features/chat/panel-geometry.ts#L31>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:31](<../../../../features/chat/panel-geometry.ts#L31>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:38](<../../../../features/chat/panel-geometry.ts#L38>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:38](<../../../../features/chat/panel-geometry.ts#L38>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:39](<../../../../features/chat/panel-geometry.ts#L39>)

**Related tests / acceptance harnesses:**

- [features/chat/panel-geometry.test.cjs:47](<../../../../features/chat/panel-geometry.test.cjs#L47>) — static-call-site; coverage not established.
- [features/chat/panel-geometry.test.cjs:57](<../../../../features/chat/panel-geometry.test.cjs#L57>) — static-call-site; coverage not established.
- [features/chat/panel-geometry.test.cjs:3](<../../../../features/chat/panel-geometry.test.cjs#L3>) — file-import-only; coverage not established.
- [features/chat/panel-geometry.test.cjs:39](<../../../../features/chat/panel-geometry.test.cjs#L39>) — file-import-only; coverage not established.

<a id="s-b6ba271c6aecd584"></a>

## resizeGeometry

[features/chat/panel-geometry.ts:43](<../../../../features/chat/panel-geometry.ts#L43>) · FunctionDeclaration · production · [Conversation presentation](<atlas-module-portal-chat.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: resizeGeometry ([features/chat/panel-geometry.ts:1](<../../../../features/chat/panel-geometry.ts#L1>)).

Lexical owner: [features/chat/panel-geometry.ts](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-ce08fd5262246ad4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| g | PanelGeometry | annotation | required |
| direction | ResizeDirection | annotation | required |
| dx | number | annotation | required |
| dy | number | annotation | required |
| width | number | annotation | required |
| height | number | annotation | required |

Returns: PanelGeometry (annotation). Implementation present.

**Calls (statically resolved):**

- [clampGeometry](<atlas-symbol-file-features--chat--panel-geometry.ts.md#s-5a5a3109a00ef650>) — [features/chat/panel-geometry.ts:65](<../../../../features/chat/panel-geometry.ts#L65>)

**Called by (statically resolved):**

- [ChatPanel.resize](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-541f19e8bcec7f42>) — [features/chat/chat-panel.tsx:234](<../../../../features/chat/chat-panel.tsx#L234>)
- [ChatPanel.&lt;anonymous@799:11&gt;.&lt;anonymous@818:26&gt;](<atlas-symbol-file-features--chat--chat-panel.tsx.md#s-91ce0a7def4b2fdf>) — [features/chat/chat-panel.tsx:836](<../../../../features/chat/chat-panel.tsx#L836>)
- [&lt;anonymous@7:5&gt;](<atlas-symbol-file-features--chat--panel-geometry.test.cjs.md#s-f8e9d751721fb4f5>) — [features/chat/panel-geometry.test.cjs:9](<../../../../features/chat/panel-geometry.test.cjs#L9>)
- [&lt;anonymous@7:5&gt;](<atlas-symbol-file-features--chat--panel-geometry.test.cjs.md#s-f8e9d751721fb4f5>) — [features/chat/panel-geometry.test.cjs:15](<../../../../features/chat/panel-geometry.test.cjs#L15>)
- [BackendIdentityWindow.move](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-abca23fafd3cb53f>) — [features/worldview/entity/interface/identity-window.tsx:306](<../../../../features/worldview/entity/interface/identity-window.tsx#L306>)
- [BackendIdentityWindow.positionByKey.&lt;anonymous@348:17&gt;](<atlas-symbol-file-features--worldview--entity--interface--identity-window.tsx.md#s-9d0d7aac56ae362d>) — [features/worldview/entity/interface/identity-window.tsx:360](<../../../../features/worldview/entity/interface/identity-window.tsx#L360>)

Unresolved / external call sites: 14.

- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:55](<../../../../features/chat/panel-geometry.ts#L55>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:56](<../../../../features/chat/panel-geometry.ts#L56>)
- direction.includes — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:57](<../../../../features/chat/panel-geometry.ts#L57>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:58](<../../../../features/chat/panel-geometry.ts#L58>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:58](<../../../../features/chat/panel-geometry.ts#L58>)
- direction.includes — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:59](<../../../../features/chat/panel-geometry.ts#L59>)
- Math.min — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:60](<../../../../features/chat/panel-geometry.ts#L60>)
- Math.max — external-or-dynamic-dispatch; [features/chat/panel-geometry.ts:60](<../../../../features/chat/panel-geometry.ts#L60>)
- 6 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/chat/panel-geometry.test.cjs:9](<../../../../features/chat/panel-geometry.test.cjs#L9>) — static-call-site; coverage not established.
- [features/chat/panel-geometry.test.cjs:15](<../../../../features/chat/panel-geometry.test.cjs#L15>) — static-call-site; coverage not established.
- [features/chat/panel-geometry.test.cjs:3](<../../../../features/chat/panel-geometry.test.cjs#L3>) — file-import-only; coverage not established.
- [features/chat/panel-geometry.test.cjs:39](<../../../../features/chat/panel-geometry.test.cjs#L39>) — file-import-only; coverage not established.
