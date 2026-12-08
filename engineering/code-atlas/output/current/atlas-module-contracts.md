# Cross-boundary TypeScript contracts

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-contracts.md>)

Declares renderer/backend DTOs and public types; declarations do not implement authorization.

Owns: types/. This ownership is editorial; source locations and import edges below are generated facts.

7 source files; 64 callable declarations; 81 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [ModelMessage](<atlas-symbol-file-types--ai.ts.md#s-2603edc18e594742>) | [types/ai.ts:3](<../../../../types/ai.ts#L3>) | TypeAliasDeclaration |
| [ModelRequest](<atlas-symbol-file-types--ai.ts.md#s-62dbbc0de7749991>) | [types/ai.ts:7](<../../../../types/ai.ts#L7>) | TypeAliasDeclaration |
| [ModelErrorCode](<atlas-symbol-file-types--ai.ts.md#s-d67751944911e855>) | [types/ai.ts:17](<../../../../types/ai.ts#L17>) | TypeAliasDeclaration |
| [ModelRuntimeErrorValue](<atlas-symbol-file-types--ai.ts.md#s-81e79fb21902a2c7>) | [types/ai.ts:50](<../../../../types/ai.ts#L50>) | TypeAliasDeclaration |
| [LocalModel](<atlas-symbol-file-types--ai.ts.md#s-98668a2b7e0c06af>) | [types/ai.ts:55](<../../../../types/ai.ts#L55>) | TypeAliasDeclaration |
| [ModelStatus](<atlas-symbol-file-types--ai.ts.md#s-dc395e378441e4e4>) | [types/ai.ts:68](<../../../../types/ai.ts#L68>) | TypeAliasDeclaration |
| [ModelSourceReference](<atlas-symbol-file-types--ai.ts.md#s-a5b6b5d19f591272>) | [types/ai.ts:76](<../../../../types/ai.ts#L76>) | TypeAliasDeclaration |
| [ModelAvailableSourceReference](<atlas-symbol-file-types--ai.ts.md#s-cd5078cde8dcfd3a>) | [types/ai.ts:81](<../../../../types/ai.ts#L81>) | TypeAliasDeclaration |
| [ModelResponse](<atlas-symbol-file-types--ai.ts.md#s-d2ad439e67e454d9>) | [types/ai.ts:86](<../../../../types/ai.ts#L86>) | TypeAliasDeclaration |
| [ContextModelResult](<atlas-symbol-file-types--ai.ts.md#s-19be097b4fa00f29>) | [types/ai.ts:100](<../../../../types/ai.ts#L100>) | TypeAliasDeclaration |
| [ModelRunStatus](<atlas-symbol-file-types--ai.ts.md#s-338b9ce373b728bb>) | [types/ai.ts:106](<../../../../types/ai.ts#L106>) | TypeAliasDeclaration |
| [ModelRunErrorValue](<atlas-symbol-file-types--ai.ts.md#s-6f3b305676e787d1>) | [types/ai.ts:107](<../../../../types/ai.ts#L107>) | TypeAliasDeclaration |
| [ModelRunRecord](<atlas-symbol-file-types--ai.ts.md#s-685607cb81a48134>) | [types/ai.ts:112](<../../../../types/ai.ts#L112>) | TypeAliasDeclaration |
| [ModelConnectivityTest](<atlas-symbol-file-types--ai.ts.md#s-7f426d83a752e3e4>) | [types/ai.ts:131](<../../../../types/ai.ts#L131>) | TypeAliasDeclaration |
| [ModelProvider](<atlas-symbol-file-types--ai.ts.md#s-e3c76943f4693761>) | [types/ai.ts:135](<../../../../types/ai.ts#L135>) | InterfaceDeclaration |
| [ContextIdentity](<atlas-symbol-file-types--ai.ts.md#s-8a0a7a8e8c31a8cd>) | [types/ai.ts:139](<../../../../types/ai.ts#L139>) | TypeAliasDeclaration |
| [ChatMessage](<atlas-symbol-file-types--ai.ts.md#s-20f0c04e33ec3714>) | [types/ai.ts:144](<../../../../types/ai.ts#L144>) | TypeAliasDeclaration |
| [ChatAttempt](<atlas-symbol-file-types--ai.ts.md#s-58fadc8ea4c8737a>) | [types/ai.ts:157](<../../../../types/ai.ts#L157>) | TypeAliasDeclaration |
| [Conversation](<atlas-symbol-file-types--ai.ts.md#s-273183eb370aea26>) | [types/ai.ts:164](<../../../../types/ai.ts#L164>) | TypeAliasDeclaration |
| [AgentNodeKind](<atlas-symbol-file-types--ai.ts.md#s-353bcc82314f27e8>) | [types/ai.ts:176](<../../../../types/ai.ts#L176>) | TypeAliasDeclaration |
| [AgentConstructionConfig](<atlas-symbol-file-types--ai.ts.md#s-a99c8c24f3439660>) | [types/ai.ts:184](<../../../../types/ai.ts#L184>) | TypeAliasDeclaration |
| [AgentConstructionInput](<atlas-symbol-file-types--ai.ts.md#s-746a849bce37023f>) | [types/ai.ts:205](<../../../../types/ai.ts#L205>) | TypeAliasDeclaration |
| [AgentAppearanceOptions](<atlas-symbol-file-types--ai.ts.md#s-49c0826c2b43b8f6>) | [types/ai.ts:215](<../../../../types/ai.ts#L215>) | TypeAliasDeclaration |
| [AgentAppearance](<atlas-symbol-file-types--ai.ts.md#s-be4647fd5f175e9f>) | [types/ai.ts:220](<../../../../types/ai.ts#L220>) | TypeAliasDeclaration |
| [AgentConfig](<atlas-symbol-file-types--ai.ts.md#s-2a3ed76deafd8154>) | [types/ai.ts:226](<../../../../types/ai.ts#L226>) | TypeAliasDeclaration |
| [RuntimeStatus](<atlas-symbol-file-types--ai.ts.md#s-1dee0d3b0860e2d3>) | [types/ai.ts:262](<../../../../types/ai.ts#L262>) | TypeAliasDeclaration |
| [ModelPullStatus](<atlas-symbol-file-types--ai.ts.md#s-93f413713c3ee5d4>) | [types/ai.ts:268](<../../../../types/ai.ts#L268>) | TypeAliasDeclaration |
| [ChatState](<atlas-symbol-file-types--ai.ts.md#s-6b2ca602b9598045>) | [types/ai.ts:273](<../../../../types/ai.ts#L273>) | TypeAliasDeclaration |
| [ModelSettings](<atlas-symbol-file-types--ai.ts.md#s-b6f3af483f3ab498>) | [types/ai.ts:296](<../../../../types/ai.ts#L296>) | TypeAliasDeclaration |
| [ModelDescriptor](<atlas-symbol-file-types--ai.ts.md#s-9f1e9dec378cf3fd>) | [types/ai.ts:309](<../../../../types/ai.ts#L309>) | TypeAliasDeclaration |
| [ProviderStatus](<atlas-symbol-file-types--ai.ts.md#s-56b49edd0459be1c>) | [types/ai.ts:326](<../../../../types/ai.ts#L326>) | TypeAliasDeclaration |
| [RegistryState](<atlas-symbol-file-types--ai.ts.md#s-e62d6e27f4badd5b>) | [types/ai.ts:335](<../../../../types/ai.ts#L335>) | TypeAliasDeclaration |
| [ChatRequest](<atlas-symbol-file-types--ai.ts.md#s-a22ebcb455352b39>) | [types/ai.ts:342](<../../../../types/ai.ts#L342>) | TypeAliasDeclaration |
| [ChatRun](<atlas-symbol-file-types--ai.ts.md#s-fe3a7f4f1f3cc883>) | [types/ai.ts:348](<../../../../types/ai.ts#L348>) | TypeAliasDeclaration |
| [ChatResult](<atlas-symbol-file-types--ai.ts.md#s-254ff53a06cef6ac>) | [types/ai.ts:357](<../../../../types/ai.ts#L357>) | TypeAliasDeclaration |
| [ChatEvent](<atlas-symbol-file-types--ai.ts.md#s-5799198df5a4373e>) | [types/ai.ts:358](<../../../../types/ai.ts#L358>) | TypeAliasDeclaration |
| [ProviderUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-ab451f5d43fcc60b>) | [types/ai.ts:369](<../../../../types/ai.ts#L369>) | InterfaceDeclaration |
| [OpenRouterUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-cdb41542840a41e5>) | [types/ai.ts:395](<../../../../types/ai.ts#L395>) | TypeAliasDeclaration |
| [AiBridge](<atlas-symbol-file-types--ai.ts.md#s-bba158e6aad1c2d0>) | [types/ai.ts:399](<../../../../types/ai.ts#L399>) | InterfaceDeclaration |
| [ProviderVerification](<atlas-symbol-file-types--ai.ts.md#s-33536ee46582ef3a>) | [types/ai.ts:484](<../../../../types/ai.ts#L484>) | TypeAliasDeclaration |
| [CredentialScope](<atlas-symbol-file-types--ai.ts.md#s-d32ff729bc0fb5b2>) | [types/ai.ts:491](<../../../../types/ai.ts#L491>) | TypeAliasDeclaration |
| [ProviderConnection](<atlas-symbol-file-types--ai.ts.md#s-18146b1da265037c>) | [types/ai.ts:493](<../../../../types/ai.ts#L493>) | TypeAliasDeclaration |
| [ModelCheckResult](<atlas-symbol-file-types--ai.ts.md#s-30347f8324024821>) | [types/ai.ts:500](<../../../../types/ai.ts#L500>) | TypeAliasDeclaration |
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
| [EntityScopeContract](<atlas-symbol-file-types--entity-scope.ts.md#s-bd758b5c07f77e29>) | [types/entity-scope.ts:2](<../../../../types/entity-scope.ts#L2>) | TypeAliasDeclaration |
| [FinancialEvidence](<atlas-symbol-file-types--entity-scope.ts.md#s-51cdbe0d98e2c06c>) | [types/entity-scope.ts:32](<../../../../types/entity-scope.ts#L32>) | TypeAliasDeclaration |
| [WorldViewSource](<atlas-symbol-file-types--worldview.ts.md#s-fd6c18f16844ae43>) | [types/worldview.ts:4](<../../../../types/worldview.ts#L4>) | TypeAliasDeclaration |
| [WorldViewState](<atlas-symbol-file-types--worldview.ts.md#s-9bf9066d688951cd>) | [types/worldview.ts:15](<../../../../types/worldview.ts#L15>) | TypeAliasDeclaration |
| [UniverseEntry](<atlas-symbol-file-types--worldview.ts.md#s-504f143be9e20eb9>) | [types/worldview.ts:24](<../../../../types/worldview.ts#L24>) | TypeAliasDeclaration |
| [UniverseListing](<atlas-symbol-file-types--worldview.ts.md#s-c9d00278668a0123>) | [types/worldview.ts:31](<../../../../types/worldview.ts#L31>) | TypeAliasDeclaration |
| [WorldViewOperation](<atlas-symbol-file-types--worldview.ts.md#s-b6327af8f5e15014>) | [types/worldview.ts:38](<../../../../types/worldview.ts#L38>) | TypeAliasDeclaration |
| [WorldViewRequest](<atlas-symbol-file-types--worldview.ts.md#s-f8962124ea703d0e>) | [types/worldview.ts:61](<../../../../types/worldview.ts#L61>) | TypeAliasDeclaration |
| [IndexedKnowledgeMenu](<atlas-symbol-file-types--worldview.ts.md#s-67a6a89f59f25eb5>) | [types/worldview.ts:84](<../../../../types/worldview.ts#L84>) | TypeAliasDeclaration |
| [KnowledgeCarousel](<atlas-symbol-file-types--worldview.ts.md#s-198fecc97adcf840>) | [types/worldview.ts:91](<../../../../types/worldview.ts#L91>) | TypeAliasDeclaration |
| [CarouselObservation](<atlas-symbol-file-types--worldview.ts.md#s-34f75be2064acc97>) | [types/worldview.ts:99](<../../../../types/worldview.ts#L99>) | TypeAliasDeclaration |
| [IndexValidation](<atlas-symbol-file-types--worldview.ts.md#s-631e6a4e950c8fc5>) | [types/worldview.ts:106](<../../../../types/worldview.ts#L106>) | TypeAliasDeclaration |
| [KnowledgeIndexState](<atlas-symbol-file-types--worldview.ts.md#s-c935416bb9c57909>) | [types/worldview.ts:110](<../../../../types/worldview.ts#L110>) | TypeAliasDeclaration |
| [KnowledgeIndexSave](<atlas-symbol-file-types--worldview.ts.md#s-f9a5a2b3e68c7779>) | [types/worldview.ts:117](<../../../../types/worldview.ts#L117>) | TypeAliasDeclaration |
| [KnowledgeSourcePreview](<atlas-symbol-file-types--worldview.ts.md#s-36c5f99805d7d013>) | [types/worldview.ts:125](<../../../../types/worldview.ts#L125>) | TypeAliasDeclaration |
| [WorldViewBridge](<atlas-symbol-file-types--worldview.ts.md#s-432434ef3f989bae>) | [types/worldview.ts:132](<../../../../types/worldview.ts#L132>) | TypeAliasDeclaration |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Contracts

- [ModelMessage](<atlas-symbol-file-types--ai.ts.md#s-2603edc18e594742>) — typescript-declaration; exported.
- [ModelRequest](<atlas-symbol-file-types--ai.ts.md#s-62dbbc0de7749991>) — typescript-declaration; exported.
- [ModelErrorCode](<atlas-symbol-file-types--ai.ts.md#s-d67751944911e855>) — typescript-declaration; exported.
- [ModelRuntimeErrorValue](<atlas-symbol-file-types--ai.ts.md#s-81e79fb21902a2c7>) — typescript-declaration; exported.
- [LocalModel](<atlas-symbol-file-types--ai.ts.md#s-98668a2b7e0c06af>) — typescript-declaration; exported.
- [ModelStatus](<atlas-symbol-file-types--ai.ts.md#s-dc395e378441e4e4>) — typescript-declaration; exported.
- [ModelSourceReference](<atlas-symbol-file-types--ai.ts.md#s-a5b6b5d19f591272>) — typescript-declaration; exported.
- [ModelAvailableSourceReference](<atlas-symbol-file-types--ai.ts.md#s-cd5078cde8dcfd3a>) — typescript-declaration; exported.
- [ModelResponse](<atlas-symbol-file-types--ai.ts.md#s-d2ad439e67e454d9>) — typescript-declaration; exported.
- [ContextModelResult](<atlas-symbol-file-types--ai.ts.md#s-19be097b4fa00f29>) — typescript-declaration; exported.
- [ModelRunStatus](<atlas-symbol-file-types--ai.ts.md#s-338b9ce373b728bb>) — typescript-declaration; exported.
- [ModelRunErrorValue](<atlas-symbol-file-types--ai.ts.md#s-6f3b305676e787d1>) — typescript-declaration; exported.
- [ModelRunRecord](<atlas-symbol-file-types--ai.ts.md#s-685607cb81a48134>) — typescript-declaration; exported.
- [ModelConnectivityTest](<atlas-symbol-file-types--ai.ts.md#s-7f426d83a752e3e4>) — typescript-declaration; exported.
- [ModelProvider](<atlas-symbol-file-types--ai.ts.md#s-e3c76943f4693761>) — typescript-declaration; exported.
- [ContextIdentity](<atlas-symbol-file-types--ai.ts.md#s-8a0a7a8e8c31a8cd>) — typescript-declaration; exported.
- [ChatMessage](<atlas-symbol-file-types--ai.ts.md#s-20f0c04e33ec3714>) — typescript-declaration; exported.
- [ChatAttempt](<atlas-symbol-file-types--ai.ts.md#s-58fadc8ea4c8737a>) — typescript-declaration; exported.
- [Conversation](<atlas-symbol-file-types--ai.ts.md#s-273183eb370aea26>) — typescript-declaration; exported.
- [AgentNodeKind](<atlas-symbol-file-types--ai.ts.md#s-353bcc82314f27e8>) — typescript-declaration; exported.
- [AgentConstructionConfig](<atlas-symbol-file-types--ai.ts.md#s-a99c8c24f3439660>) — typescript-declaration; exported.
- [AgentConstructionInput](<atlas-symbol-file-types--ai.ts.md#s-746a849bce37023f>) — typescript-declaration; exported.
- [AgentAppearanceOptions](<atlas-symbol-file-types--ai.ts.md#s-49c0826c2b43b8f6>) — typescript-declaration; exported.
- [AgentAppearance](<atlas-symbol-file-types--ai.ts.md#s-be4647fd5f175e9f>) — typescript-declaration; exported.
- [AgentConfig](<atlas-symbol-file-types--ai.ts.md#s-2a3ed76deafd8154>) — typescript-declaration; exported.
- [RuntimeStatus](<atlas-symbol-file-types--ai.ts.md#s-1dee0d3b0860e2d3>) — typescript-declaration; exported.
- [ModelPullStatus](<atlas-symbol-file-types--ai.ts.md#s-93f413713c3ee5d4>) — typescript-declaration; exported.
- [ChatState](<atlas-symbol-file-types--ai.ts.md#s-6b2ca602b9598045>) — typescript-declaration; exported.
- [ModelSettings](<atlas-symbol-file-types--ai.ts.md#s-b6f3af483f3ab498>) — typescript-declaration; exported.
- [ModelDescriptor](<atlas-symbol-file-types--ai.ts.md#s-9f1e9dec378cf3fd>) — typescript-declaration; exported.
- [ProviderStatus](<atlas-symbol-file-types--ai.ts.md#s-56b49edd0459be1c>) — typescript-declaration; exported.
- [RegistryState](<atlas-symbol-file-types--ai.ts.md#s-e62d6e27f4badd5b>) — typescript-declaration; exported.
- [ChatRequest](<atlas-symbol-file-types--ai.ts.md#s-a22ebcb455352b39>) — typescript-declaration; exported.
- [ChatRun](<atlas-symbol-file-types--ai.ts.md#s-fe3a7f4f1f3cc883>) — typescript-declaration; exported.
- [ChatResult](<atlas-symbol-file-types--ai.ts.md#s-254ff53a06cef6ac>) — typescript-declaration; exported.
- [ChatEvent](<atlas-symbol-file-types--ai.ts.md#s-5799198df5a4373e>) — typescript-declaration; exported.
- [ProviderUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-ab451f5d43fcc60b>) — typescript-declaration; exported.
- [OpenRouterUsageSnapshot](<atlas-symbol-file-types--ai.ts.md#s-cdb41542840a41e5>) — typescript-declaration; exported.
- [AiBridge](<atlas-symbol-file-types--ai.ts.md#s-bba158e6aad1c2d0>) — typescript-declaration; exported.
- [ProviderVerification](<atlas-symbol-file-types--ai.ts.md#s-33536ee46582ef3a>) — typescript-declaration; exported.
- [CredentialScope](<atlas-symbol-file-types--ai.ts.md#s-d32ff729bc0fb5b2>) — typescript-declaration; exported.
- [ProviderConnection](<atlas-symbol-file-types--ai.ts.md#s-18146b1da265037c>) — typescript-declaration; exported.
- [ModelCheckResult](<atlas-symbol-file-types--ai.ts.md#s-30347f8324024821>) — typescript-declaration; exported.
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
- [EntityScopeContract](<atlas-symbol-file-types--entity-scope.ts.md#s-bd758b5c07f77e29>) — typescript-declaration; exported.
- [FinancialEvidence](<atlas-symbol-file-types--entity-scope.ts.md#s-51cdbe0d98e2c06c>) — typescript-declaration; exported.
- [WorldViewSource](<atlas-symbol-file-types--worldview.ts.md#s-fd6c18f16844ae43>) — typescript-declaration; exported.
- [WorldViewState](<atlas-symbol-file-types--worldview.ts.md#s-9bf9066d688951cd>) — typescript-declaration; exported.
- [UniverseEntry](<atlas-symbol-file-types--worldview.ts.md#s-504f143be9e20eb9>) — typescript-declaration; exported.
- [UniverseListing](<atlas-symbol-file-types--worldview.ts.md#s-c9d00278668a0123>) — typescript-declaration; exported.
- [WorldViewOperation](<atlas-symbol-file-types--worldview.ts.md#s-b6327af8f5e15014>) — typescript-declaration; exported.
- [WorldViewRequest](<atlas-symbol-file-types--worldview.ts.md#s-f8962124ea703d0e>) — typescript-declaration; exported.
- [IndexedKnowledgeMenu](<atlas-symbol-file-types--worldview.ts.md#s-67a6a89f59f25eb5>) — typescript-declaration; exported.
- [KnowledgeCarousel](<atlas-symbol-file-types--worldview.ts.md#s-198fecc97adcf840>) — typescript-declaration; exported.
- [CarouselObservation](<atlas-symbol-file-types--worldview.ts.md#s-34f75be2064acc97>) — typescript-declaration; exported.
- [IndexValidation](<atlas-symbol-file-types--worldview.ts.md#s-631e6a4e950c8fc5>) — typescript-declaration; exported.
- [KnowledgeIndexState](<atlas-symbol-file-types--worldview.ts.md#s-c935416bb9c57909>) — typescript-declaration; exported.
- [KnowledgeIndexSave](<atlas-symbol-file-types--worldview.ts.md#s-f9a5a2b3e68c7779>) — typescript-declaration; exported.
- [PreviewMetadata](<atlas-symbol-file-types--worldview.ts.md#s-3af475ed32955be0>) — typescript-declaration; local schema/type.
- [KnowledgeSourcePreview](<atlas-symbol-file-types--worldview.ts.md#s-36c5f99805d7d013>) — typescript-declaration; exported.
- [WorldViewBridge](<atlas-symbol-file-types--worldview.ts.md#s-432434ef3f989bae>) — typescript-declaration; exported.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [types/ai.ts:1](<../../../../types/ai.ts#L1>) | declaration | 92 |
| [types/backend-identity.ts:1](<../../../../types/backend-identity.ts#L1>) | declaration | 8 |
| [types/electron.d.ts:1](<../../../../types/electron.d.ts#L1>) | declaration | 14 |
| [types/entity-agents.ts:1](<../../../../types/entity-agents.ts#L1>) | declaration | 13 |
| [types/entity-scope.ts:1](<../../../../types/entity-scope.ts#L1>) | declaration | 2 |
| [types/pdfjs-dist.d.ts:1](<../../../../types/pdfjs-dist.d.ts#L1>) | declaration | 0 |
| [types/worldview.ts:1](<../../../../types/worldview.ts#L1>) | declaration | 16 |
