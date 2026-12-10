# electron/shared/validation.cjs: symbols

[Atlas](<atlas-index.md>) / [Shared deterministic infrastructure](<atlas-module-shared.md>) / [electron/shared/validation.cjs:1](<../../../../electron/shared/validation.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/shared/validation.cjs](<atlas-symbol-file-electron--shared--validation.cjs.md#s-dd67eee0a7b15258>) (Module)
- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) (FunctionDeclaration)

<a id="s-dd67eee0a7b15258"></a>

## electron/shared/validation.cjs

[electron/shared/validation.cjs:1](<../../../../electron/shared/validation.cjs#L1>) · Module · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [electron/shared/validation.cjs:1](<../../../../electron/shared/validation.cjs#L1>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:252](<../../../../tests/integration/architecture-contract.test.cjs#L252>) — file-import-only; coverage not established.

<a id="s-f29367528a73f24d"></a>

## parse

[electron/shared/validation.cjs:4](<../../../../electron/shared/validation.cjs#L4>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Validates caller-supplied Zod contracts without serializing invalid inputs; preserves legacy error codes/messages, including credential redaction. Pure.

Purpose evidence: jsdoc.

Exported as: parse ([electron/ai/legacy/experiment-schema.cjs:1](<../../../../electron/ai/legacy/experiment-schema.cjs#L1>)), parse ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)), parse ([electron/shared/validation.cjs:1](<../../../../electron/shared/validation.cjs#L1>)).

Lexical owner: [electron/shared/validation.cjs](<atlas-symbol-file-electron--shared--validation.cjs.md#s-dd67eee0a7b15258>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| schema | any | compiler-inferred | required |
| input | any | compiler-inferred | required |
| code | string | compiler-inferred | optional, default present |
| message | string | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/shared/validation.cjs:11](<../../../../electron/shared/validation.cjs#L11>)

**Called by (statically resolved):**

- [validateConstruction](<atlas-symbol-file-electron--ai--agents--agent-construction.cjs.md#s-13f8ca23485f6a7c>) — [electron/ai/agents/agent-construction.cjs:164](<../../../../electron/ai/agents/agent-construction.cjs#L164>)
- [AgentStore.read.&lt;anonymous@155:7&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-346bd35a334196de>) — [electron/ai/agents/agent-store.cjs:156](<../../../../electron/ai/agents/agent-store.cjs#L156>)
- [AgentStore.archive.&lt;anonymous@184:23&gt;.{ id }](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-62e9793431165b99>) — [electron/ai/agents/agent-store.cjs:185](<../../../../electron/ai/agents/agent-store.cjs#L185>)
- [AgentStore.create.&lt;anonymous@198:23&gt;.patch](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-b2bf486e28424dea>) — [electron/ai/agents/agent-store.cjs:199](<../../../../electron/ai/agents/agent-store.cjs#L199>)
- [AgentStore.get](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-9f24f92c5a8d5751>) — [electron/ai/agents/agent-store.cjs:250](<../../../../electron/ai/agents/agent-store.cjs#L250>)
- [AgentStore.saveConstruction.&lt;anonymous@393:23&gt;.patch](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-da08bbb3676b1d08>) — [electron/ai/agents/agent-store.cjs:394](<../../../../electron/ai/agents/agent-store.cjs#L394>)
- [AgentStore.save.&lt;anonymous@584:23&gt;.patch](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-88cfc233688246a9>) — [electron/ai/agents/agent-store.cjs:585](<../../../../electron/ai/agents/agent-store.cjs#L585>)
- [CredentialStore.status](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-6deac3cdad9379fd>) — [electron/ai/credential-store.cjs:81](<../../../../electron/ai/credential-store.cjs#L81>)
- [CredentialStore.remove](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-0d88914ec492727c>) — [electron/ai/credential-store.cjs:112](<../../../../electron/ai/credential-store.cjs#L112>)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) — [electron/ai/credential-store.cjs:123](<../../../../electron/ai/credential-store.cjs#L123>)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) — [electron/ai/credential-store.cjs:136](<../../../../electron/ai/credential-store.cjs#L136>)
- [registerAiIpc.&lt;anonymous@177:29&gt;.options](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-8e59e791e65fdd6e>) — [electron/ai/ipc.cjs:178](<../../../../electron/ai/ipc.cjs#L178>)
- [registerAiIpc.&lt;anonymous@184:27&gt;.options](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-3394cba45419e4f4>) — [electron/ai/ipc.cjs:185](<../../../../electron/ai/ipc.cjs#L185>)
- [registerAiIpc.&lt;anonymous@242:33&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-45430a79fed28e0b>) — [electron/ai/ipc.cjs:243](<../../../../electron/ai/ipc.cjs#L243>)
- [registerAiIpc.&lt;anonymous@245:30&gt;.{ providerId, model }](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-c996ff792652367d>) — [electron/ai/ipc.cjs:246](<../../../../electron/ai/ipc.cjs#L246>)
- [registerAiIpc.&lt;anonymous@298:30&gt;.&lt;anonymous@299:23&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-73b1623a5e96d137>) — [electron/ai/ipc.cjs:300](<../../../../electron/ai/ipc.cjs#L300>)
- [KnowledgeStore.propose](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-386177095f62c5f2>) — [electron/ai/knowledge-store.cjs:288](<../../../../electron/ai/knowledge-store.cjs#L288>)
- [KnowledgeStore.approve](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-b191e90e59bb2198>) — [electron/ai/knowledge-store.cjs:395](<../../../../electron/ai/knowledge-store.cjs#L395>)
- [KnowledgeStore.retrieve](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-3704d9e2e744e8a8>) — [electron/ai/knowledge-store.cjs:523](<../../../../electron/ai/knowledge-store.cjs#L523>)
- [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>) — [electron/ai/legacy/experiment-records.cjs:16](<../../../../electron/ai/legacy/experiment-records.cjs#L16>)
- [validateLegacyExperimentRun](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-a7716fb96886c07a>) — [electron/ai/legacy/experiment-records.cjs:118](<../../../../electron/ai/legacy/experiment-records.cjs#L118>)
- [validateConfig](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-5177487a7bfde5e7>) — [electron/ai/legacy/experiment-schema.cjs:203](<../../../../electron/ai/legacy/experiment-schema.cjs#L203>)
- [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>) — [electron/ai/model-access.cjs:57](<../../../../electron/ai/model-access.cjs#L57>)
- [validateSettings](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-f1f9d1092d51054a>) — [electron/ai/model-registry.cjs:29](<../../../../electron/ai/model-registry.cjs#L29>)
- [GeminiProvider.listModels.&lt;anonymous@180:9&gt;](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-ffe0cfe158e12373>) — [electron/ai/providers/gemini-provider.cjs:197](<../../../../electron/ai/providers/gemini-provider.cjs#L197>)
- [GeminiProvider.complete](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-edd5ba510cd7bdd1>) — [electron/ai/providers/gemini-provider.cjs:268](<../../../../electron/ai/providers/gemini-provider.cjs#L268>)
- [GeminiProvider.complete](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-edd5ba510cd7bdd1>) — [electron/ai/providers/gemini-provider.cjs:269](<../../../../electron/ai/providers/gemini-provider.cjs#L269>)
- [GeminiProvider.complete](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-edd5ba510cd7bdd1>) — [electron/ai/providers/gemini-provider.cjs:270](<../../../../electron/ai/providers/gemini-provider.cjs#L270>)
- [GeminiProvider.complete.format](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-f1c47bd15e6fc946>) — [electron/ai/providers/gemini-provider.cjs:289](<../../../../electron/ai/providers/gemini-provider.cjs#L289>)
- [GeminiProvider.complete.&lt;anonymous@343:7&gt;.event](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-96bf3696053fd418>) — [electron/ai/providers/gemini-provider.cjs:364](<../../../../electron/ai/providers/gemini-provider.cjs#L364>)
- [OpenAIChatProvider.listModels.&lt;anonymous@202:7&gt;](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-103125d689dca3a2>) — [electron/ai/providers/openai-chat-provider.cjs:213](<../../../../electron/ai/providers/openai-chat-provider.cjs#L213>)
- [OpenAIChatProvider.probe](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-c133d3057fb7c65d>) — [electron/ai/providers/openai-chat-provider.cjs:274](<../../../../electron/ai/providers/openai-chat-provider.cjs#L274>)
- [OpenAIChatProvider.complete](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-16c9ee5446ba4e47>) — [electron/ai/providers/openai-chat-provider.cjs:325](<../../../../electron/ai/providers/openai-chat-provider.cjs#L325>)
- [OpenAIChatProvider.complete](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-16c9ee5446ba4e47>) — [electron/ai/providers/openai-chat-provider.cjs:326](<../../../../electron/ai/providers/openai-chat-provider.cjs#L326>)
- [OpenAIChatProvider.complete.messages](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-d26d9806f80ba720>) — [electron/ai/providers/openai-chat-provider.cjs:327](<../../../../electron/ai/providers/openai-chat-provider.cjs#L327>)
- [OpenAIChatProvider.complete.&lt;anonymous@387:7&gt;.event](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-0f9da28207e4c2e2>) — [electron/ai/providers/openai-chat-provider.cjs:480](<../../../../electron/ai/providers/openai-chat-provider.cjs#L480>)
- [OpenRouterProvider.listModels.&lt;anonymous@55:7&gt;](<atlas-symbol-file-electron--ai--providers--openrouter-provider.cjs.md#s-909f5b1f0d8612d2>) — [electron/ai/providers/openrouter-provider.cjs:66](<../../../../electron/ai/providers/openrouter-provider.cjs#L66>)
- [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>) — [electron/ai/research-knowledge.cjs:88](<../../../../electron/ai/research-knowledge.cjs#L88>)
- [parseCredential](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-b69a42e30e64ae53>) — [electron/ai/schemas.cjs:37](<../../../../electron/ai/schemas.cjs#L37>)
- [initializeVault.&lt;anonymous@157:5&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-27f0e70eaf1b0cb2>) — [electron/domains/universe/vault-settings.cjs:157](<../../../../electron/domains/universe/vault-settings.cjs#L157>)
- [saveVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e067e8561c58617c>) — [electron/domains/universe/vault-settings.cjs:183](<../../../../electron/domains/universe/vault-settings.cjs#L183>)

Unresolved / external call sites: 1.

- schema.safeParse — external-or-dynamic-dispatch; [electron/shared/validation.cjs:10](<../../../../electron/shared/validation.cjs#L10>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:252](<../../../../tests/integration/architecture-contract.test.cjs#L252>) — file-import-only; coverage not established.
