# scripts/diagnostics/nvidia-thinking-probe.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/diagnostics/nvidia-thinking-probe.cjs:1](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/diagnostics/nvidia-thinking-probe.cjs](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-910cec549c6ede66>) (Module)
- [main](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-775da18fcfa8c61f>) (FunctionDeclaration)
- [main.&lt;anonymous@16:27&gt;](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-cce3b2d58f91acd5>) (ArrowFunction)
- [main.&lt;anonymous@32:9&gt;](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-dd6ffae3514878d6>) (ArrowFunction)
- [&lt;anonymous@54:14&gt;](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-96e3321a727ad753>) (ArrowFunction)

<a id="s-910cec549c6ede66"></a>

## scripts/diagnostics/nvidia-thinking-probe.cjs

[scripts/diagnostics/nvidia-thinking-probe.cjs:1](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-775da18fcfa8c61f>) — [scripts/diagnostics/nvidia-thinking-probe.cjs:54](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L54>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- require — module-loader; [scripts/diagnostics/nvidia-thinking-probe.cjs:2](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L2>)
- require — module-loader; [scripts/diagnostics/nvidia-thinking-probe.cjs:3](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L3>)
- require — module-loader; [scripts/diagnostics/nvidia-thinking-probe.cjs:4](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L4>)
- require — module-loader; [scripts/diagnostics/nvidia-thinking-probe.cjs:5](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L5>)
- main().catch — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:54](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L54>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-775da18fcfa8c61f"></a>

## main

[scripts/diagnostics/nvidia-thinking-probe.cjs:6](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L6>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/diagnostics/nvidia-thinking-probe.cjs](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-910cec549c6ede66>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [scripts/diagnostics/nvidia-thinking-probe.cjs](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-910cec549c6ede66>) — [scripts/diagnostics/nvidia-thinking-probe.cjs:54](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L54>)

Unresolved / external call sites: 24.

- fs.mkdtemp — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:7](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L7>)
- path.join — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:8](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L8>)
- os.tmpdir — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:8](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L8>)
- path.join — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:14](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L14>)
- process.argv.find((a) =&gt; a.startsWith("--model="))?.slice — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:16](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L16>)
- process.argv.find — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:16](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L16>)
- electron.launch — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:21](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L21>)
- path.resolve — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:23](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L23>)
- 16 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-cce3b2d58f91acd5"></a>

## main.&lt;anonymous@16:27&gt;

[scripts/diagnostics/nvidia-thinking-probe.cjs:16](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L16>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-775da18fcfa8c61f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- a.startsWith — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:16](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L16>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-dd6ffae3514878d6"></a>

## main.&lt;anonymous@32:9&gt;

[scripts/diagnostics/nvidia-thinking-probe.cjs:32](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L32>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-775da18fcfa8c61f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| value | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [run](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe-main.cjs.md#s-bbb60048133f0ba4>) — [scripts/diagnostics/nvidia-thinking-probe.cjs:32](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L32>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-96e3321a727ad753"></a>

## &lt;anonymous@54:14&gt;

[scripts/diagnostics/nvidia-thinking-probe.cjs:54](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L54>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/diagnostics/nvidia-thinking-probe.cjs](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe.cjs.md#s-910cec549c6ede66>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/diagnostics/nvidia-thinking-probe.cjs:55](<../../../../scripts/diagnostics/nvidia-thinking-probe.cjs#L55>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
