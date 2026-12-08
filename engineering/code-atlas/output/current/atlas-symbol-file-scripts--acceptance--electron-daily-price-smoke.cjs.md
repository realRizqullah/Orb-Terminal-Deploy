# scripts/acceptance/electron-daily-price-smoke.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-daily-price-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-daily-price-smoke.cjs.md#s-33a29821cfa3a9e4>) (Module)
- [&lt;anonymous@5:9&gt;](<atlas-symbol-file-scripts--acceptance--electron-daily-price-smoke.cjs.md#s-593b3ac3b86db83c>) (ArrowFunction)
- [&lt;anonymous@6:10&gt;](<atlas-symbol-file-scripts--acceptance--electron-daily-price-smoke.cjs.md#s-23af8ecd6a94506c>) (ArrowFunction)

<a id="s-33a29821cfa3a9e4"></a>

## scripts/acceptance/electron-daily-price-smoke.cjs

[scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [verifyDailyPrices](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-d7ac309422afe186>) — [scripts/acceptance/electron-daily-price-smoke.cjs:4](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L4>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- require — module-loader; [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>)
- verifyDailyPrices() .then((result) =&gt; console.log("PASS: retired market UI is absent.", result)) .catch — external-or-dynamic-dispatch; [scripts/acceptance/electron-daily-price-smoke.cjs:4](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L4>)
- verifyDailyPrices() .then — external-or-dynamic-dispatch; [scripts/acceptance/electron-daily-price-smoke.cjs:4](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L4>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-593b3ac3b86db83c"></a>

## &lt;anonymous@5:9&gt;

[scripts/acceptance/electron-daily-price-smoke.cjs:5](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L5>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-daily-price-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-daily-price-smoke.cjs.md#s-33a29821cfa3a9e4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| result | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.log — external-or-dynamic-dispatch; [scripts/acceptance/electron-daily-price-smoke.cjs:5](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L5>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-23af8ecd6a94506c"></a>

## &lt;anonymous@6:10&gt;

[scripts/acceptance/electron-daily-price-smoke.cjs:6](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L6>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-daily-price-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-daily-price-smoke.cjs.md#s-33a29821cfa3a9e4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-daily-price-smoke.cjs:7](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L7>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
