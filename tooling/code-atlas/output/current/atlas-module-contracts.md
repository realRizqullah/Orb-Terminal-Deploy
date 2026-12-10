# Cross-boundary TypeScript contracts

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-contracts.md>)

Declares renderer/backend DTOs and public types; declarations do not implement authorization.

Owns: types/. This ownership is editorial; source locations and import edges below are generated facts.

5 source files; 62 callable declarations; 74 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [ModelErrorCode](<atlas-symbol-file-types--ai.ts.md#s-2603edc18e594742>) | [types/ai.ts:3](<../../../../types/ai.ts#L3>) | TypeAliasDeclaration |
| [ModelRuntimeErrorValue](<atlas-symbol-file-types--ai.ts.md#s-f691db11db448106>) | [types/ai.ts:36](<../../../../types/ai.ts#L36>) | TypeAliasDeclaration |
| [LocalModel](<atlas-symbol-file-types--ai.ts.md#s-b99be1be5783d951>) | [types/ai.ts:41](<../../../../types/ai.ts#L41>) | TypeAliasDeclaration |
| [ModelStatus](<atlas-symbol-file-types--ai.ts.md#s-314f4cdbf64599b2>) | [types/ai.ts:54](<../../../../types/ai.ts#L54>) | TypeAliasDeclaration |
| [ModelSourceReference](<atlas-symbol-file-types--ai.ts.md#s-e72ddc554ed8663e>) | [types/ai.ts:62](<../../../../types/ai.ts#L62>) | TypeAliasDeclaration |
| [ModelAvailableSourceReference](<atlas-symbol-file-types--ai.ts.md#s-0c9d36be636b93b7>) | [types/ai.ts:67](<../../../../types/ai.ts#L67>) | TypeAliasDeclaration |
| [ModelResponse](<atlas-symbol-file-types--ai.ts.md#s-5c890a094a49f905>) | [types/ai.ts:72](<../../../../types/ai.ts#L72>) | TypeAliasDeclaration |
| [ModelRunStatus](<atlas-symbol-file-types--ai.ts.md#s-d2ad439e67e454d9>) | [types/ai.ts:86](<../../../../types/ai.ts#L86>) | TypeAliasDeclaration |
| [ModelRunErrorValue](<atlas-symbol-file-types--ai.ts.md#s-ebfef5495b3ff01b>) | [types/ai.ts:87](<../../../../types/ai.ts#L87>) | TypeAliasDeclaration |
| [ModelRunRecord](<atlas-symbol-file-types--ai.ts.md#s-b013819f7466925e>) | [types/ai.ts:92](<../../../../types/ai.ts#L92>) | TypeAliasDeclaration |
| [ModelConnectivityTest](<atlas-symbol-file-types--ai.ts.md#s-eb2ec6775f3569bd>) | [types/ai.ts:115](<../../../../types/ai.ts#L115>) | TypeAliasDeclaration |
| [ContextIdentity](<atlas-symbol-file-types--ai.ts.md#s-6e9b3a50caff9eac>) | [types/ai.ts:119](<../../../../types/ai.ts#L119>) | TypeAliasDeclaration |
| [ChatMessage](<atlas-symbol-file-types--ai.ts.md#s-53024b4cb0ddf9e3>) | [types/ai.ts:124](<../../../../types/ai.ts#L124>) | TypeAliasDeclaration |
| [ChatAttempt](<atlas-symbol-file-types--ai.ts.md#s-c67fba32971de775>) | [types/ai.ts:137](<../../../../types/ai.ts#L137>) | TypeAliasDeclaration |
| [Conversation](<atlas-symbol-file-types--ai.ts.md#s-20f0c04e33ec3714>) | [types/ai.ts:144](<../../../../types/ai.ts#L144>) | TypeAliasDeclaration |
| [AgentNodeKind](<atlas-symbol-file-types--ai.ts.md#s-d3dc11cf8a97f536>) | [types/ai.ts:156](<../../../../types/ai.ts#L156>) | TypeAliasDeclaration |
| [AgentConstructionConfig](<atlas-symbol-file-types--ai.ts.md#s-273183eb370aea26>) | [types/ai.ts:164](<../../../../types/ai.ts#L164>) | TypeAliasDeclaration |
| [AgentConstructionInput](<atlas-symbol-file-types--ai.ts.md#s-f996143becb1cea2>) | [types/ai.ts:185](<../../../../types/ai.ts#L185>) | TypeAliasDeclaration |
| [AgentAppearanceOptions](<atlas-symbol-file-types--ai.ts.md#s-22293fe23cfd62e9>) | [types/ai.ts:195](<../../../../types/ai.ts#L195>) | TypeAliasDeclaration |
| [AgentAppearance](<atlas-symbol-file-types--ai.ts.md#s-83d2384827119c24>) | [types/ai.ts:200](<../../../../types/ai.ts#L200>) | TypeAliasDeclaration |
| [AgentConfig](<atlas-symbol-file-types--ai.ts.md#s-58a8515725c6868e>) | [types/ai.ts:206](<../../../../types/ai.ts#L206>) | TypeAliasDeclaration |
| [RuntimeStatus](<atlas-symbol-file-types--ai.ts.md#s-2e7a5d7c0f47238c>) | [types/ai.ts:242](<../../../../types/ai.ts#L242>) | TypeAliasDeclaration |
| [ModelPullStatus](<atlas-symbol-file-types--ai.ts.md#s-546ce986a0187fca>) | [types/ai.ts:248](<../../../../types/ai.ts#L248>) | TypeAliasDeclaration |
| [ChatState](<atlas-symbol-file-types--ai.ts.md#s-f19c8f61d24a1d08>) | [types/ai.ts:253](<../../../../types/ai.ts#L253>) | TypeAliasDeclaration |
| [ModelSettings](<atlas-symbol-file-types--ai.ts.md#s-de39be0359284f11>) | [types/ai.ts:276](<../../../../types/ai.ts#L276>) | TypeAliasDeclaration |
| [ModelDescriptor](<atlas-symbol-file-types--ai.ts.md#s-c5956f1355ad5cc4>) | [types/ai.ts:289](<../../../../types/ai.ts#L289>) | TypeAliasDeclaration |
| [ProviderStatus](<atlas-symbol-file-types--ai.ts.md#s-609665174814e7f1>) | [types/ai.ts:306](<../../../../types/ai.ts#L306>) | TypeAliasDeclaration |
| [RegistryState](<atlas-symbol-file-types--ai.ts.md#s-4cd6c49217e52bf8>) | [types/ai.ts:315](<../../../../types/ai.ts#L315>) | TypeAliasDeclaration |
| [ChatRequest](<atlas-symbol-file-types--ai.ts.md#s-3bf9f30d7d9fbc65>) | [types/ai.ts:322](<../../../../types/ai.ts#L322>) | TypeAliasDeclaration |
| [ChatRun](<atlas-symbol-file-types--ai.ts.md#s-7815abc9b952f344>) | [types/ai.ts:328](<../../../../types/ai.ts#L328>) | TypeAliasDeclaration |
| [ChatResult](<atlas-symbol-file-types--ai.ts.md#s-b84fc6813b118bd2>) | [types/ai.ts:337](<../../../../types/ai.ts#L337>) | TypeAliasDeclaration |
| [ChatEvent](<atlas-symbol-file-types--ai.ts.md#s-7fabf125e03924c2>) | [types/ai.ts:338](<../../../../types/ai.ts#L338>) | TypeAliasDeclaration |
| [ProviderUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-8b58617628537d76>) | [types/ai.ts:349](<../../../../types/ai.ts#L349>) | InterfaceDeclaration |
| [OpenRouterUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-12ca5d07c4664f51>) | [types/ai.ts:375](<../../../../types/ai.ts#L375>) | TypeAliasDeclaration |
| [AiBridge](<atlas-symbol-file-types--ai.ts.md#s-bb072c1a7aae6523>) | [types/ai.ts:379](<../../../../types/ai.ts#L379>) | InterfaceDeclaration |
| [ProviderVerification](<atlas-symbol-file-types--ai.ts.md#s-d6eb0b5afe742982>) | [types/ai.ts:464](<../../../../types/ai.ts#L464>) | TypeAliasDeclaration |
| [ProviderConnection](<atlas-symbol-file-types--ai.ts.md#s-ddfda62215160200>) | [types/ai.ts:471](<../../../../types/ai.ts#L471>) | TypeAliasDeclaration |
| [ModelCheckResult](<atlas-symbol-file-types--ai.ts.md#s-1027fe74fcdb4d98>) | [types/ai.ts:478](<../../../../types/ai.ts#L478>) | TypeAliasDeclaration |
| [IdentitySource](<atlas-symbol-file-types--backend-identity.ts.md#s-4d1c2a23af6fcb8a>) | [types/backend-identity.ts:1](<../../../../types/backend-identity.ts#L1>) | TypeAliasDeclaration |
| [IdentityChunk](<atlas-symbol-file-types--backend-identity.ts.md#s-57f48bdacc7dfb96>) | [types/backend-identity.ts:14](<../../../../types/backend-identity.ts#L14>) | TypeAliasDeclaration |
| [IdentityCapability](<atlas-symbol-file-types--backend-identity.ts.md#s-7409876be641d7e1>) | [types/backend-identity.ts:30](<../../../../types/backend-identity.ts#L30>) | TypeAliasDeclaration |
| [IdentityLogEntry](<atlas-symbol-file-types--backend-identity.ts.md#s-1fcc0c365da66d26>) | [types/backend-identity.ts:46](<../../../../types/backend-identity.ts#L46>) | TypeAliasDeclaration |
| [IdentityConnection](<atlas-symbol-file-types--backend-identity.ts.md#s-3f5cfa6204606a95>) | [types/backend-identity.ts:52](<../../../../types/backend-identity.ts#L52>) | TypeAliasDeclaration |
| [IdentityManifest](<atlas-symbol-file-types--backend-identity.ts.md#s-aa91ba36f0e5be90>) | [types/backend-identity.ts:64](<../../../../types/backend-identity.ts#L64>) | TypeAliasDeclaration |
| [BackendIdentityState](<atlas-symbol-file-types--backend-identity.ts.md#s-13d52ea672dc4e1d>) | [types/backend-identity.ts:121](<../../../../types/backend-identity.ts#L121>) | TypeAliasDeclaration |
| [IdentityChunkPage](<atlas-symbol-file-types--backend-identity.ts.md#s-2dc474f1aa68f8ae>) | [types/backend-identity.ts:133](<../../../../types/backend-identity.ts#L133>) | TypeAliasDeclaration |
| [VaultEntry](<atlas-symbol-file-types--electron.d.ts.md#s-e7fa56c6f824a06d>) | [types/electron.d.ts:5](<../../../../types/electron.d.ts#L5>) | TypeAliasDeclaration |
| [VaultSnapshot](<atlas-symbol-file-types--electron.d.ts.md#s-2f53be0c4bcd1857>) | [types/electron.d.ts:19](<../../../../types/electron.d.ts#L19>) | TypeAliasDeclaration |
| [VaultIssue](<atlas-symbol-file-types--electron.d.ts.md#s-345f7380a570d160>) | [types/electron.d.ts:30](<../../../../types/electron.d.ts#L30>) | TypeAliasDeclaration |
| [VaultFile](<atlas-symbol-file-types--electron.d.ts.md#s-5ec4c24d4fdcb7df>) | [types/electron.d.ts:35](<../../../../types/electron.d.ts#L35>) | TypeAliasDeclaration |
| [VaultPdfFile](<atlas-symbol-file-types--electron.d.ts.md#s-971f8fd54b765782>) | [types/electron.d.ts:43](<../../../../types/electron.d.ts#L43>) | TypeAliasDeclaration |
| [VaultSearchResult](<atlas-symbol-file-types--electron.d.ts.md#s-e0357336d377d487>) | [types/electron.d.ts:53](<../../../../types/electron.d.ts#L53>) | TypeAliasDeclaration |
| [AgentAssignment](<atlas-symbol-file-types--entity-agents.ts.md#s-5e48eda90091f3f9>) | [types/entity-agents.ts:4](<../../../../types/entity-agents.ts#L4>) | TypeAliasDeclaration |
| [AssignmentContext](<atlas-symbol-file-types--entity-agents.ts.md#s-9262f533b616a058>) | [types/entity-agents.ts:6](<../../../../types/entity-agents.ts#L6>) | TypeAliasDeclaration |
| [AssignmentScope](<atlas-symbol-file-types--entity-agents.ts.md#s-5b65a4dff08ee7a9>) | [types/entity-agents.ts:7](<../../../../types/entity-agents.ts#L7>) | TypeAliasDeclaration |
| [AgentEvidenceReference](<atlas-symbol-file-types--entity-agents.ts.md#s-b9511c40a21f99f2>) | [types/entity-agents.ts:9](<../../../../types/entity-agents.ts#L9>) | TypeAliasDeclaration |
| [EntityAgentState](<atlas-symbol-file-types--entity-agents.ts.md#s-1e4e937959e6738d>) | [types/entity-agents.ts:12](<../../../../types/entity-agents.ts#L12>) | TypeAliasDeclaration |
| [EntityAgentBridge](<atlas-symbol-file-types--entity-agents.ts.md#s-c94df23de05b6de6>) | [types/entity-agents.ts:34](<../../../../types/entity-agents.ts#L34>) | InterfaceDeclaration |
| [WorldViewSource](<atlas-symbol-file-types--worldview.ts.md#s-fd6c18f16844ae43>) | [types/worldview.ts:4](<../../../../types/worldview.ts#L4>) | TypeAliasDeclaration |
| [WorldViewState](<atlas-symbol-file-types--worldview.ts.md#s-9bf9066d688951cd>) | [types/worldview.ts:15](<../../../../types/worldview.ts#L15>) | TypeAliasDeclaration |
| [UniverseEntry](<atlas-symbol-file-types--worldview.ts.md#s-d9b233e4d5232411>) | [types/worldview.ts:22](<../../../../types/worldview.ts#L22>) | TypeAliasDeclaration |
| [UniverseListing](<atlas-symbol-file-types--worldview.ts.md#s-0a3b919df9182e13>) | [types/worldview.ts:29](<../../../../types/worldview.ts#L29>) | TypeAliasDeclaration |
| [WorldViewOperation](<atlas-symbol-file-types--worldview.ts.md#s-6854f2a83cb58d60>) | [types/worldview.ts:36](<../../../../types/worldview.ts#L36>) | TypeAliasDeclaration |
| [WorldViewRequest](<atlas-symbol-file-types--worldview.ts.md#s-da0f446f684bc7f2>) | [types/worldview.ts:59](<../../../../types/worldview.ts#L59>) | TypeAliasDeclaration |
| [IndexedKnowledgeMenu](<atlas-symbol-file-types--worldview.ts.md#s-ffc7ae0fc53610ee>) | [types/worldview.ts:80](<../../../../types/worldview.ts#L80>) | TypeAliasDeclaration |
| [KnowledgeCarousel](<atlas-symbol-file-types--worldview.ts.md#s-54fdcbada8704106>) | [types/worldview.ts:87](<../../../../types/worldview.ts#L87>) | TypeAliasDeclaration |
| [CarouselObservation](<atlas-symbol-file-types--worldview.ts.md#s-10d7a56ae020b570>) | [types/worldview.ts:95](<../../../../types/worldview.ts#L95>) | TypeAliasDeclaration |
| [IndexValidation](<atlas-symbol-file-types--worldview.ts.md#s-5a77bef040168123>) | [types/worldview.ts:102](<../../../../types/worldview.ts#L102>) | TypeAliasDeclaration |
| [KnowledgeIndexState](<atlas-symbol-file-types--worldview.ts.md#s-631e6a4e950c8fc5>) | [types/worldview.ts:106](<../../../../types/worldview.ts#L106>) | TypeAliasDeclaration |
| [KnowledgeIndexSave](<atlas-symbol-file-types--worldview.ts.md#s-9f04d09ee2613135>) | [types/worldview.ts:113](<../../../../types/worldview.ts#L113>) | TypeAliasDeclaration |
| [KnowledgeSourcePreview](<atlas-symbol-file-types--worldview.ts.md#s-80f74e55daee9ccf>) | [types/worldview.ts:121](<../../../../types/worldview.ts#L121>) | TypeAliasDeclaration |
| [WorldViewBridge](<atlas-symbol-file-types--worldview.ts.md#s-d2d30f2f23ee785f>) | [types/worldview.ts:128](<../../../../types/worldview.ts#L128>) | TypeAliasDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Contracts

- [ModelErrorCode](<atlas-symbol-file-types--ai.ts.md#s-2603edc18e594742>) — typescript-declaration; exported.
- [ModelRuntimeErrorValue](<atlas-symbol-file-types--ai.ts.md#s-f691db11db448106>) — typescript-declaration; exported.
- [LocalModel](<atlas-symbol-file-types--ai.ts.md#s-b99be1be5783d951>) — typescript-declaration; exported.
- [ModelStatus](<atlas-symbol-file-types--ai.ts.md#s-314f4cdbf64599b2>) — typescript-declaration; exported.
- [ModelSourceReference](<atlas-symbol-file-types--ai.ts.md#s-e72ddc554ed8663e>) — typescript-declaration; exported.
- [ModelAvailableSourceReference](<atlas-symbol-file-types--ai.ts.md#s-0c9d36be636b93b7>) — typescript-declaration; exported.
- [ModelResponse](<atlas-symbol-file-types--ai.ts.md#s-5c890a094a49f905>) — typescript-declaration; exported.
- [ModelRunStatus](<atlas-symbol-file-types--ai.ts.md#s-d2ad439e67e454d9>) — typescript-declaration; exported.
- [ModelRunErrorValue](<atlas-symbol-file-types--ai.ts.md#s-ebfef5495b3ff01b>) — typescript-declaration; exported.
- [ModelRunRecord](<atlas-symbol-file-types--ai.ts.md#s-b013819f7466925e>) — typescript-declaration; exported.
- [ModelConnectivityTest](<atlas-symbol-file-types--ai.ts.md#s-eb2ec6775f3569bd>) — typescript-declaration; exported.
- [ContextIdentity](<atlas-symbol-file-types--ai.ts.md#s-6e9b3a50caff9eac>) — typescript-declaration; exported.
- [ChatMessage](<atlas-symbol-file-types--ai.ts.md#s-53024b4cb0ddf9e3>) — typescript-declaration; exported.
- [ChatAttempt](<atlas-symbol-file-types--ai.ts.md#s-c67fba32971de775>) — typescript-declaration; exported.
- [Conversation](<atlas-symbol-file-types--ai.ts.md#s-20f0c04e33ec3714>) — typescript-declaration; exported.
- [AgentNodeKind](<atlas-symbol-file-types--ai.ts.md#s-d3dc11cf8a97f536>) — typescript-declaration; exported.
- [AgentConstructionConfig](<atlas-symbol-file-types--ai.ts.md#s-273183eb370aea26>) — typescript-declaration; exported.
- [AgentConstructionInput](<atlas-symbol-file-types--ai.ts.md#s-f996143becb1cea2>) — typescript-declaration; exported.
- [AgentAppearanceOptions](<atlas-symbol-file-types--ai.ts.md#s-22293fe23cfd62e9>) — typescript-declaration; exported.
- [AgentAppearance](<atlas-symbol-file-types--ai.ts.md#s-83d2384827119c24>) — typescript-declaration; exported.
- [AgentConfig](<atlas-symbol-file-types--ai.ts.md#s-58a8515725c6868e>) — typescript-declaration; exported.
- [RuntimeStatus](<atlas-symbol-file-types--ai.ts.md#s-2e7a5d7c0f47238c>) — typescript-declaration; exported.
- [ModelPullStatus](<atlas-symbol-file-types--ai.ts.md#s-546ce986a0187fca>) — typescript-declaration; exported.
- [ChatState](<atlas-symbol-file-types--ai.ts.md#s-f19c8f61d24a1d08>) — typescript-declaration; exported.
- [ModelSettings](<atlas-symbol-file-types--ai.ts.md#s-de39be0359284f11>) — typescript-declaration; exported.
- [ModelDescriptor](<atlas-symbol-file-types--ai.ts.md#s-c5956f1355ad5cc4>) — typescript-declaration; exported.
- [ProviderStatus](<atlas-symbol-file-types--ai.ts.md#s-609665174814e7f1>) — typescript-declaration; exported.
- [RegistryState](<atlas-symbol-file-types--ai.ts.md#s-4cd6c49217e52bf8>) — typescript-declaration; exported.
- [ChatRequest](<atlas-symbol-file-types--ai.ts.md#s-3bf9f30d7d9fbc65>) — typescript-declaration; exported.
- [ChatRun](<atlas-symbol-file-types--ai.ts.md#s-7815abc9b952f344>) — typescript-declaration; exported.
- [ChatResult](<atlas-symbol-file-types--ai.ts.md#s-b84fc6813b118bd2>) — typescript-declaration; exported.
- [ChatEvent](<atlas-symbol-file-types--ai.ts.md#s-7fabf125e03924c2>) — typescript-declaration; exported.
- [ProviderUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-8b58617628537d76>) — typescript-declaration; exported.
- [OpenRouterUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-12ca5d07c4664f51>) — typescript-declaration; exported.
- [AiBridge](<atlas-symbol-file-types--ai.ts.md#s-bb072c1a7aae6523>) — typescript-declaration; exported.
- [ProviderVerification](<atlas-symbol-file-types--ai.ts.md#s-d6eb0b5afe742982>) — typescript-declaration; exported.
- [ProviderConnection](<atlas-symbol-file-types--ai.ts.md#s-ddfda62215160200>) — typescript-declaration; exported.
- [ModelCheckResult](<atlas-symbol-file-types--ai.ts.md#s-1027fe74fcdb4d98>) — typescript-declaration; exported.
- [IdentitySource](<atlas-symbol-file-types--backend-identity.ts.md#s-4d1c2a23af6fcb8a>) — typescript-declaration; exported.
- [IdentityChunk](<atlas-symbol-file-types--backend-identity.ts.md#s-57f48bdacc7dfb96>) — typescript-declaration; exported.
- [IdentityCapability](<atlas-symbol-file-types--backend-identity.ts.md#s-7409876be641d7e1>) — typescript-declaration; exported.
- [IdentityLogEntry](<atlas-symbol-file-types--backend-identity.ts.md#s-1fcc0c365da66d26>) — typescript-declaration; exported.
- [IdentityConnection](<atlas-symbol-file-types--backend-identity.ts.md#s-3f5cfa6204606a95>) — typescript-declaration; exported.
- [IdentityManifest](<atlas-symbol-file-types--backend-identity.ts.md#s-aa91ba36f0e5be90>) — typescript-declaration; exported.
- [BackendIdentityState](<atlas-symbol-file-types--backend-identity.ts.md#s-13d52ea672dc4e1d>) — typescript-declaration; exported.
- [IdentityChunkPage](<atlas-symbol-file-types--backend-identity.ts.md#s-2dc474f1aa68f8ae>) — typescript-declaration; exported.
- [VaultEntry](<atlas-symbol-file-types--electron.d.ts.md#s-e7fa56c6f824a06d>) — typescript-declaration; exported.
- [VaultSnapshot](<atlas-symbol-file-types--electron.d.ts.md#s-2f53be0c4bcd1857>) — typescript-declaration; exported.
- [VaultIssue](<atlas-symbol-file-types--electron.d.ts.md#s-345f7380a570d160>) — typescript-declaration; exported.
- [VaultFile](<atlas-symbol-file-types--electron.d.ts.md#s-5ec4c24d4fdcb7df>) — typescript-declaration; exported.
- [VaultPdfFile](<atlas-symbol-file-types--electron.d.ts.md#s-971f8fd54b765782>) — typescript-declaration; exported.
- [VaultSearchResult](<atlas-symbol-file-types--electron.d.ts.md#s-e0357336d377d487>) — typescript-declaration; exported.
- [Window](<atlas-symbol-file-types--electron.d.ts.md#s-6476b5581168ab33>) — typescript-declaration; local schema/type.
- [AgentAssignment](<atlas-symbol-file-types--entity-agents.ts.md#s-5e48eda90091f3f9>) — typescript-declaration; exported.
- [AssignmentContext](<atlas-symbol-file-types--entity-agents.ts.md#s-9262f533b616a058>) — typescript-declaration; exported.
- [AssignmentScope](<atlas-symbol-file-types--entity-agents.ts.md#s-5b65a4dff08ee7a9>) — typescript-declaration; exported.
- [AgentEvidenceReference](<atlas-symbol-file-types--entity-agents.ts.md#s-b9511c40a21f99f2>) — typescript-declaration; exported.
- [EntityAgentState](<atlas-symbol-file-types--entity-agents.ts.md#s-1e4e937959e6738d>) — typescript-declaration; exported.
- [EntityAgentBridge](<atlas-symbol-file-types--entity-agents.ts.md#s-c94df23de05b6de6>) — typescript-declaration; exported.
- [WorldViewSource](<atlas-symbol-file-types--worldview.ts.md#s-fd6c18f16844ae43>) — typescript-declaration; exported.
- [WorldViewState](<atlas-symbol-file-types--worldview.ts.md#s-9bf9066d688951cd>) — typescript-declaration; exported.
- [UniverseEntry](<atlas-symbol-file-types--worldview.ts.md#s-d9b233e4d5232411>) — typescript-declaration; exported.
- [UniverseListing](<atlas-symbol-file-types--worldview.ts.md#s-0a3b919df9182e13>) — typescript-declaration; exported.
- [WorldViewOperation](<atlas-symbol-file-types--worldview.ts.md#s-6854f2a83cb58d60>) — typescript-declaration; exported.
- [WorldViewRequest](<atlas-symbol-file-types--worldview.ts.md#s-da0f446f684bc7f2>) — typescript-declaration; exported.
- [IndexedKnowledgeMenu](<atlas-symbol-file-types--worldview.ts.md#s-ffc7ae0fc53610ee>) — typescript-declaration; exported.
- [KnowledgeCarousel](<atlas-symbol-file-types--worldview.ts.md#s-54fdcbada8704106>) — typescript-declaration; exported.
- [CarouselObservation](<atlas-symbol-file-types--worldview.ts.md#s-10d7a56ae020b570>) — typescript-declaration; exported.
- [IndexValidation](<atlas-symbol-file-types--worldview.ts.md#s-5a77bef040168123>) — typescript-declaration; exported.
- [KnowledgeIndexState](<atlas-symbol-file-types--worldview.ts.md#s-631e6a4e950c8fc5>) — typescript-declaration; exported.
- [KnowledgeIndexSave](<atlas-symbol-file-types--worldview.ts.md#s-9f04d09ee2613135>) — typescript-declaration; exported.
- [PreviewMetadata](<atlas-symbol-file-types--worldview.ts.md#s-58e72e71d4fcda60>) — typescript-declaration; local schema/type.
- [KnowledgeSourcePreview](<atlas-symbol-file-types--worldview.ts.md#s-80f74e55daee9ccf>) — typescript-declaration; exported.
- [WorldViewBridge](<atlas-symbol-file-types--worldview.ts.md#s-d2d30f2f23ee785f>) — typescript-declaration; exported.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [types/ai.ts:1](<../../../../types/ai.ts#L1>) | declaration | 85 |
| [types/backend-identity.ts:1](<../../../../types/backend-identity.ts#L1>) | declaration | 8 |
| [types/electron.d.ts:1](<../../../../types/electron.d.ts#L1>) | declaration | 14 |
| [types/entity-agents.ts:1](<../../../../types/entity-agents.ts#L1>) | declaration | 13 |
| [types/worldview.ts:1](<../../../../types/worldview.ts#L1>) | declaration | 16 |
