# Retained AI runtime

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-ai-runtime.md>)

Owns optional model configuration, context, conversation stores and legacy/experimental runtime modules. Presence does not imply active composition.

Owns: Remaining electron/ai/ modules. This ownership is editorial; source locations and import edges below are generated facts.

62 source files; 1143 callable declarations; 50 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) | [electron/ai/backend-reset.cjs:67](<../../../../electron/ai/backend-reset.cjs#L67>) | FunctionDeclaration |
| [assertFields](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-1381999587ee5bb5>) | [electron/ai/chat/chat-service.cjs:6](<../../../../electron/ai/chat/chat-service.cjs#L6>) | FunctionDeclaration |
| [ChatService](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-1b879adb3c871d84>) | [electron/ai/chat/chat-service.cjs:19](<../../../../electron/ai/chat/chat-service.cjs#L19>) | ClassDeclaration |
| [validId](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-36a89a201df01e48>) | [electron/ai/chat/conversation-store.cjs:16](<../../../../electron/ai/chat/conversation-store.cjs#L16>) | FunctionDeclaration |
| [validateConversation](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-7afaf5159b6decbb>) | [electron/ai/chat/conversation-store.cjs:41](<../../../../electron/ai/chat/conversation-store.cjs#L41>) | FunctionDeclaration |
| [applyRun](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-a607fde0ad7d43ea>) | [electron/ai/chat/conversation-store.cjs:194](<../../../../electron/ai/chat/conversation-store.cjs#L194>) | FunctionDeclaration |
| [ConversationStore](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-5ad4feccff1c3f9d>) | [electron/ai/chat/conversation-store.cjs:257](<../../../../electron/ai/chat/conversation-store.cjs#L257>) | ClassDeclaration |
| [contextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-9645374bbdc64d1f>) | [electron/ai/context-identity.cjs:4](<../../../../electron/ai/context-identity.cjs#L4>) | FunctionDeclaration |
| [validateContextIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-074b8d05ecfc17f5>) | [electron/ai/context-identity.cjs:47](<../../../../electron/ai/context-identity.cjs#L47>) | FunctionDeclaration |
| [standaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-d2582c2a265917a0>) | [electron/ai/context-identity.cjs:66](<../../../../electron/ai/context-identity.cjs#L66>) | FunctionDeclaration |
| [validateStandaloneIdentity](<atlas-symbol-file-electron--ai--context-identity.cjs.md#s-44cfdee56f13e54c>) | [electron/ai/context-identity.cjs:75](<../../../../electron/ai/context-identity.cjs#L75>) | FunctionDeclaration |
| [validateCredentialState](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-731a1033b83097a0>) | [electron/ai/credential-store.cjs:43](<../../../../electron/ai/credential-store.cjs#L43>) | FunctionDeclaration |
| [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>) | [electron/ai/credential-store.cjs:53](<../../../../electron/ai/credential-store.cjs#L53>) | ClassDeclaration |
| [parseCsv](<atlas-symbol-file-electron--ai--dataset-engine.cjs.md#s-f70539a577c02a73>) | [electron/ai/dataset-engine.cjs:75](<../../../../electron/ai/dataset-engine.cjs#L75>) | FunctionDeclaration |
| [describe](<atlas-symbol-file-electron--ai--dataset-engine.cjs.md#s-73720344763fe3b2>) | [electron/ai/dataset-engine.cjs:150](<../../../../electron/ai/dataset-engine.cjs#L150>) | FunctionDeclaration |
| [query](<atlas-symbol-file-electron--ai--dataset-engine.cjs.md#s-576582b2e04147d3>) | [electron/ai/dataset-engine.cjs:173](<../../../../electron/ai/dataset-engine.cjs#L173>) | FunctionDeclaration |
| [inspectDatasetAnswer](<atlas-symbol-file-electron--ai--dataset-evidence.cjs.md#s-5b66ea9d9a17227b>) | [electron/ai/dataset-evidence.cjs:45](<../../../../electron/ai/dataset-evidence.cjs#L45>) | FunctionDeclaration |
| [validateDatasetAnswer](<atlas-symbol-file-electron--ai--dataset-evidence.cjs.md#s-14df3b3c938f7520>) | [electron/ai/dataset-evidence.cjs:180](<../../../../electron/ai/dataset-evidence.cjs#L180>) | FunctionDeclaration |
| [PLAN_FORMAT](<atlas-symbol-file-electron--ai--dataset-planner.cjs.md#s-e45255f39fa4da12>) | [electron/ai/dataset-planner.cjs:87](<../../../../electron/ai/dataset-planner.cjs#L87>) | VariableDeclaration |
| [planFormat](<atlas-symbol-file-electron--ai--dataset-planner.cjs.md#s-9ddfba17287448fa>) | [electron/ai/dataset-planner.cjs:107](<../../../../electron/ai/dataset-planner.cjs#L107>) | FunctionDeclaration |
| [isPlanFormat](<atlas-symbol-file-electron--ai--dataset-planner.cjs.md#s-6b924db4a2611106>) | [electron/ai/dataset-planner.cjs:132](<../../../../electron/ai/dataset-planner.cjs#L132>) | FunctionDeclaration |
| [planDataset](<atlas-symbol-file-electron--ai--dataset-planner.cjs.md#s-9b1e48bfd220f829>) | [electron/ai/dataset-planner.cjs:169](<../../../../electron/ai/dataset-planner.cjs#L169>) | FunctionDeclaration |
| [createDatasetSession](<atlas-symbol-file-electron--ai--dataset-session.cjs.md#s-4ee3f1546b09b38d>) | [electron/ai/dataset-session.cjs:5](<../../../../electron/ai/dataset-session.cjs#L5>) | FunctionDeclaration |
| [budgetHistory](<atlas-symbol-file-electron--ai--history-budget.cjs.md#s-0c3553c9658a4cf5>) | [electron/ai/history-budget.cjs:6](<../../../../electron/ai/history-budget.cjs#L6>) | FunctionDeclaration |
| [PROMPT_VERSION](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-bf08d1f2dcaeaeeb>) | [electron/ai/inference/prompt-builder.cjs:7](<../../../../electron/ai/inference/prompt-builder.cjs#L7>) | VariableDeclaration |
| [MAX_USER_MESSAGE_CHARS](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-eea4354a11150b84>) | [electron/ai/inference/prompt-builder.cjs:8](<../../../../electron/ai/inference/prompt-builder.cjs#L8>) | VariableDeclaration |
| [MAX_SOURCE_CONTENT_CHARS](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-a09b2d32bfe1a91e>) | [electron/ai/inference/prompt-builder.cjs:9](<../../../../electron/ai/inference/prompt-builder.cjs#L9>) | VariableDeclaration |
| [MAX_SOURCE_MESSAGE_CHARS](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-d10ab58bc8574624>) | [electron/ai/inference/prompt-builder.cjs:10](<../../../../electron/ai/inference/prompt-builder.cjs#L10>) | VariableDeclaration |
| [SYSTEM_PROMPT](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-8e8c5a698a460b25>) | [electron/ai/inference/prompt-builder.cjs:17](<../../../../electron/ai/inference/prompt-builder.cjs#L17>) | VariableDeclaration |
| [validateUserMessage](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-79a9e0cb38b78443>) | [electron/ai/inference/prompt-builder.cjs:27](<../../../../electron/ai/inference/prompt-builder.cjs#L27>) | FunctionDeclaration |
| [buildContextMessages](<atlas-symbol-file-electron--ai--inference--prompt-builder.cjs.md#s-241c37ad734d8bcd>) | [electron/ai/inference/prompt-builder.cjs:87](<../../../../electron/ai/inference/prompt-builder.cjs#L87>) | FunctionDeclaration |
| [planningOnly](<atlas-symbol-file-electron--ai--inference--response-validation.cjs.md#s-4c64fc5cba521870>) | [electron/ai/inference/response-validation.cjs:3](<../../../../electron/ai/inference/response-validation.cjs#L3>) | FunctionDeclaration |
| [validateAnswer](<atlas-symbol-file-electron--ai--inference--response-validation.cjs.md#s-21e2e91befa4c26f>) | [electron/ai/inference/response-validation.cjs:9](<../../../../electron/ai/inference/response-validation.cjs#L9>) | FunctionDeclaration |
| [answerPrefix](<atlas-symbol-file-electron--ai--inference--response-validation.cjs.md#s-3de3a3c0b8fa59ff>) | [electron/ai/inference/response-validation.cjs:90](<../../../../electron/ai/inference/response-validation.cjs#L90>) | FunctionDeclaration |
| [API_VERSION](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-955315fbf9ff2ab4>) | [electron/ai/ipc.cjs:19](<../../../../electron/ai/ipc.cjs#L19>) | VariableDeclaration |
| [registerAiIpc](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-72b9bbec8be3a0eb>) | [electron/ai/ipc.cjs:23](<../../../../electron/ai/ipc.cjs#L23>) | FunctionDeclaration |
| [hash](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-04f377c7c46efc8d>) | [electron/ai/knowledge-store.cjs:8](<../../../../electron/ai/knowledge-store.cjs#L8>) | ArrowFunction |
| [extractionSchema](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-0828ffd3812c4957>) | [electron/ai/knowledge-store.cjs:32](<../../../../electron/ai/knowledge-store.cjs#L32>) | SchemaBinding |
| [querySchema](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-8404f02c89ec6dc8>) | [electron/ai/knowledge-store.cjs:47](<../../../../electron/ai/knowledge-store.cjs#L47>) | SchemaBinding |
| [recordId](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-7f697cc30af0c07f>) | [electron/ai/knowledge-store.cjs:57](<../../../../electron/ai/knowledge-store.cjs#L57>) | ArrowFunction |
| [readMarkdown](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-8e66d80c157a16e4>) | [electron/ai/knowledge-store.cjs:81](<../../../../electron/ai/knowledge-store.cjs#L81>) | FunctionDeclaration |
| [KnowledgeStore](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-06bd4ce747e72daa>) | [electron/ai/knowledge-store.cjs:109](<../../../../electron/ai/knowledge-store.cjs#L109>) | ClassDeclaration |
| [validateLegacyExperimentConversation](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-32cc93939a1e6d6e>) | [electron/ai/legacy/experiment-records.cjs:15](<../../../../electron/ai/legacy/experiment-records.cjs#L15>) | FunctionDeclaration |
| [validateLegacyExperimentRun](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-a7716fb96886c07a>) | [electron/ai/legacy/experiment-records.cjs:117](<../../../../electron/ai/legacy/experiment-records.cjs#L117>) | FunctionDeclaration |
| [id](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-6f7c27320ebac846>) | [electron/ai/legacy/experiment-schema.cjs:3](<../../../../electron/ai/legacy/experiment-schema.cjs#L3>) | SchemaBinding |
| [modelId](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-970753e26846247d>) | [electron/ai/legacy/experiment-schema.cjs:8](<../../../../electron/ai/legacy/experiment-schema.cjs#L8>) | SchemaBinding |
| [provider](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-554c559ba1ce232e>) | [electron/ai/legacy/experiment-schema.cjs:14](<../../../../electron/ai/legacy/experiment-schema.cjs#L14>) | SchemaBinding |
| [deploymentId](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-6ad9c4b1fec2865e>) | [electron/ai/legacy/experiment-schema.cjs:15](<../../../../electron/ai/legacy/experiment-schema.cjs#L15>) | SchemaBinding |
| [nullableCount](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-c525e5376100594f>) | [electron/ai/legacy/experiment-schema.cjs:24](<../../../../electron/ai/legacy/experiment-schema.cjs#L24>) | SchemaBinding |
| [profileSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-af07f29d8ae466dc>) | [electron/ai/legacy/experiment-schema.cjs:87](<../../../../electron/ai/legacy/experiment-schema.cjs#L87>) | SchemaBinding |
| [evidenceSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-5ad3bff98a880e52>) | [electron/ai/legacy/experiment-schema.cjs:116](<../../../../electron/ai/legacy/experiment-schema.cjs#L116>) | SchemaBinding |
| [conversationSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-26c06d4d66c036ad>) | [electron/ai/legacy/experiment-schema.cjs:157](<../../../../electron/ai/legacy/experiment-schema.cjs#L157>) | SchemaBinding |
| [requestSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-76bdca98f353cee8>) | [electron/ai/legacy/experiment-schema.cjs:188](<../../../../electron/ai/legacy/experiment-schema.cjs#L188>) | SchemaBinding |
| [validateConfig](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-5177487a7bfde5e7>) | [electron/ai/legacy/experiment-schema.cjs:202](<../../../../electron/ai/legacy/experiment-schema.cjs#L202>) | FunctionDeclaration |
| [providerId](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-972fcd8be8e36a6f>) | [electron/ai/legacy/metrics-trace-schema.cjs:11](<../../../../electron/ai/legacy/metrics-trace-schema.cjs#L11>) | SchemaBinding |
| [identity](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-5782885fe7a351b1>) | [electron/ai/legacy/metrics-trace-schema.cjs:19](<../../../../electron/ai/legacy/metrics-trace-schema.cjs#L19>) | SchemaBinding |
| [stageName](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-159cca4e30c1da0a>) | [electron/ai/legacy/metrics-trace-schema.cjs:30](<../../../../electron/ai/legacy/metrics-trace-schema.cjs#L30>) | SchemaBinding |
| [errorCode](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-369778f03ab2a07e>) | [electron/ai/legacy/metrics-trace-schema.cjs:45](<../../../../electron/ai/legacy/metrics-trace-schema.cjs#L45>) | SchemaBinding |
| [finishReason](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-e8dbb96be542a603>) | [electron/ai/legacy/metrics-trace-schema.cjs:59](<../../../../electron/ai/legacy/metrics-trace-schema.cjs#L59>) | SchemaBinding |
| [validateLegacyTrace](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-f5cb367248c8b615>) | [electron/ai/legacy/metrics-trace-schema.cjs:206](<../../../../electron/ai/legacy/metrics-trace-schema.cjs#L206>) | FunctionDeclaration |
| [validateSchemaDefinition](<atlas-symbol-file-electron--ai--legacy--response-schema.cjs.md#s-e335f59d0be2bfdd>) | [electron/ai/legacy/response-schema.cjs:23](<../../../../electron/ai/legacy/response-schema.cjs#L23>) | FunctionDeclaration |
| [processResponse](<atlas-symbol-file-electron--ai--legacy--response-schema.cjs.md#s-a861150bbefd512c>) | [electron/ai/legacy/response-schema.cjs:107](<../../../../electron/ai/legacy/response-schema.cjs#L107>) | FunctionDeclaration |
| [identifyProvider](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-72f115f35f99d257>) | [electron/ai/model-access.cjs:20](<../../../../electron/ai/model-access.cjs#L20>) | FunctionDeclaration |
| [ModelAccess](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a5e4ab561a2312db>) | [electron/ai/model-access.cjs:38](<../../../../electron/ai/model-access.cjs#L38>) | ClassDeclaration |
| [checkRemoteModel](<atlas-symbol-file-electron--ai--model-check.cjs.md#s-e84d234a40a5e24b>) | [electron/ai/model-check.cjs:7](<../../../../electron/ai/model-check.cjs#L7>) | FunctionDeclaration |
| [ModelPullService](<atlas-symbol-file-electron--ai--model-pull.cjs.md#s-4b1694851b342393>) | [electron/ai/model-pull.cjs:3](<../../../../electron/ai/model-pull.cjs#L3>) | ClassDeclaration |
| [DEFAULTS](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-5fc5b0ca129372c6>) | [electron/ai/model-registry.cjs:9](<../../../../electron/ai/model-registry.cjs#L9>) | VariableDeclaration |
| [validateSettings](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-f1f9d1092d51054a>) | [electron/ai/model-registry.cjs:28](<../../../../electron/ai/model-registry.cjs#L28>) | FunctionDeclaration |
| [ModelRegistry](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-236ac83de9de4f06>) | [electron/ai/model-registry.cjs:32](<../../../../electron/ai/model-registry.cjs#L32>) | ClassDeclaration |
| [verifiedEquations](<atlas-symbol-file-electron--ai--numeric-equations.cjs.md#s-f0f6a680b4facadf>) | [electron/ai/numeric-equations.cjs:73](<../../../../electron/ai/numeric-equations.cjs#L73>) | FunctionDeclaration |
| [blank](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-deed3178dcebd830>) | [electron/ai/openrouter-usage.cjs:3](<../../../../electron/ai/openrouter-usage.cjs#L3>) | ArrowFunction |
| [normalize](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-f0dfce05c1990cc4>) | [electron/ai/openrouter-usage.cjs:43](<../../../../electron/ai/openrouter-usage.cjs#L43>) | FunctionDeclaration |
| [OpenRouterUsageService](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-3bb5c133664fe2bc>) | [electron/ai/openrouter-usage.cjs:77](<../../../../electron/ai/openrouter-usage.cjs#L77>) | ClassDeclaration |
| [ANSWER_FORMAT](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-dece3325420cf3ff>) | [electron/ai/orchestrator.cjs:21](<../../../../electron/ai/orchestrator.cjs#L21>) | VariableDeclaration |
| [validateRequest](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-073ad234142fd480>) | [electron/ai/orchestrator.cjs:68](<../../../../electron/ai/orchestrator.cjs#L68>) | FunctionDeclaration |
| [createContextOrchestrator](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-92ea2638ce109a6e>) | [electron/ai/orchestrator.cjs:124](<../../../../electron/ai/orchestrator.cjs#L124>) | FunctionDeclaration |
| [ProviderRegistry](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-04ae7733c329d3f4>) | [electron/ai/provider-registry.cjs:3](<../../../../electron/ai/provider-registry.cjs#L3>) | ClassDeclaration |
| [ProviderUsageService](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-7eedeca0231bad00>) | [electron/ai/provider-usage.cjs:18](<../../../../electron/ai/provider-usage.cjs#L18>) | ClassDeclaration |
| [observeProviderUsage](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-3859f05b17dd7d5e>) | [electron/ai/provider-usage.cjs:169](<../../../../electron/ai/provider-usage.cjs#L169>) | FunctionDeclaration |
| [readLimitedJson](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-85c322ae948c54f1>) | [electron/ai/read-limited-json.cjs:4](<../../../../electron/ai/read-limited-json.cjs#L4>) | FunctionDeclaration |
| [safeMetadata](<atlas-symbol-file-electron--ai--request-logger.cjs.md#s-a76e1ffeadafd063>) | [electron/ai/request-logger.cjs:139](<../../../../electron/ai/request-logger.cjs#L139>) | FunctionDeclaration |
| [createRequestLogger](<atlas-symbol-file-electron--ai--request-logger.cjs.md#s-e1c63ac71aa3eef9>) | [electron/ai/request-logger.cjs:185](<../../../../electron/ai/request-logger.cjs#L185>) | FunctionDeclaration |
| [DiagnosticCallback](<atlas-symbol-file-electron--ai--request-logger.d.cts.md#s-b9fa4ae070bf83f2>) | [electron/ai/request-logger.d.cts:1](<../../../../electron/ai/request-logger.d.cts#L1>) | TypeAliasDeclaration |
| [RequestLogger](<atlas-symbol-file-electron--ai--request-logger.d.cts.md#s-cb4b2ee3cffe8941>) | [electron/ai/request-logger.d.cts:6](<../../../../electron/ai/request-logger.d.cts#L6>) | TypeAliasDeclaration |
| [createRequestLogger](<atlas-symbol-file-electron--ai--request-logger.d.cts.md#s-435900804b106754>) | [electron/ai/request-logger.d.cts:17](<../../../../electron/ai/request-logger.d.cts#L17>) | FunctionDeclaration |
| [safeMetadata](<atlas-symbol-file-electron--ai--request-logger.d.cts.md#s-93ad7a6347790142>) | [electron/ai/request-logger.d.cts:27](<../../../../electron/ai/request-logger.d.cts#L27>) | FunctionDeclaration |
| [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) | [electron/ai/research-knowledge.cjs:17](<../../../../electron/ai/research-knowledge.cjs#L17>) | FunctionDeclaration |
| [readResearchSource](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-deae9769ed5bd877>) | [electron/ai/research-knowledge.cjs:40](<../../../../electron/ai/research-knowledge.cjs#L40>) | FunctionDeclaration |
| [ResearchKnowledge](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-9939f92b58f29e69>) | [electron/ai/research-knowledge.cjs:45](<../../../../electron/ai/research-knowledge.cjs#L45>) | ClassDeclaration |
| [RUN_SCHEMA_VERSION](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-54c229e1df7e4ffb>) | [electron/ai/run-store.cjs:10](<../../../../electron/ai/run-store.cjs#L10>) | VariableDeclaration |
| [validateRunRecord](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-40ab78bba416cb5e>) | [electron/ai/run-store.cjs:68](<../../../../electron/ai/run-store.cjs#L68>) | FunctionDeclaration |
| [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) | [electron/ai/run-store.cjs:282](<../../../../electron/ai/run-store.cjs#L282>) | FunctionDeclaration |
| [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) | [electron/ai/run-store.cjs:326](<../../../../electron/ai/run-store.cjs#L326>) | FunctionDeclaration |
| [listModelRuns](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-b445f5fb6e6f7c13>) | [electron/ai/run-store.cjs:349](<../../../../electron/ai/run-store.cjs#L349>) | FunctionDeclaration |
| [canonicalPath](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-a852c8bcae735911>) | [electron/ai/runtime-context.cjs:5](<../../../../electron/ai/runtime-context.cjs#L5>) | VariableDeclaration |
| [canonical](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-3c7f866ba3293dc3>) | [electron/ai/runtime-context.cjs:7](<../../../../electron/ai/runtime-context.cjs#L7>) | VariableDeclaration |
| [canonicalHash](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-354543450a50bc05>) | [electron/ai/runtime-context.cjs:13](<../../../../electron/ai/runtime-context.cjs#L13>) | VariableDeclaration |
| [COMPILED_CANONICAL_SHA256](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-7d15713247b01c9d>) | [electron/ai/runtime-context.cjs:14](<../../../../electron/ai/runtime-context.cjs#L14>) | VariableDeclaration |
| [KERNEL_VERSION](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-a4149768256e4a64>) | [electron/ai/runtime-context.cjs:17](<../../../../electron/ai/runtime-context.cjs#L17>) | VariableDeclaration |
| [RUNTIME_KERNEL](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-c608fb040ef776c4>) | [electron/ai/runtime-context.cjs:18](<../../../../electron/ai/runtime-context.cjs#L18>) | VariableDeclaration |
| [MODULES](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-49e32d3076b82abe>) | [electron/ai/runtime-context.cjs:29](<../../../../electron/ai/runtime-context.cjs#L29>) | VariableDeclaration |
| [matchesCanonical](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-7ae1079be7b54233>) | [electron/ai/runtime-context.cjs:46](<../../../../electron/ai/runtime-context.cjs#L46>) | FunctionDeclaration |
| [selectRuntimeSources](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-8df089888e38d14d>) | [electron/ai/runtime-context.cjs:67](<../../../../electron/ai/runtime-context.cjs#L67>) | FunctionDeclaration |
| [runtimePolicy](<atlas-symbol-file-electron--ai--runtime-context.cjs.md#s-7f45e8f2e47d8040>) | [electron/ai/runtime-context.cjs:92](<../../../../electron/ai/runtime-context.cjs#L92>) | FunctionDeclaration |
| [providerId](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-0cc761e7c918d390>) | [electron/ai/schemas.cjs:11](<../../../../electron/ai/schemas.cjs#L11>) | SchemaBinding |
| [credentialInput](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-498dcf3f5bc309b9>) | [electron/ai/schemas.cjs:18](<../../../../electron/ai/schemas.cjs#L18>) | SchemaBinding |
| [credentialProvider](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-825c894f9ec2c8a6>) | [electron/ai/schemas.cjs:30](<../../../../electron/ai/schemas.cjs#L30>) | SchemaBinding |
| [parseCredential](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-b69a42e30e64ae53>) | [electron/ai/schemas.cjs:36](<../../../../electron/ai/schemas.cjs#L36>) | FunctionDeclaration |
| [settingsSchema](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-8ba0e90781335f19>) | [electron/ai/schemas.cjs:48](<../../../../electron/ai/schemas.cjs#L48>) | SchemaBinding |
| [geminiPage](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-e713a4a7a50835af>) | [electron/ai/schemas.cjs:78](<../../../../electron/ai/schemas.cjs#L78>) | SchemaBinding |
| [geminiChunk](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-1006ebe764b63685>) | [electron/ai/schemas.cjs:83](<../../../../electron/ai/schemas.cjs#L83>) | SchemaBinding |
| [SKILLS](<atlas-symbol-file-electron--ai--skills.cjs.md#s-a3d4130de7a531b4>) | [electron/ai/skills.cjs:2](<../../../../electron/ai/skills.cjs#L2>) | VariableDeclaration |
| [skillsFor](<atlas-symbol-file-electron--ai--skills.cjs.md#s-b3ded4fcddd47806>) | [electron/ai/skills.cjs:10](<../../../../electron/ai/skills.cjs#L10>) | ArrowFunction |
| [calculate](<atlas-symbol-file-electron--ai--statistics.cjs.md#s-5664f2bca4b9935b>) | [electron/ai/statistics.cjs:22](<../../../../electron/ai/statistics.cjs#L22>) | FunctionDeclaration |
| [STATISTICS_FORMAT](<atlas-symbol-file-electron--ai--statistics.cjs.md#s-37474521898f7f64>) | [electron/ai/statistics.cjs:98](<../../../../electron/ai/statistics.cjs#L98>) | VariableDeclaration |
| [isStatisticsFormat](<atlas-symbol-file-electron--ai--statistics.cjs.md#s-2efa6955eff65641>) | [electron/ai/statistics.cjs:133](<../../../../electron/ai/statistics.cjs#L133>) | FunctionDeclaration |
| [wantsStatistics](<atlas-symbol-file-electron--ai--statistics.cjs.md#s-1d9e7adf8b01e716>) | [electron/ai/statistics.cjs:136](<../../../../electron/ai/statistics.cjs#L136>) | FunctionDeclaration |
| [executePlan](<atlas-symbol-file-electron--ai--statistics.cjs.md#s-474e53bf1087ed47>) | [electron/ai/statistics.cjs:141](<../../../../electron/ai/statistics.cjs#L141>) | FunctionDeclaration |
| [planStatistics](<atlas-symbol-file-electron--ai--statistics.cjs.md#s-4cd6a96e6d276ca8>) | [electron/ai/statistics.cjs:231](<../../../../electron/ai/statistics.cjs#L231>) | FunctionDeclaration |
| [ChatService.store](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-ad277d31e4250f9f>) | [electron/ai/chat/chat-service.cjs:29](<../../../../electron/ai/chat/chat-service.cjs#L29>) | MethodDeclaration |
| [ChatService.assertIdle](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-417d0cb5e18367e8>) | [electron/ai/chat/chat-service.cjs:44](<../../../../electron/ai/chat/chat-service.cjs#L44>) | MethodDeclaration |
| [ChatService.exclusive](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-2058a49f2764a590>) | [electron/ai/chat/chat-service.cjs:51](<../../../../electron/ai/chat/chat-service.cjs#L51>) | MethodDeclaration |
| [ChatService.runAssignedRequest](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-11f78157d150697f>) | [electron/ai/chat/chat-service.cjs:56](<../../../../electron/ai/chat/chat-service.cjs#L56>) | MethodDeclaration |
| [ChatService.queueMutation](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-f4c3311080d5a324>) | [electron/ai/chat/chat-service.cjs:81](<../../../../electron/ai/chat/chat-service.cjs#L81>) | MethodDeclaration |
| [ChatService.cancel](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-253cd00077388022>) | [electron/ai/chat/chat-service.cjs:95](<../../../../electron/ai/chat/chat-service.cjs#L95>) | MethodDeclaration |
| [ChatService.cancelAll](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-5e5f3dca7d74aa4e>) | [electron/ai/chat/chat-service.cjs:109](<../../../../electron/ai/chat/chat-service.cjs#L109>) | MethodDeclaration |
| [ChatService.changeKnowledge](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-4daa593979a323c8>) | [electron/ai/chat/chat-service.cjs:113](<../../../../electron/ai/chat/chat-service.cjs#L113>) | MethodDeclaration |
| [ChatService.list](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-ae4da1dfe773291e>) | [electron/ai/chat/chat-service.cjs:117](<../../../../electron/ai/chat/chat-service.cjs#L117>) | MethodDeclaration |
| [ChatService.saveConstruction](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-7246f753a1022622>) | [electron/ai/chat/chat-service.cjs:122](<../../../../electron/ai/chat/chat-service.cjs#L122>) | MethodDeclaration |
| [ChatService.create](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-0748d22bee78acfc>) | [electron/ai/chat/chat-service.cjs:125](<../../../../electron/ai/chat/chat-service.cjs#L125>) | MethodDeclaration |
| [ChatService.rename](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-b50228496306e332>) | [electron/ai/chat/chat-service.cjs:158](<../../../../electron/ai/chat/chat-service.cjs#L158>) | MethodDeclaration |
| [ChatService.remove](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-26fce082ad82d34f>) | [electron/ai/chat/chat-service.cjs:175](<../../../../electron/ai/chat/chat-service.cjs#L175>) | MethodDeclaration |
| [ChatService.deleteMessage](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-d2a30f07838ce747>) | [electron/ai/chat/chat-service.cjs:180](<../../../../electron/ai/chat/chat-service.cjs#L180>) | MethodDeclaration |
| [ChatService.clear](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-c545afdcbd3054be>) | [electron/ai/chat/chat-service.cjs:207](<../../../../electron/ai/chat/chat-service.cjs#L207>) | MethodDeclaration |
| [ChatService.resume](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-ce6ed87af5b4a1ba>) | [electron/ai/chat/chat-service.cjs:215](<../../../../electron/ai/chat/chat-service.cjs#L215>) | MethodDeclaration |
| [ChatService.gatewayActivity](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-44960a90c369e844>) | [electron/ai/chat/chat-service.cjs:221](<../../../../electron/ai/chat/chat-service.cjs#L221>) | MethodDeclaration |
| [ChatService.run](<atlas-symbol-file-electron--ai--chat--chat-service.cjs.md#s-d5811d8e43ece756>) | [electron/ai/chat/chat-service.cjs:225](<../../../../electron/ai/chat/chat-service.cjs#L225>) | MethodDeclaration |
| [ConversationStore.file](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-65d66f3ada7e15bd>) | [electron/ai/chat/conversation-store.cjs:263](<../../../../electron/ai/chat/conversation-store.cjs#L263>) | MethodDeclaration |
| [ConversationStore.read](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-9aee26344b80b620>) | [electron/ai/chat/conversation-store.cjs:266](<../../../../electron/ai/chat/conversation-store.cjs#L266>) | MethodDeclaration |
| [ConversationStore.write](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-bdb7c4691d688162>) | [electron/ai/chat/conversation-store.cjs:276](<../../../../electron/ai/chat/conversation-store.cjs#L276>) | MethodDeclaration |
| [ConversationStore.list](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-50549ffe5d36d617>) | [electron/ai/chat/conversation-store.cjs:279](<../../../../electron/ai/chat/conversation-store.cjs#L279>) | MethodDeclaration |
| [ConversationStore.create](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-8c5fb29835ed46ad>) | [electron/ai/chat/conversation-store.cjs:293](<../../../../electron/ai/chat/conversation-store.cjs#L293>) | MethodDeclaration |
| [ConversationStore.update](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-1657cda52effae18>) | [electron/ai/chat/conversation-store.cjs:313](<../../../../electron/ai/chat/conversation-store.cjs#L313>) | MethodDeclaration |
| [ConversationStore.remove](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-aba92fd968aa5a28>) | [electron/ai/chat/conversation-store.cjs:322](<../../../../electron/ai/chat/conversation-store.cjs#L322>) | MethodDeclaration |
| [ConversationStore.recover](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-0df3a3bafe3efb29>) | [electron/ai/chat/conversation-store.cjs:329](<../../../../electron/ai/chat/conversation-store.cjs#L329>) | MethodDeclaration |
| [CredentialStore.available](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-5d79dce1672016ec>) | [electron/ai/credential-store.cjs:59](<../../../../electron/ai/credential-store.cjs#L59>) | MethodDeclaration |
| [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) | [electron/ai/credential-store.cjs:66](<../../../../electron/ai/credential-store.cjs#L66>) | MethodDeclaration |
| [CredentialStore.status](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-6deac3cdad9379fd>) | [electron/ai/credential-store.cjs:80](<../../../../electron/ai/credential-store.cjs#L80>) | MethodDeclaration |
| [CredentialStore.save](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-90de1f87bcc17c41>) | [electron/ai/credential-store.cjs:88](<../../../../electron/ai/credential-store.cjs#L88>) | MethodDeclaration |
| [CredentialStore.remove](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-0d88914ec492727c>) | [electron/ai/credential-store.cjs:111](<../../../../electron/ai/credential-store.cjs#L111>) | MethodDeclaration |
| [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) | [electron/ai/credential-store.cjs:122](<../../../../electron/ai/credential-store.cjs#L122>) | MethodDeclaration |
| [createDatasetSession.call](<atlas-symbol-file-electron--ai--dataset-session.cjs.md#s-417114a38f1c6cd4>) | [electron/ai/dataset-session.cjs:61](<../../../../electron/ai/dataset-session.cjs#L61>) | MethodDeclaration |
| [KnowledgeStore.assertOutputOutside](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-3291f7baae4ee583>) | [electron/ai/knowledge-store.cjs:129](<../../../../electron/ai/knowledge-store.cjs#L129>) | MethodDeclaration |
| [KnowledgeStore.checkBoundary](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-f55db66529327881>) | [electron/ai/knowledge-store.cjs:139](<../../../../electron/ai/knowledge-store.cjs#L139>) | MethodDeclaration |
| [KnowledgeStore.locked](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-a3b8ad6701208628>) | [electron/ai/knowledge-store.cjs:164](<../../../../electron/ai/knowledge-store.cjs#L164>) | MethodDeclaration |
| [KnowledgeStore.entries](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-95b64d34ee47f7aa>) | [electron/ai/knowledge-store.cjs:197](<../../../../electron/ai/knowledge-store.cjs#L197>) | MethodDeclaration |
| [KnowledgeStore.proposals](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-6b7cd8fa332606a7>) | [electron/ai/knowledge-store.cjs:209](<../../../../electron/ai/knowledge-store.cjs#L209>) | MethodDeclaration |
| [KnowledgeStore.versions](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-bdf2375d03573870>) | [electron/ai/knowledge-store.cjs:229](<../../../../electron/ai/knowledge-store.cjs#L229>) | MethodDeclaration |
| [KnowledgeStore.latest](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-44a6d29ca92b7075>) | [electron/ai/knowledge-store.cjs:270](<../../../../electron/ai/knowledge-store.cjs#L270>) | MethodDeclaration |
| [KnowledgeStore.propose](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-386177095f62c5f2>) | [electron/ai/knowledge-store.cjs:287](<../../../../electron/ai/knowledge-store.cjs#L287>) | MethodDeclaration |
| [KnowledgeStore.approve](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-b191e90e59bb2198>) | [electron/ai/knowledge-store.cjs:394](<../../../../electron/ai/knowledge-store.cjs#L394>) | MethodDeclaration |
| [KnowledgeStore.retrieve](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-3704d9e2e744e8a8>) | [electron/ai/knowledge-store.cjs:522](<../../../../electron/ai/knowledge-store.cjs#L522>) | MethodDeclaration |
| [ModelAccess.recordCheck](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-5be169bc4793bdd6>) | [electron/ai/model-access.cjs:46](<../../../../electron/ai/model-access.cjs#L46>) | MethodDeclaration |
| [ModelAccess.failedCheck](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-5239bbe48f0f3078>) | [electron/ai/model-access.cjs:49](<../../../../electron/ai/model-access.cjs#L49>) | MethodDeclaration |
| [ModelAccess.clearChecks](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-a2ac5a4876fcbcc9>) | [electron/ai/model-access.cjs:52](<../../../../electron/ai/model-access.cjs#L52>) | MethodDeclaration |
| [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>) | [electron/ai/model-access.cjs:56](<../../../../electron/ai/model-access.cjs#L56>) | MethodDeclaration |
| [ModelPullService.list](<atlas-symbol-file-electron--ai--model-pull.cjs.md#s-1b07d42732eb7621>) | [electron/ai/model-pull.cjs:9](<../../../../electron/ai/model-pull.cjs#L9>) | MethodDeclaration |
| [ModelPullService.start](<atlas-symbol-file-electron--ai--model-pull.cjs.md#s-640cb0eef0657584>) | [electron/ai/model-pull.cjs:12](<../../../../electron/ai/model-pull.cjs#L12>) | MethodDeclaration |
| [ModelPullService.cancel](<atlas-symbol-file-electron--ai--model-pull.cjs.md#s-36573858072f544d>) | [electron/ai/model-pull.cjs:76](<../../../../electron/ai/model-pull.cjs#L76>) | MethodDeclaration |
| [ModelPullService.cancelOwner](<atlas-symbol-file-electron--ai--model-pull.cjs.md#s-2387b6bd04d560ce>) | [electron/ai/model-pull.cjs:85](<../../../../electron/ai/model-pull.cjs#L85>) | MethodDeclaration |
| [ModelRegistry.read](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-d98b4cc3aafbf180>) | [electron/ai/model-registry.cjs:41](<../../../../electron/ai/model-registry.cjs#L41>) | MethodDeclaration |
| [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>) | [electron/ai/model-registry.cjs:52](<../../../../electron/ai/model-registry.cjs#L52>) | MethodDeclaration |
| [ModelRegistry.providerFor](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-15f5b7d6aec73db6>) | [electron/ai/model-registry.cjs:133](<../../../../electron/ai/model-registry.cjs#L133>) | MethodDeclaration |
| [ModelRegistry.save](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3e05acf42245b191>) | [electron/ai/model-registry.cjs:136](<../../../../electron/ai/model-registry.cjs#L136>) | MethodDeclaration |
| [ModelRegistry.validateSelection](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-3a612eb7e755abdd>) | [electron/ai/model-registry.cjs:149](<../../../../electron/ai/model-registry.cjs#L149>) | MethodDeclaration |
| [OpenRouterUsageService.invalidate](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-0a764503da78517c>) | [electron/ai/openrouter-usage.cjs:94](<../../../../electron/ai/openrouter-usage.cjs#L94>) | MethodDeclaration |
| [OpenRouterUsageService.record](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-d783ccb079e6697c>) | [electron/ai/openrouter-usage.cjs:104](<../../../../electron/ai/openrouter-usage.cjs#L104>) | MethodDeclaration |
| [OpenRouterUsageService.withTokens](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-e1de49534fe3b1aa>) | [electron/ai/openrouter-usage.cjs:133](<../../../../electron/ai/openrouter-usage.cjs#L133>) | MethodDeclaration |
| [OpenRouterUsageService.get](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-1134b7f0963903a0>) | [electron/ai/openrouter-usage.cjs:143](<../../../../electron/ai/openrouter-usage.cjs#L143>) | MethodDeclaration |
| [OpenRouterUsageService.fetchSnapshot](<atlas-symbol-file-electron--ai--openrouter-usage.cjs.md#s-0d339a7d4b92bd32>) | [electron/ai/openrouter-usage.cjs:181](<../../../../electron/ai/openrouter-usage.cjs#L181>) | MethodDeclaration |
| [createContextOrchestrator.run](<atlas-symbol-file-electron--ai--orchestrator.cjs.md#s-4123caf32650e820>) | [electron/ai/orchestrator.cjs:143](<../../../../electron/ai/orchestrator.cjs#L143>) | MethodDeclaration |
| [ProviderRegistry.get](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-aa0c9952767d6afb>) | [electron/ai/provider-registry.cjs:7](<../../../../electron/ai/provider-registry.cjs#L7>) | MethodDeclaration |
| [ProviderRegistry.entries](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-dada83c12861f4df>) | [electron/ai/provider-registry.cjs:16](<../../../../electron/ai/provider-registry.cjs#L16>) | MethodDeclaration |
| [ProviderUsageService.version](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-94297ff732783c7f>) | [electron/ai/provider-usage.cjs:37](<../../../../electron/ai/provider-usage.cjs#L37>) | MethodDeclaration |
| [ProviderUsageService.invalidate](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-d7a8cc5e2bed3076>) | [electron/ai/provider-usage.cjs:40](<../../../../electron/ai/provider-usage.cjs#L40>) | MethodDeclaration |
| [ProviderUsageService.selectionChanged](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-e430acd6052a513e>) | [electron/ai/provider-usage.cjs:50](<../../../../electron/ai/provider-usage.cjs#L50>) | MethodDeclaration |
| [ProviderUsageService.selected](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-feb50af70ad03fdb>) | [electron/ai/provider-usage.cjs:53](<../../../../electron/ai/provider-usage.cjs#L53>) | MethodDeclaration |
| [ProviderUsageService.record](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-d09bf73bff1abc6a>) | [electron/ai/provider-usage.cjs:61](<../../../../electron/ai/provider-usage.cjs#L61>) | MethodDeclaration |
| [ProviderUsageService.get](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-b3bdf66ecb1c6a64>) | [electron/ai/provider-usage.cjs:97](<../../../../electron/ai/provider-usage.cjs#L97>) | MethodDeclaration |
| [ProviderUsageService.legacyGet](<atlas-symbol-file-electron--ai--provider-usage.cjs.md#s-906aad26021a121e>) | [electron/ai/provider-usage.cjs:160](<../../../../electron/ai/provider-usage.cjs#L160>) | MethodDeclaration |
| [createRequestLogger.update](<atlas-symbol-file-electron--ai--request-logger.cjs.md#s-7d5e54394425b190>) | [electron/ai/request-logger.cjs:343](<../../../../electron/ai/request-logger.cjs#L343>) | MethodDeclaration |
| [createRequestLogger.finish](<atlas-symbol-file-electron--ai--request-logger.cjs.md#s-aab4e87c5110deb1>) | [electron/ai/request-logger.cjs:348](<../../../../electron/ai/request-logger.cjs#L348>) | MethodDeclaration |
| [ResearchKnowledge.store](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-6fbf2f659a7d620c>) | [electron/ai/research-knowledge.cjs:49](<../../../../electron/ai/research-knowledge.cjs#L49>) | MethodDeclaration |
| [ResearchKnowledge.propose](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-88f64500fb8787bf>) | [electron/ai/research-knowledge.cjs:52](<../../../../electron/ai/research-knowledge.cjs#L52>) | MethodDeclaration |
| [ResearchKnowledge.retrieve](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-d664e1a2d1fe971e>) | [electron/ai/research-knowledge.cjs:64](<../../../../electron/ai/research-knowledge.cjs#L64>) | MethodDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Assigned Agents and jurisdiction](<atlas-module-agents.md>): 4 import sites; example [electron/ai/chat/chat-service.cjs:134](<../../../../electron/ai/chat/chat-service.cjs#L134>).
- [Model-provider adapters](<atlas-module-providers.md>): 3 import sites; example [electron/ai/model-access.cjs:3](<../../../../electron/ai/model-access.cjs#L3>).
- [Shared deterministic infrastructure](<atlas-module-shared.md>): 9 import sites; example [electron/ai/backend-reset.cjs:8](<../../../../electron/ai/backend-reset.cjs#L8>).
- [Vault and OCR](<atlas-module-vault.md>): 1 import sites; example [electron/ai/research-knowledge.cjs:15](<../../../../electron/ai/research-knowledge.cjs#L15>).

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

- [Assigned Agents and jurisdiction](<atlas-module-agents.md>): 21 import sites; example [electron/ai/agents/agent-construction.cjs:1](<../../../../electron/ai/agents/agent-construction.cjs#L1>).
- [Electron composition and IPC security](<atlas-module-desktop.md>): 7 import sites; example [electron/main.cjs:31](<../../../../electron/main.cjs#L31>).
- [Model-provider adapters](<atlas-module-providers.md>): 14 import sites; example [electron/ai/providers/gemini-provider.cjs:5](<../../../../electron/ai/providers/gemini-provider.cjs#L5>).

## Contracts

- [schema](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-d39f126b5538dbe2>) — zod-syntax-candidate; local schema/type.
- [registerAiIpc.&lt;anonymous@177:29&gt;.options](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-8e59e791e65fdd6e>) — zod-syntax-candidate; local schema/type.
- [registerAiIpc.&lt;anonymous@184:27&gt;.options](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-3394cba45419e4f4>) — zod-syntax-candidate; local schema/type.
- [registerAiIpc.&lt;anonymous@245:30&gt;.{ providerId, model }](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-c996ff792652367d>) — zod-syntax-candidate; local schema/type.
- [text](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-7626de0dd585b6bf>) — zod-syntax-candidate; local schema/type.
- [short](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-c1982018013a3cde>) — zod-syntax-candidate; local schema/type.
- [id](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-9bcd3c67a93b9ffd>) — zod-syntax-candidate; local schema/type.
- [ids](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-b3e229a58de00474>) — zod-syntax-candidate; local schema/type.
- [observation](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-9bad44c9a664f6f8>) — zod-syntax-candidate; local schema/type.
- [extractionSchema](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-0828ffd3812c4957>) — zod-syntax-candidate; exported.
- [approvalSchema](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-71060d5389ec529b>) — zod-syntax-candidate; local schema/type.
- [querySchema](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-8404f02c89ec6dc8>) — zod-syntax-candidate; exported.
- [runSchema](<atlas-symbol-file-electron--ai--legacy--experiment-records.cjs.md#s-999bfee7910a475e>) — zod-syntax-candidate; local schema/type.
- [id](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-6f7c27320ebac846>) — zod-syntax-candidate; exported.
- [modelId](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-970753e26846247d>) — zod-syntax-candidate; exported.
- [provider](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-554c559ba1ce232e>) — zod-syntax-candidate; exported.
- [deploymentId](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-6ad9c4b1fec2865e>) — zod-syntax-candidate; exported.
- [finite](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-e3e528d1090308a6>) — zod-syntax-candidate; local schema/type.
- [tokens](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-2587f229b81d36af>) — zod-syntax-candidate; local schema/type.
- [capability](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-ca6a7067268e80df>) — zod-syntax-candidate; local schema/type.
- [nullableCount](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-c525e5376100594f>) — zod-syntax-candidate; exported.
- [configSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-17a026b467786eb4>) — zod-syntax-candidate; local schema/type.
- [profileSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-af07f29d8ae466dc>) — zod-syntax-candidate; exported.
- [evidenceSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-5ad3bff98a880e52>) — zod-syntax-candidate; exported.
- [errorSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-f9ad4f4669e01757>) — zod-syntax-candidate; local schema/type.
- [messageSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-58aa28250cf4da11>) — zod-syntax-candidate; local schema/type.
- [conversationSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-26c06d4d66c036ad>) — zod-syntax-candidate; exported.
- [requestSchema](<atlas-symbol-file-electron--ai--legacy--experiment-schema.cjs.md#s-76bdca98f353cee8>) — zod-syntax-candidate; exported.
- [providerId](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-972fcd8be8e36a6f>) — zod-syntax-candidate; exported.
- [identity](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-5782885fe7a351b1>) — zod-syntax-candidate; exported.
- [count](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-bc033f933dfb5fc6>) — zod-syntax-candidate; local schema/type.
- [routingId](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-e7bc25b2dc5e770d>) — zod-syntax-candidate; local schema/type.
- [duration](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-9590bbc9b0da1ec7>) — zod-syntax-candidate; local schema/type.
- [stageName](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-159cca4e30c1da0a>) — zod-syntax-candidate; exported.
- [status](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-8c0009fba383c6b9>) — zod-syntax-candidate; local schema/type.
- [errorCode](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-369778f03ab2a07e>) — zod-syntax-candidate; exported.
- [finishReason](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-e8dbb96be542a603>) — zod-syntax-candidate; exported.
- [callSchema](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-d24124431cece8b9>) — zod-syntax-candidate; local schema/type.
- [traceSchema](<atlas-symbol-file-electron--ai--legacy--metrics-trace-schema.cjs.md#s-6f7181ea7d37f879>) — zod-syntax-candidate; local schema/type.
- [connectionInput](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-03ff6b5224c01fcc>) — zod-syntax-candidate; local schema/type.
- [DiagnosticCallback](<atlas-symbol-file-electron--ai--request-logger.d.cts.md#s-b9fa4ae070bf83f2>) — typescript-declaration; exported.
- [RequestLogger](<atlas-symbol-file-electron--ai--request-logger.d.cts.md#s-cb4b2ee3cffe8941>) — typescript-declaration; exported.
- [providerId](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-0cc761e7c918d390>) — zod-syntax-candidate; exported.
- [credentialInput](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-498dcf3f5bc309b9>) — zod-syntax-candidate; exported.
- [credentialProvider](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-825c894f9ec2c8a6>) — zod-syntax-candidate; exported.
- [settingsSchema](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-8ba0e90781335f19>) — zod-syntax-candidate; exported.
- [geminiModel](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-921c06bec1f7b775>) — zod-syntax-candidate; local schema/type.
- [geminiPage](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-e713a4a7a50835af>) — zod-syntax-candidate; exported.
- [tokenCount](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-d14ec7fa599c6e72>) — zod-syntax-candidate; local schema/type.
- [geminiChunk](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-1006ebe764b63685>) — zod-syntax-candidate; exported.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [electron/ai/backend-audit.test.cjs:1](<../../../../electron/ai/backend-audit.test.cjs#L1>) | test | 24 |
| [electron/ai/backend-reset.cjs:1](<../../../../electron/ai/backend-reset.cjs#L1>) | production | 8 |
| [electron/ai/backend-reset.test.cjs:1](<../../../../electron/ai/backend-reset.test.cjs#L1>) | test | 12 |
| [electron/ai/chat/chat-service.cjs:1](<../../../../electron/ai/chat/chat-service.cjs#L1>) | production | 44 |
| [electron/ai/chat/conversation-store.cjs:1](<../../../../electron/ai/chat/conversation-store.cjs#L1>) | production | 33 |
| [electron/ai/chat/conversation-store.test.cjs:1](<../../../../electron/ai/chat/conversation-store.test.cjs#L1>) | test | 9 |
| [electron/ai/context-identity.cjs:1](<../../../../electron/ai/context-identity.cjs#L1>) | production | 10 |
| [electron/ai/context-limits.cjs:1](<../../../../electron/ai/context-limits.cjs#L1>) | production | 0 |
| [electron/ai/context-limits.d.cts:1](<../../../../electron/ai/context-limits.d.cts#L1>) | declaration | 0 |
| [electron/ai/context-limits.test.cjs:1](<../../../../electron/ai/context-limits.test.cjs#L1>) | test | 7 |
| [electron/ai/credential-store.cjs:1](<../../../../electron/ai/credential-store.cjs#L1>) | production | 12 |
| [electron/ai/credential-store.test.cjs:1](<../../../../electron/ai/credential-store.test.cjs#L1>) | test | 24 |
| [electron/ai/dataset-engine.cjs:1](<../../../../electron/ai/dataset-engine.cjs#L1>) | production | 56 |
| [electron/ai/dataset-evidence.cjs:1](<../../../../electron/ai/dataset-evidence.cjs#L1>) | production | 26 |
| [electron/ai/dataset-evidence.test.cjs:1](<../../../../electron/ai/dataset-evidence.test.cjs#L1>) | test | 14 |
| [electron/ai/dataset-planner.cjs:1](<../../../../electron/ai/dataset-planner.cjs#L1>) | production | 17 |
| [electron/ai/dataset-session.cjs:1](<../../../../electron/ai/dataset-session.cjs#L1>) | production | 9 |
| [electron/ai/dataset-worker.cjs:1](<../../../../electron/ai/dataset-worker.cjs#L1>) | production | 3 |
| [electron/ai/dataset.test.cjs:1](<../../../../electron/ai/dataset.test.cjs#L1>) | test | 54 |
| [electron/ai/history-budget.cjs:1](<../../../../electron/ai/history-budget.cjs#L1>) | production | 2 |
| [electron/ai/inference/prompt-builder.cjs:1](<../../../../electron/ai/inference/prompt-builder.cjs#L1>) | production | 14 |
| [electron/ai/inference/prompt-builder.test.cjs:1](<../../../../electron/ai/inference/prompt-builder.test.cjs#L1>) | test | 25 |
| [electron/ai/inference/response-validation.cjs:1](<../../../../electron/ai/inference/response-validation.cjs#L1>) | production | 8 |
| [electron/ai/ipc.cjs:1](<../../../../electron/ai/ipc.cjs#L1>) | production | 71 |
| [electron/ai/ipc.test.cjs:1](<../../../../electron/ai/ipc.test.cjs#L1>) | test | 17 |
| [electron/ai/json-store.cjs:1](<../../../../electron/ai/json-store.cjs#L1>) | production | 0 |
| [electron/ai/knowledge-store.cjs:1](<../../../../electron/ai/knowledge-store.cjs#L1>) | production | 70 |
| [electron/ai/knowledge-store.test.cjs:1](<../../../../electron/ai/knowledge-store.test.cjs#L1>) | test | 32 |
| [electron/ai/legacy/experiment-records.cjs:1](<../../../../electron/ai/legacy/experiment-records.cjs#L1>) | production | 12 |
| [electron/ai/legacy/experiment-schema.cjs:1](<../../../../electron/ai/legacy/experiment-schema.cjs#L1>) | production | 20 |
| [electron/ai/legacy/metrics-trace-schema.cjs:1](<../../../../electron/ai/legacy/metrics-trace-schema.cjs#L1>) | production | 12 |
| [electron/ai/legacy/response-schema.cjs:1](<../../../../electron/ai/legacy/response-schema.cjs#L1>) | production | 11 |
| [electron/ai/model-access.cjs:1](<../../../../electron/ai/model-access.cjs#L1>) | production | 10 |
| [electron/ai/model-access.test.cjs:1](<../../../../electron/ai/model-access.test.cjs#L1>) | test | 17 |
| [electron/ai/model-check.cjs:1](<../../../../electron/ai/model-check.cjs#L1>) | production | 1 |
| [electron/ai/model-check.test.cjs:1](<../../../../electron/ai/model-check.test.cjs#L1>) | test | 13 |
| [electron/ai/model-errors.cjs:1](<../../../../electron/ai/model-errors.cjs#L1>) | production | 0 |
| [electron/ai/model-errors.test.cjs:1](<../../../../electron/ai/model-errors.test.cjs#L1>) | test | 1 |
| [electron/ai/model-pull.cjs:1](<../../../../electron/ai/model-pull.cjs#L1>) | production | 13 |
| [electron/ai/model-pull.test.cjs:1](<../../../../electron/ai/model-pull.test.cjs#L1>) | test | 14 |
| [electron/ai/model-registry.cjs:1](<../../../../electron/ai/model-registry.cjs#L1>) | production | 18 |
| [electron/ai/numeric-equations.cjs:1](<../../../../electron/ai/numeric-equations.cjs#L1>) | production | 9 |
| [electron/ai/openrouter-usage.cjs:1](<../../../../electron/ai/openrouter-usage.cjs#L1>) | production | 16 |
| [electron/ai/openrouter-usage.test.cjs:1](<../../../../electron/ai/openrouter-usage.test.cjs#L1>) | test | 33 |
| [electron/ai/orchestrator.cjs:1](<../../../../electron/ai/orchestrator.cjs#L1>) | production | 62 |
| [electron/ai/orchestrator.test.cjs:1](<../../../../electron/ai/orchestrator.test.cjs#L1>) | test | 90 |
| [electron/ai/provider-registry.cjs:1](<../../../../electron/ai/provider-registry.cjs#L1>) | production | 4 |
| [electron/ai/provider-usage.cjs:1](<../../../../electron/ai/provider-usage.cjs#L1>) | production | 14 |
| [electron/ai/provider-usage.test.cjs:1](<../../../../electron/ai/provider-usage.test.cjs#L1>) | test | 27 |
| [electron/ai/read-limited-json.cjs:1](<../../../../electron/ai/read-limited-json.cjs#L1>) | production | 2 |
| [electron/ai/request-logger.cjs:1](<../../../../electron/ai/request-logger.cjs#L1>) | production | 23 |
| [electron/ai/request-logger.d.cts:1](<../../../../electron/ai/request-logger.d.cts#L1>) | declaration | 15 |
| [electron/ai/request-logger.test.cjs:1](<../../../../electron/ai/request-logger.test.cjs#L1>) | test | 34 |
| [electron/ai/research-knowledge.cjs:1](<../../../../electron/ai/research-knowledge.cjs#L1>) | production | 11 |
| [electron/ai/run-store.cjs:1](<../../../../electron/ai/run-store.cjs#L1>) | production | 19 |
| [electron/ai/run-store.test.cjs:1](<../../../../electron/ai/run-store.test.cjs#L1>) | test | 25 |
| [electron/ai/runtime-context.cjs:1](<../../../../electron/ai/runtime-context.cjs#L1>) | production | 24 |
| [electron/ai/runtime-context.test.cjs:1](<../../../../electron/ai/runtime-context.test.cjs#L1>) | test | 12 |
| [electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>) | production | 11 |
| [electron/ai/skills.cjs:1](<../../../../electron/ai/skills.cjs#L1>) | production | 4 |
| [electron/ai/statistics.cjs:1](<../../../../electron/ai/statistics.cjs#L1>) | production | 24 |
| [electron/ai/statistics.test.cjs:1](<../../../../electron/ai/statistics.test.cjs#L1>) | test | 21 |
