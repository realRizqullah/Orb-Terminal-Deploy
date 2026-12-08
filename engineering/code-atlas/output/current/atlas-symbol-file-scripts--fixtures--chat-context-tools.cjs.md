# scripts/fixtures/chat-context-tools.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/fixtures/chat-context-tools.cjs:1](<../../../../scripts/fixtures/chat-context-tools.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/fixtures/chat-context-tools.cjs](<atlas-symbol-file-scripts--fixtures--chat-context-tools.cjs.md#s-f2308f094f67bbd1>) (Module)
- [openContextTools](<atlas-symbol-file-scripts--fixtures--chat-context-tools.cjs.md#s-e7640695526089a7>) (FunctionDeclaration)

<a id="s-f2308f094f67bbd1"></a>

## scripts/fixtures/chat-context-tools.cjs

[scripts/fixtures/chat-context-tools.cjs:1](<../../../../scripts/fixtures/chat-context-tools.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e7640695526089a7"></a>

## openContextTools

[scripts/fixtures/chat-context-tools.cjs:2](<../../../../scripts/fixtures/chat-context-tools.cjs#L2>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: openContextTools ([scripts/fixtures/chat-context-tools.cjs:1](<../../../../scripts/fixtures/chat-context-tools.cjs#L1>)).

Lexical owner: [scripts/fixtures/chat-context-tools.cjs](<atlas-symbol-file-scripts--fixtures--chat-context-tools.cjs.md#s-f2308f094f67bbd1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| page | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- page.locator(".chat-panel .chat-context-tools").first — external-or-dynamic-dispatch; [scripts/fixtures/chat-context-tools.cjs:3](<../../../../scripts/fixtures/chat-context-tools.cjs#L3>)
- page.locator — external-or-dynamic-dispatch; [scripts/fixtures/chat-context-tools.cjs:3](<../../../../scripts/fixtures/chat-context-tools.cjs#L3>)
- details.getAttribute — external-or-dynamic-dispatch; [scripts/fixtures/chat-context-tools.cjs:4](<../../../../scripts/fixtures/chat-context-tools.cjs#L4>)
- details.locator("summary").click — external-or-dynamic-dispatch; [scripts/fixtures/chat-context-tools.cjs:5](<../../../../scripts/fixtures/chat-context-tools.cjs#L5>)
- details.locator — external-or-dynamic-dispatch; [scripts/fixtures/chat-context-tools.cjs:5](<../../../../scripts/fixtures/chat-context-tools.cjs#L5>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
