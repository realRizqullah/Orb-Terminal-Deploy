# electron/ai/model-registry.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/model-registry.cjs:1](<../../../../electron/ai/model-registry.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/model-registry.cjs](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-2ebfcfca148f6c9d>) (Module)
- [DEFAULTS](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-5fc5b0ca129372c6>) (VariableDeclaration)
- [validateSettings](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-f1f9d1092d51054a>) (FunctionDeclaration)
- [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>) (ClassDeclaration)
- [ModelRegistry.constructor](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-776a77db3083bdfd>) (Constructor)
- [ModelRegistry.read](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-d98b4cc3aafbf180>) (MethodDeclaration)
- [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>) (MethodDeclaration)
- [ModelRegistry.state.&lt;anonymous@55:36&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-478ea0a519965979>) (ArrowFunction)
- [ModelRegistry.state.&lt;anonymous@60:37&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a9b288a843c57114>) (ArrowFunction)
- [ModelRegistry.state.&lt;anonymous@60:37&gt;.&lt;anonymous@61:25&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-d5b4daf46614ef3b>) (ArrowFunction)
- [ModelRegistry.state.&lt;anonymous@92:9&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-beaaa091623c0587>) (ArrowFunction)
- [ModelRegistry.state.&lt;anonymous@99:7&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-7c7b3bc8383f7c08>) (ArrowFunction)
- [ModelRegistry.state.&lt;anonymous@106:9&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-87b17189cb558d89>) (ArrowFunction)
- [ModelRegistry.state.&lt;anonymous@125:26&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-85b97d38c7c27479>) (ArrowFunction)
- [ModelRegistry.providerFor](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-15f5b7d6aec73db6>) (MethodDeclaration)
- [ModelRegistry.save](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3e05acf42245b191>) (MethodDeclaration)
- [ModelRegistry.save.&lt;anonymous@137:23&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-eccbc0c72863063a>) (ArrowFunction)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) (MethodDeclaration)
- [ModelRegistry.validateSelection.&lt;anonymous@158:34&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-716a88d2b19f28e4>) (ArrowFunction)

<a id="s-2ebfcfca148f6c9d"></a>

## electron/ai/model-registry.cjs

[electron/ai/model-registry.cjs:1](<../../../../electron/ai/model-registry.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [electron/ai/model-registry.cjs:1](<../../../../electron/ai/model-registry.cjs#L1>)
- require — module-loader; [electron/ai/model-registry.cjs:2](<../../../../electron/ai/model-registry.cjs#L2>)
- require — module-loader; [electron/ai/model-registry.cjs:3](<../../../../electron/ai/model-registry.cjs#L3>)
- require — module-loader; [electron/ai/model-registry.cjs:5](<../../../../electron/ai/model-registry.cjs#L5>)
- require — module-loader; [electron/ai/model-registry.cjs:6](<../../../../electron/ai/model-registry.cjs#L6>)
- require — module-loader; [electron/ai/model-registry.cjs:7](<../../../../electron/ai/model-registry.cjs#L7>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-5fc5b0ca129372c6"></a>

## DEFAULTS

[electron/ai/model-registry.cjs:9](<../../../../electron/ai/model-registry.cjs#L9>) · VariableDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: DEFAULTS ([electron/ai/model-registry.cjs:1](<../../../../electron/ai/model-registry.cjs#L1>)).

Lexical owner: [electron/ai/model-registry.cjs](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-2ebfcfca148f6c9d>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Object.freeze — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:9](<../../../../electron/ai/model-registry.cjs#L9>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-f1f9d1092d51054a"></a>

## validateSettings

[electron/ai/model-registry.cjs:28](<../../../../electron/ai/model-registry.cjs#L28>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: validateSettings ([electron/ai/model-registry.cjs:1](<../../../../electron/ai/model-registry.cjs#L1>)).

Lexical owner: [electron/ai/model-registry.cjs](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-2ebfcfca148f6c9d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/model-registry.cjs:29](<../../../../electron/ai/model-registry.cjs#L29>)

**Called by (statically resolved):**

- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:103](<../../../../electron/ai/backend-reset.cjs#L103>)
- [&lt;anonymous@12:85&gt;.&lt;anonymous@19:17&gt;](<atlas-symbol-file-electron--ai--context-limits.test.cjs.md#s-ead596f7940e4dc5>) — [electron/ai/context-limits.test.cjs:19](<../../../../electron/ai/context-limits.test.cjs#L19>)
- [ModelRegistry.save.&lt;anonymous@137:23&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-eccbc0c72863063a>) — [electron/ai/model-registry.cjs:143](<../../../../electron/ai/model-registry.cjs#L143>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:150](<../../../../electron/ai/model-registry.cjs#L150>)
- [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) — [electron/ai/run-store.cjs:121](<../../../../electron/ai/run-store.cjs#L121>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/context-limits.test.cjs:19](<../../../../electron/ai/context-limits.test.cjs#L19>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-236ac83de9de4f06"></a>

## ModelRegistry

[electron/ai/model-registry.cjs:32](<../../../../electron/ai/model-registry.cjs#L32>) · ClassDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ModelRegistry ([electron/ai/model-registry.cjs:1](<../../../../electron/ai/model-registry.cjs#L1>)).

Lexical owner: [electron/ai/model-registry.cjs](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-2ebfcfca148f6c9d>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-776a77db3083bdfd"></a>

## ModelRegistry.constructor

[electron/ai/model-registry.cjs:33](<../../../../electron/ai/model-registry.cjs#L33>) · Constructor · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| provider | any | compiler-inferred | required |
| settingsDirectory | any | compiler-inferred | required |

Returns: ModelRegistry (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ProviderRegistry.constructor](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-0c6dac7385064eb5>) — [electron/ai/model-registry.cjs:37](<../../../../electron/ai/model-registry.cjs#L37>)
- [serialQueue](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-1356bc7897b9f19e>) — [electron/ai/model-registry.cjs:39](<../../../../electron/ai/model-registry.cjs#L39>)

**Called by (statically resolved):**

- [&lt;anonymous@153:79&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-cc9457bf0d9db2bc>) — [electron/ai/backend-reset.test.cjs:154](<../../../../electron/ai/backend-reset.test.cjs#L154>)
- [&lt;anonymous@22:77&gt;](<atlas-symbol-file-electron--ai--context-limits.test.cjs.md#s-e7c5cbcc1791f23f>) — [electron/ai/context-limits.test.cjs:27](<../../../../electron/ai/context-limits.test.cjs#L27>)
- [&lt;anonymous@155:22&gt;](<atlas-symbol-file-electron--main.cjs.md#s-636c9c969938dc30>) — [electron/main.cjs:197](<../../../../electron/main.cjs#L197>)

Unresolved / external call sites: 1.

- path.join — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:38](<../../../../electron/ai/model-registry.cjs#L38>)

**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:154](<../../../../electron/ai/backend-reset.test.cjs#L154>) — static-call-site; coverage not established.
- [electron/ai/context-limits.test.cjs:27](<../../../../electron/ai/context-limits.test.cjs#L27>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-d98b4cc3aafbf180"></a>

## ModelRegistry.read

[electron/ai/model-registry.cjs:41](<../../../../electron/ai/model-registry.cjs#L41>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ProviderRegistry.entries](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-dada83c12861f4df>) — [electron/ai/model-registry.cjs:44](<../../../../electron/ai/model-registry.cjs#L44>)
- [readJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-ff8f80da3d9f62f7>) — [electron/ai/model-registry.cjs:49](<../../../../electron/ai/model-registry.cjs#L49>)

**Called by (statically resolved):**

- [&lt;anonymous@153:79&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-cc9457bf0d9db2bc>) — [electron/ai/backend-reset.test.cjs:162](<../../../../electron/ai/backend-reset.test.cjs#L162>)
- [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>) — [electron/ai/model-registry.cjs:53](<../../../../electron/ai/model-registry.cjs#L53>)
- [ModelRegistry.save.&lt;anonymous@137:23&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-eccbc0c72863063a>) — [electron/ai/model-registry.cjs:143](<../../../../electron/ai/model-registry.cjs#L143>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:162](<../../../../electron/ai/backend-reset.test.cjs#L162>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-a10ce2395e5d46a8"></a>

## ModelRegistry.state

[electron/ai/model-registry.cjs:52](<../../../../electron/ai/model-registry.cjs#L52>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Merges each adapter's available models and status without changing explicit per-agent routing.

Purpose evidence: jsdoc.

Lexical owner: [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRegistry.read](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-d98b4cc3aafbf180>) — [electron/ai/model-registry.cjs:53](<../../../../electron/ai/model-registry.cjs#L53>)
- [ProviderRegistry.entries](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-dada83c12861f4df>) — [electron/ai/model-registry.cjs:55](<../../../../electron/ai/model-registry.cjs#L55>)
- [ModelRegistry.save](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3e05acf42245b191>) — [electron/ai/model-registry.cjs:96](<../../../../electron/ai/model-registry.cjs#L96>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- Promise.all — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:54](<../../../../electron/ai/model-registry.cjs#L54>)
- this.providers.entries().map — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:55](<../../../../electron/ai/model-registry.cjs#L55>)
- statuses.flatMap — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:60](<../../../../electron/ai/model-registry.cjs#L60>)
- models.some — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:91](<../../../../electron/ai/model-registry.cjs#L91>)
- statuses.find — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:98](<../../../../electron/ai/model-registry.cjs#L98>)
- statuses.map — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:105](<../../../../electron/ai/model-registry.cjs#L105>)
- models.map — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:125](<../../../../electron/ai/model-registry.cjs#L125>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-478ea0a519965979"></a>

## ModelRegistry.state.&lt;anonymous@55:36&gt;

[electron/ai/model-registry.cjs:55](<../../../../electron/ai/model-registry.cjs#L55>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| &#91;id, provider&#93; | &#91;any, any&#93; | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- provider.getStatus — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:57](<../../../../electron/ai/model-registry.cjs#L57>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-a9b288a843c57114"></a>

## ModelRegistry.state.&lt;anonymous@60:37&gt;

[electron/ai/model-registry.cjs:60](<../../../../electron/ai/model-registry.cjs#L60>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| status | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- status.models.map — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:61](<../../../../electron/ai/model-registry.cjs#L61>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-d5b4daf46614ef3b"></a>

## ModelRegistry.state.&lt;anonymous@60:37&gt;.&lt;anonymous@61:25&gt;

[electron/ai/model-registry.cjs:61](<../../../../electron/ai/model-registry.cjs#L61>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.state.&lt;anonymous@60:37&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a9b288a843c57114>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: { providerId: any; modelId: any; displayName: any; location: string; installed: boolean; available: boolean; active: boolean; profile: any; recommended: boolean; inputUsdPerMillion: any; outputUsdPerMillion: any; capabilities: any; contextLength: any; outputLimit: any; warnings: {}; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-beaaa091623c0587"></a>

## ModelRegistry.state.&lt;anonymous@92:9&gt;

[electron/ai/model-registry.cjs:92](<../../../../electron/ai/model-registry.cjs#L92>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-7c7b3bc8383f7c08"></a>

## ModelRegistry.state.&lt;anonymous@99:7&gt;

[electron/ai/model-registry.cjs:99](<../../../../electron/ai/model-registry.cjs#L99>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| status | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-87b17189cb558d89"></a>

## ModelRegistry.state.&lt;anonymous@106:9&gt;

[electron/ai/model-registry.cjs:106](<../../../../electron/ai/model-registry.cjs#L106>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { id, online, error, configured, secureStorageAvailable } | { id: any; online: any; error: any; configured: any; secureStorageAvailable: any; } | compiler-inferred | required |

Returns: { id: any; displayName: string; location: string; online: any; error: any; configured: any; secureStorageAvailable: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-85b97d38c7c27479"></a>

## ModelRegistry.state.&lt;anonymous@125:26&gt;

[electron/ai/model-registry.cjs:125](<../../../../electron/ai/model-registry.cjs#L125>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-15f5b7d6aec73db6"></a>

## ModelRegistry.providerFor

[electron/ai/model-registry.cjs:133](<../../../../electron/ai/model-registry.cjs#L133>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ProviderRegistry.get](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-aa0c9952767d6afb>) — [electron/ai/model-registry.cjs:134](<../../../../electron/ai/model-registry.cjs#L134>)

**Called by (statically resolved):**

- [&lt;anonymous@153:79&gt;.&lt;anonymous@163:17&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-bf927c068885d8c8>) — [electron/ai/backend-reset.test.cjs:163](<../../../../electron/ai/backend-reset.test.cjs#L163>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:156](<../../../../electron/ai/model-registry.cjs#L156>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:163](<../../../../electron/ai/backend-reset.test.cjs#L163>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-3e05acf42245b191"></a>

## ModelRegistry.save

[electron/ai/model-registry.cjs:136](<../../../../electron/ai/model-registry.cjs#L136>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| patch | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>) — [electron/ai/model-registry.cjs:96](<../../../../electron/ai/model-registry.cjs#L96>)

Unresolved / external call sites: 1.

- this.queue — signature-only-candidate; [electron/ai/model-registry.cjs:137](<../../../../electron/ai/model-registry.cjs#L137>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-eccbc0c72863063a"></a>

## ModelRegistry.save.&lt;anonymous@137:23&gt;

[electron/ai/model-registry.cjs:137](<../../../../electron/ai/model-registry.cjs#L137>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.save](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3e05acf42245b191>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-registry.cjs:139](<../../../../electron/ai/model-registry.cjs#L139>)
- [validateSettings](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-f1f9d1092d51054a>) — [electron/ai/model-registry.cjs:143](<../../../../electron/ai/model-registry.cjs#L143>)
- [ModelRegistry.read](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-d98b4cc3aafbf180>) — [electron/ai/model-registry.cjs:143](<../../../../electron/ai/model-registry.cjs#L143>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:144](<../../../../electron/ai/model-registry.cjs#L144>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/ai/model-registry.cjs:145](<../../../../electron/ai/model-registry.cjs#L145>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Array.isArray — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:138](<../../../../electron/ai/model-registry.cjs#L138>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-3a612eb7e755abdd"></a>

## ModelRegistry.validateSelection

[electron/ai/model-registry.cjs:149](<../../../../electron/ai/model-registry.cjs#L149>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| settings | any | compiler-inferred | required |
| options | {} | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [validateSettings](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-f1f9d1092d51054a>) — [electron/ai/model-registry.cjs:150](<../../../../electron/ai/model-registry.cjs#L150>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-registry.cjs:152](<../../../../electron/ai/model-registry.cjs#L152>)
- [ModelRegistry.providerFor](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-15f5b7d6aec73db6>) — [electron/ai/model-registry.cjs:156](<../../../../electron/ai/model-registry.cjs#L156>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-registry.cjs:160](<../../../../electron/ai/model-registry.cjs#L160>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-registry.cjs:174](<../../../../electron/ai/model-registry.cjs#L174>)
- [contextLimit](<atlas-symbol-file-electron--shared--context-limits.cjs.md#s-cb06ea768ce0bca3>) — [electron/ai/model-registry.cjs:178](<../../../../electron/ai/model-registry.cjs#L178>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-registry.cjs:183](<../../../../electron/ai/model-registry.cjs#L183>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-registry.cjs:188](<../../../../electron/ai/model-registry.cjs#L188>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-registry.cjs:196](<../../../../electron/ai/model-registry.cjs#L196>)

**Called by (statically resolved):**

- [&lt;anonymous@22:77&gt;](<atlas-symbol-file-electron--ai--context-limits.test.cjs.md#s-e7c5cbcc1791f23f>) — [electron/ai/context-limits.test.cjs:39](<../../../../electron/ai/context-limits.test.cjs#L39>)
- [&lt;anonymous@22:77&gt;](<atlas-symbol-file-electron--ai--context-limits.test.cjs.md#s-e7c5cbcc1791f23f>) — [electron/ai/context-limits.test.cjs:43](<../../../../electron/ai/context-limits.test.cjs#L43>)
- [&lt;anonymous@22:77&gt;](<atlas-symbol-file-electron--ai--context-limits.test.cjs.md#s-e7c5cbcc1791f23f>) — [electron/ai/context-limits.test.cjs:47](<../../../../electron/ai/context-limits.test.cjs#L47>)
- [ModelRegistry.save.&lt;anonymous@137:23&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-eccbc0c72863063a>) — [electron/ai/model-registry.cjs:144](<../../../../electron/ai/model-registry.cjs#L144>)

Unresolved / external call sites: 4.

- provider.listModels — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:157](<../../../../electron/ai/model-registry.cjs#L157>)
- models.find — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:158](<../../../../electron/ai/model-registry.cjs#L158>)
- provider.describeModel — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:168](<../../../../electron/ai/model-registry.cjs#L168>)
- details.capabilities.includes — external-or-dynamic-dispatch; [electron/ai/model-registry.cjs:172](<../../../../electron/ai/model-registry.cjs#L172>)

**Related tests / acceptance harnesses:**

- [electron/ai/context-limits.test.cjs:39](<../../../../electron/ai/context-limits.test.cjs#L39>) — static-call-site; coverage not established.
- [electron/ai/context-limits.test.cjs:43](<../../../../electron/ai/context-limits.test.cjs#L43>) — static-call-site; coverage not established.
- [electron/ai/context-limits.test.cjs:47](<../../../../electron/ai/context-limits.test.cjs#L47>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.

<a id="s-716a88d2b19f28e4"></a>

## ModelRegistry.validateSelection.&lt;anonymous@158:34&gt;

[electron/ai/model-registry.cjs:158](<../../../../electron/ai/model-registry.cjs#L158>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| model | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agent-protocol.test.cjs:7](<../../../../electron/ai/agents/entity-agent-protocol.test.cjs#L7>) — file-import-only; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:9](<../../../../electron/ai/agents/entity-agents.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:8](<../../../../electron/ai/backend-reset.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:37](<../../../../electron/ai/backend-reset.test.cjs#L37>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:8](<../../../../electron/ai/context-limits.test.cjs#L8>) — file-import-only; coverage not established.
- [electron/ai/dataset.test.cjs:6](<../../../../electron/ai/dataset.test.cjs#L6>) — file-import-only; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:4](<../../../../electron/ai/providers/gemini-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:4](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/providers/ollama-stream.test.cjs:5](<../../../../electron/ai/providers/ollama-stream.test.cjs#L5>) — file-import-only; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:4](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L4>) — file-import-only; coverage not established.
- [electron/ai/request-logger.test.cjs:4](<../../../../electron/ai/request-logger.test.cjs#L4>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-backend-reset-smoke.cjs:67](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L67>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-agents-smoke.cjs:7](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L7>) — file-import-only; coverage not established.
