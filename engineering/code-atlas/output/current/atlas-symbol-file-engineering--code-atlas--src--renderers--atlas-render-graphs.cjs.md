# engineering/code-atlas/src/renderers/atlas-render-graphs.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-6c86cab48f5afc8b>) (Module)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) (FunctionDeclaration)
- [xml.&lt;anonymous@8:5&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-b592dba668d46594>) (ArrowFunction)
- [dependencySvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-79547977310ed11b>) (FunctionDeclaration)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2a9e5471f866466c>) (ArrowFunction)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-60211323db3a1b14>) (ArrowFunction)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;.&lt;anonymous@48:9&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-ad4efbfa394fd126>) (ArrowFunction)
- [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>) (FunctionDeclaration)
- [selectCallEdges.&lt;anonymous@68:41&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-5830e0d36cb3120f>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@85:7&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2d94bc3e662b419d>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@89:7&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-e81c4e14d7a90cc1>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@91:16&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f5ccad9e2cc679bd>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@133:15&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-96169d16ade30c58>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@145:13&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2560259bad2eb89f>) (ArrowFunction)
- [callSvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f8ab58936e992f70>) (FunctionDeclaration)
- [callSvg.&lt;anonymous@168:41&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-7869d72d26953532>) (ArrowFunction)
- [callSvg.&lt;anonymous@181:17&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-24641ed4bd99ef59>) (ArrowFunction)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-137db94e732a6026>) (ArrowFunction)

<a id="s-6c86cab48f5afc8b"></a>

## engineering/code-atlas/src/renderers/atlas-render-graphs.cjs

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)
- require — module-loader; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:2](<../../src/renderers/atlas-render-graphs.cjs#L2>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-cfef17bba56e22c4"></a>

## xml

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:5](<../../src/renderers/atlas-render-graphs.cjs#L5>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Escapes text/attributes for standalone SVG; indexed source cannot inject markup.

Purpose evidence: jsdoc.

Lexical owner: [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-6c86cab48f5afc8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2a9e5471f866466c>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2a9e5471f866466c>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2a9e5471f866466c>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-60211323db3a1b14>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-60211323db3a1b14>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-137db94e732a6026>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-137db94e732a6026>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-137db94e732a6026>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-137db94e732a6026>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)

Unresolved / external call sites: 2.

- String(value).replace — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:6](<../../src/renderers/atlas-render-graphs.cjs#L6>)
- String — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:6](<../../src/renderers/atlas-render-graphs.cjs#L6>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b592dba668d46594"></a>

## xml.&lt;anonymous@8:5&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:8](<../../src/renderers/atlas-render-graphs.cjs#L8>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| character | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-79547977310ed11b"></a>

## dependencySvg

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:20](<../../src/renderers/atlas-render-graphs.cjs#L20>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Renders a deterministic adjacency matrix with hyperlinks, avoiding overlapping graph edges at repository scale.

Purpose evidence: jsdoc.

Exported as: dependencySvg ([engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-6c86cab48f5afc8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| modules | any | compiler-inferred | required |
| edges | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [render](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-843f4dd402e595c7>) — [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:616](<../../src/renderers/atlas-render-artifacts.cjs#L616>)

Unresolved / external call sites: 3.

- modules.forEach — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:35](<../../src/renderers/atlas-render-graphs.cjs#L35>)
- parts.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:60](<../../src/renderers/atlas-render-graphs.cjs#L60>)
- parts.join — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:63](<../../src/renderers/atlas-render-graphs.cjs#L63>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2a9e5471f866466c"></a>

## dependencySvg.&lt;anonymous@35:19&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:35](<../../src/renderers/atlas-render-graphs.cjs#L35>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-79547977310ed11b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| module | any | compiler-inferred | required |
| i | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [artifactPath](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e3d3323fcecb81ac>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:37](<../../src/renderers/atlas-render-graphs.cjs#L37>)
- [artifactPath](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e3d3323fcecb81ac>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:40](<../../src/renderers/atlas-render-graphs.cjs#L40>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- parts.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:43](<../../src/renderers/atlas-render-graphs.cjs#L43>)
- path.posix.relative — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- path.posix.dirname — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- modules.forEach — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:46](<../../src/renderers/atlas-render-graphs.cjs#L46>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-60211323db3a1b14"></a>

## dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:46](<../../src/renderers/atlas-render-graphs.cjs#L46>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2a9e5471f866466c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |
| j | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- edges.find — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:47](<../../src/renderers/atlas-render-graphs.cjs#L47>)
- parts.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:51](<../../src/renderers/atlas-render-graphs.cjs#L51>)
- parts.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:55](<../../src/renderers/atlas-render-graphs.cjs#L55>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ad4efbfa394fd126"></a>

## dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;.&lt;anonymous@48:9&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:48](<../../src/renderers/atlas-render-graphs.cjs#L48>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-60211323db3a1b14>).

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

No direct static call/import association found; coverage unknown.

<a id="s-8ada9bca23079bcf"></a>

## selectCallEdges

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:67](<../../src/renderers/atlas-render-graphs.cjs#L67>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Selects a bounded set of real function-to-function edges at key boundaries; the complete graph remains in JSON.

Purpose evidence: jsdoc.

Exported as: selectCallEdges ([engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-6c86cab48f5afc8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| data | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [render](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-843f4dd402e595c7>) — [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:596](<../../src/renderers/atlas-render-artifacts.cjs#L596>)

Unresolved / external call sites: 15.

- Map — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:68](<../../src/renderers/atlas-render-graphs.cjs#L68>)
- data.symbols.map — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:68](<../../src/renderers/atlas-render-graphs.cjs#L68>)
- Map — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:69](<../../src/renderers/atlas-render-graphs.cjs#L69>)
- data.symbols.find — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:84](<../../src/renderers/atlas-render-graphs.cjs#L84>)
- data.calls.filter — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:88](<../../src/renderers/atlas-render-graphs.cjs#L88>)
- edges.sort — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:91](<../../src/renderers/atlas-render-graphs.cjs#L91>)
- selected.has — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:107](<../../src/renderers/atlas-render-graphs.cjs#L107>)
- selected.set — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:108](<../../src/renderers/atlas-render-graphs.cjs#L108>)
- 7 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5830e0d36cb3120f"></a>

## selectCallEdges.&lt;anonymous@68:41&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:68](<../../src/renderers/atlas-render-graphs.cjs#L68>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2d94bc3e662b419d"></a>

## selectCallEdges.&lt;anonymous@85:7&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:85](<../../src/renderers/atlas-render-graphs.cjs#L85>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>).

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

No direct static call/import association found; coverage unknown.

<a id="s-e81c4e14d7a90cc1"></a>

## selectCallEdges.&lt;anonymous@89:7&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:89](<../../src/renderers/atlas-render-graphs.cjs#L89>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:89](<../../src/renderers/atlas-render-graphs.cjs#L89>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f5ccad9e2cc679bd"></a>

## selectCallEdges.&lt;anonymous@91:16&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:91](<../../src/renderers/atlas-render-graphs.cjs#L91>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: number (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [compare](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-94868029e00dc7c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:98](<../../src/renderers/atlas-render-graphs.cjs#L98>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:92](<../../src/renderers/atlas-render-graphs.cjs#L92>)
- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:93](<../../src/renderers/atlas-render-graphs.cjs#L93>)
- Number — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:97](<../../src/renderers/atlas-render-graphs.cjs#L97>)
- Number — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:97](<../../src/renderers/atlas-render-graphs.cjs#L97>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-96169d16ade30c58"></a>

## selectCallEdges.&lt;anonymous@133:15&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:133](<../../src/renderers/atlas-render-graphs.cjs#L133>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:134](<../../src/renderers/atlas-render-graphs.cjs#L134>)
- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:135](<../../src/renderers/atlas-render-graphs.cjs#L135>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2560259bad2eb89f"></a>

## selectCallEdges.&lt;anonymous@145:13&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:145](<../../src/renderers/atlas-render-graphs.cjs#L145>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: 0 &#124; 1 &#124; -1 (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [compare](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-94868029e00dc7c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:146](<../../src/renderers/atlas-render-graphs.cjs#L146>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:147](<../../src/renderers/atlas-render-graphs.cjs#L147>)
- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:147](<../../src/renderers/atlas-render-graphs.cjs#L147>)
- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:148](<../../src/renderers/atlas-render-graphs.cjs#L148>)
- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:148](<../../src/renderers/atlas-render-graphs.cjs#L148>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f8ab58936e992f70"></a>

## callSvg

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:167](<../../src/renderers/atlas-render-graphs.cjs#L167>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Renders actual symbol pairs as a readable call graph excerpt, linking every node to its complete caller/callee page.

Purpose evidence: jsdoc.

Exported as: callSvg ([engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-6c86cab48f5afc8b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| data | any | compiler-inferred | required |
| edges | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [artifactPath](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e3d3323fcecb81ac>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:170](<../../src/renderers/atlas-render-graphs.cjs#L170>)

**Called by (statically resolved):**

- [render](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-843f4dd402e595c7>) — [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:618](<../../src/renderers/atlas-render-artifacts.cjs#L618>)

Unresolved / external call sites: 6.

- Map — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:168](<../../src/renderers/atlas-render-graphs.cjs#L168>)
- data.symbols.map — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:168](<../../src/renderers/atlas-render-graphs.cjs#L168>)
- Math.max — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:169](<../../src/renderers/atlas-render-graphs.cjs#L169>)
- edges.forEach — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:181](<../../src/renderers/atlas-render-graphs.cjs#L181>)
- parts.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:196](<../../src/renderers/atlas-render-graphs.cjs#L196>)
- parts.join — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:197](<../../src/renderers/atlas-render-graphs.cjs#L197>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7869d72d26953532"></a>

## callSvg.&lt;anonymous@168:41&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:168](<../../src/renderers/atlas-render-graphs.cjs#L168>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f8ab58936e992f70>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-24641ed4bd99ef59"></a>

## callSvg.&lt;anonymous@181:17&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:181](<../../src/renderers/atlas-render-graphs.cjs#L181>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f8ab58936e992f70>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |
| i | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- &#91;byId.get(edge.from), byId.get(edge.to)&#93;.forEach — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>)
- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>)
- byId.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>)
- parts.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:192](<../../src/renderers/atlas-render-graphs.cjs#L192>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-137db94e732a6026"></a>

## callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;

[engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg.&lt;anonymous@181:17&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-24641ed4bd99ef59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |
| side | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [artifactPath](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e3d3323fcecb81ac>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:185](<../../src/renderers/atlas-render-graphs.cjs#L185>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [xml](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-cfef17bba56e22c4>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- parts.push — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:188](<../../src/renderers/atlas-render-graphs.cjs#L188>)
- path.posix.relative — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- path.posix.dirname — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- symbol.qualifiedName.slice — external-or-dynamic-dispatch; [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
