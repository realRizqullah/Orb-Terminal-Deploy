# scripts/acceptance/electron-agent-gateway-smoke.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-agent-gateway-smoke.cjs:1](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-agent-gateway-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-6d45ba981b9ba769>) (Module)
- [main](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-214153c2fd012674>) (FunctionDeclaration)
- [main.&lt;anonymous@18:32&gt;](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-413ff08af64718de>) (ArrowFunction)
- [main.&lt;anonymous@19:35&gt;](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-6cc02b0ccc438ca9>) (ArrowFunction)
- [&lt;anonymous@31:14&gt;](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-fc74e7b966f14a5a>) (ArrowFunction)

<a id="s-6d45ba981b9ba769"></a>

## scripts/acceptance/electron-agent-gateway-smoke.cjs

[scripts/acceptance/electron-agent-gateway-smoke.cjs:1](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-214153c2fd012674>) — [scripts/acceptance/electron-agent-gateway-smoke.cjs:31](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L31>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:1](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L1>)
- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:2](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:3](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L3>)
- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:4](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L4>)
- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:5](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L5>)
- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:6](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L6>)
- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:7](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L7>)
- require — module-loader; [scripts/acceptance/electron-agent-gateway-smoke.cjs:8](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L8>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-214153c2fd012674"></a>

## main

[scripts/acceptance/electron-agent-gateway-smoke.cjs:11](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L11>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Checks the retained Agent construction and assignment service after the Gateway Engine path was removed.

Purpose evidence: jsdoc.

Lexical owner: [scripts/acceptance/electron-agent-gateway-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-6d45ba981b9ba769>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [AgentStore.constructor](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-9b6fe2fdf076ccf2>) — [scripts/acceptance/electron-agent-gateway-smoke.cjs:14](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L14>)
- [AgentStore.create](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-1ee838559dd8895e>) — [scripts/acceptance/electron-agent-gateway-smoke.cjs:15](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L15>)
- [validateConstruction](<atlas-symbol-file-electron--ai--agents--agent-construction.cjs.md#s-13f8ca23485f6a7c>) — [scripts/acceptance/electron-agent-gateway-smoke.cjs:17](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L17>)

**Called by (statically resolved):**

- [scripts/acceptance/electron-agent-gateway-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-6d45ba981b9ba769>) — [scripts/acceptance/electron-agent-gateway-smoke.cjs:31](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L31>)

Unresolved / external call sites: 20.

- fs.mkdtemp — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:12](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L12>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:12](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L12>)
- os.tmpdir — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:12](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L12>)
- randomUUID — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:15](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L15>)
- assert.ok — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:18](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L18>)
- graph.nodes.some — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:18](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L18>)
- assert.equal — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:19](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L19>)
- graph.nodes.some — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:19](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L19>)
- 12 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-agent-gateway-smoke.cjs:31](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L31>) — static-call-site; coverage not established.

<a id="s-413ff08af64718de"></a>

## main.&lt;anonymous@18:32&gt;

[scripts/acceptance/electron-agent-gateway-smoke.cjs:18](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L18>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-214153c2fd012674>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6cc02b0ccc438ca9"></a>

## main.&lt;anonymous@19:35&gt;

[scripts/acceptance/electron-agent-gateway-smoke.cjs:19](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L19>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-214153c2fd012674>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fc74e7b966f14a5a"></a>

## &lt;anonymous@31:14&gt;

[scripts/acceptance/electron-agent-gateway-smoke.cjs:31](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L31>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-agent-gateway-smoke.cjs](<atlas-symbol-file-scripts--acceptance--electron-agent-gateway-smoke.cjs.md#s-6d45ba981b9ba769>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-agent-gateway-smoke.cjs:32](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L32>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
