# scripts/acceptance/electron-openrouter-live-main.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-openrouter-live-main.cjs:1](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-openrouter-live-main.cjs](<atlas-symbol-file-scripts--acceptance--electron-openrouter-live-main.cjs.md#s-23bff485a85792a9>) (Module)
- [&lt;anonymous@8:20&gt;](<atlas-symbol-file-scripts--acceptance--electron-openrouter-live-main.cjs.md#s-9dd98eeae8905eca>) (ArrowFunction)

<a id="s-23bff485a85792a9"></a>

## scripts/acceptance/electron-openrouter-live-main.cjs

[scripts/acceptance/electron-openrouter-live-main.cjs:1](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [scripts/acceptance/electron-openrouter-live-main.cjs:2](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-openrouter-live-main.cjs:17](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L17>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9dd98eeae8905eca"></a>

## &lt;anonymous@8:20&gt;

[scripts/acceptance/electron-openrouter-live-main.cjs:8](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L8>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-openrouter-live-main.cjs](<atlas-symbol-file-scripts--acceptance--electron-openrouter-live-main.cjs.md#s-23bff485a85792a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| url | any | compiler-inferred | required |
| init | {} | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- &#91;"GET", "HEAD"&#93;.includes — external-or-dynamic-dispatch; [scripts/acceptance/electron-openrouter-live-main.cjs:9](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L9>)
- Promise.reject — external-or-dynamic-dispatch; [scripts/acceptance/electron-openrouter-live-main.cjs:11](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L11>)
- Error — external-or-dynamic-dispatch; [scripts/acceptance/electron-openrouter-live-main.cjs:12](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L12>)
- originalFetch — signature-only-candidate; [scripts/acceptance/electron-openrouter-live-main.cjs:15](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L15>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
