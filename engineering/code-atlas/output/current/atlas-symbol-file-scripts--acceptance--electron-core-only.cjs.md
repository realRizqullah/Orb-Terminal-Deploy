# scripts/acceptance/electron-core-only.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-core-only.cjs:1](<../../../../scripts/acceptance/electron-core-only.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-core-only.cjs](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-8e26ae1f2f7bcc9b>) (Module)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) (FunctionDeclaration)
- [main.&lt;anonymous@13:10&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-e700b0823e6b190e>) (ArrowFunction)
- [main.&lt;anonymous@24:50&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-060423de6be67a96>) (ArrowFunction)
- [main.&lt;anonymous@42:34&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-94d612ae3d874c39>) (ArrowFunction)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>) (ArrowFunction)
- [main.request.&lt;anonymous@48:9&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-24078cc321c7d8c8>) (ArrowFunction)
- [main.&lt;anonymous@60:27&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-d9e41b03b52fc580>) (ArrowFunction)
- [&lt;anonymous@69:14&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-378a5cdd932dcf68>) (ArrowFunction)

<a id="s-8e26ae1f2f7bcc9b"></a>

## scripts/acceptance/electron-core-only.cjs

[scripts/acceptance/electron-core-only.cjs:1](<../../../../scripts/acceptance/electron-core-only.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:69](<../../../../scripts/acceptance/electron-core-only.cjs#L69>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [scripts/acceptance/electron-core-only.cjs:1](<../../../../scripts/acceptance/electron-core-only.cjs#L1>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:2](<../../../../scripts/acceptance/electron-core-only.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:3](<../../../../scripts/acceptance/electron-core-only.cjs#L3>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:4](<../../../../scripts/acceptance/electron-core-only.cjs#L4>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:5](<../../../../scripts/acceptance/electron-core-only.cjs#L5>)
- main().catch — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:69](<../../../../scripts/acceptance/electron-core-only.cjs#L69>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9298b510812b6241"></a>

## main

[scripts/acceptance/electron-core-only.cjs:8](<../../../../scripts/acceptance/electron-core-only.cjs#L8>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Verifies the packaged core retains Backend Identity and no general Engine package/runtime surfaces.

Purpose evidence: jsdoc.

Lexical owner: [scripts/acceptance/electron-core-only.cjs](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-8e26ae1f2f7bcc9b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>) — [scripts/acceptance/electron-core-only.cjs:51](<../../../../scripts/acceptance/electron-core-only.cjs#L51>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>) — [scripts/acceptance/electron-core-only.cjs:54](<../../../../scripts/acceptance/electron-core-only.cjs#L54>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>) — [scripts/acceptance/electron-core-only.cjs:55](<../../../../scripts/acceptance/electron-core-only.cjs#L55>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>) — [scripts/acceptance/electron-core-only.cjs:56](<../../../../scripts/acceptance/electron-core-only.cjs#L56>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>) — [scripts/acceptance/electron-core-only.cjs:57](<../../../../scripts/acceptance/electron-core-only.cjs#L57>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>) — [scripts/acceptance/electron-core-only.cjs:58](<../../../../scripts/acceptance/electron-core-only.cjs#L58>)

**Called by (statically resolved):**

- [scripts/acceptance/electron-core-only.cjs](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-8e26ae1f2f7bcc9b>) — [scripts/acceptance/electron-core-only.cjs:69](<../../../../scripts/acceptance/electron-core-only.cjs#L69>)

Unresolved / external call sites: 35.

- path.resolve — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:9](<../../../../scripts/acceptance/electron-core-only.cjs#L9>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:10](<../../../../scripts/acceptance/electron-core-only.cjs#L10>)
- path.dirname — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:10](<../../../../scripts/acceptance/electron-core-only.cjs#L10>)
- (await import("@electron/asar")) .listPackage(archive) .map — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:11](<../../../../scripts/acceptance/electron-core-only.cjs#L11>)
- (await import("@electron/asar")) .listPackage — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:11](<../../../../scripts/acceptance/electron-core-only.cjs#L11>)
- import — module-loader; [scripts/acceptance/electron-core-only.cjs:11](<../../../../scripts/acceptance/electron-core-only.cjs#L11>)
- assert.ok — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:17](<../../../../scripts/acceptance/electron-core-only.cjs#L17>)
- entries.includes — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:17](<../../../../scripts/acceptance/electron-core-only.cjs#L17>)
- 27 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-core-only.cjs:69](<../../../../scripts/acceptance/electron-core-only.cjs#L69>) — static-call-site; coverage not established.

<a id="s-e700b0823e6b190e"></a>

## main.&lt;anonymous@13:10&gt;

[scripts/acceptance/electron-core-only.cjs:13](<../../../../scripts/acceptance/electron-core-only.cjs#L13>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entry | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- entry.replaceAll — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:13](<../../../../scripts/acceptance/electron-core-only.cjs#L13>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-060423de6be67a96"></a>

## main.&lt;anonymous@24:50&gt;

[scripts/acceptance/electron-core-only.cjs:24](<../../../../scripts/acceptance/electron-core-only.cjs#L24>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | any | compiler-inferred | required |

Returns: string (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-94d612ae3d874c39"></a>

## main.&lt;anonymous@42:34&gt;

[scripts/acceptance/electron-core-only.cjs:42](<../../../../scripts/acceptance/electron-core-only.cjs#L42>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { app } | { app: any; } | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0505f6d1c72d988f"></a>

## main.request

[scripts/acceptance/electron-core-only.cjs:46](<../../../../scripts/acceptance/electron-core-only.cjs#L46>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| operation | any | compiler-inferred | required |
| input | {} | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:51](<../../../../scripts/acceptance/electron-core-only.cjs#L51>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:54](<../../../../scripts/acceptance/electron-core-only.cjs#L54>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:55](<../../../../scripts/acceptance/electron-core-only.cjs#L55>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:56](<../../../../scripts/acceptance/electron-core-only.cjs#L56>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:57](<../../../../scripts/acceptance/electron-core-only.cjs#L57>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:58](<../../../../scripts/acceptance/electron-core-only.cjs#L58>)

Unresolved / external call sites: 1.

- page.evaluate — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:47](<../../../../scripts/acceptance/electron-core-only.cjs#L47>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-core-only.cjs:51](<../../../../scripts/acceptance/electron-core-only.cjs#L51>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:54](<../../../../scripts/acceptance/electron-core-only.cjs#L54>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:55](<../../../../scripts/acceptance/electron-core-only.cjs#L55>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:56](<../../../../scripts/acceptance/electron-core-only.cjs#L56>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:57](<../../../../scripts/acceptance/electron-core-only.cjs#L57>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:58](<../../../../scripts/acceptance/electron-core-only.cjs#L58>) — static-call-site; coverage not established.

<a id="s-24078cc321c7d8c8"></a>

## main.request.&lt;anonymous@48:9&gt;

[scripts/acceptance/electron-core-only.cjs:48](<../../../../scripts/acceptance/electron-core-only.cjs#L48>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-0505f6d1c72d988f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { operation, input } | { operation: any; input: any; } | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.orbistryDesktop.worldview.request — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:48](<../../../../scripts/acceptance/electron-core-only.cjs#L48>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d9e41b03b52fc580"></a>

## main.&lt;anonymous@60:27&gt;

[scripts/acceptance/electron-core-only.cjs:60](<../../../../scripts/acceptance/electron-core-only.cjs#L60>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>).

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

<a id="s-378a5cdd932dcf68"></a>

## &lt;anonymous@69:14&gt;

[scripts/acceptance/electron-core-only.cjs:69](<../../../../scripts/acceptance/electron-core-only.cjs#L69>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-core-only.cjs](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-8e26ae1f2f7bcc9b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:70](<../../../../scripts/acceptance/electron-core-only.cjs#L70>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
