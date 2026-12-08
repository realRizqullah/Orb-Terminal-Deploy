# engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:1](<../../src/analyzers/atlas-analyze-ipc.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-af21d2deb57e731f>) (Module)
- [discoverIpc](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-440ba0495704fa57>) (FunctionDeclaration)
- [discoverIpc.literal](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-48392e086438a8d1>) (FunctionDeclaration)
- [discoverIpc.wrapperPrefix](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-84735d40d08d82d4>) (FunctionDeclaration)
- [discoverIpc.wrapperPrefix.find](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fe5407828e7b135f>) (FunctionDeclaration)
- [discoverIpc.wrapperPrefix.find.body](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-a35929d790b5c891>) (FunctionDeclaration)
- [discoverIpc.tableExpansion](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-729f1ffb938e98d0>) (FunctionDeclaration)
- [discoverIpc.tableExpansion.&lt;anonymous@93:57&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-a844fff9aca7357e>) (ArrowFunction)
- [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>) (FunctionDeclaration)
- [discoverIpc.visit.&lt;anonymous@190:33&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fc5141b12197e214>) (ArrowFunction)
- [discoverIpc.visit.&lt;anonymous@206:29&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-7b6921eeff909358>) (ArrowFunction)

<a id="s-af21d2deb57e731f"></a>

## engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:1](<../../src/analyzers/atlas-analyze-ipc.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:1](<../../src/analyzers/atlas-analyze-ipc.cjs#L1>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-440ba0495704fa57"></a>

## discoverIpc

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:4](<../../src/analyzers/atlas-analyze-ipc.cjs#L4>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Extracts named Electron channels and narrow local wrapper expansions without executing handlers. Dynamic patterns remain separate records.

Purpose evidence: jsdoc.

Exported as: discoverIpc ([engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:1](<../../src/analyzers/atlas-analyze-ipc.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-af21d2deb57e731f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| state | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:208](<../../src/analyzers/atlas-analyze-ipc.cjs#L208>)

**Called by (statically resolved):**

- [buildAtlas](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-4ba9dad0e01737b2>) — [engineering/code-atlas/src/cli/atlas-generate.cjs:138](<../../src/cli/atlas-generate.cjs#L138>)
- [&lt;anonymous@176:114&gt;](<atlas-symbol-file-engineering--code-atlas--tests--atlas-generator.test.cjs.md#s-c55ec82b5c4362ac>) — [engineering/code-atlas/tests/atlas-generator.test.cjs:184](<../../tests/atlas-generator.test.cjs#L184>)

Unresolved / external call sites: 3.

- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:7](<../../src/analyzers/atlas-analyze-ipc.cjs#L7>)
- /\\.test\\./.test — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:7](<../../src/analyzers/atlas-analyze-ipc.cjs#L7>)
- Map — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:8](<../../src/analyzers/atlas-analyze-ipc.cjs#L8>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:184](<../../tests/atlas-generator.test.cjs#L184>) — static-call-site; coverage not established.
- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-48392e086438a8d1"></a>

## discoverIpc.literal

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:10](<../../src/analyzers/atlas-analyze-ipc.cjs#L10>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Obtains only literal values; interpolated values are never guessed.

Purpose evidence: jsdoc.

Lexical owner: [discoverIpc](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-440ba0495704fa57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [discoverIpc.tableExpansion.&lt;anonymous@93:57&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-a844fff9aca7357e>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:102](<../../src/analyzers/atlas-analyze-ipc.cjs#L102>)
- [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:138](<../../src/analyzers/atlas-analyze-ipc.cjs#L138>)

Unresolved / external call sites: 2.

- ts.isStringLiteral — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:12](<../../src/analyzers/atlas-analyze-ipc.cjs#L12>)
- ts.isNoSubstitutionTemplateLiteral — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:12](<../../src/analyzers/atlas-analyze-ipc.cjs#L12>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-84735d40d08d82d4"></a>

## discoverIpc.wrapperPrefix

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:17](<../../src/analyzers/atlas-analyze-ipc.cjs#L17>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Recognizes the reviewed local AI handle wrapper from its own declaration and ipcMain.handle template.

Purpose evidence: jsdoc.

Lexical owner: [discoverIpc](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-440ba0495704fa57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| expression | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [discoverIpc.wrapperPrefix.find](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fe5407828e7b135f>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:54](<../../src/analyzers/atlas-analyze-ipc.cjs#L54>)

**Called by (statically resolved):**

- [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:135](<../../src/analyzers/atlas-analyze-ipc.cjs#L135>)

Unresolved / external call sites: 4.

- state.recordFor — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:18](<../../src/analyzers/atlas-analyze-ipc.cjs#L18>)
- wrapperCache.has — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:20](<../../src/analyzers/atlas-analyze-ipc.cjs#L20>)
- wrapperCache.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:20](<../../src/analyzers/atlas-analyze-ipc.cjs#L20>)
- wrapperCache.set — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:55](<../../src/analyzers/atlas-analyze-ipc.cjs#L55>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-fe5407828e7b135f"></a>

## discoverIpc.wrapperPrefix.find

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:23](<../../src/analyzers/atlas-analyze-ipc.cjs#L23>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Checks the bound wrapper's syntax for a direct channel-prefix template.

Purpose evidence: jsdoc.

Lexical owner: [discoverIpc.wrapperPrefix](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-84735d40d08d82d4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [discoverIpc.wrapperPrefix.find.body](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-a35929d790b5c891>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:50](<../../src/analyzers/atlas-analyze-ipc.cjs#L50>)

**Called by (statically resolved):**

- [discoverIpc.wrapperPrefix](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-84735d40d08d82d4>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:54](<../../src/analyzers/atlas-analyze-ipc.cjs#L54>)

Unresolved / external call sites: 3.

- state.nodeRecords.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:25](<../../src/analyzers/atlas-analyze-ipc.cjs#L25>)
- node.parameters&#91;0&#93;.name.getText — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:28](<../../src/analyzers/atlas-analyze-ipc.cjs#L28>)
- ts.forEachChild — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:52](<../../src/analyzers/atlas-analyze-ipc.cjs#L52>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-a35929d790b5c891"></a>

## discoverIpc.wrapperPrefix.find.body

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:30](<../../src/analyzers/atlas-analyze-ipc.cjs#L30>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Scans the wrapper body for ipcMain.handle(&#96;${parameter}&#96;) without evaluating it.

Purpose evidence: jsdoc.

Lexical owner: [discoverIpc.wrapperPrefix.find](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fe5407828e7b135f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| child | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [discoverIpc.wrapperPrefix.find](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fe5407828e7b135f>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:50](<../../src/analyzers/atlas-analyze-ipc.cjs#L50>)

Unresolved / external call sites: 6.

- ts.isCallExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:32](<../../src/analyzers/atlas-analyze-ipc.cjs#L32>)
- ts.isPropertyAccessExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:33](<../../src/analyzers/atlas-analyze-ipc.cjs#L33>)
- child.expression.expression.getText — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:34](<../../src/analyzers/atlas-analyze-ipc.cjs#L34>)
- ts.isTemplateExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:40](<../../src/analyzers/atlas-analyze-ipc.cjs#L40>)
- channel.templateSpans&#91;0&#93;.expression.getText — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:42](<../../src/analyzers/atlas-analyze-ipc.cjs#L42>)
- ts.forEachChild — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:48](<../../src/analyzers/atlas-analyze-ipc.cjs#L48>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-729f1ffb938e98d0"></a>

## discoverIpc.tableExpansion

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:59](<../../src/analyzers/atlas-analyze-ipc.cjs#L59>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Expands an Object.entries operation table only when its initializer and keys are statically literal.

Purpose evidence: jsdoc.

Lexical owner: [discoverIpc](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-440ba0495704fa57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |
| channel | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:187](<../../src/analyzers/atlas-analyze-ipc.cjs#L187>)

Unresolved / external call sites: 12.

- ts.isTemplateExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:61](<../../src/analyzers/atlas-analyze-ipc.cjs#L61>)
- ts.isForOfStatement — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:67](<../../src/analyzers/atlas-analyze-ipc.cjs#L67>)
- ts.isVariableDeclarationList — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:68](<../../src/analyzers/atlas-analyze-ipc.cjs#L68>)
- ts.isArrayBindingPattern — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:72](<../../src/analyzers/atlas-analyze-ipc.cjs#L72>)
- binding.elements&#91;0&#93;?.name?.getText — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:73](<../../src/analyzers/atlas-analyze-ipc.cjs#L73>)
- channel.templateSpans&#91;0&#93;.expression.getText — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:74](<../../src/analyzers/atlas-analyze-ipc.cjs#L74>)
- ts.isCallExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:79](<../../src/analyzers/atlas-analyze-ipc.cjs#L79>)
- entries.expression.getText — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:80](<../../src/analyzers/atlas-analyze-ipc.cjs#L80>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-a844fff9aca7357e"></a>

## discoverIpc.tableExpansion.&lt;anonymous@93:57&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:93](<../../src/analyzers/atlas-analyze-ipc.cjs#L93>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discoverIpc.tableExpansion](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-729f1ffb938e98d0>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| property | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [discoverIpc.literal](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-48392e086438a8d1>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:102](<../../src/analyzers/atlas-analyze-ipc.cjs#L102>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- ts.isPropertyAssignment — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:95](<../../src/analyzers/atlas-analyze-ipc.cjs#L95>)
- ts.isMethodDeclaration — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:96](<../../src/analyzers/atlas-analyze-ipc.cjs#L96>)
- ts.isComputedPropertyName — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:97](<../../src/analyzers/atlas-analyze-ipc.cjs#L97>)
- ts.isIdentifier — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:100](<../../src/analyzers/atlas-analyze-ipc.cjs#L100>)
- ts.isPropertyAssignment — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:103](<../../src/analyzers/atlas-analyze-ipc.cjs#L103>)
- state.recordFor — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:104](<../../src/analyzers/atlas-analyze-ipc.cjs#L104>)
- state.recordFor — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:105](<../../src/analyzers/atlas-analyze-ipc.cjs#L105>)

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-fdfdf6846147da75"></a>

## discoverIpc.visit

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:117](<../../src/analyzers/atlas-analyze-ipc.cjs#L117>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Records boundary syntax independently from ordinary function calls and runtime reachability.

Purpose evidence: jsdoc.

Lexical owner: [discoverIpc](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-440ba0495704fa57>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |
| owner | any | compiler-inferred | optional, default present |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [discoverIpc.wrapperPrefix](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-84735d40d08d82d4>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:135](<../../src/analyzers/atlas-analyze-ipc.cjs#L135>)
- [discoverIpc.literal](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-48392e086438a8d1>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:138](<../../src/analyzers/atlas-analyze-ipc.cjs#L138>)
- [discoverIpc.tableExpansion](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-729f1ffb938e98d0>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:187](<../../src/analyzers/atlas-analyze-ipc.cjs#L187>)

**Called by (statically resolved):**

- [discoverIpc.visit.&lt;anonymous@206:29&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-7b6921eeff909358>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:206](<../../src/analyzers/atlas-analyze-ipc.cjs#L206>)
- [discoverIpc](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-440ba0495704fa57>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:208](<../../src/analyzers/atlas-analyze-ipc.cjs#L208>)

Unresolved / external call sites: 19.

- state.nodeRecords.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:118](<../../src/analyzers/atlas-analyze-ipc.cjs#L118>)
- ts.isCallExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:119](<../../src/analyzers/atlas-analyze-ipc.cjs#L119>)
- ts.isPropertyAccessExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:121](<../../src/analyzers/atlas-analyze-ipc.cjs#L121>)
- ts.isPropertyAccessExpression — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:124](<../../src/analyzers/atlas-analyze-ipc.cjs#L124>)
- expression.expression.getText — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:125](<../../src/analyzers/atlas-analyze-ipc.cjs#L125>)
- &#91;"ipcMain", "trustedIpc"&#93;.includes — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:128](<../../src/analyzers/atlas-analyze-ipc.cjs#L128>)
- ts.isIdentifier — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:131](<../../src/analyzers/atlas-analyze-ipc.cjs#L131>)
- ts.isIdentifier — external-or-dynamic-dispatch; [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:134](<../../src/analyzers/atlas-analyze-ipc.cjs#L134>)
- 11 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-fc5141b12197e214"></a>

## discoverIpc.visit.&lt;anonymous@190:33&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:190](<../../src/analyzers/atlas-analyze-ipc.cjs#L190>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entry | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-7b6921eeff909358"></a>

## discoverIpc.visit.&lt;anonymous@206:29&gt;

[engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:206](<../../src/analyzers/atlas-analyze-ipc.cjs#L206>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| child | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [discoverIpc.visit](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-fdfdf6846147da75>) — [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:206](<../../src/analyzers/atlas-analyze-ipc.cjs#L206>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [engineering/code-atlas/tests/atlas-generator.test.cjs:10](<../../tests/atlas-generator.test.cjs#L10>) — file-import-only; coverage not established.
