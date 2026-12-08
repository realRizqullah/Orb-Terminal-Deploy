# scripts/acceptance/electron-model-settings-smoke.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-model-settings-smoke.cjs:1](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-model-settings-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-592abf72fb6d2376>) (Module)
- [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>) (FunctionDeclaration)
- [main.launch](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-d6d9dc058d0cb3d8>) (ArrowFunction)
- [main.launch.&lt;anonymous@32:26&gt;](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-afe3384f0bed9978>) (ArrowFunction)
- [main.&lt;anonymous@79:7&gt;](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-0ba0a7d8bde212c2>) (ArrowFunction)
- [main.&lt;anonymous@84:26&gt;](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-ab268fb6992aa04d>) (ArrowFunction)
- [main.&lt;anonymous@88:40&gt;](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-fedee7fe660eed0c>) (ArrowFunction)
- [main.&lt;anonymous@102:9&gt;](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-494ef178bf98e49d>) (ArrowFunction)
- [main.&lt;anonymous@115:11&gt;](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-c0378bd27541d03c>) (ArrowFunction)
- [&lt;anonymous@136:14&gt;](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-663dfd7d9e8c7ffc>) (ArrowFunction)

<a id="s-592abf72fb6d2376"></a>

## scripts/acceptance/electron-model-settings-smoke.cjs

[scripts/acceptance/electron-model-settings-smoke.cjs:1](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>) — [scripts/acceptance/electron-model-settings-smoke.cjs:136](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L136>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [scripts/acceptance/electron-model-settings-smoke.cjs:2](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-model-settings-smoke.cjs:3](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L3>)
- require — module-loader; [scripts/acceptance/electron-model-settings-smoke.cjs:4](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L4>)
- require — module-loader; [scripts/acceptance/electron-model-settings-smoke.cjs:5](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L5>)
- require — module-loader; [scripts/acceptance/electron-model-settings-smoke.cjs:6](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L6>)
- main().catch — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:136](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L136>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-029e9be4698620f3"></a>

## main

[scripts/acceptance/electron-model-settings-smoke.cjs:8](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L8>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-model-settings-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-592abf72fb6d2376>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [main.launch](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-d6d9dc058d0cb3d8>) — [scripts/acceptance/electron-model-settings-smoke.cjs:39](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L39>)

**Called by (statically resolved):**

- [scripts/acceptance/electron-model-settings-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-592abf72fb6d2376>) — [scripts/acceptance/electron-model-settings-smoke.cjs:136](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L136>)

Unresolved / external call sites: 63.

- fs.mkdtemp — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:9](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L9>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:10](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L10>)
- os.tmpdir — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:10](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L10>)
- fs.writeFile — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:38](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L38>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:38](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L38>)
- assert.equal — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:40](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L40>)
- page.locator('input&#91;type="password"&#93;').count — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:40](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L40>)
- page.locator — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:40](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L40>)
- 55 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-model-settings-smoke.cjs:136](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L136>) — static-call-site; coverage not established.

<a id="s-d6d9dc058d0cb3d8"></a>

## main.launch

[scripts/acceptance/electron-model-settings-smoke.cjs:14](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L14>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>) — [scripts/acceptance/electron-model-settings-smoke.cjs:39](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L39>)

Unresolved / external call sites: 10.

- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:17](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L17>)
- electron.launch — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:22](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L22>)
- path.resolve — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:24](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L24>)
- app.firstWindow — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:30](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L30>)
- page.setDefaultTimeout — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:31](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L31>)
- page.on — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:32](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L32>)
- page.getByRole("button", { name: "SETTINGS", exact: true }).click — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:33](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L33>)
- page.getByRole — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:33](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L33>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-model-settings-smoke.cjs:39](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L39>) — static-call-site; coverage not established.

<a id="s-afe3384f0bed9978"></a>

## main.launch.&lt;anonymous@32:26&gt;

[scripts/acceptance/electron-model-settings-smoke.cjs:32](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L32>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main.launch](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-d6d9dc058d0cb3d8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- errors.push — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:32](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L32>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0ba0a7d8bde212c2"></a>

## main.&lt;anonymous@79:7&gt;

[scripts/acceptance/electron-model-settings-smoke.cjs:79](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L79>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.orbistryDesktop.ai.models — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:80](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L80>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ab268fb6992aa04d"></a>

## main.&lt;anonymous@84:26&gt;

[scripts/acceptance/electron-model-settings-smoke.cjs:84](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L84>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fedee7fe660eed0c"></a>

## main.&lt;anonymous@88:40&gt;

[scripts/acceptance/electron-model-settings-smoke.cjs:88](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L88>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.orbistryDesktop.ai.models — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:89](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L89>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-494ef178bf98e49d"></a>

## main.&lt;anonymous@102:9&gt;

[scripts/acceptance/electron-model-settings-smoke.cjs:102](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L102>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| element | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- getComputedStyle(element).gridTemplateColumns.split — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:103](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L103>)
- getComputedStyle — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:103](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L103>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c0378bd27541d03c"></a>

## main.&lt;anonymous@115:11&gt;

[scripts/acceptance/electron-model-settings-smoke.cjs:115](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L115>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-029e9be4698620f3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| element | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- getComputedStyle(element).gridTemplateColumns.split — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:116](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L116>)
- getComputedStyle — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:116](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L116>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-663dfd7d9e8c7ffc"></a>

## &lt;anonymous@136:14&gt;

[scripts/acceptance/electron-model-settings-smoke.cjs:136](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L136>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-model-settings-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-model-settings-smoke.cjs.md#s-592abf72fb6d2376>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-model-settings-smoke.cjs:137](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L137>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
