# engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:1](<../../src/analyzers/atlas-analyze-powershell.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-754c82b76181a3b4>) (Module)
- [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>) (FunctionDeclaration)
- [appendPowerShell.&lt;anonymous@11:13&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-1ddab3d2a3d63336>) (ArrowFunction)
- [appendPowerShell.&lt;anonymous@12:10&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-0015eb2b891bebd7>) (ArrowFunction)
- [appendPowerShell.&lt;anonymous@37:31&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-1ee2212af4767d66>) (ArrowFunction)
- [appendPowerShell.record](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-5d7628e571527b52>) (FunctionDeclaration)
- [appendPowerShell.record.&lt;anonymous@88:44&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-618fd031138aa8b5>) (ArrowFunction)
- [appendPowerShell.&lt;anonymous@164:9&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-88acdec0898fec92>) (ArrowFunction)
- [appendPowerShell.&lt;anonymous@215:26&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-3e6651a4bc85088b>) (ArrowFunction)
- [appendPowerShell.&lt;anonymous@218:26&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-87aff0f6564df3d8>) (ArrowFunction)

<a id="s-754c82b76181a3b4"></a>

## engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:1](<../../src/analyzers/atlas-analyze-powershell.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:1](<../../src/analyzers/atlas-analyze-powershell.cjs#L1>)
- require — module-loader; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:2](<../../src/analyzers/atlas-analyze-powershell.cjs#L2>)
- require — module-loader; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:3](<../../src/analyzers/atlas-analyze-powershell.cjs#L3>)
- require — module-loader; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:4](<../../src/analyzers/atlas-analyze-powershell.cjs#L4>)
- require — module-loader; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:5](<../../src/analyzers/atlas-analyze-powershell.cjs#L5>)
- require — module-loader; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:6](<../../src/analyzers/atlas-analyze-powershell.cjs#L6>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-487fb68f9c19dc7a"></a>

## appendPowerShell

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:9](<../../src/analyzers/atlas-analyze-powershell.cjs#L9>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Appends native PowerShell AST declarations/calls to the common index. Starts only a development parser, never the inventoried scripts; fails if that parser is unavailable or syntax is invalid.

Purpose evidence: jsdoc.

Exported as: appendPowerShell ([engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:1](<../../src/analyzers/atlas-analyze-powershell.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-754c82b76181a3b4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| inventory | any | compiler-inferred | required |
| data | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [moduleFor](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-884caf77ceff0e2d>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:38](<../../src/analyzers/atlas-analyze-powershell.cjs#L38>)
- [roleFor](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-ac3a75e4bbe6886c>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:39](<../../src/analyzers/atlas-analyze-powershell.cjs#L39>)
- [appendPowerShell.record](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-5d7628e571527b52>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:108](<../../src/analyzers/atlas-analyze-powershell.cjs#L108>)
- [appendPowerShell.record](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-5d7628e571527b52>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:119](<../../src/analyzers/atlas-analyze-powershell.cjs#L119>)
- [appendPowerShell.record](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-5d7628e571527b52>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:135](<../../src/analyzers/atlas-analyze-powershell.cjs#L135>)

**Called by (statically resolved):**

- [buildAtlas](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-4ba9dad0e01737b2>) — [engineering/code-atlas/src/cli/atlas-generate.cjs:137](<../../src/cli/atlas-generate.cjs#L137>)
- [&lt;anonymous@320:99&gt;](<atlas-symbol-file-engineering--code-atlas--tests--atlas-generator.test.cjs.md#s-da7650d6e23a1999>) — [engineering/code-atlas/tests/atlas-generator.test.cjs:326](<../../tests/atlas-generator.test.cjs#L326>)

Unresolved / external call sites: 30.

- inventory .filter((file) =&gt; file.endsWith(".ps1")) .map — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:10](<../../src/analyzers/atlas-analyze-powershell.cjs#L10>)
- inventory .filter — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:10](<../../src/analyzers/atlas-analyze-powershell.cjs#L10>)
- fs.readFileSync — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:17](<../../src/analyzers/atlas-analyze-powershell.cjs#L17>)
- path.join — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:18](<../../src/analyzers/atlas-analyze-powershell.cjs#L18>)
- JSON.parse — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:21](<../../src/analyzers/atlas-analyze-powershell.cjs#L21>)
- execFileSync( process.platform === "win32" ? "powershell.exe" : "pwsh", &#91;"-NoProfile", "-NonInteractive", "-Command", parser&#93;, { input: JSON.stringify({ files: inputs }), encoding: — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:22](<../../src/analyzers/atlas-analyze-powershell.cjs#L22>)
- execFileSync — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:22](<../../src/analyzers/atlas-analyze-powershell.cjs#L22>)
- JSON.stringify — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:26](<../../src/analyzers/atlas-analyze-powershell.cjs#L26>)
- 22 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:326](<../../tests/atlas-generator.test.cjs#L326>) — static-call-site; coverage not established.
- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-1ddab3d2a3d63336"></a>

## appendPowerShell.&lt;anonymous@11:13&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:11](<../../src/analyzers/atlas-analyze-powershell.cjs#L11>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- file.endsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:11](<../../src/analyzers/atlas-analyze-powershell.cjs#L11>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-0015eb2b891bebd7"></a>

## appendPowerShell.&lt;anonymous@12:10&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:12](<../../src/analyzers/atlas-analyze-powershell.cjs#L12>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: { path: any; text: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- fs.readFileSync — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:14](<../../src/analyzers/atlas-analyze-powershell.cjs#L14>)
- path.join — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:14](<../../src/analyzers/atlas-analyze-powershell.cjs#L14>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-1ee2212af4767d66"></a>

## appendPowerShell.&lt;anonymous@37:31&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:37](<../../src/analyzers/atlas-analyze-powershell.cjs#L37>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-5d7628e571527b52"></a>

## appendPowerShell.record

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:43](<../../src/analyzers/atlas-analyze-powershell.cjs#L43>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Creates a common symbol record from native syntax, retaining dynamic return behavior explicitly.

Purpose evidence: jsdoc.

Lexical owner: [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |
| name | any | compiler-inferred | required |
| kind | any | compiler-inferred | required |
| line | any | compiler-inferred | required |
| column | any | compiler-inferred | required |
| endLine | any | compiler-inferred | required |
| parameters | any | compiler-inferred | required |
| purpose | any | compiler-inferred | required |
| ownerId | any | compiler-inferred | required |

Returns: { id: any; anchor: string; name: any; qualifiedName: any; kind: any; file: any; line: any; column: any; endLine: any; module: string; role: string; callable: boolean; hasBody: boolean; ownerId: any; purpose: { text: any; evidence: string; }; exports: {}; callers: {}; callees: {}; relatedTests: {}; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [anchor](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-6529213bc53b8324>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:57](<../../src/analyzers/atlas-analyze-powershell.cjs#L57>)

**Called by (statically resolved):**

- [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:108](<../../src/analyzers/atlas-analyze-powershell.cjs#L108>)
- [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:119](<../../src/analyzers/atlas-analyze-powershell.cjs#L119>)
- [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:135](<../../src/analyzers/atlas-analyze-powershell.cjs#L135>)

Unresolved / external call sites: 3.

- parameters.map — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:88](<../../src/analyzers/atlas-analyze-powershell.cjs#L88>)
- local.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:104](<../../src/analyzers/atlas-analyze-powershell.cjs#L104>)
- data.symbols.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:105](<../../src/analyzers/atlas-analyze-powershell.cjs#L105>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-618fd031138aa8b5"></a>

## appendPowerShell.record.&lt;anonymous@88:44&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:88](<../../src/analyzers/atlas-analyze-powershell.cjs#L88>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [appendPowerShell.record](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-5d7628e571527b52>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| parameter | any | compiler-inferred | required |

Returns: { name: string; optional: any; rest: boolean; defaultPresent: any; contract: { text: any; evidence: string; }; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-88acdec0898fec92"></a>

## appendPowerShell.&lt;anonymous@164:9&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:164](<../../src/analyzers/atlas-analyze-powershell.cjs#L164>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- item.name.toLowerCase — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:167](<../../src/analyzers/atlas-analyze-powershell.cjs#L167>)
- command.name.toLowerCase — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:167](<../../src/analyzers/atlas-analyze-powershell.cjs#L167>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-3e6651a4bc85088b"></a>

## appendPowerShell.&lt;anonymous@215:26&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:215](<../../src/analyzers/atlas-analyze-powershell.cjs#L215>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.

<a id="s-87aff0f6564df3d8"></a>

## appendPowerShell.&lt;anonymous@218:26&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:218](<../../src/analyzers/atlas-analyze-powershell.cjs#L218>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:13](<../../tests/atlas-generator.test.cjs#L13>) — file-import-only; coverage not established.
