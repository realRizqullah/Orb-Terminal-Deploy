# engineering/code-atlas/src/validators/atlas-validate-output.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [engineering/code-atlas/src/validators/atlas-validate-output.cjs:1](<../../src/validators/atlas-validate-output.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [engineering/code-atlas/src/validators/atlas-validate-output.cjs](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-8c82056dda6b3c91>) (Module)
- [moduleSchema](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-4020553b0ba368e5>) (SchemaBinding)
- [moduleCatalogSchema](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-1ea3803beeb853a0>) (SchemaBinding)
- [symbolSchema](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-9d06af446e1784dc>) (SchemaBinding)
- [schemas](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-e4d6aa33a2f38d14>) (SchemaBinding)
- [validateOutput](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-6ebdd98239e4ef16>) (FunctionDeclaration)

<a id="s-8c82056dda6b3c91"></a>

## engineering/code-atlas/src/validators/atlas-validate-output.cjs

[engineering/code-atlas/src/validators/atlas-validate-output.cjs:1](<../../src/validators/atlas-validate-output.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:1](<../../src/validators/atlas-validate-output.cjs#L1>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4020553b0ba368e5"></a>

## moduleSchema

[engineering/code-atlas/src/validators/atlas-validate-output.cjs:3](<../../src/validators/atlas-validate-output.cjs#L3>) · SchemaBinding · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [engineering/code-atlas/src/validators/atlas-validate-output.cjs](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-8c82056dda6b3c91>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 11.

- z .object({ id: z.string().min(1), name: z.string().min(1), purpose: z.string(), owns: z.string(), files: z.array(z.string()).optional(), }) .strict — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:3](<../../src/validators/atlas-validate-output.cjs#L3>)
- z .object — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:3](<../../src/validators/atlas-validate-output.cjs#L3>)
- z.string().min — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:5](<../../src/validators/atlas-validate-output.cjs#L5>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:5](<../../src/validators/atlas-validate-output.cjs#L5>)
- z.string().min — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:6](<../../src/validators/atlas-validate-output.cjs#L6>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:6](<../../src/validators/atlas-validate-output.cjs#L6>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:7](<../../src/validators/atlas-validate-output.cjs#L7>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:8](<../../src/validators/atlas-validate-output.cjs#L8>)
- 3 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1ea3803beeb853a0"></a>

## moduleCatalogSchema

[engineering/code-atlas/src/validators/atlas-validate-output.cjs:12](<../../src/validators/atlas-validate-output.cjs#L12>) · SchemaBinding · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [engineering/code-atlas/src/validators/atlas-validate-output.cjs](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-8c82056dda6b3c91>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- z.array — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:12](<../../src/validators/atlas-validate-output.cjs#L12>)
- moduleSchema.extend({ files: z.array(z.string()) }).strict — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:13](<../../src/validators/atlas-validate-output.cjs#L13>)
- moduleSchema.extend — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:13](<../../src/validators/atlas-validate-output.cjs#L13>)
- z.array — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:13](<../../src/validators/atlas-validate-output.cjs#L13>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:13](<../../src/validators/atlas-validate-output.cjs#L13>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9d06af446e1784dc"></a>

## symbolSchema

[engineering/code-atlas/src/validators/atlas-validate-output.cjs:16](<../../src/validators/atlas-validate-output.cjs#L16>) · SchemaBinding · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [engineering/code-atlas/src/validators/atlas-validate-output.cjs](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-8c82056dda6b3c91>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 41.

- z .object({ id: z.string().min(1), anchor: z.string().min(1), name: z.string().min(1), qualifiedName: z.string().min(1), kind: z.string().min(1), file: z.string().min(1), line: z.n — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:16](<../../src/validators/atlas-validate-output.cjs#L16>)
- z .object — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:16](<../../src/validators/atlas-validate-output.cjs#L16>)
- z.string().min — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:18](<../../src/validators/atlas-validate-output.cjs#L18>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:18](<../../src/validators/atlas-validate-output.cjs#L18>)
- z.string().min — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:19](<../../src/validators/atlas-validate-output.cjs#L19>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:19](<../../src/validators/atlas-validate-output.cjs#L19>)
- z.string().min — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:20](<../../src/validators/atlas-validate-output.cjs#L20>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:20](<../../src/validators/atlas-validate-output.cjs#L20>)
- 33 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e4d6aa33a2f38d14"></a>

## schemas

[engineering/code-atlas/src/validators/atlas-validate-output.cjs:40](<../../src/validators/atlas-validate-output.cjs#L40>) · SchemaBinding · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [engineering/code-atlas/src/validators/atlas-validate-output.cjs](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-8c82056dda6b3c91>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 55.

- z .object({ schemaVersion: z.literal(1), generator: z.literal( "engineering/code-atlas/src/cli/atlas-generate.cjs", ), generatedAt: z.string().datetime(), commitSha: z.string().min — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:43](<../../src/validators/atlas-validate-output.cjs#L43>)
- z .object — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:43](<../../src/validators/atlas-validate-output.cjs#L43>)
- z.literal — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:45](<../../src/validators/atlas-validate-output.cjs#L45>)
- z.literal — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:46](<../../src/validators/atlas-validate-output.cjs#L46>)
- z.string().datetime — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:49](<../../src/validators/atlas-validate-output.cjs#L49>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:49](<../../src/validators/atlas-validate-output.cjs#L49>)
- z.string().min — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:50](<../../src/validators/atlas-validate-output.cjs#L50>)
- z.string — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:50](<../../src/validators/atlas-validate-output.cjs#L50>)
- 47 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6ebdd98239e4ef16"></a>

## validateOutput

[engineering/code-atlas/src/validators/atlas-validate-output.cjs:106](<../../src/validators/atlas-validate-output.cjs#L106>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Validates the canonical machine-readable artifacts before they are written or accepted.

Purpose evidence: jsdoc.

Exported as: validateOutput ([engineering/code-atlas/src/cli/atlas-generate.cjs:1](<../../src/cli/atlas-generate.cjs#L1>)), validateOutput ([engineering/code-atlas/src/validators/atlas-validate-output.cjs:1](<../../src/validators/atlas-validate-output.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/validators/atlas-validate-output.cjs](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-8c82056dda6b3c91>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| artifacts | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [checkAtlas](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-a7bea970942f3cac>) — [engineering/code-atlas/src/cli/atlas-generate.cjs:335](<../../src/cli/atlas-generate.cjs#L335>)
- [writeAtlas](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-4cdf4f59082b89e7>) — [engineering/code-atlas/src/cli/atlas-generate.cjs:352](<../../src/cli/atlas-generate.cjs#L352>)
- [&lt;anonymous@216:125&gt;](<atlas-symbol-file-engineering--code-atlas--tests--atlas-generator.test.cjs.md#s-28ede669901169bf>) — [engineering/code-atlas/tests/atlas-generator.test.cjs:253](<../../tests/atlas-generator.test.cjs#L253>)

Unresolved / external call sites: 7.

- artifacts.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:109](<../../src/validators/atlas-validate-output.cjs#L109>)
- errors.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:111](<../../src/validators/atlas-validate-output.cjs#L111>)
- JSON.parse — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:116](<../../src/validators/atlas-validate-output.cjs#L116>)
- errors.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:118](<../../src/validators/atlas-validate-output.cjs#L118>)
- schema.safeParse — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:121](<../../src/validators/atlas-validate-output.cjs#L121>)
- errors.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:124](<../../src/validators/atlas-validate-output.cjs#L124>)
- issue.path.join — external-or-dynamic-dispatch; [engineering/code-atlas/src/validators/atlas-validate-output.cjs:125](<../../src/validators/atlas-validate-output.cjs#L125>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:253](<../../tests/atlas-generator.test.cjs#L253>) — static-call-site; coverage not established.
