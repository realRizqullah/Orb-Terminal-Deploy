# electron/domains/worldview/repositories/WorldViewRepository.cjs: symbols

[Atlas](<atlas-index.md>) / [WorldView domain aggregate](<atlas-module-worldview-domain.md>) / [electron/domains/worldview/repositories/WorldViewRepository.cjs:1](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/repositories/WorldViewRepository.cjs](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-16bf0eac4ffa6e47>) (Module)
- [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>) (ClassDeclaration)
- [WorldViewRepository.constructor](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-bcdcab442e878611>) (Constructor)
- [WorldViewRepository.read](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-343368327b030a47>) (MethodDeclaration)
- [WorldViewRepository.read.&lt;anonymous@23:38&gt;](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-07951378961f238d>) (ArrowFunction)
- [WorldViewRepository.read.&lt;anonymous@27:33&gt;](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-f360843fbddb8eb8>) (ArrowFunction)
- [WorldViewRepository.read.&lt;anonymous@33:11&gt;](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-8dfaa1659d3aec9f>) (ArrowFunction)
- [WorldViewRepository.read.&lt;anonymous@36:14&gt;](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-35653ad3eb21b8ea>) (ArrowFunction)
- [WorldViewRepository.endpointWorld](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-7038e58f79622dd6>) (MethodDeclaration)
- [WorldViewRepository.saveEntity](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-e6def28894ad4362>) (MethodDeclaration)
- [WorldViewRepository.deleteEntity](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-ae542079e95e5e25>) (MethodDeclaration)
- [WorldViewRepository.createConnection](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-4b45ef931ee49868>) (MethodDeclaration)
- [WorldViewRepository.updateConnection](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-4c734ce14b4b9f80>) (MethodDeclaration)
- [WorldViewRepository.deleteConnection](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-e42b740e9c541c75>) (MethodDeclaration)
- [WorldViewRepository.findEntityConnections](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-79f1b3a12d10955a>) (MethodDeclaration)
- [WorldViewRepository.connectionEntities](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-52ee51150883830f>) (MethodDeclaration)
- [WorldViewRepository.connectionEntities.&lt;anonymous@99:7&gt;](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-f47cbca3f4a67ba2>) (ArrowFunction)

<a id="s-16bf0eac4ffa6e47"></a>

## electron/domains/worldview/repositories/WorldViewRepository.cjs

[electron/domains/worldview/repositories/WorldViewRepository.cjs:1](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L1>) · Module · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [electron/domains/worldview/repositories/WorldViewRepository.cjs:1](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L1>)
- require — module-loader; [electron/domains/worldview/repositories/WorldViewRepository.cjs:2](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L2>)
- require — module-loader; [electron/domains/worldview/repositories/WorldViewRepository.cjs:3](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L3>)
- require — module-loader; [electron/domains/worldview/repositories/WorldViewRepository.cjs:4](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L4>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0aeb1412b4c69e59"></a>

## WorldViewRepository

[electron/domains/worldview/repositories/WorldViewRepository.cjs:10](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L10>) · ClassDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Adapts the existing Entity/layout and connection stores. Imported by WorldViewService.cjs and re-exported from ../index.cjs.

Purpose evidence: jsdoc.

Exported as: WorldViewRepository ([electron/domains/worldview/repositories/WorldViewRepository.cjs:1](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L1>)).

Lexical owner: [electron/domains/worldview/repositories/WorldViewRepository.cjs](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-16bf0eac4ffa6e47>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-bcdcab442e878611"></a>

## WorldViewRepository.constructor

[electron/domains/worldview/repositories/WorldViewRepository.cjs:12](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L12>) · Constructor · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Stores the adapters; WorldViewService.cjs constructs the default instance, while tests may inject substitutes.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { entityStore = entities, connectionStore = connections } | { entityStore?: { readEntitySnapshot: (root: any, id: any) =&gt; unknown; patchEntityMetadata: (root: any, id: any, changes: any, beforeWrite: any) =&gt; unknown; withWorldViewMutation: (rootPath: any, operation: any) =&gt; unknown; entityReadWorldViewRecord: (rootPath: any, id: any) =&gt; unknown; readWorldViewChip: (rootPath: any, id: any) =&gt; unknown; loadWorldView: (rootPath: any, { metadataOnly }?: { metadataOnly?: boolean; }) =&gt; unknown; entitySaveWorldViewRecord: (rootPath: any, input: any) =&gt; unkn... | compiler-inferred | optional, default present |

Returns: WorldViewRepository (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.constructor](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-9cd5dc449ae2550e>) — [electron/domains/worldview/services/WorldViewService.cjs:18](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L18>)
- [&lt;anonymous@244:99&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-77ad829a18439747>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:275](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L275>)
- [&lt;anonymous@335:92&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5bfb2f4cc01dac01>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:350](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L350>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:275](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L275>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:350](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L350>) — static-call-site; coverage not established.

<a id="s-343368327b030a47"></a>

## WorldViewRepository.read

[electron/domains/worldview/repositories/WorldViewRepository.cjs:18](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L18>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Loads the UI DTO and aggregate; dangling links stay in the DTO but not the aggregate. Used by WorldViewService.load, removeEntity, updateConnection, and listDirectConnections.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| { metadataOnly = false } | { metadataOnly?: boolean; } | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldView.constructor](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-54acb123472c1115>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:25](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L25>)

**Called by (statically resolved):**

- [WorldViewService.load](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-11fa96ef9ba1adde>) — [electron/domains/worldview/services/WorldViewService.cjs:35](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L35>)
- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-05ca0fb58045c8fe>) — [electron/domains/worldview/services/WorldViewService.cjs:114](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L114>)
- [WorldViewService.listDirectConnections](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-15c8bfe28e94300e>) — [electron/domains/worldview/services/WorldViewService.cjs:143](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L143>)
- [&lt;anonymous@244:99&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-77ad829a18439747>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:276](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L276>)
- [&lt;anonymous@244:99&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-77ad829a18439747>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:324](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L324>)

Unresolved / external call sites: 7.

- this.entities.loadWorldView — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:19](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L19>)
- this.connections.loadConnectors — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:20](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L20>)
- Set — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:23](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L23>)
- entities.map — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:23](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L23>)
- entities.map — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:27](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L27>)
- relationships.connectors .filter( (edge) =&gt; ids.has(edge.sourceEntityId) && ids.has(edge.targetEntityId), ) .map — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:31](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L31>)
- relationships.connectors .filter — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:31](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L31>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:276](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L276>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:324](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L324>) — static-call-site; coverage not established.

<a id="s-07951378961f238d"></a>

## WorldViewRepository.read.&lt;anonymous@23:38&gt;

[electron/domains/worldview/repositories/WorldViewRepository.cjs:23](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L23>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewRepository.read](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-343368327b030a47>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f360843fbddb8eb8"></a>

## WorldViewRepository.read.&lt;anonymous@27:33&gt;

[electron/domains/worldview/repositories/WorldViewRepository.cjs:27](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L27>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewRepository.read](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-343368327b030a47>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: { entityId: any; position: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8dfaa1659d3aec9f"></a>

## WorldViewRepository.read.&lt;anonymous@33:11&gt;

[electron/domains/worldview/repositories/WorldViewRepository.cjs:33](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L33>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewRepository.read](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-343368327b030a47>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- ids.has — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:34](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L34>)
- ids.has — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:34](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L34>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-35653ad3eb21b8ea"></a>

## WorldViewRepository.read.&lt;anonymous@36:14&gt;

[electron/domains/worldview/repositories/WorldViewRepository.cjs:36](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L36>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewRepository.read](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-343368327b030a47>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| edge | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.getSnapshot](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-bce81fd6fd579b73>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:36](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L36>)
- [Connection.fromRecord](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-b51a59c65841423b>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:36](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L36>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7038e58f79622dd6"></a>

## WorldViewRepository.endpointWorld

[electron/domains/worldview/repositories/WorldViewRepository.cjs:49](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L49>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Reads only endpoint placements to validate a new link. Used by WorldViewService.createConnection.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityIds | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldView.constructor](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-54acb123472c1115>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:58](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L58>)

**Called by (statically resolved):**

- [WorldViewService.entityValidateForDelete](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-b2904bb87bd16738>) — [electron/domains/worldview/services/WorldViewService.cjs:64](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L64>)
- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-cc7da6aab55975ad>) — [electron/domains/worldview/services/WorldViewService.cjs:103](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L103>)

Unresolved / external call sites: 3.

- Set — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:51](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L51>)
- this.entities.entityReadWorldViewRecord — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:52](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L52>)
- memberships.push — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:56](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L56>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e6def28894ad4362"></a>

## WorldViewRepository.saveEntity

[electron/domains/worldview/repositories/WorldViewRepository.cjs:62](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L62>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Persists an Entity record through the existing serialized adapter. Used by WorldViewService.entitySaveWorldView.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entity | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.entitySaveWorldView](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-7ad0a2a94d2b8de6>) — [electron/domains/worldview/services/WorldViewService.cjs:58](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L58>)

Unresolved / external call sites: 1.

- this.entities.entitySaveWorldViewRecord — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:63](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L63>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ae542079e95e5e25"></a>

## WorldViewRepository.deleteEntity

[electron/domains/worldview/repositories/WorldViewRepository.cjs:67](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L67>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Removes the Entity index without deleting sources or connection history. Used by WorldViewService.removeEntity.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.entityDeleteRecord](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-8bb4b64d302e964e>) — [electron/domains/worldview/services/WorldViewService.cjs:81](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L81>)

Unresolved / external call sites: 1.

- this.entities.entityDeleteWorldViewRecord — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:68](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L68>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4b45ef931ee49868"></a>

## WorldViewRepository.createConnection

[electron/domains/worldview/repositories/WorldViewRepository.cjs:72](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L72>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Creates a link through the queued store, retaining idempotency and live endpoint checks. Used by WorldViewService.createConnection.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| record | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-cc7da6aab55975ad>) — [electron/domains/worldview/services/WorldViewService.cjs:106](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L106>)

Unresolved / external call sites: 1.

- this.connections.createConnector — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:73](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L73>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4c734ce14b4b9f80"></a>

## WorldViewRepository.updateConnection

[electron/domains/worldview/repositories/WorldViewRepository.cjs:77](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L77>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Updates a link with the expected-record check and immutable endpoint validation. Used by WorldViewService.updateConnection.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| record | any | compiler-inferred | required |
| previous | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-05ca0fb58045c8fe>) — [electron/domains/worldview/services/WorldViewService.cjs:122](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L122>)

Unresolved / external call sites: 1.

- this.connections.updateConnector — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:78](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L78>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e42b740e9c541c75"></a>

## WorldViewRepository.deleteConnection

[electron/domains/worldview/repositories/WorldViewRepository.cjs:82](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L82>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Deletes the named link through the serialized store. Used by WorldViewService.disconnect.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.entityDeleteConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-fe78a73ad519c98f>) — [electron/domains/worldview/services/WorldViewService.cjs:72](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L72>)
- [WorldViewService.disconnect](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-bd6052626c5c4f19>) — [electron/domains/worldview/services/WorldViewService.cjs:137](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L137>)

Unresolved / external call sites: 1.

- this.connections.deleteConnector — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:83](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L83>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-79f1b3a12d10955a"></a>

## WorldViewRepository.findEntityConnections

[electron/domains/worldview/repositories/WorldViewRepository.cjs:87](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L87>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Finds persisted connections touching an Entity without relying on the in-memory WorldView aggregate.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.entityConnectionFilterForDelete](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-77c1d7417733ac1e>) — [electron/domains/worldview/services/WorldViewService.cjs:68](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L68>)

Unresolved / external call sites: 1.

- finder — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:91](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L91>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-52ee51150883830f"></a>

## WorldViewRepository.connectionEntities

[electron/domains/worldview/repositories/WorldViewRepository.cjs:95](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L95>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Reads saved endpoint IDs for authorization rather than trusting delete input. Used by WorldViewService.disconnect.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewRepository](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-0aeb1412b4c69e59>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| connectionId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.disconnect](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-bd6052626c5c4f19>) — [electron/domains/worldview/services/WorldViewService.cjs:132](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L132>)

Unresolved / external call sites: 2.

- this.connections.loadConnectors — signature-only-candidate; [electron/domains/worldview/repositories/WorldViewRepository.cjs:96](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L96>)
- connectors.find — external-or-dynamic-dispatch; [electron/domains/worldview/repositories/WorldViewRepository.cjs:98](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L98>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f47cbca3f4a67ba2"></a>

## WorldViewRepository.connectionEntities.&lt;anonymous@99:7&gt;

[electron/domains/worldview/repositories/WorldViewRepository.cjs:99](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L99>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldViewRepository.connectionEntities](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-52ee51150883830f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connection | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
