# scripts/reports/runtime-kernel-report.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/reports/runtime-kernel-report.cjs:1](<../../../../scripts/reports/runtime-kernel-report.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/reports/runtime-kernel-report.cjs](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-7aed8f08c0badbcb>) (Module)
- [source](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-c714006ca766eefb>) (ArrowFunction)
- [report](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-6c46acc498b8443c>) (FunctionDeclaration)
- [report.&lt;anonymous@70:31&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-8a9e8b74f2ba6e8b>) (ArrowFunction)
- [report.&lt;anonymous@70:31&gt;.&lt;anonymous@73:52&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-f9e84c0c971f88dd>) (ArrowFunction)
- [report.&lt;anonymous@70:31&gt;.&lt;anonymous@82:28&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-b2d2e90f823d412a>) (ArrowFunction)
- [report.&lt;anonymous@70:31&gt;.&lt;anonymous@102:48&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-bd8b13e3a97114ed>) (ArrowFunction)
- [&lt;anonymous@125:16&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-caa5f964768df1a5>) (ArrowFunction)

<a id="s-7aed8f08c0badbcb"></a>

## scripts/reports/runtime-kernel-report.cjs

[scripts/reports/runtime-kernel-report.cjs:1](<../../../../scripts/reports/runtime-kernel-report.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [report](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-6c46acc498b8443c>) — [scripts/reports/runtime-kernel-report.cjs:125](<../../../../scripts/reports/runtime-kernel-report.cjs#L125>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- require — module-loader; [scripts/reports/runtime-kernel-report.cjs:1](<../../../../scripts/reports/runtime-kernel-report.cjs#L1>)
- require — module-loader; [scripts/reports/runtime-kernel-report.cjs:2](<../../../../scripts/reports/runtime-kernel-report.cjs#L2>)
- require — module-loader; [scripts/reports/runtime-kernel-report.cjs:3](<../../../../scripts/reports/runtime-kernel-report.cjs#L3>)
- require — module-loader; [scripts/reports/runtime-kernel-report.cjs:6](<../../../../scripts/reports/runtime-kernel-report.cjs#L6>)
- require — module-loader; [scripts/reports/runtime-kernel-report.cjs:11](<../../../../scripts/reports/runtime-kernel-report.cjs#L11>)
- require — module-loader; [scripts/reports/runtime-kernel-report.cjs:12](<../../../../scripts/reports/runtime-kernel-report.cjs#L12>)
- report().catch — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:125](<../../../../scripts/reports/runtime-kernel-report.cjs#L125>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c714006ca766eefb"></a>

## source

[scripts/reports/runtime-kernel-report.cjs:13](<../../../../scripts/reports/runtime-kernel-report.cjs#L13>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/reports/runtime-kernel-report.cjs](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-7aed8f08c0badbcb>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |
| content | any | compiler-inferred | required |
| type | string | compiler-inferred | optional, default present |

Returns: { sourceId: any; relativePath: any; type: string; content: any; contentHash: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [report](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-6c46acc498b8443c>) — [scripts/reports/runtime-kernel-report.cjs:30](<../../../../scripts/reports/runtime-kernel-report.cjs#L30>)
- [report](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-6c46acc498b8443c>) — [scripts/reports/runtime-kernel-report.cjs:34](<../../../../scripts/reports/runtime-kernel-report.cjs#L34>)
- [report](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-6c46acc498b8443c>) — [scripts/reports/runtime-kernel-report.cjs:45](<../../../../scripts/reports/runtime-kernel-report.cjs#L45>)

Unresolved / external call sites: 3.

- createHash("sha256").update(content).digest — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:18](<../../../../scripts/reports/runtime-kernel-report.cjs#L18>)
- createHash("sha256").update — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:18](<../../../../scripts/reports/runtime-kernel-report.cjs#L18>)
- createHash — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:18](<../../../../scripts/reports/runtime-kernel-report.cjs#L18>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6c46acc498b8443c"></a>

## report

[scripts/reports/runtime-kernel-report.cjs:20](<../../../../scripts/reports/runtime-kernel-report.cjs#L20>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/reports/runtime-kernel-report.cjs](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-7aed8f08c0badbcb>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [source](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-c714006ca766eefb>) — [scripts/reports/runtime-kernel-report.cjs:30](<../../../../scripts/reports/runtime-kernel-report.cjs#L30>)
- [source](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-c714006ca766eefb>) — [scripts/reports/runtime-kernel-report.cjs:34](<../../../../scripts/reports/runtime-kernel-report.cjs#L34>)
- [source](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-c714006ca766eefb>) — [scripts/reports/runtime-kernel-report.cjs:45](<../../../../scripts/reports/runtime-kernel-report.cjs#L45>)

**Called by (statically resolved):**

- [scripts/reports/runtime-kernel-report.cjs](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-7aed8f08c0badbcb>) — [scripts/reports/runtime-kernel-report.cjs:125](<../../../../scripts/reports/runtime-kernel-report.cjs#L125>)

Unresolved / external call sites: 12.

- ( await fs.readFile( path.join( __dirname, "../../electron/ai/policies/orbistry-host-policy-v19.md", ), "utf8", ) ).trimEnd — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:21](<../../../../scripts/reports/runtime-kernel-report.cjs#L21>)
- fs.readFile — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:22](<../../../../scripts/reports/runtime-kernel-report.cjs#L22>)
- path.join — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:23](<../../../../scripts/reports/runtime-kernel-report.cjs#L23>)
- JSON.stringify — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:47](<../../../../scripts/reports/runtime-kernel-report.cjs#L47>)
- cases.map — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:70](<../../../../scripts/reports/runtime-kernel-report.cjs#L70>)
- Number — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:111](<../../../../scripts/reports/runtime-kernel-report.cjs#L111>)
- ((1 - RUNTIME_KERNEL.length / legacy.length) * 100).toFixed — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:112](<../../../../scripts/reports/runtime-kernel-report.cjs#L112>)
- fs.mkdir — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:118](<../../../../scripts/reports/runtime-kernel-report.cjs#L118>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8a9e8b74f2ba6e8b"></a>

## report.&lt;anonymous@70:31&gt;

[scripts/reports/runtime-kernel-report.cjs:70](<../../../../scripts/reports/runtime-kernel-report.cjs#L70>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [report](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-6c46acc498b8443c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: { name: any; beforeEstimatedInputTokens: any; afterEstimatedInputTokens: any; estimatedReductionPercent: any; modules: any; evidenceSourceIds: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [buildContextMessages](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-241c37ad734d8bcd>) — [scripts/reports/runtime-kernel-report.cjs:92](<../../../../scripts/reports/runtime-kernel-report.cjs#L92>)
- [estimateTokens](<atlas-symbol-file-electron--shared--token-budget.cjs.md#s-81eabfdb3a44d606>) — [scripts/reports/runtime-kernel-report.cjs:93](<../../../../scripts/reports/runtime-kernel-report.cjs#L93>)
- [estimateTokens](<atlas-symbol-file-electron--shared--token-budget.cjs.md#s-81eabfdb3a44d606>) — [scripts/reports/runtime-kernel-report.cjs:94](<../../../../scripts/reports/runtime-kernel-report.cjs#L94>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- (input.configurationReferences ?? &#91;&#93;).map — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:73](<../../../../scripts/reports/runtime-kernel-report.cjs#L73>)
- input.sources.map — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:82](<../../../../scripts/reports/runtime-kernel-report.cjs#L82>)
- Number — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:99](<../../../../scripts/reports/runtime-kernel-report.cjs#L99>)
- ((1 - afterTokens / beforeTokens) * 100).toFixed — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:100](<../../../../scripts/reports/runtime-kernel-report.cjs#L100>)
- after.runtimePolicy.modules.map — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:102](<../../../../scripts/reports/runtime-kernel-report.cjs#L102>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f9e84c0c971f88dd"></a>

## report.&lt;anonymous@70:31&gt;.&lt;anonymous@73:52&gt;

[scripts/reports/runtime-kernel-report.cjs:73](<../../../../scripts/reports/runtime-kernel-report.cjs#L73>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [report.&lt;anonymous@70:31&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-8a9e8b74f2ba6e8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| reference | any | compiler-inferred | required |

Returns: { role: string; content: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- JSON.stringify — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:75](<../../../../scripts/reports/runtime-kernel-report.cjs#L75>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b2d2e90f823d412a"></a>

## report.&lt;anonymous@70:31&gt;.&lt;anonymous@82:28&gt;

[scripts/reports/runtime-kernel-report.cjs:82](<../../../../scripts/reports/runtime-kernel-report.cjs#L82>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [report.&lt;anonymous@70:31&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-8a9e8b74f2ba6e8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| s | any | compiler-inferred | required |

Returns: { role: string; content: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- JSON.stringify — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:84](<../../../../scripts/reports/runtime-kernel-report.cjs#L84>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bd8b13e3a97114ed"></a>

## report.&lt;anonymous@70:31&gt;.&lt;anonymous@102:48&gt;

[scripts/reports/runtime-kernel-report.cjs:102](<../../../../scripts/reports/runtime-kernel-report.cjs#L102>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [report.&lt;anonymous@70:31&gt;](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-8a9e8b74f2ba6e8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| m | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-caa5f964768df1a5"></a>

## &lt;anonymous@125:16&gt;

[scripts/reports/runtime-kernel-report.cjs:125](<../../../../scripts/reports/runtime-kernel-report.cjs#L125>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/reports/runtime-kernel-report.cjs](<atlas-symbol-file-scripts--reports--runtime-kernel-report.cjs.md#s-7aed8f08c0badbcb>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/reports/runtime-kernel-report.cjs:126](<../../../../scripts/reports/runtime-kernel-report.cjs#L126>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
