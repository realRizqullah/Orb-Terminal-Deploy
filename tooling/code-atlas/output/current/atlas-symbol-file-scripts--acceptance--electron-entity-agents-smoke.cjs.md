# scripts/acceptance/electron-entity-agents-smoke.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-entity-agents-smoke.cjs:1](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-entity-agents-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-7153cef18dd6c471>) (Module)
- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>) (FunctionDeclaration)
- [main.&lt;anonymous@31:26&gt;](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-be2358a098a2013e>) (ArrowFunction)
- [main.&lt;anonymous@37:24&gt;](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-d278dc39e2681ad2>) (ArrowFunction)
- [main.openAssignments](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-329482b930d4c114>) (ArrowFunction)
- [&lt;anonymous@95:14&gt;](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-df1c8b772b409bd8>) (ArrowFunction)

<a id="s-7153cef18dd6c471"></a>

## scripts/acceptance/electron-entity-agents-smoke.cjs

[scripts/acceptance/electron-entity-agents-smoke.cjs:1](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:95](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L95>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:1](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L1>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:2](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:3](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L3>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:4](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L4>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:5](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L5>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:6](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L6>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>)
- main().catch — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:95](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L95>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2c78af71e5677987"></a>

## main

[scripts/acceptance/electron-entity-agents-smoke.cjs:10](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L10>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Exercises assigned Agent construction, scoped chat, reuse across Entities and the removed Engine UI boundary.

Purpose evidence: jsdoc.

Lexical owner: [scripts/acceptance/electron-entity-agents-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-7153cef18dd6c471>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [createChip](<atlas-symbol-file-scripts--acceptance--electron-worldview-smoke.cjs.md#s-b5a3dcd15adcf63d>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:34](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L34>)
- [readChips](<atlas-symbol-file-scripts--acceptance--electron-worldview-smoke.cjs.md#s-422285efe4868031>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:35](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L35>)
- [main.openAssignments](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-329482b930d4c114>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:50](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L50>)
- [main.openAssignments](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-329482b930d4c114>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:64](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L64>)
- [createChip](<atlas-symbol-file-scripts--acceptance--electron-worldview-smoke.cjs.md#s-b5a3dcd15adcf63d>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:78](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L78>)
- [main.openAssignments](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-329482b930d4c114>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:79](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L79>)

**Called by (statically resolved):**

- [scripts/acceptance/electron-entity-agents-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-7153cef18dd6c471>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:95](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L95>)

Unresolved / external call sites: 103.

- fs.mkdtemp — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:11](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L11>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:11](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L11>)
- os.tmpdir — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:11](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L11>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:12](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L12>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:12](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L12>)
- fs.mkdir — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:16](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L16>)
- fs.mkdir — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:17](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L17>)
- fs.mkdir — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:18](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L18>)
- 95 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-entity-agents-smoke.cjs:95](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L95>) — static-call-site; coverage not established.

<a id="s-be2358a098a2013e"></a>

## main.&lt;anonymous@31:26&gt;

[scripts/acceptance/electron-entity-agents-smoke.cjs:31](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L31>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- errors.push — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:31](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L31>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d278dc39e2681ad2"></a>

## main.&lt;anonymous@37:24&gt;

[scripts/acceptance/electron-entity-agents-smoke.cjs:37](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L37>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| { root, entityId, repository } | { root: any; entityId: any; repository: any; } | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- process.getBuiltinModule("node:module").createRequire — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:38](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L38>)
- process.getBuiltinModule — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:38](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L38>)
- require(repository + "/electron/domains/entity/worldview-store.cjs").assignWorldViewFiles — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:39](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L39>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:39](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L39>)
- require(repository + "/electron/domains/entity/knowledge/knowledge-store.cjs").saveKnowledgeIndex — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:40](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L40>)
- require — module-loader; [scripts/acceptance/electron-entity-agents-smoke.cjs:40](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L40>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-329482b930d4c114"></a>

## main.openAssignments

[scripts/acceptance/electron-entity-agents-smoke.cjs:42](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L42>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:50](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L50>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:64](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L64>)
- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-2c78af71e5677987>) — [scripts/acceptance/electron-entity-agents-smoke.cjs:79](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L79>)

Unresolved / external call sites: 11.

- page.getByRole — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:43](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L43>)
- button.isVisible — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:44](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L44>)
- button.click — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:44](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L44>)
- page.getByRole("list", { name: "WorldView chips", exact: true }).getByRole("button", { name, exact: true }).focus — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:45](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L45>)
- page.getByRole("list", { name: "WorldView chips", exact: true }).getByRole — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:45](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L45>)
- page.getByRole — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:45](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L45>)
- page.keyboard.press — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:46](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L46>)
- page.getByRole("button", { name: "More entity options", exact: true }).click — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:47](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L47>)
- 3 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-entity-agents-smoke.cjs:50](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L50>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:64](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L64>) — static-call-site; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:79](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L79>) — static-call-site; coverage not established.

<a id="s-df1c8b772b409bd8"></a>

## &lt;anonymous@95:14&gt;

[scripts/acceptance/electron-entity-agents-smoke.cjs:95](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L95>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-entity-agents-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-agents-smoke.cjs.md#s-7153cef18dd6c471>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-agents-smoke.cjs:96](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L96>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
