# scripts/operator/knowledge-review.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/operator/knowledge-review.cjs:1](<../../../../scripts/operator/knowledge-review.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/operator/knowledge-review.cjs](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-07ee7bb222103a6a>) (Module)
- [main](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-e25f39a38e6fc23d>) (FunctionDeclaration)
- [main.&lt;anonymous@50:7&gt;](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-18daef71583c0008>) (ArrowFunction)
- [&lt;anonymous@78:14&gt;](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-f4c97de1eb833e51>) (ArrowFunction)

<a id="s-07ee7bb222103a6a"></a>

## scripts/operator/knowledge-review.cjs

[scripts/operator/knowledge-review.cjs:1](<../../../../scripts/operator/knowledge-review.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-e25f39a38e6fc23d>) — [scripts/operator/knowledge-review.cjs:78](<../../../../scripts/operator/knowledge-review.cjs#L78>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [scripts/operator/knowledge-review.cjs:5](<../../../../scripts/operator/knowledge-review.cjs#L5>)
- require — module-loader; [scripts/operator/knowledge-review.cjs:9](<../../../../scripts/operator/knowledge-review.cjs#L9>)
- require — module-loader; [scripts/operator/knowledge-review.cjs:10](<../../../../scripts/operator/knowledge-review.cjs#L10>)
- main().catch — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:78](<../../../../scripts/operator/knowledge-review.cjs#L78>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e25f39a38e6fc23d"></a>

## main

[scripts/operator/knowledge-review.cjs:11](<../../../../scripts/operator/knowledge-review.cjs#L11>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/operator/knowledge-review.cjs](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-07ee7bb222103a6a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [KnowledgeStore.constructor](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-50b83f55aadf1e17>) — [scripts/operator/knowledge-review.cjs:27](<../../../../scripts/operator/knowledge-review.cjs#L27>)
- [KnowledgeStore.checkBoundary](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-f55db66529327881>) — [scripts/operator/knowledge-review.cjs:33](<../../../../scripts/operator/knowledge-review.cjs#L33>)
- [KnowledgeStore.proposals](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-6b7cd8fa332606a7>) — [scripts/operator/knowledge-review.cjs:36](<../../../../scripts/operator/knowledge-review.cjs#L36>)
- [KnowledgeStore.latest](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-44a6d29ca92b7075>) — [scripts/operator/knowledge-review.cjs:37](<../../../../scripts/operator/knowledge-review.cjs#L37>)
- [KnowledgeStore.approve](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-b191e90e59bb2198>) — [scripts/operator/knowledge-review.cjs:40](<../../../../scripts/operator/knowledge-review.cjs#L40>)
- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) — [scripts/operator/knowledge-review.cjs:53](<../../../../scripts/operator/knowledge-review.cjs#L53>)
- [hash](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-04f377c7c46efc8d>) — [scripts/operator/knowledge-review.cjs:58](<../../../../scripts/operator/knowledge-review.cjs#L58>)
- [readResearchSource](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-deae9769ed5bd877>) — [scripts/operator/knowledge-review.cjs:58](<../../../../scripts/operator/knowledge-review.cjs#L58>)
- [KnowledgeStore.retrieve](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-3704d9e2e744e8a8>) — [scripts/operator/knowledge-review.cjs:66](<../../../../scripts/operator/knowledge-review.cjs#L66>)

**Called by (statically resolved):**

- [scripts/operator/knowledge-review.cjs](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-07ee7bb222103a6a>) — [scripts/operator/knowledge-review.cjs:78](<../../../../scripts/operator/knowledge-review.cjs#L78>)

Unresolved / external call sites: 13.

- process.argv.slice — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:12](<../../../../scripts/operator/knowledge-review.cjs#L12>)
- /^--&#91;a-z-&#93;+$/.test — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:16](<../../../../scripts/operator/knowledge-review.cjs#L16>)
- Object.hasOwn — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:18](<../../../../scripts/operator/knowledge-review.cjs#L18>)
- Error — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:20](<../../../../scripts/operator/knowledge-review.cjs#L20>)
- Error — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:24](<../../../../scripts/operator/knowledge-review.cjs#L24>)
- fs.realpath — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:28](<../../../../scripts/operator/knowledge-review.cjs#L28>)
- fs.realpath — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:29](<../../../../scripts/operator/knowledge-review.cjs#L29>)
- Number — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:42](<../../../../scripts/operator/knowledge-review.cjs#L42>)
- 5 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-18daef71583c0008"></a>

## main.&lt;anonymous@50:7&gt;

[scripts/operator/knowledge-review.cjs:50](<../../../../scripts/operator/knowledge-review.cjs#L50>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-e25f39a38e6fc23d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readResearchSource](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-deae9769ed5bd877>) — [scripts/operator/knowledge-review.cjs:50](<../../../../scripts/operator/knowledge-review.cjs#L50>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f4c97de1eb833e51"></a>

## &lt;anonymous@78:14&gt;

[scripts/operator/knowledge-review.cjs:78](<../../../../scripts/operator/knowledge-review.cjs#L78>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/operator/knowledge-review.cjs](<atlas-symbol-file-scripts--operator--knowledge-review.cjs.md#s-07ee7bb222103a6a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/operator/knowledge-review.cjs:79](<../../../../scripts/operator/knowledge-review.cjs#L79>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
