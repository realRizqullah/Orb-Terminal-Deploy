# electron/ai/agents/entity-agent-protocol.test.cjs: symbols

[Atlas](<atlas-index.md>) / [Assigned Agents and jurisdiction](<atlas-module-agents.md>) / [electron/ai/agents/entity-agent-protocol.test.cjs:1](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/agents/entity-agent-protocol.test.cjs](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-e22b7bcb2a67d97f>) (Module)
- [response](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-36666b30d78544f7>) (FunctionDeclaration)
- [&lt;anonymous@14:102&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-08e3d3b7a6bf8224>) (ArrowFunction)
- [&lt;anonymous@14:102&gt;.&lt;anonymous@28:19&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-ce464ae0e0549b5e>) (ArrowFunction)
- [&lt;anonymous@14:102&gt;.&lt;anonymous@32:5&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-b0325c706530643f>) (ArrowFunction)
- [&lt;anonymous@14:102&gt;.&lt;anonymous@35:17&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-d69875d22be44972>) (ArrowFunction)
- [&lt;anonymous@40:91&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-9f0dcb134e08d6e8>) (ArrowFunction)
- [&lt;anonymous@40:91&gt;.&lt;anonymous@42:46&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-fe0e2c24575473db>) (ArrowFunction)
- [&lt;anonymous@40:91&gt;.complete](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-0a6735ed9885d0a8>) (ArrowFunction)
- [&lt;anonymous@40:91&gt;.dispatch](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-2a564632e7480bd9>) (ArrowFunction)
- [&lt;anonymous@74:85&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-b37c13f3f6513e8c>) (ArrowFunction)
- [&lt;anonymous@74:85&gt;.&lt;anonymous@86:19&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-9f47a97b591f9ac1>) (ArrowFunction)

<a id="s-e22b7bcb2a67d97f"></a>

## electron/ai/agents/entity-agent-protocol.test.cjs

[electron/ai/agents/entity-agent-protocol.test.cjs:1](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L1>) · Module · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- require — module-loader; [electron/ai/agents/entity-agent-protocol.test.cjs:1](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L1>)
- require — module-loader; [electron/ai/agents/entity-agent-protocol.test.cjs:2](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L2>)
- require — module-loader; [electron/ai/agents/entity-agent-protocol.test.cjs:6](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L6>)
- require — module-loader; [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>)
- test — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:14](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L14>)
- test — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:40](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L40>)
- test — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:74](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L74>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-36666b30d78544f7"></a>

## response

[electron/ai/agents/entity-agent-protocol.test.cjs:10](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L10>) · FunctionDeclaration · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

Wraps test-only protocol output in the existing completion response contract.

Purpose evidence: jsdoc.

Lexical owner: [electron/ai/agents/entity-agent-protocol.test.cjs](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-e22b7bcb2a67d97f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: { content: any; finishReason: string; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@14:102&gt;.&lt;anonymous@28:19&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-ce464ae0e0549b5e>) — [electron/ai/agents/entity-agent-protocol.test.cjs:28](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L28>)
- [&lt;anonymous@40:91&gt;.complete](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-0a6735ed9885d0a8>) — [electron/ai/agents/entity-agent-protocol.test.cjs:51](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L51>)
- [&lt;anonymous@74:85&gt;.&lt;anonymous@86:19&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-9f47a97b591f9ac1>) — [electron/ai/agents/entity-agent-protocol.test.cjs:86](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L86>)

Unresolved / external call sites: 1.

- JSON.stringify — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:11](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L11>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:28](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L28>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agent-protocol.test.cjs:51](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L51>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agent-protocol.test.cjs:86](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L86>) — static-call-site; coverage not established.

<a id="s-08e3d3b7a6bf8224"></a>

## &lt;anonymous@14:102&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:14](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L14>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/agents/entity-agent-protocol.test.cjs](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-e22b7bcb2a67d97f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- "a".repeat — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:21](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L21>)
- assert.throws — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:28](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L28>)
- assert.throws — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:31](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L31>)
- assert.throws — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:35](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L35>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ce464ae0e0549b5e"></a>

## &lt;anonymous@14:102&gt;.&lt;anonymous@28:19&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:28](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L28>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@14:102&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-08e3d3b7a6bf8224>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.test.cjs:28](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L28>)
- [response](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-36666b30d78544f7>) — [electron/ai/agents/entity-agent-protocol.test.cjs:28](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L28>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b0325c706530643f"></a>

## &lt;anonymous@14:102&gt;.&lt;anonymous@32:5&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:32](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L32>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@14:102&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-08e3d3b7a6bf8224>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.test.cjs:32](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L32>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d69875d22be44972"></a>

## &lt;anonymous@14:102&gt;.&lt;anonymous@35:17&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:35](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L35>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@14:102&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-08e3d3b7a6bf8224>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.test.cjs:35](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L35>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9f0dcb134e08d6e8"></a>

## &lt;anonymous@40:91&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:40](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L40>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/agents/entity-agent-protocol.test.cjs](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-e22b7bcb2a67d97f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [runEntityProtocol](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-2571354a353c1651>) — [electron/ai/agents/entity-agent-protocol.test.cjs:47](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L47>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- Array.from — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:42](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L42>)
- assert.rejects — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:46](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L46>)
- AbortController — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:60](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L60>)
- assert.equal — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:71](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L71>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fe0e2c24575473db"></a>

## &lt;anonymous@40:91&gt;.&lt;anonymous@42:46&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:42](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L42>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@40:91&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-9f0dcb134e08d6e8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| _ | any | compiler-inferred | required |
| index | any | compiler-inferred | required |

Returns: { role: string; content: string; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0a6735ed9885d0a8"></a>

## &lt;anonymous@40:91&gt;.complete

[electron/ai/agents/entity-agent-protocol.test.cjs:48](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L48>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@40:91&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-9f0dcb134e08d6e8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| request | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [response](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-36666b30d78544f7>) — [electron/ai/agents/entity-agent-protocol.test.cjs:51](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L51>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- assert.ok — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:50](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L50>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2a564632e7480bd9"></a>

## &lt;anonymous@40:91&gt;.dispatch

[electron/ai/agents/entity-agent-protocol.test.cjs:62](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L62>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@40:91&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-9f0dcb134e08d6e8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b37c13f3f6513e8c"></a>

## &lt;anonymous@74:85&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:74](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L74>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/agents/entity-agent-protocol.test.cjs](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-e22b7bcb2a67d97f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- assert.throws — external-or-dynamic-dispatch; [electron/ai/agents/entity-agent-protocol.test.cjs:86](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L86>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9f47a97b591f9ac1"></a>

## &lt;anonymous@74:85&gt;.&lt;anonymous@86:19&gt;

[electron/ai/agents/entity-agent-protocol.test.cjs:86](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L86>) · ArrowFunction · test · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@74:85&gt;](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-b37c13f3f6513e8c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.test.cjs:86](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L86>)
- [response](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.test.cjs.md#s-36666b30d78544f7>) — [electron/ai/agents/entity-agent-protocol.test.cjs:86](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L86>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
