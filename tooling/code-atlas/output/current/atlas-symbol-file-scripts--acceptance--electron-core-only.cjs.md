# scripts/acceptance/electron-core-only.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-core-only.cjs:1](<../../../../scripts/acceptance/electron-core-only.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-core-only.cjs](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-8e26ae1f2f7bcc9b>) (Module)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) (FunctionDeclaration)
- [main.&lt;anonymous@17:10&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-1c4bce4a98b5b400>) (ArrowFunction)
- [main.&lt;anonymous@33:7&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-896d4032f211b5ec>) (ArrowFunction)
- [main.&lt;anonymous@59:34&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-36b1c36fd38994e3>) (ArrowFunction)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>) (ArrowFunction)
- [main.request.&lt;anonymous@67:9&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-cb82730508bbd8e5>) (ArrowFunction)
- [main.&lt;anonymous@93:27&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-317b825622b4ac88>) (ArrowFunction)
- [&lt;anonymous@104:14&gt;](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-b1791b9e61246ae8>) (ArrowFunction)

<a id="s-8e26ae1f2f7bcc9b"></a>

## scripts/acceptance/electron-core-only.cjs

[scripts/acceptance/electron-core-only.cjs:1](<../../../../scripts/acceptance/electron-core-only.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:104](<../../../../scripts/acceptance/electron-core-only.cjs#L104>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [scripts/acceptance/electron-core-only.cjs:1](<../../../../scripts/acceptance/electron-core-only.cjs#L1>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:2](<../../../../scripts/acceptance/electron-core-only.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:3](<../../../../scripts/acceptance/electron-core-only.cjs#L3>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:4](<../../../../scripts/acceptance/electron-core-only.cjs#L4>)
- require — module-loader; [scripts/acceptance/electron-core-only.cjs:5](<../../../../scripts/acceptance/electron-core-only.cjs#L5>)
- main().catch — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:104](<../../../../scripts/acceptance/electron-core-only.cjs#L104>)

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

- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>) — [scripts/acceptance/electron-core-only.cjs:71](<../../../../scripts/acceptance/electron-core-only.cjs#L71>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>) — [scripts/acceptance/electron-core-only.cjs:81](<../../../../scripts/acceptance/electron-core-only.cjs#L81>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>) — [scripts/acceptance/electron-core-only.cjs:82](<../../../../scripts/acceptance/electron-core-only.cjs#L82>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>) — [scripts/acceptance/electron-core-only.cjs:86](<../../../../scripts/acceptance/electron-core-only.cjs#L86>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>) — [scripts/acceptance/electron-core-only.cjs:87](<../../../../scripts/acceptance/electron-core-only.cjs#L87>)
- [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>) — [scripts/acceptance/electron-core-only.cjs:89](<../../../../scripts/acceptance/electron-core-only.cjs#L89>)

**Called by (statically resolved):**

- [scripts/acceptance/electron-core-only.cjs](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-8e26ae1f2f7bcc9b>) — [scripts/acceptance/electron-core-only.cjs:104](<../../../../scripts/acceptance/electron-core-only.cjs#L104>)

Unresolved / external call sites: 35.

- path.resolve — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:9](<../../../../scripts/acceptance/electron-core-only.cjs#L9>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:10](<../../../../scripts/acceptance/electron-core-only.cjs#L10>)
- path.dirname — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:11](<../../../../scripts/acceptance/electron-core-only.cjs#L11>)
- (await import("@electron/asar")) .listPackage(archive) .map — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:15](<../../../../scripts/acceptance/electron-core-only.cjs#L15>)
- (await import("@electron/asar")) .listPackage — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:15](<../../../../scripts/acceptance/electron-core-only.cjs#L15>)
- import — module-loader; [scripts/acceptance/electron-core-only.cjs:15](<../../../../scripts/acceptance/electron-core-only.cjs#L15>)
- assert.ok — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:22](<../../../../scripts/acceptance/electron-core-only.cjs#L22>)
- entries.includes — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:23](<../../../../scripts/acceptance/electron-core-only.cjs#L23>)
- 27 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-core-only.cjs:104](<../../../../scripts/acceptance/electron-core-only.cjs#L104>) — static-call-site; coverage not established.

<a id="s-1c4bce4a98b5b400"></a>

## main.&lt;anonymous@17:10&gt;

[scripts/acceptance/electron-core-only.cjs:17](<../../../../scripts/acceptance/electron-core-only.cjs#L17>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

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

- entry.replaceAll — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:17](<../../../../scripts/acceptance/electron-core-only.cjs#L17>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-896d4032f211b5ec"></a>

## main.&lt;anonymous@33:7&gt;

[scripts/acceptance/electron-core-only.cjs:33](<../../../../scripts/acceptance/electron-core-only.cjs#L33>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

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

<a id="s-36b1c36fd38994e3"></a>

## main.&lt;anonymous@59:34&gt;

[scripts/acceptance/electron-core-only.cjs:59](<../../../../scripts/acceptance/electron-core-only.cjs#L59>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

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

<a id="s-3df9f12fd7a91114"></a>

## main.request

[scripts/acceptance/electron-core-only.cjs:65](<../../../../scripts/acceptance/electron-core-only.cjs#L65>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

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

- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:71](<../../../../scripts/acceptance/electron-core-only.cjs#L71>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:81](<../../../../scripts/acceptance/electron-core-only.cjs#L81>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:82](<../../../../scripts/acceptance/electron-core-only.cjs#L82>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:86](<../../../../scripts/acceptance/electron-core-only.cjs#L86>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:87](<../../../../scripts/acceptance/electron-core-only.cjs#L87>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-9298b510812b6241>) — [scripts/acceptance/electron-core-only.cjs:89](<../../../../scripts/acceptance/electron-core-only.cjs#L89>)

Unresolved / external call sites: 1.

- page.evaluate — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:66](<../../../../scripts/acceptance/electron-core-only.cjs#L66>)

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-core-only.cjs:71](<../../../../scripts/acceptance/electron-core-only.cjs#L71>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:81](<../../../../scripts/acceptance/electron-core-only.cjs#L81>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:82](<../../../../scripts/acceptance/electron-core-only.cjs#L82>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:86](<../../../../scripts/acceptance/electron-core-only.cjs#L86>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:87](<../../../../scripts/acceptance/electron-core-only.cjs#L87>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-core-only.cjs:89](<../../../../scripts/acceptance/electron-core-only.cjs#L89>) — static-call-site; coverage not established.

<a id="s-cb82730508bbd8e5"></a>

## main.request.&lt;anonymous@67:9&gt;

[scripts/acceptance/electron-core-only.cjs:67](<../../../../scripts/acceptance/electron-core-only.cjs#L67>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main.request](<atlas-symbol-file-scripts--acceptance--electron-core-only.cjs.md#s-3df9f12fd7a91114>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { operation, input } | { operation: any; input: any; } | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.orbistryDesktop.worldview.request — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:68](<../../../../scripts/acceptance/electron-core-only.cjs#L68>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-317b825622b4ac88"></a>

## main.&lt;anonymous@93:27&gt;

[scripts/acceptance/electron-core-only.cjs:93](<../../../../scripts/acceptance/electron-core-only.cjs#L93>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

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

<a id="s-b1791b9e61246ae8"></a>

## &lt;anonymous@104:14&gt;

[scripts/acceptance/electron-core-only.cjs:104](<../../../../scripts/acceptance/electron-core-only.cjs#L104>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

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

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-core-only.cjs:105](<../../../../scripts/acceptance/electron-core-only.cjs#L105>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
