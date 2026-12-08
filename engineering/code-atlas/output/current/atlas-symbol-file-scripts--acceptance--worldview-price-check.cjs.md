# scripts/acceptance/worldview-price-check.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/worldview-price-check.cjs:1](<../../../../scripts/acceptance/worldview-price-check.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/worldview-price-check.cjs](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-627d9ee6ec79cefd>) (Module)
- [verifyDailyPrices](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-d7ac309422afe186>) (FunctionDeclaration)
- [verifyDailyPrices.&lt;anonymous@16:17&gt;](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-c48965ba84aff0d2>) (ArrowFunction)
- [&lt;anonymous@36:11&gt;](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-c17b883081f52412>) (ArrowFunction)
- [&lt;anonymous@42:12&gt;](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-7d3d74c4e8bbf45b>) (ArrowFunction)

<a id="s-627d9ee6ec79cefd"></a>

## scripts/acceptance/worldview-price-check.cjs

[scripts/acceptance/worldview-price-check.cjs:1](<../../../../scripts/acceptance/worldview-price-check.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [verifyDailyPrices](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-d7ac309422afe186>) — [scripts/acceptance/worldview-price-check.cjs:35](<../../../../scripts/acceptance/worldview-price-check.cjs#L35>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- require — module-loader; [scripts/acceptance/worldview-price-check.cjs:1](<../../../../scripts/acceptance/worldview-price-check.cjs#L1>)
- require — module-loader; [scripts/acceptance/worldview-price-check.cjs:2](<../../../../scripts/acceptance/worldview-price-check.cjs#L2>)
- require — module-loader; [scripts/acceptance/worldview-price-check.cjs:3](<../../../../scripts/acceptance/worldview-price-check.cjs#L3>)
- verifyDailyPrices() .then((result) =&gt; console.log( "PASS: retired market and Engine UI surfaces are absent.", result, ), ) .catch — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:35](<../../../../scripts/acceptance/worldview-price-check.cjs#L35>)
- verifyDailyPrices() .then — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:35](<../../../../scripts/acceptance/worldview-price-check.cjs#L35>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-worldview-smoke.cjs:13](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L13>) — file-import-only; coverage not established.

<a id="s-d7ac309422afe186"></a>

## verifyDailyPrices

[scripts/acceptance/worldview-price-check.cjs:6](<../../../../scripts/acceptance/worldview-price-check.cjs#L6>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Confirms the retired market widgets and provider controls are absent from maintained UI entry points.

Purpose evidence: jsdoc.

Exported as: verifyDailyPrices ([scripts/acceptance/worldview-price-check.cjs:1](<../../../../scripts/acceptance/worldview-price-check.cjs#L1>)).

Lexical owner: [scripts/acceptance/worldview-price-check.cjs](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-627d9ee6ec79cefd>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [scripts/acceptance/electron-daily-price-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-daily-price-smoke.cjs.md#s-33a29821cfa3a9e4>) — [scripts/acceptance/electron-daily-price-smoke.cjs:4](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L4>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-worldview-smoke.cjs.md#s-7e5acd9c14250a68>) — [scripts/acceptance/electron-worldview-smoke.cjs:1242](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L1242>)
- [scripts/acceptance/worldview-price-check.cjs](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-627d9ee6ec79cefd>) — [scripts/acceptance/worldview-price-check.cjs:35](<../../../../scripts/acceptance/worldview-price-check.cjs#L35>)

Unresolved / external call sites: 6.

- path.resolve — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:7](<../../../../scripts/acceptance/worldview-price-check.cjs#L7>)
- ( await Promise.all( files.map((file) =&gt; fs.readFile(path.join(repository, file), "utf8")), ) ).join — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:14](<../../../../scripts/acceptance/worldview-price-check.cjs#L14>)
- Promise.all — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:15](<../../../../scripts/acceptance/worldview-price-check.cjs#L15>)
- files.map — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:16](<../../../../scripts/acceptance/worldview-price-check.cjs#L16>)
- assert.equal — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:26](<../../../../scripts/acceptance/worldview-price-check.cjs#L26>)
- text.includes — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:27](<../../../../scripts/acceptance/worldview-price-check.cjs#L27>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-daily-price-smoke.cjs:4](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L4>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-worldview-smoke.cjs:1242](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L1242>) — static-call-site; coverage not established.
- [scripts/acceptance/worldview-price-check.cjs:35](<../../../../scripts/acceptance/worldview-price-check.cjs#L35>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-worldview-smoke.cjs:13](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L13>) — file-import-only; coverage not established.

<a id="s-c48965ba84aff0d2"></a>

## verifyDailyPrices.&lt;anonymous@16:17&gt;

[scripts/acceptance/worldview-price-check.cjs:16](<../../../../scripts/acceptance/worldview-price-check.cjs#L16>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [verifyDailyPrices](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-d7ac309422afe186>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- fs.readFile — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:16](<../../../../scripts/acceptance/worldview-price-check.cjs#L16>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:16](<../../../../scripts/acceptance/worldview-price-check.cjs#L16>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-worldview-smoke.cjs:13](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L13>) — file-import-only; coverage not established.

<a id="s-c17b883081f52412"></a>

## &lt;anonymous@36:11&gt;

[scripts/acceptance/worldview-price-check.cjs:36](<../../../../scripts/acceptance/worldview-price-check.cjs#L36>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/worldview-price-check.cjs](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-627d9ee6ec79cefd>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| result | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.log — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:37](<../../../../scripts/acceptance/worldview-price-check.cjs#L37>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-worldview-smoke.cjs:13](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L13>) — file-import-only; coverage not established.

<a id="s-7d3d74c4e8bbf45b"></a>

## &lt;anonymous@42:12&gt;

[scripts/acceptance/worldview-price-check.cjs:42](<../../../../scripts/acceptance/worldview-price-check.cjs#L42>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/worldview-price-check.cjs](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-627d9ee6ec79cefd>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/worldview-price-check.cjs:43](<../../../../scripts/acceptance/worldview-price-check.cjs#L43>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-worldview-smoke.cjs:13](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L13>) — file-import-only; coverage not established.
