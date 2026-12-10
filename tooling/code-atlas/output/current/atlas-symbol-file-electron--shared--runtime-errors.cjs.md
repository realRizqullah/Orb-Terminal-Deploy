# electron/shared/runtime-errors.cjs: symbols

[Atlas](<atlas-index.md>) / [Shared deterministic infrastructure](<atlas-module-shared.md>) / [electron/shared/runtime-errors.cjs:1](<../../../../electron/shared/runtime-errors.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/shared/runtime-errors.cjs](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-53024256edde6f12>) (Module)
- [MODEL_ERROR_CODES](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-262816768b83f7e9>) (VariableDeclaration)
- [ModelRuntimeError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-b9a3b5e0a5b32162>) (ClassDeclaration)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) (Constructor)
- [serializeModelError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-0a992a8fcd9686e4>) (FunctionDeclaration)

<a id="s-53024256edde6f12"></a>

## electron/shared/runtime-errors.cjs

[electron/shared/runtime-errors.cjs:1](<../../../../electron/shared/runtime-errors.cjs#L1>) · Module · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:232](<../../../../tests/integration/architecture-contract.test.cjs#L232>) — file-import-only; coverage not established.

<a id="s-262816768b83f7e9"></a>

## MODEL_ERROR_CODES

[electron/shared/runtime-errors.cjs:2](<../../../../electron/shared/runtime-errors.cjs#L2>) · VariableDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Shared runtime error/serialization contract. Legacy ModelRuntimeError names and codes remain unchanged for saved records and IPC consumers.

Purpose evidence: jsdoc.

Exported as: MODEL_ERROR_CODES ([electron/shared/runtime-errors.cjs:1](<../../../../electron/shared/runtime-errors.cjs#L1>)), MODEL_ERROR_CODES ([electron/ai/model-errors.cjs:1](<../../../../electron/ai/model-errors.cjs#L1>)).

Lexical owner: [electron/shared/runtime-errors.cjs](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-53024256edde6f12>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- Object.freeze — external-or-dynamic-dispatch; [electron/shared/runtime-errors.cjs:2](<../../../../electron/shared/runtime-errors.cjs#L2>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:232](<../../../../tests/integration/architecture-contract.test.cjs#L232>) — file-import-only; coverage not established.

<a id="s-b9a3b5e0a5b32162"></a>

## ModelRuntimeError

[electron/shared/runtime-errors.cjs:36](<../../../../electron/shared/runtime-errors.cjs#L36>) · ClassDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Preserves the application/IPC error constructor and legacy ModelRuntimeError name across core and AI imports. No logging or persistence occurs.

Purpose evidence: jsdoc.

Exported as: ModelRuntimeError ([electron/shared/runtime-errors.cjs:1](<../../../../electron/shared/runtime-errors.cjs#L1>)), ModelRuntimeError ([electron/ai/model-errors.cjs:1](<../../../../electron/ai/model-errors.cjs#L1>)).

Lexical owner: [electron/shared/runtime-errors.cjs](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-53024256edde6f12>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:232](<../../../../tests/integration/architecture-contract.test.cjs#L232>) — file-import-only; coverage not established.

<a id="s-66422d0cde496ce3"></a>

## ModelRuntimeError.constructor

[electron/shared/runtime-errors.cjs:38](<../../../../electron/shared/runtime-errors.cjs#L38>) · Constructor · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Captures a stable code, safe message and caller-redacted details for existing serializers.

Purpose evidence: jsdoc.

Lexical owner: [ModelRuntimeError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-b9a3b5e0a5b32162>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| code | any | compiler-inferred | required |
| message | any | compiler-inferred | required |
| details | {} | compiler-inferred | optional, default present |

Returns: ModelRuntimeError (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [invalid](<atlas-symbol-file-electron--ai--agents--agent-construction.cjs.md#s-98d846f14d76311b>) — [electron/ai/agents/agent-construction.cjs:160](<../../../../electron/ai/agents/agent-construction.cjs#L160>)
- [validateCustomInstructions](<atlas-symbol-file-electron--ai--agents--agent-policy.cjs.md#s-0dbc6d2e83719bfc>) — [electron/ai/agents/agent-policy.cjs:15](<../../../../electron/ai/agents/agent-policy.cjs#L15>)
- [validateCustomInstructions](<atlas-symbol-file-electron--ai--agents--agent-policy.cjs.md#s-0dbc6d2e83719bfc>) — [electron/ai/agents/agent-policy.cjs:24](<../../../../electron/ai/agents/agent-policy.cjs#L24>)
- [AgentStore.archive.&lt;anonymous@184:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-cddee35e6c12eaa8>) — [electron/ai/agents/agent-store.cjs:189](<../../../../electron/ai/agents/agent-store.cjs#L189>)
- [AgentStore.create.&lt;anonymous@198:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-41eb9ea1ffedf45e>) — [electron/ai/agents/agent-store.cjs:212](<../../../../electron/ai/agents/agent-store.cjs#L212>)
- [AgentStore.create.&lt;anonymous@198:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-41eb9ea1ffedf45e>) — [electron/ai/agents/agent-store.cjs:229](<../../../../electron/ai/agents/agent-store.cjs#L229>)
- [AgentStore.get](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-9f24f92c5a8d5751>) — [electron/ai/agents/agent-store.cjs:257](<../../../../electron/ai/agents/agent-store.cjs#L257>)
- [AgentStore.backdropAsset](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-87e4fda00fa20a21>) — [electron/ai/agents/agent-store.cjs:355](<../../../../electron/ai/agents/agent-store.cjs#L355>)
- [AgentStore.constructionAvatar](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-110b846f76276c10>) — [electron/ai/agents/agent-store.cjs:376](<../../../../electron/ai/agents/agent-store.cjs#L376>)
- [AgentStore.saveConstruction.&lt;anonymous@393:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0a7a87cd4ef5ff44>) — [electron/ai/agents/agent-store.cjs:412](<../../../../electron/ai/agents/agent-store.cjs#L412>)
- [AgentStore.saveConstruction.&lt;anonymous@393:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0a7a87cd4ef5ff44>) — [electron/ai/agents/agent-store.cjs:414](<../../../../electron/ai/agents/agent-store.cjs#L414>)
- [AgentStore.saveConstruction.&lt;anonymous@393:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0a7a87cd4ef5ff44>) — [electron/ai/agents/agent-store.cjs:448](<../../../../electron/ai/agents/agent-store.cjs#L448>)
- [AgentStore.decodePicture](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0b365197d5427794>) — [electron/ai/agents/agent-store.cjs:507](<../../../../electron/ai/agents/agent-store.cjs#L507>)
- [AgentStore.decodePicture](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0b365197d5427794>) — [electron/ai/agents/agent-store.cjs:522](<../../../../electron/ai/agents/agent-store.cjs#L522>)
- [AgentStore.prepareBackdrop](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-f6614bcfc1f68a55>) — [electron/ai/agents/agent-store.cjs:530](<../../../../electron/ai/agents/agent-store.cjs#L530>)
- [AgentStore.prepareBackdrop](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-f6614bcfc1f68a55>) — [electron/ai/agents/agent-store.cjs:557](<../../../../electron/ai/agents/agent-store.cjs#L557>)
- [AgentStore.prepareAvatar](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-f159fb510136d909>) — [electron/ai/agents/agent-store.cjs:577](<../../../../electron/ai/agents/agent-store.cjs#L577>)
- [AgentStore.save.&lt;anonymous@584:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-e9d0e67c3a98aa7d>) — [electron/ai/agents/agent-store.cjs:601](<../../../../electron/ai/agents/agent-store.cjs#L601>)
- [AgentStore.save.&lt;anonymous@584:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-e9d0e67c3a98aa7d>) — [electron/ai/agents/agent-store.cjs:610](<../../../../electron/ai/agents/agent-store.cjs#L610>)
- [inactiveIntegration](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-b33402ed08f2094c>) — [electron/ai/agents/assigned-chat.cjs:10](<../../../../electron/ai/agents/assigned-chat.cjs#L10>)
- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) — [electron/ai/agents/assigned-chat.cjs:36](<../../../../electron/ai/agents/assigned-chat.cjs#L36>)
- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) — [electron/ai/agents/assigned-chat.cjs:228](<../../../../electron/ai/agents/assigned-chat.cjs#L228>)
- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.cjs:74](<../../../../electron/ai/agents/entity-agent-protocol.cjs#L74>)
- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.cjs:90](<../../../../electron/ai/agents/entity-agent-protocol.cjs#L90>)
- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.cjs:100](<../../../../electron/ai/agents/entity-agent-protocol.cjs#L100>)
- [parseAction](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-5d522778695a1a73>) — [electron/ai/agents/entity-agent-protocol.cjs:106](<../../../../electron/ai/agents/entity-agent-protocol.cjs#L106>)
- [runEntityProtocol](<atlas-symbol-file-electron--ai--agents--entity-agent-protocol.cjs.md#s-2571354a353c1651>) — [electron/ai/agents/entity-agent-protocol.cjs:214](<../../../../electron/ai/agents/entity-agent-protocol.cjs#L214>)
- [EntityAgentService.refreshIdentity](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-954d97c0b3f4babd>) — [electron/ai/agents/entity-agents.cjs:406](<../../../../electron/ai/agents/entity-agents.cjs#L406>)
- [EntityAgentService.toolRuntime.dispatch](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-afd9aa12e66a47d2>) — [electron/ai/agents/entity-agents.cjs:526](<../../../../electron/ai/agents/entity-agents.cjs#L526>)
- [EntityAgentService.toolRuntime.dispatch](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-afd9aa12e66a47d2>) — [electron/ai/agents/entity-agents.cjs:532](<../../../../electron/ai/agents/entity-agents.cjs#L532>)
- [EntityAgentService.sendTurn](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-c7b92a9af1619909>) — [electron/ai/agents/entity-agents.cjs:715](<../../../../electron/ai/agents/entity-agents.cjs#L715>)
- [EntityAgentService.sendTurn.&lt;anonymous@724:9&gt;](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-fee4c5521012e913>) — [electron/ai/agents/entity-agents.cjs:726](<../../../../electron/ai/agents/entity-agents.cjs#L726>)
- [denied](<atlas-symbol-file-electron--ai--agents--entity-jurisdiction.cjs.md#s-ec75dbd8b94ac8b1>) — [electron/ai/agents/entity-jurisdiction.cjs:9](<../../../../electron/ai/agents/entity-jurisdiction.cjs#L9>)
- [issueDispatch.assert](<atlas-symbol-file-electron--ai--agents--entity-jurisdiction.cjs.md#s-97267b976520f023>) — [electron/ai/agents/entity-jurisdiction.cjs:65](<../../../../electron/ai/agents/entity-jurisdiction.cjs#L65>)
- [connectorMetadata](<atlas-symbol-file-electron--ai--agents--entity-jurisdiction.cjs.md#s-fb7275c229a32a69>) — [electron/ai/agents/entity-jurisdiction.cjs:105](<../../../../electron/ai/agents/entity-jurisdiction.cjs#L105>)
- [assertFields](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-1381999587ee5bb5>) — [electron/ai/chat/chat-service.cjs:13](<../../../../electron/ai/chat/chat-service.cjs#L13>)
- [ChatService.assertIdle](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-417d0cb5e18367e8>) — [electron/ai/chat/chat-service.cjs:46](<../../../../electron/ai/chat/chat-service.cjs#L46>)
- [ChatService.cancel](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-253cd00077388022>) — [electron/ai/chat/chat-service.cjs:104](<../../../../electron/ai/chat/chat-service.cjs#L104>)
- [ChatService.create.&lt;anonymous@126:27&gt;](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-6430fb8d3cb798d3>) — [electron/ai/chat/chat-service.cjs:138](<../../../../electron/ai/chat/chat-service.cjs#L138>)
- [ChatService.create.&lt;anonymous@126:27&gt;](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-6430fb8d3cb798d3>) — [electron/ai/chat/chat-service.cjs:145](<../../../../electron/ai/chat/chat-service.cjs#L145>)
- [ChatService.rename](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-b50228496306e332>) — [electron/ai/chat/chat-service.cjs:165](<../../../../electron/ai/chat/chat-service.cjs#L165>)
- [ChatService.run](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-d5811d8e43ece756>) — [electron/ai/chat/chat-service.cjs:226](<../../../../electron/ai/chat/chat-service.cjs#L226>)
- [validId](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-36a89a201df01e48>) — [electron/ai/chat/conversation-store.cjs:18](<../../../../electron/ai/chat/conversation-store.cjs#L18>)
- [validateConversation](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-7afaf5159b6decbb>) — [electron/ai/chat/conversation-store.cjs:47](<../../../../electron/ai/chat/conversation-store.cjs#L47>)
- [validateConversation](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-7afaf5159b6decbb>) — [electron/ai/chat/conversation-store.cjs:52](<../../../../electron/ai/chat/conversation-store.cjs#L52>)
- [applyRun](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-a607fde0ad7d43ea>) — [electron/ai/chat/conversation-store.cjs:202](<../../../../electron/ai/chat/conversation-store.cjs#L202>)
- [ConversationStore.read](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-9aee26344b80b620>) — [electron/ai/chat/conversation-store.cjs:270](<../../../../electron/ai/chat/conversation-store.cjs#L270>)
- [ConversationStore.recover.&lt;anonymous@334:35&gt;](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-b24a02ad69a7f14a>) — [electron/ai/chat/conversation-store.cjs:348](<../../../../electron/ai/chat/conversation-store.cjs#L348>)
- [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>) — [electron/ai/context-identity.cjs:26](<../../../../electron/ai/context-identity.cjs#L26>)
- [validateContextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-074b8d05ecfc17f5>) — [electron/ai/context-identity.cjs:60](<../../../../electron/ai/context-identity.cjs#L60>)
- [validateStandaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-44cfdee56f13e54c>) — [electron/ai/context-identity.cjs:77](<../../../../electron/ai/context-identity.cjs#L77>)
- [validateCredentialState](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-731a1033b83097a0>) — [electron/ai/credential-store.cjs:46](<../../../../electron/ai/credential-store.cjs#L46>)
- [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) — [electron/ai/credential-store.cjs:74](<../../../../electron/ai/credential-store.cjs#L74>)
- [CredentialStore.save.&lt;anonymous@90:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-bbfc70920175a20a>) — [electron/ai/credential-store.cjs:92](<../../../../electron/ai/credential-store.cjs#L92>)
- [CredentialStore.save.&lt;anonymous@90:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-bbfc70920175a20a>) — [electron/ai/credential-store.cjs:102](<../../../../electron/ai/credential-store.cjs#L102>)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) — [electron/ai/credential-store.cjs:126](<../../../../electron/ai/credential-store.cjs#L126>)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) — [electron/ai/credential-store.cjs:131](<../../../../electron/ai/credential-store.cjs#L131>)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) — [electron/ai/credential-store.cjs:143](<../../../../electron/ai/credential-store.cjs#L143>)
- [inspectDatasetAnswer](<atlas-symbol-file-electron--ai--dataset-evidence.cjs.md#s-5b66ea9d9a17227b>) — [electron/ai/dataset-evidence.cjs:156](<../../../../electron/ai/dataset-evidence.cjs#L156>)
- [planDataset](<atlas-symbol-file-electron--ai--dataset-planner.cjs.md#s-9b1e48bfd220f829>) — [electron/ai/dataset-planner.cjs:275](<../../../../electron/ai/dataset-planner.cjs#L275>)
- [createDatasetSession.close](<atlas-symbol-file-electron--ai--dataset-session.cjs.md#s-c00577a78da67ea4>) — [electron/ai/dataset-session.cjs:25](<../../../../electron/ai/dataset-session.cjs#L25>)
- [createDatasetSession.&lt;anonymous@36:24&gt;](<atlas-symbol-file-electron--ai--dataset-session.cjs.md#s-c480ea2557442f67>) — [electron/ai/dataset-session.cjs:41](<../../../../electron/ai/dataset-session.cjs#L41>)
- [createDatasetSession.&lt;anonymous@44:22&gt;](<atlas-symbol-file-electron--ai--dataset-session.cjs.md#s-3e24792f305b1b5c>) — [electron/ai/dataset-session.cjs:46](<../../../../electron/ai/dataset-session.cjs#L46>)
- [createDatasetSession.&lt;anonymous@52:21&gt;](<atlas-symbol-file-electron--ai--dataset-session.cjs.md#s-92e2fd6ded6a0b9c>) — [electron/ai/dataset-session.cjs:56](<../../../../electron/ai/dataset-session.cjs#L56>)
- [createDatasetSession.call](<atlas-symbol-file-electron--ai--dataset-session.cjs.md#s-417114a38f1c6cd4>) — [electron/ai/dataset-session.cjs:64](<../../../../electron/ai/dataset-session.cjs#L64>)
- [budgetHistory](<atlas-symbol-file-electron--ai--history-budget.cjs.md#s-0c3553c9658a4cf5>) — [electron/ai/history-budget.cjs:10](<../../../../electron/ai/history-budget.cjs#L10>)
- [invalid](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-3198e2eda96d4d7a>) — [electron/ai/inference/prompt-builder.cjs:20](<../../../../electron/ai/inference/prompt-builder.cjs#L20>)
- [validateSource](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-83b7cc5039dd7f7b>) — [electron/ai/inference/prompt-builder.cjs:74](<../../../../electron/ai/inference/prompt-builder.cjs#L74>)
- [buildContextMessages](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-241c37ad734d8bcd>) — [electron/ai/inference/prompt-builder.cjs:126](<../../../../electron/ai/inference/prompt-builder.cjs#L126>)
- [buildContextMessages.&lt;anonymous@130:40&gt;](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-c39cb875390db842>) — [electron/ai/inference/prompt-builder.cjs:141](<../../../../electron/ai/inference/prompt-builder.cjs#L141>)
- [validateAnswer](<atlas-symbol-file-electron--ai--inference--response-validation.cjs.md#s-21e2e91befa4c26f>) — [electron/ai/inference/response-validation.cjs:26](<../../../../electron/ai/inference/response-validation.cjs#L26>)
- [validateAnswer](<atlas-symbol-file-electron--ai--inference--response-validation.cjs.md#s-21e2e91befa4c26f>) — [electron/ai/inference/response-validation.cjs:54](<../../../../electron/ai/inference/response-validation.cjs#L54>)
- [validateAnswer](<atlas-symbol-file-electron--ai--inference--response-validation.cjs.md#s-21e2e91befa4c26f>) — [electron/ai/inference/response-validation.cjs:80](<../../../../electron/ai/inference/response-validation.cjs#L80>)
- [registerAiIpc.handle.&lt;anonymous@86:34&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-0350729f639b61d4>) — [electron/ai/ipc.cjs:102](<../../../../electron/ai/ipc.cjs#L102>)
- [registerAiIpc.handle.&lt;anonymous@86:34&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-0350729f639b61d4>) — [electron/ai/ipc.cjs:117](<../../../../electron/ai/ipc.cjs#L117>)
- [registerAiIpc.handle.&lt;anonymous@86:34&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-0350729f639b61d4>) — [electron/ai/ipc.cjs:126](<../../../../electron/ai/ipc.cjs#L126>)
- [registerAiIpc.handle.&lt;anonymous@86:34&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-0350729f639b61d4>) — [electron/ai/ipc.cjs:131](<../../../../electron/ai/ipc.cjs#L131>)
- [registerAiIpc.&lt;anonymous@168:24&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-e0d4aaf760170d52>) — [electron/ai/ipc.cjs:170](<../../../../electron/ai/ipc.cjs#L170>)
- [registerAiIpc.&lt;anonymous@245:30&gt;.&lt;anonymous@259:30&gt;.abort](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-f99a7b94b9ab622e>) — [electron/ai/ipc.cjs:263](<../../../../electron/ai/ipc.cjs#L263>)
- [registerAiIpc.&lt;anonymous@327:18&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-a1984812ea411fa5>) — [electron/ai/ipc.cjs:330](<../../../../electron/ai/ipc.cjs#L330>)
- [&lt;anonymous@9:122&gt;.exclusive](<atlas-symbol-file-electron--ai--ipc.test.cjs.md#s-239639c161be2492>) — [electron/ai/ipc.test.cjs:17](<../../../../electron/ai/ipc.test.cjs#L17>)
- [invalid](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-4873dc6495b5d65e>) — [electron/ai/knowledge-store.cjs:75](<../../../../electron/ai/knowledge-store.cjs#L75>)
- [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>) — [electron/ai/legacy/experiment-records.cjs:38](<../../../../electron/ai/legacy/experiment-records.cjs#L38>)
- [validateLegacyExperimentRun](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-a7716fb96886c07a>) — [electron/ai/legacy/experiment-records.cjs:130](<../../../../electron/ai/legacy/experiment-records.cjs#L130>)
- [validateSchemaDefinition.invalid](<atlas-symbol-file-electron--ai--legacy--response-schema.cjs.md#s-eefd9193130affa5>) — [electron/ai/legacy/response-schema.cjs:26](<../../../../electron/ai/legacy/response-schema.cjs#L26>)
- [processResponse](<atlas-symbol-file-electron--ai--legacy--response-schema.cjs.md#s-a861150bbefd512c>) — [electron/ai/legacy/response-schema.cjs:113](<../../../../electron/ai/legacy/response-schema.cjs#L113>)
- [processResponse](<atlas-symbol-file-electron--ai--legacy--response-schema.cjs.md#s-a861150bbefd512c>) — [electron/ai/legacy/response-schema.cjs:118](<../../../../electron/ai/legacy/response-schema.cjs#L118>)
- [&lt;anonymous@34:80&gt;.complete](<atlas-symbol-file-electron--ai--model-check.test.cjs.md#s-6d6864e14a8bb1b0>) — [electron/ai/model-check.test.cjs:52](<../../../../electron/ai/model-check.test.cjs#L52>)
- [&lt;anonymous@8:71&gt;](<atlas-symbol-file-electron--ai--model-errors.test.cjs.md#s-4cc4c0e0ca6c5e4c>) — [electron/ai/model-errors.test.cjs:11](<../../../../electron/ai/model-errors.test.cjs#L11>)
- [ModelPullService.start](<atlas-symbol-file-electron--ai--model-pull.cjs.md#s-640cb0eef0657584>) — [electron/ai/model-pull.cjs:18](<../../../../electron/ai/model-pull.cjs#L18>)
- [ModelPullService.start](<atlas-symbol-file-electron--ai--model-pull.cjs.md#s-640cb0eef0657584>) — [electron/ai/model-pull.cjs:28](<../../../../electron/ai/model-pull.cjs#L28>)
- [ModelRegistry.save.&lt;anonymous@137:23&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-eccbc0c72863063a>) — [electron/ai/model-registry.cjs:139](<../../../../electron/ai/model-registry.cjs#L139>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:152](<../../../../electron/ai/model-registry.cjs#L152>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:160](<../../../../electron/ai/model-registry.cjs#L160>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:174](<../../../../electron/ai/model-registry.cjs#L174>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:183](<../../../../electron/ai/model-registry.cjs#L183>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:188](<../../../../electron/ai/model-registry.cjs#L188>)
- [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) — [electron/ai/model-registry.cjs:196](<../../../../electron/ai/model-registry.cjs#L196>)
- [contextError](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-053f668f001f8664>) — [electron/ai/orchestrator.cjs:36](<../../../../electron/ai/orchestrator.cjs#L36>)
- [validateRequest](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-073ad234142fd480>) — [electron/ai/orchestrator.cjs:74](<../../../../electron/ai/orchestrator.cjs#L74>)
- [validateRequest](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-073ad234142fd480>) — [electron/ai/orchestrator.cjs:83](<../../../../electron/ai/orchestrator.cjs#L83>)
- [validateRequest](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-073ad234142fd480>) — [electron/ai/orchestrator.cjs:89](<../../../../electron/ai/orchestrator.cjs#L89>)
- [validateRequest](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-073ad234142fd480>) — [electron/ai/orchestrator.cjs:108](<../../../../electron/ai/orchestrator.cjs#L108>)
- [createContextOrchestrator.run](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-4123caf32650e820>) — [electron/ai/orchestrator.cjs:474](<../../../../electron/ai/orchestrator.cjs#L474>)
- [createContextOrchestrator.run](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-4123caf32650e820>) — [electron/ai/orchestrator.cjs:970](<../../../../electron/ai/orchestrator.cjs#L970>)
- [createContextOrchestrator.run](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-4123caf32650e820>) — [electron/ai/orchestrator.cjs:1006](<../../../../electron/ai/orchestrator.cjs#L1006>)
- [&lt;anonymous@355:62&gt;.readSource](<atlas-symbol-file-electron--ai--orchestrator.test.cjs.md#s-3c7c0833ac8a5c23>) — [electron/ai/orchestrator.test.cjs:361](<../../../../electron/ai/orchestrator.test.cjs#L361>)
- [ProviderRegistry.get](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-aa0c9952767d6afb>) — [electron/ai/provider-registry.cjs:10](<../../../../electron/ai/provider-registry.cjs#L10>)
- [invalid](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-5b08da3dca5a8aa6>) — [electron/ai/providers/gemini-provider.cjs:32](<../../../../electron/ai/providers/gemini-provider.cjs#L32>)
- [remoteError](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-d090e13f3d76e2d3>) — [electron/ai/providers/gemini-provider.cjs:79](<../../../../electron/ai/providers/gemini-provider.cjs#L79>)
- [GeminiProvider.request.timeout](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-65cc3c8ea82469c8>) — [electron/ai/providers/gemini-provider.cjs:104](<../../../../electron/ai/providers/gemini-provider.cjs#L104>)
- [GeminiProvider.request](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-2e56134df44bde91>) — [electron/ai/providers/gemini-provider.cjs:155](<../../../../electron/ai/providers/gemini-provider.cjs#L155>)
- [GeminiProvider.request](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-2e56134df44bde91>) — [electron/ai/providers/gemini-provider.cjs:160](<../../../../electron/ai/providers/gemini-provider.cjs#L160>)
- [GeminiProvider.complete](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-edd5ba510cd7bdd1>) — [electron/ai/providers/gemini-provider.cjs:275](<../../../../electron/ai/providers/gemini-provider.cjs#L275>)
- [GeminiProvider.complete.&lt;anonymous@343:7&gt;.event](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-96bf3696053fd418>) — [electron/ai/providers/gemini-provider.cjs:374](<../../../../electron/ai/providers/gemini-provider.cjs#L374>)
- [GeminiProvider.complete.&lt;anonymous@343:7&gt;](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-e6d558afa5951380>) — [electron/ai/providers/gemini-provider.cjs:442](<../../../../electron/ai/providers/gemini-provider.cjs#L442>)
- [GeminiProvider.complete.&lt;anonymous@343:7&gt;](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-e6d558afa5951380>) — [electron/ai/providers/gemini-provider.cjs:447](<../../../../electron/ai/providers/gemini-provider.cjs#L447>)
- [&lt;anonymous@264:90&gt;.&lt;anonymous@287:5&gt;](<atlas-symbol-file-electron--ai--providers--gemini-provider.test.cjs.md#s-33ccd0f094cf21ec>) — [electron/ai/providers/gemini-provider.test.cjs:287](<../../../../electron/ai/providers/gemini-provider.test.cjs#L287>)
- [&lt;anonymous@296:91&gt;.get](<atlas-symbol-file-electron--ai--providers--gemini-provider.test.cjs.md#s-66aa7e32e8685b76>) — [electron/ai/providers/gemini-provider.test.cjs:301](<../../../../electron/ai/providers/gemini-provider.test.cjs#L301>)
- [&lt;anonymous@390:78&gt;.fetchImpl.&lt;anonymous@396:21&gt;.&lt;anonymous@404:15&gt;](<atlas-symbol-file-electron--ai--providers--nvidia-provider.test.cjs.md#s-af1d82b0aa3d5eed>) — [electron/ai/providers/nvidia-provider.test.cjs:406](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L406>)
- [validateBaseUrl](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-af4d66863dbb4100>) — [electron/ai/providers/ollama-provider.cjs:13](<../../../../electron/ai/providers/ollama-provider.cjs#L13>)
- [validateBaseUrl](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-af4d66863dbb4100>) — [electron/ai/providers/ollama-provider.cjs:27](<../../../../electron/ai/providers/ollama-provider.cjs#L27>)
- [validateModelName](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-d2cc9bcb6089f4a8>) — [electron/ai/providers/ollama-provider.cjs:43](<../../../../electron/ai/providers/ollama-provider.cjs#L43>)
- [validateMessages](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-b148d9c7944f8e8d>) — [electron/ai/providers/ollama-provider.cjs:54](<../../../../electron/ai/providers/ollama-provider.cjs#L54>)
- [validateMessages.&lt;anonymous@60:20&gt;](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-5fcc9d3f9c6197fc>) — [electron/ai/providers/ollama-provider.cjs:70](<../../../../electron/ai/providers/ollama-provider.cjs#L70>)
- [normalizeModel](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-dcac639ef242dd4e>) — [electron/ai/providers/ollama-provider.cjs:87](<../../../../electron/ai/providers/ollama-provider.cjs#L87>)
- [OllamaProvider.constructor](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-6a0c68a6d6f2569c>) — [electron/ai/providers/ollama-provider.cjs:131](<../../../../electron/ai/providers/ollama-provider.cjs#L131>)
- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:167](<../../../../electron/ai/providers/ollama-provider.cjs#L167>)
- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:172](<../../../../electron/ai/providers/ollama-provider.cjs#L172>)
- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:177](<../../../../electron/ai/providers/ollama-provider.cjs#L177>)
- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:190](<../../../../electron/ai/providers/ollama-provider.cjs#L190>)
- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:195](<../../../../electron/ai/providers/ollama-provider.cjs#L195>)
- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:199](<../../../../electron/ai/providers/ollama-provider.cjs#L199>)
- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:213](<../../../../electron/ai/providers/ollama-provider.cjs#L213>)
- [OllamaProvider.listModels](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-6b77d21ad8966514>) — [electron/ai/providers/ollama-provider.cjs:304](<../../../../electron/ai/providers/ollama-provider.cjs#L304>)
- [OllamaProvider.streamChat](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-be4271d68f86c17b>) — [electron/ai/providers/ollama-provider.cjs:392](<../../../../electron/ai/providers/ollama-provider.cjs#L392>)
- [OllamaProvider.streamChat](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-be4271d68f86c17b>) — [electron/ai/providers/ollama-provider.cjs:418](<../../../../electron/ai/providers/ollama-provider.cjs#L418>)
- [OllamaProvider.streamChat](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-be4271d68f86c17b>) — [electron/ai/providers/ollama-provider.cjs:423](<../../../../electron/ai/providers/ollama-provider.cjs#L423>)
- [OllamaProvider.streamChat](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-be4271d68f86c17b>) — [electron/ai/providers/ollama-provider.cjs:434](<../../../../electron/ai/providers/ollama-provider.cjs#L434>)
- [OllamaProvider.complete](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-6d56407bfa5196b0>) — [electron/ai/providers/ollama-provider.cjs:479](<../../../../electron/ai/providers/ollama-provider.cjs#L479>)
- [OllamaProvider.complete](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-6d56407bfa5196b0>) — [electron/ai/providers/ollama-provider.cjs:491](<../../../../electron/ai/providers/ollama-provider.cjs#L491>)
- [OllamaProvider.complete](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-6d56407bfa5196b0>) — [electron/ai/providers/ollama-provider.cjs:521](<../../../../electron/ai/providers/ollama-provider.cjs#L521>)
- [OllamaProvider.complete](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-6d56407bfa5196b0>) — [electron/ai/providers/ollama-provider.cjs:550](<../../../../electron/ai/providers/ollama-provider.cjs#L550>)
- [OllamaProvider.testModel](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-760f27b8110fd5f4>) — [electron/ai/providers/ollama-provider.cjs:597](<../../../../electron/ai/providers/ollama-provider.cjs#L597>)
- [readChatStream](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-f7526d2f26c7a960>) — [electron/ai/providers/ollama-stream.cjs:6](<../../../../electron/ai/providers/ollama-stream.cjs#L6>)
- [readChatStream.consume](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-7d8f5c4483b3b55f>) — [electron/ai/providers/ollama-stream.cjs:20](<../../../../electron/ai/providers/ollama-stream.cjs#L20>)
- [readChatStream.consume](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-7d8f5c4483b3b55f>) — [electron/ai/providers/ollama-stream.cjs:26](<../../../../electron/ai/providers/ollama-stream.cjs#L26>)
- [readChatStream.consume](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-7d8f5c4483b3b55f>) — [electron/ai/providers/ollama-stream.cjs:31](<../../../../electron/ai/providers/ollama-stream.cjs#L31>)
- [readChatStream.consume](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-7d8f5c4483b3b55f>) — [electron/ai/providers/ollama-stream.cjs:36](<../../../../electron/ai/providers/ollama-stream.cjs#L36>)
- [readChatStream.consume](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-7d8f5c4483b3b55f>) — [electron/ai/providers/ollama-stream.cjs:42](<../../../../electron/ai/providers/ollama-stream.cjs#L42>)
- [readChatStream](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-f7526d2f26c7a960>) — [electron/ai/providers/ollama-stream.cjs:58](<../../../../electron/ai/providers/ollama-stream.cjs#L58>)
- [readChatStream](<atlas-symbol-file-electron--ai--providers--ollama-stream.cjs.md#s-f7526d2f26c7a960>) — [electron/ai/providers/ollama-stream.cjs:76](<../../../../electron/ai/providers/ollama-stream.cjs#L76>)
- [invalid](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-870d8fe0425ad9a5>) — [electron/ai/providers/openai-chat-provider.cjs:41](<../../../../electron/ai/providers/openai-chat-provider.cjs#L41>)
- [remoteError](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-22f13887fe14c405>) — [electron/ai/providers/openai-chat-provider.cjs:100](<../../../../electron/ai/providers/openai-chat-provider.cjs#L100>)
- [OpenAIChatProvider.request.expire](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-d7265c5a09e37f11>) — [electron/ai/providers/openai-chat-provider.cjs:136](<../../../../electron/ai/providers/openai-chat-provider.cjs#L136>)
- [OpenAIChatProvider.request](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-b38b5e0af2267c91>) — [electron/ai/providers/openai-chat-provider.cjs:182](<../../../../electron/ai/providers/openai-chat-provider.cjs#L182>)
- [OpenAIChatProvider.request](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-b38b5e0af2267c91>) — [electron/ai/providers/openai-chat-provider.cjs:186](<../../../../electron/ai/providers/openai-chat-provider.cjs#L186>)
- [OpenAIChatProvider.complete](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-16c9ee5446ba4e47>) — [electron/ai/providers/openai-chat-provider.cjs:346](<../../../../electron/ai/providers/openai-chat-provider.cjs#L346>)
- [OpenAIChatProvider.complete.&lt;anonymous@387:7&gt;](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-40f5fd63c8baafdb>) — [electron/ai/providers/openai-chat-provider.cjs:393](<../../../../electron/ai/providers/openai-chat-provider.cjs#L393>)
- [OpenAIChatProvider.complete.&lt;anonymous@387:7&gt;](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-40f5fd63c8baafdb>) — [electron/ai/providers/openai-chat-provider.cjs:554](<../../../../electron/ai/providers/openai-chat-provider.cjs#L554>)
- [OpenRouterProvider.listModels.&lt;anonymous@55:7&gt;](<atlas-symbol-file-electron--ai--providers--openrouter-provider.cjs.md#s-909f5b1f0d8612d2>) — [electron/ai/providers/openrouter-provider.cjs:105](<../../../../electron/ai/providers/openrouter-provider.cjs#L105>)
- [&lt;anonymous@224:71&gt;](<atlas-symbol-file-electron--ai--providers--openrouter-provider.test.cjs.md#s-6af6d69ab60275e4>) — [electron/ai/providers/openrouter-provider.test.cjs:234](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L234>)
- [readRemoteJson](<atlas-symbol-file-electron--ai--providers--remote-json.cjs.md#s-ce48dfba0aa4322a>) — [electron/ai/providers/remote-json.cjs:10](<../../../../electron/ai/providers/remote-json.cjs#L10>)
- [readRemoteJson](<atlas-symbol-file-electron--ai--providers--remote-json.cjs.md#s-ce48dfba0aa4322a>) — [electron/ai/providers/remote-json.cjs:19](<../../../../electron/ai/providers/remote-json.cjs#L19>)
- [readLimitedJson](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-85c322ae948c54f1>) — [electron/ai/read-limited-json.cjs:10](<../../../../electron/ai/read-limited-json.cjs#L10>)
- [readLimitedJson](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-85c322ae948c54f1>) — [electron/ai/read-limited-json.cjs:17](<../../../../electron/ai/read-limited-json.cjs#L17>)
- [&lt;anonymous@270:71&gt;.run](<atlas-symbol-file-electron--ai--request-logger.test.cjs.md#s-9789588fd03c0757>) — [electron/ai/request-logger.test.cjs:279](<../../../../electron/ai/request-logger.test.cjs#L279>)
- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) — [electron/ai/research-knowledge.cjs:34](<../../../../electron/ai/research-knowledge.cjs#L34>)
- [ResearchKnowledge.propose](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-88f64500fb8787bf>) — [electron/ai/research-knowledge.cjs:57](<../../../../electron/ai/research-knowledge.cjs#L57>)
- [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>) — [electron/ai/research-knowledge.cjs:71](<../../../../electron/ai/research-knowledge.cjs#L71>)
- [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>) — [electron/ai/research-knowledge.cjs:79](<../../../../electron/ai/research-knowledge.cjs#L79>)
- [invalidRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-a1893e755dd136a5>) — [electron/ai/run-store.cjs:18](<../../../../electron/ai/run-store.cjs#L18>)
- [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) — [electron/ai/run-store.cjs:303](<../../../../electron/ai/run-store.cjs#L303>)
- [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) — [electron/ai/run-store.cjs:313](<../../../../electron/ai/run-store.cjs#L313>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:336](<../../../../electron/ai/run-store.cjs#L336>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:341](<../../../../electron/ai/run-store.cjs#L341>)
- [planStatistics](<atlas-symbol-file-electron--ai--statistics.cjs.md#s-4cd6a96e6d276ca8>) — [electron/ai/statistics.cjs:294](<../../../../electron/ai/statistics.cjs#L294>)
- [guardedIpc.handle.&lt;anonymous@16:31&gt;](<atlas-symbol-file-electron--core--security--desktop-security.cjs.md#s-31cc5fb10915d561>) — [electron/core/security/desktop-security.cjs:24](<../../../../electron/core/security/desktop-security.cjs#L24>)
- [readJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-ff8f80da3d9f62f7>) — [electron/infrastructure/persistence/json-store.cjs:49](<../../../../electron/infrastructure/persistence/json-store.cjs#L49>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/infrastructure/persistence/json-store.cjs:72](<../../../../electron/infrastructure/persistence/json-store.cjs#L72>)
- [changeVaultKnowledge.&lt;anonymous@55:38&gt;](<atlas-symbol-file-electron--main.cjs.md#s-d69f809a80114564>) — [electron/main.cjs:57](<../../../../electron/main.cjs#L57>)
- [&lt;anonymous@155:22&gt;.chooseAgentPicture](<atlas-symbol-file-electron--main.cjs.md#s-7b2db09914d18260>) — [electron/main.cjs:223](<../../../../electron/main.cjs#L223>)
- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/shared/validation.cjs:11](<../../../../electron/shared/validation.cjs#L11>)

Unresolved / external call sites: 1.

- super — external-or-dynamic-dispatch; [electron/shared/runtime-errors.cjs:39](<../../../../electron/shared/runtime-errors.cjs#L39>)

**Related tests / acceptance harnesses:**

- [electron/ai/ipc.test.cjs:17](<../../../../electron/ai/ipc.test.cjs#L17>) — static-call-site; coverage not established.
- [electron/ai/model-check.test.cjs:52](<../../../../electron/ai/model-check.test.cjs#L52>) — static-call-site; coverage not established.
- [electron/ai/model-errors.test.cjs:11](<../../../../electron/ai/model-errors.test.cjs#L11>) — static-call-site; coverage not established.
- [electron/ai/orchestrator.test.cjs:361](<../../../../electron/ai/orchestrator.test.cjs#L361>) — static-call-site; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:287](<../../../../electron/ai/providers/gemini-provider.test.cjs#L287>) — static-call-site; coverage not established.
- [electron/ai/providers/gemini-provider.test.cjs:301](<../../../../electron/ai/providers/gemini-provider.test.cjs#L301>) — static-call-site; coverage not established.
- [electron/ai/providers/nvidia-provider.test.cjs:406](<../../../../electron/ai/providers/nvidia-provider.test.cjs#L406>) — static-call-site; coverage not established.
- [electron/ai/providers/openrouter-provider.test.cjs:234](<../../../../electron/ai/providers/openrouter-provider.test.cjs#L234>) — static-call-site; coverage not established.
- [electron/ai/request-logger.test.cjs:279](<../../../../electron/ai/request-logger.test.cjs#L279>) — static-call-site; coverage not established.
- [tests/integration/architecture-contract.test.cjs:232](<../../../../tests/integration/architecture-contract.test.cjs#L232>) — file-import-only; coverage not established.

<a id="s-0a992a8fcd9686e4"></a>

## serializeModelError

[electron/shared/runtime-errors.cjs:47](<../../../../electron/shared/runtime-errors.cjs#L47>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Serializes recognized runtime errors; unknown exceptions become a content-free internal error. Pure; details must already be redacted by their producer.

Purpose evidence: jsdoc.

Exported as: serializeModelError ([electron/shared/runtime-errors.cjs:1](<../../../../electron/shared/runtime-errors.cjs#L1>)), serializeModelError ([electron/ai/model-errors.cjs:1](<../../../../electron/ai/model-errors.cjs#L1>)).

Lexical owner: [electron/shared/runtime-errors.cjs](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-53024256edde6f12>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: { code: any; message: any; details: {}; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [runAssignedTurn](<atlas-symbol-file-electron--ai--agents--assigned-chat.cjs.md#s-d49a3f162aa849c6>) — [electron/ai/agents/assigned-chat.cjs:253](<../../../../electron/ai/agents/assigned-chat.cjs#L253>)
- [registerAiIpc.handle.&lt;anonymous@86:34&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-0350729f639b61d4>) — [electron/ai/ipc.cjs:150](<../../../../electron/ai/ipc.cjs#L150>)
- [checkRemoteModel](<atlas-symbol-file-electron--ai--model-check.cjs.md#s-e84d234a40a5e24b>) — [electron/ai/model-check.cjs:50](<../../../../electron/ai/model-check.cjs#L50>)
- [&lt;anonymous@8:71&gt;](<atlas-symbol-file-electron--ai--model-errors.test.cjs.md#s-4cc4c0e0ca6c5e4c>) — [electron/ai/model-errors.test.cjs:10](<../../../../electron/ai/model-errors.test.cjs#L10>)
- [&lt;anonymous@8:71&gt;](<atlas-symbol-file-electron--ai--model-errors.test.cjs.md#s-4cc4c0e0ca6c5e4c>) — [electron/ai/model-errors.test.cjs:20](<../../../../electron/ai/model-errors.test.cjs#L20>)
- [GeminiProvider.getStatus](<atlas-symbol-file-electron--ai--providers--gemini-provider.cjs.md#s-047d0d7cf7e60ad8>) — [electron/ai/providers/gemini-provider.cjs:257](<../../../../electron/ai/providers/gemini-provider.cjs#L257>)
- [OpenAIChatProvider.getStatus](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-27eb65d56cdc7527>) — [electron/ai/providers/openai-chat-provider.cjs:265](<../../../../electron/ai/providers/openai-chat-provider.cjs#L265>)
- [OpenAIChatProvider.probe](<atlas-symbol-file-electron--ai--providers--openai-chat-provider.cjs.md#s-c133d3057fb7c65d>) — [electron/ai/providers/openai-chat-provider.cjs:312](<../../../../electron/ai/providers/openai-chat-provider.cjs#L312>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/model-errors.test.cjs:10](<../../../../electron/ai/model-errors.test.cjs#L10>) — static-call-site; coverage not established.
- [electron/ai/model-errors.test.cjs:20](<../../../../electron/ai/model-errors.test.cjs#L20>) — static-call-site; coverage not established.
- [tests/integration/architecture-contract.test.cjs:232](<../../../../tests/integration/architecture-contract.test.cjs#L232>) — file-import-only; coverage not established.
