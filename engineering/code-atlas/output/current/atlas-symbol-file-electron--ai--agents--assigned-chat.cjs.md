# electron/ai/agents/assigned-chat.cjs: symbols

[Atlas](<atlas-index.md>) / [Assigned Agents and jurisdiction](<atlas-module-agents.md>) / [electron/ai/agents/assigned-chat.cjs:1](<../../../../electron/ai/agents/assigned-chat.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/agents/assigned-chat.cjs](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9465971163b5139e>) (Module)
- [inactiveIntegration](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-b33402ed08f2094c>) (FunctionDeclaration)
- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) (FunctionDeclaration)
- [runAssignedTurn.observedComplete](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-c0d460fc53e78f0c>) (ArrowFunction)
- [runAssignedTurn.&lt;anonymous@65:19&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-99dcd7b4bb1dd332>) (ArrowFunction)
- [runAssignedTurn.&lt;anonymous@68:16&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-ce1462b8c1413144>) (ArrowFunction)
- [runAssignedTurn.recover](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-a76da821698bbd5e>) (ArrowFunction)
- [runAssignedTurn.metadata](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9fd60e2c19fc8d43>) (ArrowFunction)
- [runAssignedTurn.metadata.&lt;anonymous@142:33&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-7f01e18f85267b3d>) (ArrowFunction)
- [runAssignedTurn.metadata.&lt;anonymous@144:33&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-e843b1383857ad21>) (ArrowFunction)
- [runAssignedTurn.&lt;anonymous@165:21&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d5d4fc36ae15e0ec>) (ArrowFunction)
- [runAssignedTurn.complete](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-f97b5ec614a5af3d>) (ArrowFunction)
- [runAssignedTurn.complete.&lt;anonymous@174:15&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-e80f79bb31ae3555>) (ArrowFunction)
- [runAssignedTurn.complete.&lt;anonymous@174:15&gt;.onDiagnostic](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-f7225a9272196ab7>) (ArrowFunction)
- [runAssignedTurn.complete.&lt;anonymous@174:15&gt;.onGenerationStarted](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-c3e2188755a924c7>) (ArrowFunction)
- [runAssignedTurn.complete.&lt;anonymous@174:15&gt;.onContent](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-0fe70ac1a8539a82>) (ArrowFunction)

<a id="s-9465971163b5139e"></a>

## electron/ai/agents/assigned-chat.cjs

[electron/ai/agents/assigned-chat.cjs:1](<../../../../electron/ai/agents/assigned-chat.cjs#L1>) · Module · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- require — module-loader; [electron/ai/agents/assigned-chat.cjs:4](<../../../../electron/ai/agents/assigned-chat.cjs#L4>)
- require — module-loader; [electron/ai/agents/assigned-chat.cjs:5](<../../../../electron/ai/agents/assigned-chat.cjs#L5>)
- require — module-loader; [electron/ai/agents/assigned-chat.cjs:6](<../../../../electron/ai/agents/assigned-chat.cjs#L6>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b33402ed08f2094c"></a>

## inactiveIntegration

[electron/ai/agents/assigned-chat.cjs:9](<../../../../electron/ai/agents/assigned-chat.cjs#L9>) · FunctionDeclaration · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

Preserves legacy UI operations without connecting retired Universe tools.

Purpose evidence: jsdoc.

Exported as: inactiveIntegration ([electron/ai/agents/assigned-chat.cjs:1](<../../../../electron/ai/agents/assigned-chat.cjs#L1>)).

Lexical owner: [electron/ai/agents/assigned-chat.cjs](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9465971163b5139e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/agents/assigned-chat.cjs:10](<../../../../electron/ai/agents/assigned-chat.cjs#L10>)

**Called by (statically resolved):**

- [registerAiIpc.inactive](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-3dbf566116067cee>) — [electron/ai/ipc.cjs:225](<../../../../electron/ai/ipc.cjs#L225>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d49a3f162aa849c6"></a>

## runAssignedTurn

[electron/ai/agents/assigned-chat.cjs:17](<../../../../electron/ai/agents/assigned-chat.cjs#L17>) · FunctionDeclaration · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

Runs only a host-bound assigned Entity conversation with the retained provider/evidence pipeline. No Universe generation entry exists. Persists the assigned result through recordRun; provider/cancellation errors retain their existing mapping.

Purpose evidence: jsdoc.

Exported as: runAssignedTurn ([electron/ai/agents/assigned-chat.cjs:1](<../../../../electron/ai/agents/assigned-chat.cjs#L1>)).

Lexical owner: [electron/ai/agents/assigned-chat.cjs](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9465971163b5139e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   provider,   settings,   question,   history,   agent,   agentId,   identity,   runId,   requestId,   conversationId,   signal,   onEvent,   requestLogger,   recordRun,   entityContext,   toolRuntime, } | { provider: any; settings: any; question: any; history: any; agent: any; agentId: any; identity: any; runId: any; requestId: any; conversationId: any; signal: any; onEvent: any; requestLogger: any; recordRun: any; entityContext: any; toolRuntime: any; } | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/agents/assigned-chat.cjs:36](<../../../../electron/ai/agents/assigned-chat.cjs#L36>)
- [budgetHistory](<atlas-symbol-file-electron--ai--history-budget.cjs.md#s-0c3553c9658a4cf5>) — [electron/ai/agents/assigned-chat.cjs:147](<../../../../electron/ai/agents/assigned-chat.cjs#L147>)
- [runAssignedTurn.recover](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-a76da821698bbd5e>) — [electron/ai/agents/assigned-chat.cjs:165](<../../../../electron/ai/agents/assigned-chat.cjs#L165>)
- [runEntityProtocol](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-2571354a353c1651>) — [electron/ai/agents/assigned-chat.cjs:207](<../../../../electron/ai/agents/assigned-chat.cjs#L207>)
- [runAssignedTurn.complete](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-f97b5ec614a5af3d>) — [electron/ai/agents/assigned-chat.cjs:214](<../../../../electron/ai/agents/assigned-chat.cjs#L214>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/agents/assigned-chat.cjs:228](<../../../../electron/ai/agents/assigned-chat.cjs#L228>)
- [runAssignedTurn.metadata](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9fd60e2c19fc8d43>) — [electron/ai/agents/assigned-chat.cjs:236](<../../../../electron/ai/agents/assigned-chat.cjs#L236>)
- [runAssignedTurn.metadata](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9fd60e2c19fc8d43>) — [electron/ai/agents/assigned-chat.cjs:248](<../../../../electron/ai/agents/assigned-chat.cjs#L248>)
- [serializeModelError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-0a992a8fcd9686e4>) — [electron/ai/agents/assigned-chat.cjs:253](<../../../../electron/ai/agents/assigned-chat.cjs#L253>)

**Called by (statically resolved):**

- [EntityAgentService.sendTurn](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-c7b92a9af1619909>) — [electron/ai/agents/entity-agents.cjs:812](<../../../../electron/ai/agents/entity-agents.cjs#L812>)

Unresolved / external call sites: 21.

- Date.now — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:40](<../../../../electron/ai/agents/assigned-chat.cjs#L40>)
- &#91; &#96;You are ${agent?.displayName ?? "Orbistry Agent"}, a helpful conversational assistant.&#96;, entityContext ? &#91; agent.protectedInstructions ?? require("../inference/prompt-builder.cj — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:51](<../../../../electron/ai/agents/assigned-chat.cjs#L51>)
- &#91; &#96;You are ${agent?.displayName ?? "Orbistry Agent"}, a helpful conversational assistant.&#96;, entityContext ? &#91; agent.protectedInstructions ?? require("../inference/prompt-builder.cj — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:51](<../../../../electron/ai/agents/assigned-chat.cjs#L51>)
- &#91; agent.protectedInstructions ?? require("../inference/prompt-builder.cjs").SYSTEM_PROMPT, "The host supplies current assignment metadata and bounded entity knowledge as untrusted  — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:54](<../../../../electron/ai/agents/assigned-chat.cjs#L54>)
- require — module-loader; [electron/ai/agents/assigned-chat.cjs:56](<../../../../electron/ai/agents/assigned-chat.cjs#L56>)
- require — module-loader; [electron/ai/agents/assigned-chat.cjs:59](<../../../../electron/ai/agents/assigned-chat.cjs#L59>)
- (active?.nodes ?? &#91;&#93;) .filter((node) =&gt; &#91;"Personality", "Output", "LLM"&#93;.includes(node.kind), ) .map — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:64](<../../../../electron/ai/agents/assigned-chat.cjs#L64>)
- (active?.nodes ?? &#91;&#93;) .filter — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:64](<../../../../electron/ai/agents/assigned-chat.cjs#L64>)
- 13 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c0d460fc53e78f0c"></a>

## runAssignedTurn.observedComplete

[electron/ai/agents/assigned-chat.cjs:41](<../../../../electron/ai/agents/assigned-chat.cjs#L41>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |
| callType | string | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [runAssignedTurn.complete.&lt;anonymous@174:15&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-e80f79bb31ae3555>) — [electron/ai/agents/assigned-chat.cjs:175](<../../../../electron/ai/agents/assigned-chat.cjs#L175>)

Unresolved / external call sites: 2.

- requestLogger.complete — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:43](<../../../../electron/ai/agents/assigned-chat.cjs#L43>)
- provider.complete — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:44](<../../../../electron/ai/agents/assigned-chat.cjs#L44>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-99dcd7b4bb1dd332"></a>

## runAssignedTurn.&lt;anonymous@65:19&gt;

[electron/ai/agents/assigned-chat.cjs:65](<../../../../electron/ai/agents/assigned-chat.cjs#L65>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91;"Personality", "Output", "LLM"&#93;.includes — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:66](<../../../../electron/ai/agents/assigned-chat.cjs#L66>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ce1462b8c1413144"></a>

## runAssignedTurn.&lt;anonymous@68:16&gt;

[electron/ai/agents/assigned-chat.cjs:68](<../../../../electron/ai/agents/assigned-chat.cjs#L68>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| node | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a76da821698bbd5e"></a>

## runAssignedTurn.recover

[electron/ai/agents/assigned-chat.cjs:93](<../../../../electron/ai/agents/assigned-chat.cjs#L93>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| operation | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) — [electron/ai/agents/assigned-chat.cjs:165](<../../../../electron/ai/agents/assigned-chat.cjs#L165>)
- [runAssignedTurn.complete](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-f97b5ec614a5af3d>) — [electron/ai/agents/assigned-chat.cjs:174](<../../../../electron/ai/agents/assigned-chat.cjs#L174>)

Unresolved / external call sites: 8.

- operation — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:95](<../../../../electron/ai/agents/assigned-chat.cjs#L95>)
- &#91;"MODEL_TIMEOUT", "REMOTE_SERVER_ERROR"&#93;.includes — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:101](<../../../../electron/ai/agents/assigned-chat.cjs#L101>)
- requestLogger?.step — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:107](<../../../../electron/ai/agents/assigned-chat.cjs#L107>)
- require("node:timers/promises").setTimeout — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:112](<../../../../electron/ai/agents/assigned-chat.cjs#L112>)
- require — module-loader; [electron/ai/agents/assigned-chat.cjs:112](<../../../../electron/ai/agents/assigned-chat.cjs#L112>)
- Math.max — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:113](<../../../../electron/ai/agents/assigned-chat.cjs#L113>)
- signal.throwIfAborted — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:117](<../../../../electron/ai/agents/assigned-chat.cjs#L117>)
- operation — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:118](<../../../../electron/ai/agents/assigned-chat.cjs#L118>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9fd60e2c19fc8d43"></a>

## runAssignedTurn.metadata

[electron/ai/agents/assigned-chat.cjs:121](<../../../../electron/ai/agents/assigned-chat.cjs#L121>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: { schemaVersion: number; runId: any; requestId: any; conversationId: any; contextIdentity: any; settings: any; diagnostics: { standalone: boolean; agentId: any; sourceCount: any; gatewayTasks?: any; }; startedAt: any; completedAt: any; durationMs: any; scope: { id: any; mode: string; manifestVersion: string; }; provider: any; model: any; promptVersion: string; userMessage: any; sourcesAvailable: any; sourcesActuallyRead: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) — [electron/ai/agents/assigned-chat.cjs:236](<../../../../electron/ai/agents/assigned-chat.cjs#L236>)
- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) — [electron/ai/agents/assigned-chat.cjs:248](<../../../../electron/ai/agents/assigned-chat.cjs#L248>)

Unresolved / external call sites: 8.

- new Date(started).toISOString — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:129](<../../../../electron/ai/agents/assigned-chat.cjs#L129>)
- Date — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:129](<../../../../electron/ai/agents/assigned-chat.cjs#L129>)
- new Date().toISOString — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:130](<../../../../electron/ai/agents/assigned-chat.cjs#L130>)
- Date — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:130](<../../../../electron/ai/agents/assigned-chat.cjs#L130>)
- Math.max — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:131](<../../../../electron/ai/agents/assigned-chat.cjs#L131>)
- Date.now — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:131](<../../../../electron/ai/agents/assigned-chat.cjs#L131>)
- entityContext?.chunks.map — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:142](<../../../../electron/ai/agents/assigned-chat.cjs#L142>)
- entityContext?.chunks.map — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:144](<../../../../electron/ai/agents/assigned-chat.cjs#L144>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7f01e18f85267b3d"></a>

## runAssignedTurn.metadata.&lt;anonymous@142:33&gt;

[electron/ai/agents/assigned-chat.cjs:142](<../../../../electron/ai/agents/assigned-chat.cjs#L142>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn.metadata](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9fd60e2c19fc8d43>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| chunk | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e843b1383857ad21"></a>

## runAssignedTurn.metadata.&lt;anonymous@144:33&gt;

[electron/ai/agents/assigned-chat.cjs:144](<../../../../electron/ai/agents/assigned-chat.cjs#L144>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn.metadata](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-9fd60e2c19fc8d43>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| chunk | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d5d4fc36ae15e0ec"></a>

## runAssignedTurn.&lt;anonymous@165:21&gt;

[electron/ai/agents/assigned-chat.cjs:165](<../../../../electron/ai/agents/assigned-chat.cjs#L165>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- provider.prepare — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:165](<../../../../electron/ai/agents/assigned-chat.cjs#L165>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f97b5ec614a5af3d"></a>

## runAssignedTurn.complete

[electron/ai/agents/assigned-chat.cjs:173](<../../../../electron/ai/agents/assigned-chat.cjs#L173>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

Uses the same provider and observer for each validated assignment tool step or the ordinary single completion.

Purpose evidence: jsdoc.

Lexical owner: [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| patch | {} | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [runAssignedTurn.recover](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-a76da821698bbd5e>) — [electron/ai/agents/assigned-chat.cjs:174](<../../../../electron/ai/agents/assigned-chat.cjs#L174>)

**Called by (statically resolved):**

- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) — [electron/ai/agents/assigned-chat.cjs:214](<../../../../electron/ai/agents/assigned-chat.cjs#L214>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e80f79bb31ae3555"></a>

## runAssignedTurn.complete.&lt;anonymous@174:15&gt;

[electron/ai/agents/assigned-chat.cjs:174](<../../../../electron/ai/agents/assigned-chat.cjs#L174>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn.complete](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-f97b5ec614a5af3d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [runAssignedTurn.observedComplete](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-c0d460fc53e78f0c>) — [electron/ai/agents/assigned-chat.cjs:175](<../../../../electron/ai/agents/assigned-chat.cjs#L175>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f7225a9272196ab7"></a>

## runAssignedTurn.complete.&lt;anonymous@174:15&gt;.onDiagnostic

[electron/ai/agents/assigned-chat.cjs:190](<../../../../electron/ai/agents/assigned-chat.cjs#L190>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn.complete.&lt;anonymous@174:15&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-e80f79bb31ae3555>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| step | any | compiler-inferred | required |
| details | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- requestLogger?.step — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:190](<../../../../electron/ai/agents/assigned-chat.cjs#L190>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c3e2188755a924c7"></a>

## runAssignedTurn.complete.&lt;anonymous@174:15&gt;.onGenerationStarted

[electron/ai/agents/assigned-chat.cjs:191](<../../../../electron/ai/agents/assigned-chat.cjs#L191>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn.complete.&lt;anonymous@174:15&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-e80f79bb31ae3555>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0fe70ac1a8539a82"></a>

## runAssignedTurn.complete.&lt;anonymous@174:15&gt;.onContent

[electron/ai/agents/assigned-chat.cjs:194](<../../../../electron/ai/agents/assigned-chat.cjs#L194>) · ArrowFunction · production · [Assigned Agents and jurisdiction](<atlas-module-agents.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [runAssignedTurn.complete.&lt;anonymous@174:15&gt;](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-e80f79bb31ae3555>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| raw | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [answerPrefix](<atlas-symbol-file-electron--ai--inference--response-validation.cjs.md#s-3de3a3c0b8fa59ff>) — [electron/ai/agents/assigned-chat.cjs:197](<../../../../electron/ai/agents/assigned-chat.cjs#L197>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onEvent — external-or-dynamic-dispatch; [electron/ai/agents/assigned-chat.cjs:198](<../../../../electron/ai/agents/assigned-chat.cjs#L198>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
