# tests/integration/architecture-contract.test.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [tests/integration/architecture-contract.test.cjs:1](<../../../../tests/integration/architecture-contract.test.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [tests/integration/architecture-contract.test.cjs](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a2aed19de4f3ba5b>) (Module)
- [&lt;anonymous@14:86&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-60ca4347c543e0cd>) (ArrowFunction)
- [&lt;anonymous@14:86&gt;.&lt;anonymous@20:24&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-5aa75b69a78034a9>) (ArrowFunction)
- [&lt;anonymous@30:95&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-3ad79f1d179a4db2>) (ArrowFunction)
- [&lt;anonymous@30:95&gt;.&lt;anonymous@34:11&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-ea211370c30a9fa7>) (ArrowFunction)
- [&lt;anonymous@30:95&gt;.&lt;anonymous@51:23&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-10a8c54d90a46b1b>) (ArrowFunction)
- [&lt;anonymous@30:95&gt;.&lt;anonymous@68:7&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-9f81ac982ccbdd3d>) (ArrowFunction)
- [&lt;anonymous@30:95&gt;.&lt;anonymous@75:7&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-ec073bfb65c9d3aa>) (ArrowFunction)
- [&lt;anonymous@81:84&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-74a1e39944bdcee9>) (ArrowFunction)
- [&lt;anonymous@90:87&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a227979c37d0a340>) (ArrowFunction)
- [&lt;anonymous@90:87&gt;.&lt;anonymous@104:5&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-18ea722eb69349bd>) (ArrowFunction)
- [&lt;anonymous@117:96&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-9d3ec943065aba21>) (ArrowFunction)
- [&lt;anonymous@117:96&gt;.coreOnly](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-7c8ad5217a2c4ba6>) (FunctionDeclaration)
- [&lt;anonymous@117:96&gt;.coreOnly.&lt;anonymous@122:20&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-7d48ea9b089c18ad>) (FunctionExpression)
- [&lt;anonymous@117:96&gt;.coreOnly.&lt;anonymous@132:24&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-af81180e999fcf56>) (ArrowFunction)
- [&lt;anonymous@117:96&gt;.coreOnly.authorize](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-52cd0d82e438e235>) (ArrowFunction)
- [&lt;anonymous@229:92&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-e2f58e4a3fc39397>) (ArrowFunction)

<a id="s-a2aed19de4f3ba5b"></a>

## tests/integration/architecture-contract.test.cjs

[tests/integration/architecture-contract.test.cjs:1](<../../../../tests/integration/architecture-contract.test.cjs#L1>) · Module · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 14.

- require — module-loader; [tests/integration/architecture-contract.test.cjs:1](<../../../../tests/integration/architecture-contract.test.cjs#L1>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:2](<../../../../tests/integration/architecture-contract.test.cjs#L2>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:3](<../../../../tests/integration/architecture-contract.test.cjs#L3>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:4](<../../../../tests/integration/architecture-contract.test.cjs#L4>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:5](<../../../../tests/integration/architecture-contract.test.cjs#L5>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:6](<../../../../tests/integration/architecture-contract.test.cjs#L6>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:7](<../../../../tests/integration/architecture-contract.test.cjs#L7>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:12](<../../../../tests/integration/architecture-contract.test.cjs#L12>)
- 6 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-60ca4347c543e0cd"></a>

## &lt;anonymous@14:86&gt;

[tests/integration/architecture-contract.test.cjs:14](<../../../../tests/integration/architecture-contract.test.cjs#L14>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [tests/integration/architecture-contract.test.cjs](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a2aed19de4f3ba5b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [runtimeImports](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-f03ed73432be48ab>) — [tests/integration/architecture-contract.test.cjs:15](<../../../../tests/integration/architecture-contract.test.cjs#L15>)
- [dependencyCycles](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-519c7982a25643d8>) — [tests/integration/architecture-contract.test.cjs:27](<../../../../tests/integration/architecture-contract.test.cjs#L27>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:19](<../../../../tests/integration/architecture-contract.test.cjs#L19>)
- result.imports.map — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:20](<../../../../tests/integration/architecture-contract.test.cjs#L20>)
- Map — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:23](<../../../../tests/integration/architecture-contract.test.cjs#L23>)
- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:27](<../../../../tests/integration/architecture-contract.test.cjs#L27>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5aa75b69a78034a9"></a>

## &lt;anonymous@14:86&gt;.&lt;anonymous@20:24&gt;

[tests/integration/architecture-contract.test.cjs:20](<../../../../tests/integration/architecture-contract.test.cjs#L20>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@14:86&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-60ca4347c543e0cd>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3ad79f1d179a4db2"></a>

## &lt;anonymous@30:95&gt;

[tests/integration/architecture-contract.test.cjs:30](<../../../../tests/integration/architecture-contract.test.cjs#L30>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [tests/integration/architecture-contract.test.cjs](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a2aed19de4f3ba5b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| t | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [auditArchitecture](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-b92801371032ffaa>) — [tests/integration/architecture-contract.test.cjs:50](<../../../../tests/integration/architecture-contract.test.cjs#L50>)
- [auditArchitecture](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-b92801371032ffaa>) — [tests/integration/architecture-contract.test.cjs:67](<../../../../tests/integration/architecture-contract.test.cjs#L67>)
- [auditArchitecture](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-b92801371032ffaa>) — [tests/integration/architecture-contract.test.cjs:74](<../../../../tests/integration/architecture-contract.test.cjs#L74>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 28.

- fs.mkdtemp — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:31](<../../../../tests/integration/architecture-contract.test.cjs#L31>)
- path.join — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:32](<../../../../tests/integration/architecture-contract.test.cjs#L32>)
- os.tmpdir — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:32](<../../../../tests/integration/architecture-contract.test.cjs#L32>)
- t.after — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:34](<../../../../tests/integration/architecture-contract.test.cjs#L34>)
- Object.entries — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:45](<../../../../tests/integration/architecture-contract.test.cjs#L45>)
- fs.mkdir — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:46](<../../../../tests/integration/architecture-contract.test.cjs#L46>)
- path.dirname — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:46](<../../../../tests/integration/architecture-contract.test.cjs#L46>)
- path.join — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:46](<../../../../tests/integration/architecture-contract.test.cjs#L46>)
- 20 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ea211370c30a9fa7"></a>

## &lt;anonymous@30:95&gt;.&lt;anonymous@34:11&gt;

[tests/integration/architecture-contract.test.cjs:34](<../../../../tests/integration/architecture-contract.test.cjs#L34>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@30:95&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-3ad79f1d179a4db2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- assert.ok — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:35](<../../../../tests/integration/architecture-contract.test.cjs#L35>)
- path.resolve(root).startsWith — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:36](<../../../../tests/integration/architecture-contract.test.cjs#L36>)
- path.resolve — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:36](<../../../../tests/integration/architecture-contract.test.cjs#L36>)
- path.resolve — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:36](<../../../../tests/integration/architecture-contract.test.cjs#L36>)
- os.tmpdir — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:36](<../../../../tests/integration/architecture-contract.test.cjs#L36>)
- fs.rm — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:38](<../../../../tests/integration/architecture-contract.test.cjs#L38>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-10a8c54d90a46b1b"></a>

## &lt;anonymous@30:95&gt;.&lt;anonymous@51:23&gt;

[tests/integration/architecture-contract.test.cjs:51](<../../../../tests/integration/architecture-contract.test.cjs#L51>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@30:95&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-3ad79f1d179a4db2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9f81ac982ccbdd3d"></a>

## &lt;anonymous@30:95&gt;.&lt;anonymous@68:7&gt;

[tests/integration/architecture-contract.test.cjs:68](<../../../../tests/integration/architecture-contract.test.cjs#L68>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@30:95&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-3ad79f1d179a4db2>).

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

<a id="s-ec073bfb65c9d3aa"></a>

## &lt;anonymous@30:95&gt;.&lt;anonymous@75:7&gt;

[tests/integration/architecture-contract.test.cjs:75](<../../../../tests/integration/architecture-contract.test.cjs#L75>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@30:95&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-3ad79f1d179a4db2>).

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

<a id="s-74a1e39944bdcee9"></a>

## &lt;anonymous@81:84&gt;

[tests/integration/architecture-contract.test.cjs:81](<../../../../tests/integration/architecture-contract.test.cjs#L81>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [tests/integration/architecture-contract.test.cjs](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a2aed19de4f3ba5b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [auditArchitecture](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-b92801371032ffaa>) — [tests/integration/architecture-contract.test.cjs:82](<../../../../tests/integration/architecture-contract.test.cjs#L82>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:83](<../../../../tests/integration/architecture-contract.test.cjs#L83>)
- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:84](<../../../../tests/integration/architecture-contract.test.cjs#L84>)
- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:85](<../../../../tests/integration/architecture-contract.test.cjs#L85>)
- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:86](<../../../../tests/integration/architecture-contract.test.cjs#L86>)
- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:87](<../../../../tests/integration/architecture-contract.test.cjs#L87>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a227979c37d0a340"></a>

## &lt;anonymous@90:87&gt;

[tests/integration/architecture-contract.test.cjs:90](<../../../../tests/integration/architecture-contract.test.cjs#L90>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [tests/integration/architecture-contract.test.cjs](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a2aed19de4f3ba5b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 12.

- require — module-loader; [tests/integration/architecture-contract.test.cjs:91](<../../../../tests/integration/architecture-contract.test.cjs#L91>)
- path.resolve — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:92](<../../../../tests/integration/architecture-contract.test.cjs#L92>)
- assert.rejects — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:93](<../../../../tests/integration/architecture-contract.test.cjs#L93>)
- fs.access — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:94](<../../../../tests/integration/architecture-contract.test.cjs#L94>)
- path.join — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:94](<../../../../tests/integration/architecture-contract.test.cjs#L94>)
- assert.rejects — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:96](<../../../../tests/integration/architecture-contract.test.cjs#L96>)
- fs.access — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:96](<../../../../tests/integration/architecture-contract.test.cjs#L96>)
- path.join — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:96](<../../../../tests/integration/architecture-contract.test.cjs#L96>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-18ea722eb69349bd"></a>

## &lt;anonymous@90:87&gt;.&lt;anonymous@104:5&gt;

[tests/integration/architecture-contract.test.cjs:104](<../../../../tests/integration/architecture-contract.test.cjs#L104>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@90:87&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a227979c37d0a340>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [tests/integration/architecture-contract.test.cjs:105](<../../../../tests/integration/architecture-contract.test.cjs#L105>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- JSON.stringify — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:106](<../../../../tests/integration/architecture-contract.test.cjs#L106>)
- "a".repeat — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:109](<../../../../tests/integration/architecture-contract.test.cjs#L109>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9d3ec943065aba21"></a>

## &lt;anonymous@117:96&gt;

[tests/integration/architecture-contract.test.cjs:117](<../../../../tests/integration/architecture-contract.test.cjs#L117>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [tests/integration/architecture-contract.test.cjs](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a2aed19de4f3ba5b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- promisify(execFile) — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:209](<../../../../tests/integration/architecture-contract.test.cjs#L209>)
- promisify — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:209](<../../../../tests/integration/architecture-contract.test.cjs#L209>)
- coreOnly.toString — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:214](<../../../../tests/integration/architecture-contract.test.cjs#L214>)
- path.resolve — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:218](<../../../../tests/integration/architecture-contract.test.cjs#L218>)
- assert.deepEqual — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:223](<../../../../tests/integration/architecture-contract.test.cjs#L223>)
- JSON.parse — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:223](<../../../../tests/integration/architecture-contract.test.cjs#L223>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7c8ad5217a2c4ba6"></a>

## &lt;anonymous@117:96&gt;.coreOnly

[tests/integration/architecture-contract.test.cjs:119](<../../../../tests/integration/architecture-contract.test.cjs#L119>) · FunctionDeclaration · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

Runs real local stores/compiler in a fresh process; denies AI entry points and all fetch requests before loading core modules.

Purpose evidence: jsdoc.

Lexical owner: [&lt;anonymous@117:96&gt;](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-9d3ec943065aba21>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 40.

- require — module-loader; [tests/integration/architecture-contract.test.cjs:120](<../../../../tests/integration/architecture-contract.test.cjs#L120>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:135](<../../../../tests/integration/architecture-contract.test.cjs#L135>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:136](<../../../../tests/integration/architecture-contract.test.cjs#L136>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:137](<../../../../tests/integration/architecture-contract.test.cjs#L137>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:138](<../../../../tests/integration/architecture-contract.test.cjs#L138>)
- fs.mkdtemp — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:139](<../../../../tests/integration/architecture-contract.test.cjs#L139>)
- path.join — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:140](<../../../../tests/integration/architecture-contract.test.cjs#L140>)
- os.tmpdir — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:140](<../../../../tests/integration/architecture-contract.test.cjs#L140>)
- 32 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7d48ea9b089c18ad"></a>

## &lt;anonymous@117:96&gt;.coreOnly.&lt;anonymous@122:20&gt;

[tests/integration/architecture-contract.test.cjs:122](<../../../../tests/integration/architecture-contract.test.cjs#L122>) · FunctionExpression · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@117:96&gt;.coreOnly](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-7c8ad5217a2c4ba6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| request | any | compiler-inferred | required |
| parent | any | compiler-inferred | required |
| main | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- Module._resolveFilename( request, parent, main, ).replaceAll — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:123](<../../../../tests/integration/architecture-contract.test.cjs#L123>)
- Module._resolveFilename — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:123](<../../../../tests/integration/architecture-contract.test.cjs#L123>)
- resolved.split — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:128](<../../../../tests/integration/architecture-contract.test.cjs#L128>)
- Error — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:129](<../../../../tests/integration/architecture-contract.test.cjs#L129>)
- original.apply — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:130](<../../../../tests/integration/architecture-contract.test.cjs#L130>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-af81180e999fcf56"></a>

## &lt;anonymous@117:96&gt;.coreOnly.&lt;anonymous@132:24&gt;

[tests/integration/architecture-contract.test.cjs:132](<../../../../tests/integration/architecture-contract.test.cjs#L132>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@117:96&gt;.coreOnly](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-7c8ad5217a2c4ba6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Error — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:133](<../../../../tests/integration/architecture-contract.test.cjs#L133>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-52cd0d82e438e235"></a>

## &lt;anonymous@117:96&gt;.coreOnly.authorize

[tests/integration/architecture-contract.test.cjs:174](<../../../../tests/integration/architecture-contract.test.cjs#L174>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@117:96&gt;.coreOnly](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-7c8ad5217a2c4ba6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { entityId, permission } | { entityId: any; permission: any; } | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;"entity:read", "knowledge:read", "identity:compile"&#93;.includes — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:176](<../../../../tests/integration/architecture-contract.test.cjs#L176>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e2f58e4a3fc39397"></a>

## &lt;anonymous@229:92&gt;

[tests/integration/architecture-contract.test.cjs:229](<../../../../tests/integration/architecture-contract.test.cjs#L229>) · ArrowFunction · test · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [tests/integration/architecture-contract.test.cjs](<atlas-symbol-file-tests--integration--architecture-contract.test.cjs.md#s-a2aed19de4f3ba5b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 24.

- assert.equal — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:230](<../../../../tests/integration/architecture-contract.test.cjs#L230>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:231](<../../../../tests/integration/architecture-contract.test.cjs#L231>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:232](<../../../../tests/integration/architecture-contract.test.cjs#L232>)
- assert.equal — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:234](<../../../../tests/integration/architecture-contract.test.cjs#L234>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:235](<../../../../tests/integration/architecture-contract.test.cjs#L235>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:236](<../../../../tests/integration/architecture-contract.test.cjs#L236>)
- assert.equal — external-or-dynamic-dispatch; [tests/integration/architecture-contract.test.cjs:238](<../../../../tests/integration/architecture-contract.test.cjs#L238>)
- require — module-loader; [tests/integration/architecture-contract.test.cjs:239](<../../../../tests/integration/architecture-contract.test.cjs#L239>)
- 16 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
