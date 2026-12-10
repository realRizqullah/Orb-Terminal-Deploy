# scripts/fixtures/legacy-agents.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/fixtures/legacy-agents.cjs:1](<../../../../scripts/fixtures/legacy-agents.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/fixtures/legacy-agents.cjs](<atlas-symbol-file-scripts--fixtures--legacy-agents.cjs.md#s-bf429d15decc62ba>) (Module)
- [AgentStore](<atlas-symbol-file-scripts--fixtures--legacy-agents.cjs.md#s-acce7c85d61089bf>) (ClassDeclaration)
- [AgentStore.constructor](<atlas-symbol-file-scripts--fixtures--legacy-agents.cjs.md#s-765843116c528389>) (Constructor)

<a id="s-bf429d15decc62ba"></a>

## scripts/fixtures/legacy-agents.cjs

[scripts/fixtures/legacy-agents.cjs:1](<../../../../scripts/fixtures/legacy-agents.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [scripts/fixtures/legacy-agents.cjs:5](<../../../../scripts/fixtures/legacy-agents.cjs#L5>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/agent-construction.test.cjs:6](<../../../../electron/ai/agents/agent-construction.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:9](<../../../../electron/ai/agents/agent-store.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-acce7c85d61089bf"></a>

## AgentStore

[scripts/fixtures/legacy-agents.cjs:6](<../../../../scripts/fixtures/legacy-agents.cjs#L6>) · ClassDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: AgentStore ([scripts/fixtures/legacy-agents.cjs:1](<../../../../scripts/fixtures/legacy-agents.cjs#L1>)).

Lexical owner: [scripts/fixtures/legacy-agents.cjs](<atlas-symbol-file-scripts--fixtures--legacy-agents.cjs.md#s-bf429d15decc62ba>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/agent-construction.test.cjs:6](<../../../../electron/ai/agents/agent-construction.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:9](<../../../../electron/ai/agents/agent-store.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-765843116c528389"></a>

## AgentStore.constructor

[scripts/fixtures/legacy-agents.cjs:7](<../../../../scripts/fixtures/legacy-agents.cjs#L7>) · Constructor · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [AgentStore](<atlas-symbol-file-scripts--fixtures--legacy-agents.cjs.md#s-acce7c85d61089bf>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |
| decodeImage | any | compiler-inferred | required |

Returns: AgentStore (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@8:104&gt;](<atlas-symbol-file-electron--ai--agents--agent-construction.test.cjs.md#s-3c4e992af342c65c>) — [electron/ai/agents/agent-construction.test.cjs:22](<../../../../electron/ai/agents/agent-construction.test.cjs#L22>)
- [&lt;anonymous@8:104&gt;](<atlas-symbol-file-electron--ai--agents--agent-construction.test.cjs.md#s-3c4e992af342c65c>) — [electron/ai/agents/agent-construction.test.cjs:51](<../../../../electron/ai/agents/agent-construction.test.cjs#L51>)
- [fixture](<atlas-symbol-file-electron--ai--agents--agent-construction.test.cjs.md#s-342a4c141f480910>) — [electron/ai/agents/agent-construction.test.cjs:109](<../../../../electron/ai/agents/agent-construction.test.cjs#L109>)
- [&lt;anonymous@127:102&gt;](<atlas-symbol-file-electron--ai--agents--agent-construction.test.cjs.md#s-7322f921221bc9e8>) — [electron/ai/agents/agent-construction.test.cjs:150](<../../../../electron/ai/agents/agent-construction.test.cjs#L150>)
- [&lt;anonymous@127:102&gt;](<atlas-symbol-file-electron--ai--agents--agent-construction.test.cjs.md#s-7322f921221bc9e8>) — [electron/ai/agents/agent-construction.test.cjs:166](<../../../../electron/ai/agents/agent-construction.test.cjs#L166>)
- [&lt;anonymous@279:97&gt;](<atlas-symbol-file-electron--ai--agents--agent-construction.test.cjs.md#s-e3b1c140ff9d5a48>) — [electron/ai/agents/agent-construction.test.cjs:289](<../../../../electron/ai/agents/agent-construction.test.cjs#L289>)
- [&lt;anonymous@30:95&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.test.cjs.md#s-baa985941a96dcef>) — [electron/ai/agents/agent-store.test.cjs:47](<../../../../electron/ai/agents/agent-store.test.cjs#L47>)
- [&lt;anonymous@89:101&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.test.cjs.md#s-304a954893e92a2f>) — [electron/ai/agents/agent-store.test.cjs:126](<../../../../electron/ai/agents/agent-store.test.cjs#L126>)
- [&lt;anonymous@212:98&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.test.cjs.md#s-5acfa23d19256eee>) — [electron/ai/agents/agent-store.test.cjs:239](<../../../../electron/ai/agents/agent-store.test.cjs#L239>)
- [fixture](<atlas-symbol-file-electron--ai--agents--agent-store.test.cjs.md#s-6ef889747eafa9ba>) — [electron/ai/agents/agent-store.test.cjs:259](<../../../../electron/ai/agents/agent-store.test.cjs#L259>)
- [&lt;anonymous@261:102&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.test.cjs.md#s-15c9e5b42877f8e7>) — [electron/ai/agents/agent-store.test.cjs:283](<../../../../electron/ai/agents/agent-store.test.cjs#L283>)
- [&lt;anonymous@306:106&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.test.cjs.md#s-ce0e8d764df9872e>) — [electron/ai/agents/agent-store.test.cjs:318](<../../../../electron/ai/agents/agent-store.test.cjs#L318>)
- [&lt;anonymous@306:106&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.test.cjs.md#s-ce0e8d764df9872e>) — [electron/ai/agents/agent-store.test.cjs:355](<../../../../electron/ai/agents/agent-store.test.cjs#L355>)

Unresolved / external call sites: 1.

- super — declaration-without-runtime-body; [scripts/fixtures/legacy-agents.cjs:8](<../../../../scripts/fixtures/legacy-agents.cjs#L8>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/agent-construction.test.cjs:22](<../../../../electron/ai/agents/agent-construction.test.cjs#L22>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-construction.test.cjs:51](<../../../../electron/ai/agents/agent-construction.test.cjs#L51>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-construction.test.cjs:109](<../../../../electron/ai/agents/agent-construction.test.cjs#L109>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-construction.test.cjs:150](<../../../../electron/ai/agents/agent-construction.test.cjs#L150>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-construction.test.cjs:166](<../../../../electron/ai/agents/agent-construction.test.cjs#L166>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-construction.test.cjs:289](<../../../../electron/ai/agents/agent-construction.test.cjs#L289>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:47](<../../../../electron/ai/agents/agent-store.test.cjs#L47>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:126](<../../../../electron/ai/agents/agent-store.test.cjs#L126>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:239](<../../../../electron/ai/agents/agent-store.test.cjs#L239>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:259](<../../../../electron/ai/agents/agent-store.test.cjs#L259>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:283](<../../../../electron/ai/agents/agent-store.test.cjs#L283>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:318](<../../../../electron/ai/agents/agent-store.test.cjs#L318>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:355](<../../../../electron/ai/agents/agent-store.test.cjs#L355>) — static-call-site; coverage not established.
- [electron/ai/agents/agent-construction.test.cjs:6](<../../../../electron/ai/agents/agent-construction.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/agents/agent-store.test.cjs:9](<../../../../electron/ai/agents/agent-store.test.cjs#L9>) — file-import-only; coverage not established.
