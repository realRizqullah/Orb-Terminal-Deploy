# electron/infrastructure/persistence/json-store.cjs: symbols

[Atlas](<atlas-index.md>) / [Shared deterministic infrastructure](<atlas-module-shared.md>) / [electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/infrastructure/persistence/json-store.cjs](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9903f85b75c9df79>) (Module)
- [serialQueue](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-1356bc7897b9f19e>) (FunctionDeclaration)
- [serialQueue.&lt;anonymous@10:10&gt;](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-7e7980d58d192190>) (ArrowFunction)
- [serialQueue.&lt;anonymous@10:10&gt;.&lt;anonymous@12:23&gt;](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-e76aa42835a4a834>) (ArrowFunction)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) (FunctionDeclaration)
- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) (FunctionDeclaration)
- [readJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-ff8f80da3d9f62f7>) (FunctionDeclaration)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) (FunctionDeclaration)
- [writeJson.&lt;anonymous@78:51&gt;](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-e16d1d556d41b924>) (ArrowFunction)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) (FunctionDeclaration)

<a id="s-9903f85b75c9df79"></a>

## electron/infrastructure/persistence/json-store.cjs

[electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>) · Module · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)
- require — module-loader; [electron/infrastructure/persistence/json-store.cjs:2](<../../../../electron/infrastructure/persistence/json-store.cjs#L2>)
- require — module-loader; [electron/infrastructure/persistence/json-store.cjs:3](<../../../../electron/infrastructure/persistence/json-store.cjs#L3>)
- require — module-loader; [electron/infrastructure/persistence/json-store.cjs:4](<../../../../electron/infrastructure/persistence/json-store.cjs#L4>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-1356bc7897b9f19e"></a>

## serialQueue

[electron/infrastructure/persistence/json-store.cjs:8](<../../../../electron/infrastructure/persistence/json-store.cjs#L8>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Serializes asynchronous operations; rejected operations remain visible to callers without poisoning the next queue slot.

Purpose evidence: jsdoc.

Exported as: serialQueue ([electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)), serialQueue ([electron/core/persistence/json-store.cjs:1](<../../../../electron/core/persistence/json-store.cjs#L1>)), serialQueue ([electron/ai/json-store.cjs:1](<../../../../electron/ai/json-store.cjs#L1>)).

Lexical owner: [electron/infrastructure/persistence/json-store.cjs](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9903f85b75c9df79>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: (operation: any) =&gt; any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [AgentStore.constructor](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-9b6fe2fdf076ccf2>) — [electron/ai/agents/agent-store.cjs:127](<../../../../electron/ai/agents/agent-store.cjs#L127>)
- [queueFor](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-89f51c8ceb7d1ebf>) — [electron/ai/agents/entity-agents.cjs:117](<../../../../electron/ai/agents/entity-agents.cjs#L117>)
- [ConversationStore.constructor](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-17492bf2fe57222b>) — [electron/ai/chat/conversation-store.cjs:261](<../../../../electron/ai/chat/conversation-store.cjs#L261>)
- [CredentialStore.constructor](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-c3ec2387b1e982dc>) — [electron/ai/credential-store.cjs:57](<../../../../electron/ai/credential-store.cjs#L57>)
- [ModelRegistry.constructor](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-776a77db3083bdfd>) — [electron/ai/model-registry.cjs:39](<../../../../electron/ai/model-registry.cjs#L39>)
- [mutate](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-e2e7986d9c035d7d>) — [electron/domains/entity/worldview-store.cjs:245](<../../../../electron/domains/entity/worldview-store.cjs#L245>)
- [generate](<atlas-symbol-file-electron--engines--backend-identity--identity-compiler.cjs.md#s-f539d3e969846edf>) — [electron/engines/backend-identity/identity-compiler.cjs:257](<../../../../electron/engines/backend-identity/identity-compiler.cjs#L257>)

Unresolved / external call sites: 1.

- Promise.resolve — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:9](<../../../../electron/infrastructure/persistence/json-store.cjs#L9>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-7e7980d58d192190"></a>

## serialQueue.&lt;anonymous@10:10&gt;

[electron/infrastructure/persistence/json-store.cjs:10](<../../../../electron/infrastructure/persistence/json-store.cjs#L10>) · ArrowFunction · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [serialQueue](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-1356bc7897b9f19e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| operation | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- tail.then — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:11](<../../../../electron/infrastructure/persistence/json-store.cjs#L11>)
- next.catch — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:12](<../../../../electron/infrastructure/persistence/json-store.cjs#L12>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-e76aa42835a4a834"></a>

## serialQueue.&lt;anonymous@10:10&gt;.&lt;anonymous@12:23&gt;

[electron/infrastructure/persistence/json-store.cjs:12](<../../../../electron/infrastructure/persistence/json-store.cjs#L12>) · ArrowFunction · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [serialQueue.&lt;anonymous@10:10&gt;](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-7e7980d58d192190>).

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

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-9c54bb8c8118a45d"></a>

## rejectSymlink

[electron/infrastructure/persistence/json-store.cjs:18](<../../../../electron/infrastructure/persistence/json-store.cjs#L18>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Rejects linked metadata paths; missing paths are allowed for later creation, other filesystem errors propagate.

Purpose evidence: jsdoc.

Exported as: rejectSymlink ([electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)), rejectSymlink ([electron/core/persistence/json-store.cjs:1](<../../../../electron/core/persistence/json-store.cjs#L1>)), rejectSymlink ([electron/ai/json-store.cjs:1](<../../../../electron/ai/json-store.cjs#L1>)).

Lexical owner: [electron/infrastructure/persistence/json-store.cjs](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9903f85b75c9df79>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [AgentStore.get](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-9f24f92c5a8d5751>) — [electron/ai/agents/agent-store.cjs:309](<../../../../electron/ai/agents/agent-store.cjs#L309>)
- [AgentStore.avatarUrl](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-8b49b5f68709b8cc>) — [electron/ai/agents/agent-store.cjs:328](<../../../../electron/ai/agents/agent-store.cjs#L328>)
- [AgentStore.backdropAsset](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-87e4fda00fa20a21>) — [electron/ai/agents/agent-store.cjs:368](<../../../../electron/ai/agents/agent-store.cjs#L368>)
- [AgentStore.constructionAvatar](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-110b846f76276c10>) — [electron/ai/agents/agent-store.cjs:388](<../../../../electron/ai/agents/agent-store.cjs#L388>)
- [AgentStore.save.&lt;anonymous@584:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-e9d0e67c3a98aa7d>) — [electron/ai/agents/agent-store.cjs:620](<../../../../electron/ai/agents/agent-store.cjs#L620>)
- [EntityAgentService.checkPath](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-4f1663f4faa13c43>) — [electron/ai/agents/entity-agents.cjs:199](<../../../../electron/ai/agents/entity-agents.cjs#L199>)
- [ConversationStore.remove.&lt;anonymous@323:23&gt;](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-9fb91b270425fc70>) — [electron/ai/chat/conversation-store.cjs:325](<../../../../electron/ai/chat/conversation-store.cjs#L325>)
- [readMarkdown](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-8e66d80c157a16e4>) — [electron/ai/knowledge-store.cjs:82](<../../../../electron/ai/knowledge-store.cjs#L82>)
- [KnowledgeStore.entries](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-95b64d34ee47f7aa>) — [electron/ai/knowledge-store.cjs:203](<../../../../electron/ai/knowledge-store.cjs#L203>)
- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) — [electron/ai/research-knowledge.cjs:22](<../../../../electron/ai/research-knowledge.cjs#L22>)
- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) — [electron/ai/research-knowledge.cjs:23](<../../../../electron/ai/research-knowledge.cjs#L23>)
- [readCompletedRun](<atlas-symbol-file-electron--ai--research-knowledge.cjs.md#s-118799706633e2a7>) — [electron/ai/research-knowledge.cjs:25](<../../../../electron/ai/research-knowledge.cjs#L25>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:329](<../../../../electron/ai/run-store.cjs#L329>)
- [connectorPath](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd8df2ca27d4f3d7>) — [electron/domains/connection/repositories/connection-store.cjs:26](<../../../../electron/domains/connection/repositories/connection-store.cjs#L26>)
- [connectorPath](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd8df2ca27d4f3d7>) — [electron/domains/connection/repositories/connection-store.cjs:30](<../../../../electron/domains/connection/repositories/connection-store.cjs#L30>)
- [knowledgePath](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-7b05a832a27b6b3b>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:17](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L17>)
- [knowledgePath](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-7b05a832a27b6b3b>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:20](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L20>)
- [deleteKnowledgeRecord](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-source-access.cjs.md#s-0a28ef825405353a>) — [electron/domains/entity/knowledge/knowledge-source-access.cjs:108](<../../../../electron/domains/entity/knowledge/knowledge-source-access.cjs#L108>)
- [indexDirectory](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-eb4be19b313d1f2f>) — [electron/domains/entity/worldview-store.cjs:41](<../../../../electron/domains/entity/worldview-store.cjs#L41>)
- [readRecord](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-4d5f9586e9b23076>) — [electron/domains/entity/worldview-store.cjs:127](<../../../../electron/domains/entity/worldview-store.cjs#L127>)
- [entityDeleteWorldViewRecord.deleteIndex](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-065bef5a107fdaed>) — [electron/domains/entity/worldview-store.cjs:382](<../../../../electron/domains/entity/worldview-store.cjs#L382>)
- [copyFileIfMissing](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-fe62d5b936cf191c>) — [electron/domains/universe/vault-settings.cjs:73](<../../../../electron/domains/universe/vault-settings.cjs#L73>)
- [location](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-7a0279f7b55844de>) — [electron/engines/backend-identity/snapshot-store.cjs:43](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L43>)
- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/infrastructure/persistence/json-store.cjs:37](<../../../../electron/infrastructure/persistence/json-store.cjs#L37>)
- [readJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-ff8f80da3d9f62f7>) — [electron/infrastructure/persistence/json-store.cjs:44](<../../../../electron/infrastructure/persistence/json-store.cjs#L44>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/infrastructure/persistence/json-store.cjs:60](<../../../../electron/infrastructure/persistence/json-store.cjs#L60>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/infrastructure/persistence/json-store.cjs:89](<../../../../electron/infrastructure/persistence/json-store.cjs#L89>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/infrastructure/persistence/json-store.cjs:108](<../../../../electron/infrastructure/persistence/json-store.cjs#L108>)

Unresolved / external call sites: 3.

- (await fs.lstat(target)).isSymbolicLink — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:20](<../../../../electron/infrastructure/persistence/json-store.cjs#L20>)
- fs.lstat — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:20](<../../../../electron/infrastructure/persistence/json-store.cjs#L20>)
- Error — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:21](<../../../../electron/infrastructure/persistence/json-store.cjs#L21>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-d1d727fa0ac82c65"></a>

## safeDirectory

[electron/infrastructure/persistence/json-store.cjs:28](<../../../../electron/infrastructure/persistence/json-store.cjs#L28>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Verifies existing ancestors before creating a metadata directory; rejects linked parents and propagates filesystem failures.

Purpose evidence: jsdoc.

Exported as: safeDirectory ([electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)), safeDirectory ([electron/core/persistence/json-store.cjs:1](<../../../../electron/core/persistence/json-store.cjs#L1>)), safeDirectory ([electron/ai/json-store.cjs:1](<../../../../electron/ai/json-store.cjs#L1>)).

Lexical owner: [electron/infrastructure/persistence/json-store.cjs](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9903f85b75c9df79>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/infrastructure/persistence/json-store.cjs:37](<../../../../electron/infrastructure/persistence/json-store.cjs#L37>)

**Called by (statically resolved):**

- [AgentStore.backdropAsset](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-87e4fda00fa20a21>) — [electron/ai/agents/agent-store.cjs:366](<../../../../electron/ai/agents/agent-store.cjs#L366>)
- [AgentStore.constructionAvatar](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-110b846f76276c10>) — [electron/ai/agents/agent-store.cjs:386](<../../../../electron/ai/agents/agent-store.cjs#L386>)
- [AgentStore.save.&lt;anonymous@584:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-e9d0e67c3a98aa7d>) — [electron/ai/agents/agent-store.cjs:618](<../../../../electron/ai/agents/agent-store.cjs#L618>)
- [ConversationStore.read](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-9aee26344b80b620>) — [electron/ai/chat/conversation-store.cjs:267](<../../../../electron/ai/chat/conversation-store.cjs#L267>)
- [ConversationStore.list.&lt;anonymous@280:23&gt;](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-06b4493671a84ddc>) — [electron/ai/chat/conversation-store.cjs:281](<../../../../electron/ai/chat/conversation-store.cjs#L281>)
- [immutableWrite](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-3f77b54665ac2a0b>) — [electron/ai/knowledge-store.cjs:93](<../../../../electron/ai/knowledge-store.cjs#L93>)
- [KnowledgeStore.checkBoundary](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-f55db66529327881>) — [electron/ai/knowledge-store.cjs:142](<../../../../electron/ai/knowledge-store.cjs#L142>)
- [KnowledgeStore.checkBoundary](<atlas-symbol-file-electron--ai--knowledge-store.cjs.md#s-f55db66529327881>) — [electron/ai/knowledge-store.cjs:161](<../../../../electron/ai/knowledge-store.cjs#L161>)
- [createModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-0fa704e3ff2a1999>) — [electron/ai/run-store.cjs:285](<../../../../electron/ai/run-store.cjs#L285>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [electron/ai/run-store.cjs:328](<../../../../electron/ai/run-store.cjs#L328>)
- [copyFileIfMissing](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-fe62d5b936cf191c>) — [electron/domains/universe/vault-settings.cjs:72](<../../../../electron/domains/universe/vault-settings.cjs#L72>)
- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:106](<../../../../electron/domains/universe/vault-settings.cjs#L106>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:150](<../../../../electron/domains/universe/vault-settings.cjs#L150>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:152](<../../../../electron/domains/universe/vault-settings.cjs#L152>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:174](<../../../../electron/domains/universe/vault-settings.cjs#L174>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:178](<../../../../electron/domains/universe/vault-settings.cjs#L178>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/infrastructure/persistence/json-store.cjs:59](<../../../../electron/infrastructure/persistence/json-store.cjs#L59>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/infrastructure/persistence/json-store.cjs:88](<../../../../electron/infrastructure/persistence/json-store.cjs#L88>)

Unresolved / external call sites: 5.

- path.resolve — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:32](<../../../../electron/infrastructure/persistence/json-store.cjs#L32>)
- path.dirname — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:33](<../../../../electron/infrastructure/persistence/json-store.cjs#L33>)
- path.dirname — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:34](<../../../../electron/infrastructure/persistence/json-store.cjs#L34>)
- parents.unshift — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:36](<../../../../electron/infrastructure/persistence/json-store.cjs#L36>)
- fs.mkdir — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:38](<../../../../electron/infrastructure/persistence/json-store.cjs#L38>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-ff8f80da3d9f62f7"></a>

## readJson

[electron/infrastructure/persistence/json-store.cjs:42](<../../../../electron/infrastructure/persistence/json-store.cjs#L42>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Reads and validates JSON; optional missing-file fallback is cloned. Corruption/access errors preserve the existing storage error contract.

Purpose evidence: jsdoc.

Exported as: readJson ([electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)), readJson ([electron/core/persistence/json-store.cjs:1](<../../../../electron/core/persistence/json-store.cjs#L1>)), readJson ([electron/ai/json-store.cjs:1](<../../../../electron/ai/json-store.cjs#L1>)).

Lexical owner: [electron/infrastructure/persistence/json-store.cjs](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9903f85b75c9df79>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |
| validate | any | compiler-inferred | required |
| fallback | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/infrastructure/persistence/json-store.cjs:44](<../../../../electron/infrastructure/persistence/json-store.cjs#L44>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/infrastructure/persistence/json-store.cjs:49](<../../../../electron/infrastructure/persistence/json-store.cjs#L49>)

**Called by (statically resolved):**

- [AgentStore.read](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-534ce7c331e16d88>) — [electron/ai/agents/agent-store.cjs:153](<../../../../electron/ai/agents/agent-store.cjs#L153>)
- [EntityAgentService.read](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-01494557118ec23b>) — [electron/ai/agents/entity-agents.cjs:206](<../../../../electron/ai/agents/entity-agents.cjs#L206>)
- [EntityAgentService.session](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-a81a4e77c659b7e6>) — [electron/ai/agents/entity-agents.cjs:319](<../../../../electron/ai/agents/entity-agents.cjs#L319>)
- [ConversationStore.read](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-9aee26344b80b620>) — [electron/ai/chat/conversation-store.cjs:268](<../../../../electron/ai/chat/conversation-store.cjs#L268>)
- [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) — [electron/ai/credential-store.cjs:68](<../../../../electron/ai/credential-store.cjs#L68>)
- [ModelRegistry.read](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-d98b4cc3aafbf180>) — [electron/ai/model-registry.cjs:49](<../../../../electron/ai/model-registry.cjs#L49>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:155](<../../../../electron/domains/universe/vault-settings.cjs#L155>)

Unresolved / external call sites: 5.

- validate — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:45](<../../../../electron/infrastructure/persistence/json-store.cjs#L45>)
- JSON.parse — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:45](<../../../../electron/infrastructure/persistence/json-store.cjs#L45>)
- fs.readFile — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:45](<../../../../electron/infrastructure/persistence/json-store.cjs#L45>)
- structuredClone — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:48](<../../../../electron/infrastructure/persistence/json-store.cjs#L48>)
- path.basename — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:51](<../../../../electron/infrastructure/persistence/json-store.cjs#L51>)

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-9f4a72bcae949d72"></a>

## writeJson

[electron/infrastructure/persistence/json-store.cjs:58](<../../../../electron/infrastructure/persistence/json-store.cjs#L58>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Atomically writes synced metadata JSON through a temporary sibling; preserves legacy storage errors and cleanup behavior.

Purpose evidence: jsdoc.

Exported as: writeJson ([electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)), writeJson ([electron/core/persistence/json-store.cjs:1](<../../../../electron/core/persistence/json-store.cjs#L1>)), writeJson ([electron/ai/json-store.cjs:1](<../../../../electron/ai/json-store.cjs#L1>)).

Lexical owner: [electron/infrastructure/persistence/json-store.cjs](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9903f85b75c9df79>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/infrastructure/persistence/json-store.cjs:59](<../../../../electron/infrastructure/persistence/json-store.cjs#L59>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/infrastructure/persistence/json-store.cjs:60](<../../../../electron/infrastructure/persistence/json-store.cjs#L60>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/infrastructure/persistence/json-store.cjs:72](<../../../../electron/infrastructure/persistence/json-store.cjs#L72>)

**Called by (statically resolved):**

- [AgentStore.archive.&lt;anonymous@184:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-cddee35e6c12eaa8>) — [electron/ai/agents/agent-store.cjs:192](<../../../../electron/ai/agents/agent-store.cjs#L192>)
- [AgentStore.create.&lt;anonymous@198:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-41eb9ea1ffedf45e>) — [electron/ai/agents/agent-store.cjs:244](<../../../../electron/ai/agents/agent-store.cjs#L244>)
- [AgentStore.saveConstruction.&lt;anonymous@393:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0a7a87cd4ef5ff44>) — [electron/ai/agents/agent-store.cjs:486](<../../../../electron/ai/agents/agent-store.cjs#L486>)
- [AgentStore.save.&lt;anonymous@584:23&gt;](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-e9d0e67c3a98aa7d>) — [electron/ai/agents/agent-store.cjs:655](<../../../../electron/ai/agents/agent-store.cjs#L655>)
- [EntityAgentService.write](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-3a9f846ab3189921>) — [electron/ai/agents/entity-agents.cjs:215](<../../../../electron/ai/agents/entity-agents.cjs#L215>)
- [EntityAgentService.saveSession](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-03944813b6d4c09d>) — [electron/ai/agents/entity-agents.cjs:355](<../../../../electron/ai/agents/entity-agents.cjs#L355>)
- [EntityAgentService.send](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-72ccd0e7e241f544>) — [electron/ai/agents/entity-agents.cjs:647](<../../../../electron/ai/agents/entity-agents.cjs#L647>)
- [EntityAgentService.send](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-72ccd0e7e241f544>) — [electron/ai/agents/entity-agents.cjs:666](<../../../../electron/ai/agents/entity-agents.cjs#L666>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:150](<../../../../electron/ai/backend-reset.cjs#L150>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:155](<../../../../electron/ai/backend-reset.cjs#L155>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:164](<../../../../electron/ai/backend-reset.cjs#L164>)
- [ConversationStore.write](<atlas-symbol-file-electron--ai--chat--conversation-store.cjs.md#s-bdb7c4691d688162>) — [electron/ai/chat/conversation-store.cjs:277](<../../../../electron/ai/chat/conversation-store.cjs#L277>)
- [CredentialStore.save.&lt;anonymous@90:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-bbfc70920175a20a>) — [electron/ai/credential-store.cjs:107](<../../../../electron/ai/credential-store.cjs#L107>)
- [CredentialStore.remove.&lt;anonymous@113:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51efeca07e433874>) — [electron/ai/credential-store.cjs:116](<../../../../electron/ai/credential-store.cjs#L116>)
- [ModelRegistry.save.&lt;anonymous@137:23&gt;](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-eccbc0c72863063a>) — [electron/ai/model-registry.cjs:145](<../../../../electron/ai/model-registry.cjs#L145>)
- [saveVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e067e8561c58617c>) — [electron/domains/universe/vault-settings.cjs:187](<../../../../electron/domains/universe/vault-settings.cjs#L187>)
- [putChunk](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-ffdd018c5d7fbd65>) — [electron/engines/backend-identity/snapshot-store.cjs:173](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L173>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:199](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L199>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:200](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L200>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:204](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L204>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:234](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L234>)
- [publish](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-820d46294866145e>) — [electron/engines/backend-identity/snapshot-store.cjs:242](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L242>)
- [recordAttempt](<atlas-symbol-file-electron--engines--backend-identity--snapshot-store.cjs.md#s-e76f6c9bde9d35ab>) — [electron/engines/backend-identity/snapshot-store.cjs:255](<../../../../electron/engines/backend-identity/snapshot-store.cjs#L255>)

Unresolved / external call sites: 10.

- path.dirname — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:59](<../../../../electron/infrastructure/persistence/json-store.cjs#L59>)
- randomUUID — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:61](<../../../../electron/infrastructure/persistence/json-store.cjs#L61>)
- fs.open — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:63](<../../../../electron/infrastructure/persistence/json-store.cjs#L63>)
- file.writeFile — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:65](<../../../../electron/infrastructure/persistence/json-store.cjs#L65>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:65](<../../../../electron/infrastructure/persistence/json-store.cjs#L65>)
- file.sync — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:66](<../../../../electron/infrastructure/persistence/json-store.cjs#L66>)
- file.close — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:68](<../../../../electron/infrastructure/persistence/json-store.cjs#L68>)
- fs.rename — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:70](<../../../../electron/infrastructure/persistence/json-store.cjs#L70>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-e16d1d556d41b924"></a>

## writeJson.&lt;anonymous@78:51&gt;

[electron/infrastructure/persistence/json-store.cjs:78](<../../../../electron/infrastructure/persistence/json-store.cjs#L78>) · ArrowFunction · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>).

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

- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.

<a id="s-a17861d9479c47b0"></a>

## writeTextAtomic

[electron/infrastructure/persistence/json-store.cjs:87](<../../../../electron/infrastructure/persistence/json-store.cjs#L87>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Saves caller-validated text to an internal metadata path using a synced temporary file and atomic rename. original is the expected previous text, null for a new document, or undefined to skip the conflict check. Throws on linked paths, filesystem errors, or external edits; source files are not involved.

Purpose evidence: jsdoc.

Exported as: writeTextAtomic ([electron/infrastructure/persistence/json-store.cjs:1](<../../../../electron/infrastructure/persistence/json-store.cjs#L1>)), writeTextAtomic ([electron/core/persistence/json-store.cjs:1](<../../../../electron/core/persistence/json-store.cjs#L1>)), writeTextAtomic ([electron/ai/json-store.cjs:1](<../../../../electron/ai/json-store.cjs#L1>)).

Lexical owner: [electron/infrastructure/persistence/json-store.cjs](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9903f85b75c9df79>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |
| text | any | compiler-inferred | required |
| original | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/infrastructure/persistence/json-store.cjs:88](<../../../../electron/infrastructure/persistence/json-store.cjs#L88>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/infrastructure/persistence/json-store.cjs:89](<../../../../electron/infrastructure/persistence/json-store.cjs#L89>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/infrastructure/persistence/json-store.cjs:108](<../../../../electron/infrastructure/persistence/json-store.cjs#L108>)

**Called by (statically resolved):**

- [readConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-606b06f2044f941a>) — [electron/domains/connection/repositories/connection-store.cjs:54](<../../../../electron/domains/connection/repositories/connection-store.cjs#L54>)
- [createConnector.writeRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4dd500d8a48b08d3>) — [electron/domains/connection/repositories/connection-store.cjs:126](<../../../../electron/domains/connection/repositories/connection-store.cjs#L126>)
- [updateConnector.editRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-04af123185e3fc76>) — [electron/domains/connection/repositories/connection-store.cjs:160](<../../../../electron/domains/connection/repositories/connection-store.cjs#L160>)
- [saveKnowledgeIndex.writeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-d88e113b3b29a9c1>) — [electron/domains/entity/knowledge/knowledge-store.cjs:103](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L103>)
- [saveKnowledgeNote.saveSourceNote](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-338c1684970e54e4>) — [electron/domains/entity/knowledge/knowledge-store.cjs:160](<../../../../electron/domains/entity/knowledge/knowledge-store.cjs#L160>)
- [entitySaveWorldViewRecord.entitySaveWorldViewRecord](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-957c14c9fd9dc9b9>) — [electron/domains/entity/worldview-store.cjs:278](<../../../../electron/domains/entity/worldview-store.cjs#L278>)
- [assignWorldViewFiles.assignFiles](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-e04a8b662c1d6843>) — [electron/domains/entity/worldview-store.cjs:344](<../../../../electron/domains/entity/worldview-store.cjs#L344>)
- [unassignWorldViewFile.unassignFile](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-e01a6b058e53022e>) — [electron/domains/entity/worldview-store.cjs:366](<../../../../electron/domains/entity/worldview-store.cjs#L366>)
- [patchEntityMetadata.writeMetadataPatch](<atlas-symbol-file-electron--domains--entity--worldview-store.cjs.md#s-61f199cff515fe0d>) — [electron/domains/entity/worldview-store.cjs:417](<../../../../electron/domains/entity/worldview-store.cjs#L417>)
- [&lt;anonymous@119:92&gt;.&lt;anonymous@120:22&gt;](<atlas-symbol-file-electron--domains--entity--worldview-store.test.cjs.md#s-91055c56747f2e19>) — [electron/domains/entity/worldview-store.test.cjs:127](<../../../../electron/domains/entity/worldview-store.test.cjs#L127>)

Unresolved / external call sites: 10.

- path.dirname — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:88](<../../../../electron/infrastructure/persistence/json-store.cjs#L88>)
- randomUUID — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:90](<../../../../electron/infrastructure/persistence/json-store.cjs#L90>)
- fs.open — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:92](<../../../../electron/infrastructure/persistence/json-store.cjs#L92>)
- file.writeFile — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:94](<../../../../electron/infrastructure/persistence/json-store.cjs#L94>)
- file.sync — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:95](<../../../../electron/infrastructure/persistence/json-store.cjs#L95>)
- file.close — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:97](<../../../../electron/infrastructure/persistence/json-store.cjs#L97>)
- fs.readFile — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:102](<../../../../electron/infrastructure/persistence/json-store.cjs#L102>)
- Error — external-or-dynamic-dispatch; [electron/infrastructure/persistence/json-store.cjs:107](<../../../../electron/infrastructure/persistence/json-store.cjs#L107>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/domains/entity/worldview-store.test.cjs:127](<../../../../electron/domains/entity/worldview-store.test.cjs#L127>) — static-call-site; coverage not established.
- [tests/integration/architecture-contract.test.cjs:240](<../../../../tests/integration/architecture-contract.test.cjs#L240>) — file-import-only; coverage not established.
