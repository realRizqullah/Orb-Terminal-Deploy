# tooling/code-atlas/src/renderers/atlas-render-graphs.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-b59c6891809a5d26>) (Module)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) (FunctionDeclaration)
- [xml.&lt;anonymous@8:5&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-e352ce7a5383d548>) (ArrowFunction)
- [dependencySvg](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-acd95fb7a15f255e>) (FunctionDeclaration)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f5b7169c4106d8dc>) (ArrowFunction)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-78d98f47b6ebd706>) (ArrowFunction)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;.&lt;anonymous@48:9&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-bdddba2164d8fd7d>) (ArrowFunction)
- [selectCallEdges](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-39aa629fff3f5e31>) (FunctionDeclaration)
- [selectCallEdges.&lt;anonymous@68:41&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f04535e616222c10>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@85:7&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8faa01a9c36b795e>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@89:7&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-dc8cc117a4f2622b>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@91:16&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-26eb61ad9328350d>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@133:15&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-45c7694fdc0cbee1>) (ArrowFunction)
- [selectCallEdges.&lt;anonymous@145:13&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-e01ea857e0e040ec>) (ArrowFunction)
- [callSvg](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-fdee6796cbfe95c6>) (FunctionDeclaration)
- [callSvg.&lt;anonymous@168:41&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-c86a315ef07fbbb4>) (ArrowFunction)
- [callSvg.&lt;anonymous@181:17&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-ed0875358379a4f4>) (ArrowFunction)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-3cebc4b2a4b22e57>) (ArrowFunction)

<a id="s-b59c6891809a5d26"></a>

## tooling/code-atlas/src/renderers/atlas-render-graphs.cjs

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)
- require — module-loader; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:2](<../../src/renderers/atlas-render-graphs.cjs#L2>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a13772eaaf4acbae"></a>

## xml

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:5](<../../src/renderers/atlas-render-graphs.cjs#L5>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Escapes text/attributes for standalone SVG; indexed source cannot inject markup.

Purpose evidence: jsdoc.

Lexical owner: [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-b59c6891809a5d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f5b7169c4106d8dc>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f5b7169c4106d8dc>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f5b7169c4106d8dc>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-78d98f47b6ebd706>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)
- [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-78d98f47b6ebd706>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-3cebc4b2a4b22e57>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-3cebc4b2a4b22e57>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-3cebc4b2a4b22e57>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-3cebc4b2a4b22e57>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)

Unresolved / external call sites: 2.

- String(value).replace — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:6](<../../src/renderers/atlas-render-graphs.cjs#L6>)
- String — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:6](<../../src/renderers/atlas-render-graphs.cjs#L6>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e352ce7a5383d548"></a>

## xml.&lt;anonymous@8:5&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:8](<../../src/renderers/atlas-render-graphs.cjs#L8>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>).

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

<a id="s-acd95fb7a15f255e"></a>

## dependencySvg

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:20](<../../src/renderers/atlas-render-graphs.cjs#L20>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Renders a deterministic adjacency matrix with hyperlinks, avoiding overlapping graph edges at repository scale.

Purpose evidence: jsdoc.

Exported as: dependencySvg ([tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)).

Lexical owner: [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-b59c6891809a5d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| modules | any | compiler-inferred | required |
| edges | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [render](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-de962e8ef2b15e0a>) — [tooling/code-atlas/src/renderers/atlas-render-artifacts.cjs:616](<../../src/renderers/atlas-render-artifacts.cjs#L616>)

Unresolved / external call sites: 3.

- modules.forEach — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:35](<../../src/renderers/atlas-render-graphs.cjs#L35>)
- parts.push — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:60](<../../src/renderers/atlas-render-graphs.cjs#L60>)
- parts.join — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:63](<../../src/renderers/atlas-render-graphs.cjs#L63>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f5b7169c4106d8dc"></a>

## dependencySvg.&lt;anonymous@35:19&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:35](<../../src/renderers/atlas-render-graphs.cjs#L35>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-acd95fb7a15f255e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| module | any | compiler-inferred | required |
| i | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [artifactPath](<atlas-symbol-file-tooling--code-atlas--src--utils--atlas-catalog.cjs.md#s-cce6ce084b8698fb>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:37](<../../src/renderers/atlas-render-graphs.cjs#L37>)
- [artifactPath](<atlas-symbol-file-tooling--code-atlas--src--utils--atlas-catalog.cjs.md#s-cce6ce084b8698fb>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:40](<../../src/renderers/atlas-render-graphs.cjs#L40>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- parts.push — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:43](<../../src/renderers/atlas-render-graphs.cjs#L43>)
- path.posix.relative — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- path.posix.dirname — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:44](<../../src/renderers/atlas-render-graphs.cjs#L44>)
- modules.forEach — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:46](<../../src/renderers/atlas-render-graphs.cjs#L46>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-78d98f47b6ebd706"></a>

## dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:46](<../../src/renderers/atlas-render-graphs.cjs#L46>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f5b7169c4106d8dc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |
| j | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:52](<../../src/renderers/atlas-render-graphs.cjs#L52>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- edges.find — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:47](<../../src/renderers/atlas-render-graphs.cjs#L47>)
- parts.push — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:51](<../../src/renderers/atlas-render-graphs.cjs#L51>)
- parts.push — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:55](<../../src/renderers/atlas-render-graphs.cjs#L55>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bdddba2164d8fd7d"></a>

## dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;.&lt;anonymous@48:9&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:48](<../../src/renderers/atlas-render-graphs.cjs#L48>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [dependencySvg.&lt;anonymous@35:19&gt;.&lt;anonymous@46:21&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-78d98f47b6ebd706>).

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

<a id="s-39aa629fff3f5e31"></a>

## selectCallEdges

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:67](<../../src/renderers/atlas-render-graphs.cjs#L67>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Selects a bounded set of real function-to-function edges at key boundaries; the complete graph remains in JSON.

Purpose evidence: jsdoc.

Exported as: selectCallEdges ([tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)).

Lexical owner: [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-b59c6891809a5d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| data | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [render](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-de962e8ef2b15e0a>) — [tooling/code-atlas/src/renderers/atlas-render-artifacts.cjs:596](<../../src/renderers/atlas-render-artifacts.cjs#L596>)

Unresolved / external call sites: 15.

- Map — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:68](<../../src/renderers/atlas-render-graphs.cjs#L68>)
- data.symbols.map — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:68](<../../src/renderers/atlas-render-graphs.cjs#L68>)
- Map — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:69](<../../src/renderers/atlas-render-graphs.cjs#L69>)
- data.symbols.find — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:84](<../../src/renderers/atlas-render-graphs.cjs#L84>)
- data.calls.filter — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:88](<../../src/renderers/atlas-render-graphs.cjs#L88>)
- edges.sort — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:91](<../../src/renderers/atlas-render-graphs.cjs#L91>)
- selected.has — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:107](<../../src/renderers/atlas-render-graphs.cjs#L107>)
- selected.set — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:108](<../../src/renderers/atlas-render-graphs.cjs#L108>)
- 7 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f04535e616222c10"></a>

## selectCallEdges.&lt;anonymous@68:41&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:68](<../../src/renderers/atlas-render-graphs.cjs#L68>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-39aa629fff3f5e31>).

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

<a id="s-8faa01a9c36b795e"></a>

## selectCallEdges.&lt;anonymous@85:7&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:85](<../../src/renderers/atlas-render-graphs.cjs#L85>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-39aa629fff3f5e31>).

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

<a id="s-dc8cc117a4f2622b"></a>

## selectCallEdges.&lt;anonymous@89:7&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:89](<../../src/renderers/atlas-render-graphs.cjs#L89>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-39aa629fff3f5e31>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:89](<../../src/renderers/atlas-render-graphs.cjs#L89>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-26eb61ad9328350d"></a>

## selectCallEdges.&lt;anonymous@91:16&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:91](<../../src/renderers/atlas-render-graphs.cjs#L91>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-39aa629fff3f5e31>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: number (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [compare](<atlas-symbol-file-tooling--code-atlas--src--utils--atlas-catalog.cjs.md#s-9e60ab040788b4e8>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:98](<../../src/renderers/atlas-render-graphs.cjs#L98>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:92](<../../src/renderers/atlas-render-graphs.cjs#L92>)
- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:93](<../../src/renderers/atlas-render-graphs.cjs#L93>)
- Number — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:97](<../../src/renderers/atlas-render-graphs.cjs#L97>)
- Number — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:97](<../../src/renderers/atlas-render-graphs.cjs#L97>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-45c7694fdc0cbee1"></a>

## selectCallEdges.&lt;anonymous@133:15&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:133](<../../src/renderers/atlas-render-graphs.cjs#L133>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-39aa629fff3f5e31>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:134](<../../src/renderers/atlas-render-graphs.cjs#L134>)
- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:135](<../../src/renderers/atlas-render-graphs.cjs#L135>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e01ea857e0e040ec"></a>

## selectCallEdges.&lt;anonymous@145:13&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:145](<../../src/renderers/atlas-render-graphs.cjs#L145>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [selectCallEdges](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-39aa629fff3f5e31>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: 0 &#124; 1 &#124; -1 (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [compare](<atlas-symbol-file-tooling--code-atlas--src--utils--atlas-catalog.cjs.md#s-9e60ab040788b4e8>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:146](<../../src/renderers/atlas-render-graphs.cjs#L146>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:147](<../../src/renderers/atlas-render-graphs.cjs#L147>)
- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:147](<../../src/renderers/atlas-render-graphs.cjs#L147>)
- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:148](<../../src/renderers/atlas-render-graphs.cjs#L148>)
- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:148](<../../src/renderers/atlas-render-graphs.cjs#L148>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fdee6796cbfe95c6"></a>

## callSvg

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:167](<../../src/renderers/atlas-render-graphs.cjs#L167>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Renders actual symbol pairs as a readable call graph excerpt, linking every node to its complete caller/callee page.

Purpose evidence: jsdoc.

Exported as: callSvg ([tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>)).

Lexical owner: [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-b59c6891809a5d26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| data | any | compiler-inferred | required |
| edges | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [artifactPath](<atlas-symbol-file-tooling--code-atlas--src--utils--atlas-catalog.cjs.md#s-cce6ce084b8698fb>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:170](<../../src/renderers/atlas-render-graphs.cjs#L170>)

**Called by (statically resolved):**

- [render](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-de962e8ef2b15e0a>) — [tooling/code-atlas/src/renderers/atlas-render-artifacts.cjs:618](<../../src/renderers/atlas-render-artifacts.cjs#L618>)

Unresolved / external call sites: 6.

- Map — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:168](<../../src/renderers/atlas-render-graphs.cjs#L168>)
- data.symbols.map — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:168](<../../src/renderers/atlas-render-graphs.cjs#L168>)
- Math.max — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:169](<../../src/renderers/atlas-render-graphs.cjs#L169>)
- edges.forEach — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:181](<../../src/renderers/atlas-render-graphs.cjs#L181>)
- parts.push — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:196](<../../src/renderers/atlas-render-graphs.cjs#L196>)
- parts.join — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:197](<../../src/renderers/atlas-render-graphs.cjs#L197>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c86a315ef07fbbb4"></a>

## callSvg.&lt;anonymous@168:41&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:168](<../../src/renderers/atlas-render-graphs.cjs#L168>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-fdee6796cbfe95c6>).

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

<a id="s-ed0875358379a4f4"></a>

## callSvg.&lt;anonymous@181:17&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:181](<../../src/renderers/atlas-render-graphs.cjs#L181>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-fdee6796cbfe95c6>).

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

- &#91;byId.get(edge.from), byId.get(edge.to)&#93;.forEach — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>)
- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>)
- byId.get — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>)
- parts.push — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:192](<../../src/renderers/atlas-render-graphs.cjs#L192>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3cebc4b2a4b22e57"></a>

## callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;

[tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:183](<../../src/renderers/atlas-render-graphs.cjs#L183>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [callSvg.&lt;anonymous@181:17&gt;](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-ed0875358379a4f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| symbol | any | compiler-inferred | required |
| side | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [artifactPath](<atlas-symbol-file-tooling--code-atlas--src--utils--atlas-catalog.cjs.md#s-cce6ce084b8698fb>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:185](<../../src/renderers/atlas-render-graphs.cjs#L185>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- [xml](<atlas-symbol-file-tooling--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-a13772eaaf4acbae>) — [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- parts.push — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:188](<../../src/renderers/atlas-render-graphs.cjs#L188>)
- path.posix.relative — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- path.posix.dirname — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)
- symbol.qualifiedName.slice — external-or-dynamic-dispatch; [tooling/code-atlas/src/renderers/atlas-render-graphs.cjs:189](<../../src/renderers/atlas-render-graphs.cjs#L189>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
