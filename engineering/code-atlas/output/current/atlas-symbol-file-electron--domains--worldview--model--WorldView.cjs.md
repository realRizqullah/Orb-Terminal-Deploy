# electron/domains/worldview/model/WorldView.cjs: symbols

[Atlas](<atlas-index.md>) / [WorldView domain aggregate](<atlas-module-worldview-domain.md>) / [electron/domains/worldview/model/WorldView.cjs:1](<../../../../electron/domains/worldview/model/WorldView.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/model/WorldView.cjs](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-1c519701178f11fd>) (Module)
- [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>) (ClassDeclaration)
- [WorldView.constructor](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-54acb123472c1115>) (Constructor)
- [WorldView.addEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-0cd5cfb0b1a25a46>) (MethodDeclaration)
- [WorldView.moveEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-83e62edbac47a530>) (MethodDeclaration)
- [WorldView.removeEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-57727eecabf9c02c>) (MethodDeclaration)
- [WorldView.connect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-b9d4b5be93e28587>) (MethodDeclaration)
- [WorldView.disconnect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-41d563cccb4d493e>) (MethodDeclaration)
- [WorldView.updateConnection](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-03ecb17a95699c7f>) (MethodDeclaration)
- [WorldView.getDirectConnections](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-cb9a93bed2cc1e07>) (MethodDeclaration)
- [WorldView.getDirectConnections.&lt;anonymous@86:43&gt;](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-d5299316c3ec675e>) (ArrowFunction)
- [WorldView.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-faf13c5bef6e06a9>) (MethodDeclaration)
- [WorldView.getSnapshot.&lt;anonymous@98:14&gt;](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-0395158829b4d4d9>) (ArrowFunction)
- [WorldView.getSnapshot.&lt;anonymous@102:15&gt;](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-909496cb9e614b91>) (ArrowFunction)
- [WorldView.getSnapshot.&lt;anonymous@104:14&gt;](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-88f2d05ac9789360>) (ArrowFunction)
- [WorldView.getSnapshot.&lt;anonymous@105:15&gt;](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-4ae8a1243ed14c19>) (ArrowFunction)
- [WorldView.revision](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-884f536a40ebcefd>) (GetAccessor)

<a id="s-1c519701178f11fd"></a>

## electron/domains/worldview/model/WorldView.cjs

[electron/domains/worldview/model/WorldView.cjs:1](<../../../../electron/domains/worldview/model/WorldView.cjs#L1>) · Module · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- require — module-loader; [electron/domains/worldview/model/WorldView.cjs:1](<../../../../electron/domains/worldview/model/WorldView.cjs#L1>)
- require — module-loader; [electron/domains/worldview/model/WorldView.cjs:2](<../../../../electron/domains/worldview/model/WorldView.cjs#L2>)
- require — module-loader; [electron/domains/worldview/model/WorldView.cjs:3](<../../../../electron/domains/worldview/model/WorldView.cjs#L3>)
- require — module-loader; [electron/domains/worldview/model/WorldView.cjs:4](<../../../../electron/domains/worldview/model/WorldView.cjs#L4>)
- require — module-loader; [electron/domains/worldview/model/WorldView.cjs:7](<../../../../electron/domains/worldview/model/WorldView.cjs#L7>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fe849b72a66216d2"></a>

## WorldView

[electron/domains/worldview/model/WorldView.cjs:10](<../../../../electron/domains/worldview/model/WorldView.cjs#L10>) · ClassDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Pure WorldView aggregate. Holds references/placement/connections only; no Entity metadata, UI camera, filesystem or providers.

Purpose evidence: jsdoc.

Exported as: WorldView ([electron/domains/worldview/model/WorldView.cjs:1](<../../../../electron/domains/worldview/model/WorldView.cjs#L1>)).

Lexical owner: [electron/domains/worldview/model/WorldView.cjs](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-1c519701178f11fd>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- Map — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:12](<../../../../electron/domains/worldview/model/WorldView.cjs#L12>)
- Map — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:13](<../../../../electron/domains/worldview/model/WorldView.cjs#L13>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-54acb123472c1115"></a>

## WorldView.constructor

[electron/domains/worldview/model/WorldView.cjs:15](<../../../../electron/domains/worldview/model/WorldView.cjs#L15>) · Constructor · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Restores a serializable snapshot, rejecting duplicate membership, duplicate edges or missing endpoints.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { id, memberships = &#91;&#93;, connections = &#91;&#93; } | { id: any; memberships?: {}; connections?: {}; } | compiler-inferred | required |

Returns: WorldView (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldView.addEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-0cd5cfb0b1a25a46>) — [electron/domains/worldview/model/WorldView.cjs:18](<../../../../electron/domains/worldview/model/WorldView.cjs#L18>)
- [WorldView.connect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-b9d4b5be93e28587>) — [electron/domains/worldview/model/WorldView.cjs:19](<../../../../electron/domains/worldview/model/WorldView.cjs#L19>)

**Called by (statically resolved):**

- [WorldViewRepository.read](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-343368327b030a47>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:25](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L25>)
- [WorldViewRepository.endpointWorld](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-7038e58f79622dd6>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:58](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L58>)
- [WorldViewService.entitySaveWorldView](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-7ad0a2a94d2b8de6>) — [electron/domains/worldview/services/WorldViewService.cjs:44](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L44>)
- [world](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-68f5a89e8c61a339>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:34](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L34>)
- [&lt;anonymous@70:97&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-35d98c0d3c43d829>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:86](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L86>)
- [&lt;anonymous@244:99&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-77ad829a18439747>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:277](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L277>)

Unresolved / external call sites: 1.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:16](<../../../../electron/domains/worldview/model/WorldView.cjs#L16>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:34](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L34>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:86](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L86>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:277](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L277>) — static-call-site; coverage not established.

<a id="s-0cd5cfb0b1a25a46"></a>

## WorldView.addEntity

[electron/domains/worldview/model/WorldView.cjs:22](<../../../../electron/domains/worldview/model/WorldView.cjs#L22>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Adds one existing Entity reference and its placement; duplicate IDs reject without changing state.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entityId | any | compiler-inferred | required |
| placement | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/worldview/model/WorldView.cjs:24](<../../../../electron/domains/worldview/model/WorldView.cjs#L24>)

**Called by (statically resolved):**

- [WorldView.constructor](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-54acb123472c1115>) — [electron/domains/worldview/model/WorldView.cjs:18](<../../../../electron/domains/worldview/model/WorldView.cjs#L18>)
- [WorldViewService.entitySaveWorldView](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-7ad0a2a94d2b8de6>) — [electron/domains/worldview/services/WorldViewService.cjs:46](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L46>)
- [&lt;anonymous@70:97&gt;.&lt;anonymous@74:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-68b432a7541248a7>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:74](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L74>)

Unresolved / external call sites: 4.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:23](<../../../../electron/domains/worldview/model/WorldView.cjs#L23>)
- this.#members.has — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:25](<../../../../electron/domains/worldview/model/WorldView.cjs#L25>)
- this.#members.set — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:29](<../../../../electron/domains/worldview/model/WorldView.cjs#L29>)
- position.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:29](<../../../../electron/domains/worldview/model/WorldView.cjs#L29>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:74](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L74>) — static-call-site; coverage not established.

<a id="s-83e62edbac47a530"></a>

## WorldView.moveEntity

[electron/domains/worldview/model/WorldView.cjs:32](<../../../../electron/domains/worldview/model/WorldView.cjs#L32>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Updates placement without changing identity or Entity-owned metadata; unknown members reject.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entityId | any | compiler-inferred | required |
| placement | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/worldview/model/WorldView.cjs:33](<../../../../electron/domains/worldview/model/WorldView.cjs#L33>)

**Called by (statically resolved):**

- [&lt;anonymous@70:97&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-35d98c0d3c43d829>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:78](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L78>)
- [&lt;anonymous@70:97&gt;.&lt;anonymous@81:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-28a8e030514707f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:81](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L81>)
- [&lt;anonymous@70:97&gt;.&lt;anonymous@82:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-665547a53ab4ac5c>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:82](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L82>)

Unresolved / external call sites: 3.

- this.#members.has — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:34](<../../../../electron/domains/worldview/model/WorldView.cjs#L34>)
- this.#members.set — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:38](<../../../../electron/domains/worldview/model/WorldView.cjs#L38>)
- position.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:38](<../../../../electron/domains/worldview/model/WorldView.cjs#L38>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:78](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L78>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:81](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L81>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:82](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L82>) — static-call-site; coverage not established.

<a id="s-57727eecabf9c02c"></a>

## WorldView.removeEntity

[electron/domains/worldview/model/WorldView.cjs:41](<../../../../electron/domains/worldview/model/WorldView.cjs#L41>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Removes membership and incident edges from this snapshot; does not delete an Entity or any persisted record.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entityId | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldView.getDirectConnections](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-cb9a93bed2cc1e07>) — [electron/domains/worldview/model/WorldView.cjs:44](<../../../../electron/domains/worldview/model/WorldView.cjs#L44>)

**Called by (statically resolved):**

- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:174](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L174>)

Unresolved / external call sites: 3.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:42](<../../../../electron/domains/worldview/model/WorldView.cjs#L42>)
- this.#members.delete — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:43](<../../../../electron/domains/worldview/model/WorldView.cjs#L43>)
- this.#connections.delete — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:45](<../../../../electron/domains/worldview/model/WorldView.cjs#L45>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:174](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L174>) — static-call-site; coverage not established.

<a id="s-b9d4b5be93e28587"></a>

## WorldView.connect

[electron/domains/worldview/model/WorldView.cjs:48](<../../../../electron/domains/worldview/model/WorldView.cjs#L48>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Adds a structurally valid edge with unique identity; many edges may share each semantic port.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.constructor](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-c67e332acc024c04>) — [electron/domains/worldview/model/WorldView.cjs:50](<../../../../electron/domains/worldview/model/WorldView.cjs#L50>)
- [Connection.getSnapshot](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-bce81fd6fd579b73>) — [electron/domains/worldview/model/WorldView.cjs:51](<../../../../electron/domains/worldview/model/WorldView.cjs#L51>)
- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/worldview/model/WorldView.cjs:52](<../../../../electron/domains/worldview/model/WorldView.cjs#L52>)
- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/worldview/model/WorldView.cjs:57](<../../../../electron/domains/worldview/model/WorldView.cjs#L57>)

**Called by (statically resolved):**

- [WorldView.constructor](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-54acb123472c1115>) — [electron/domains/worldview/model/WorldView.cjs:19](<../../../../electron/domains/worldview/model/WorldView.cjs#L19>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:148](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L148>)
- [&lt;anonymous@146:105&gt;.&lt;anonymous@149:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-3fc7b1a99dd1fcff>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:149](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L149>)
- [&lt;anonymous@146:105&gt;.&lt;anonymous@151:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-52bd72157b67e578>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:151](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L151>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:154](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L154>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:181](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L181>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:182](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L182>)
- [&lt;anonymous@366:89&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb0d189ede712780>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:368](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L368>)
- [&lt;anonymous@366:89&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb0d189ede712780>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:369](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L369>)

Unresolved / external call sites: 4.

- this.#connections.has — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:53](<../../../../electron/domains/worldview/model/WorldView.cjs#L53>)
- this.#members.has — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:58](<../../../../electron/domains/worldview/model/WorldView.cjs#L58>)
- this.#members.has — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:59](<../../../../electron/domains/worldview/model/WorldView.cjs#L59>)
- this.#connections.set — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:63](<../../../../electron/domains/worldview/model/WorldView.cjs#L63>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:148](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L148>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:149](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L149>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:151](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L151>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:154](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L154>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:181](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L181>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:182](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L182>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:368](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L368>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:369](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L369>) — static-call-site; coverage not established.

<a id="s-41d563cccb4d493e"></a>

## WorldView.disconnect

[electron/domains/worldview/model/WorldView.cjs:66](<../../../../electron/domains/worldview/model/WorldView.cjs#L66>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Removes only an edge; repeated removal is harmless and does not affect endpoints.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connectionId | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:172](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L172>)

Unresolved / external call sites: 2.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:67](<../../../../electron/domains/worldview/model/WorldView.cjs#L67>)
- this.#connections.delete — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:68](<../../../../electron/domains/worldview/model/WorldView.cjs#L68>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:172](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L172>) — static-call-site; coverage not established.

<a id="s-03ecb17a95699c7f"></a>

## WorldView.updateConnection

[electron/domains/worldview/model/WorldView.cjs:71](<../../../../electron/domains/worldview/model/WorldView.cjs#L71>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Changes metadata/direction while preserving identity and endpoint references.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connectionId | any | compiler-inferred | required |
| metadata | any | compiler-inferred | required |
| direction | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/worldview/model/WorldView.cjs:73](<../../../../electron/domains/worldview/model/WorldView.cjs#L73>)

**Called by (statically resolved):**

- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:164](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L164>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:199](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L199>)

Unresolved / external call sites: 3.

- this.#connections.get — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:72](<../../../../electron/domains/worldview/model/WorldView.cjs#L72>)
- this.#connections.set — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:78](<../../../../electron/domains/worldview/model/WorldView.cjs#L78>)
- existing.withMetadata — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:80](<../../../../electron/domains/worldview/model/WorldView.cjs#L80>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:164](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L164>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:199](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L199>) — static-call-site; coverage not established.

<a id="s-cb9a93bed2cc1e07"></a>

## WorldView.getDirectConnections

[electron/domains/worldview/model/WorldView.cjs:84](<../../../../electron/domains/worldview/model/WorldView.cjs#L84>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Returns direct descriptive edges only; no recursive traversal, data transfer or permission effects.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entityId | any | compiler-inferred | required |
| direction | string | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [directConnections](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-1252758896e0c5f5>) — [electron/domains/worldview/model/WorldView.cjs:85](<../../../../electron/domains/worldview/model/WorldView.cjs#L85>)

**Called by (statically resolved):**

- [WorldView.removeEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-57727eecabf9c02c>) — [electron/domains/worldview/model/WorldView.cjs:44](<../../../../electron/domains/worldview/model/WorldView.cjs#L44>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:156](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L156>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:169](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L169>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:170](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L170>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:184](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L184>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:188](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L188>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:192](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L192>)
- [&lt;anonymous@179:85&gt;.&lt;anonymous@196:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-24f93d90b6d4f498>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:196](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L196>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:204](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L204>)

Unresolved / external call sites: 2.

- &#91;...this.#connections.values()&#93;.map — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:86](<../../../../electron/domains/worldview/model/WorldView.cjs#L86>)
- this.#connections.values — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:86](<../../../../electron/domains/worldview/model/WorldView.cjs#L86>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:156](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L156>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:169](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L169>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:170](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L170>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:184](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L184>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:188](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L188>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:192](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L192>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:196](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L196>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:204](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L204>) — static-call-site; coverage not established.

<a id="s-d5299316c3ec675e"></a>

## WorldView.getDirectConnections.&lt;anonymous@86:43&gt;

[electron/domains/worldview/model/WorldView.cjs:86](<../../../../electron/domains/worldview/model/WorldView.cjs#L86>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldView.getDirectConnections](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-cb9a93bed2cc1e07>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connection | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- connection.getSnapshot — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:87](<../../../../electron/domains/worldview/model/WorldView.cjs#L87>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-faf13c5bef6e06a9"></a>

## WorldView.getSnapshot

[electron/domains/worldview/model/WorldView.cjs:94](<../../../../electron/domains/worldview/model/WorldView.cjs#L94>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Exports deterministic detached state. Entity metadata and transient renderer state are intentionally absent.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: { id: any; memberships: any; connections: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldView.revision](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-884f536a40ebcefd>) — [electron/domains/worldview/model/WorldView.cjs:111](<../../../../electron/domains/worldview/model/WorldView.cjs#L111>)
- [&lt;anonymous@70:97&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-35d98c0d3c43d829>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:80](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L80>)
- [&lt;anonymous@70:97&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-35d98c0d3c43d829>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:83](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L83>)
- [&lt;anonymous@70:97&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-35d98c0d3c43d829>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:85](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L85>)
- [&lt;anonymous@70:97&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-35d98c0d3c43d829>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:86](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L86>)
- [&lt;anonymous@70:97&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-35d98c0d3c43d829>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:87](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L87>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:175](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L175>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:176](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L176>)

Unresolved / external call sites: 5.

- &#91;...this.#members&#93; .map((&#91;entityId, position&#93;) =&gt; ({ entityId, position: structuredClone(position), })) .sort — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:97](<../../../../electron/domains/worldview/model/WorldView.cjs#L97>)
- &#91;...this.#members&#93; .map — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:97](<../../../../electron/domains/worldview/model/WorldView.cjs#L97>)
- &#91;...this.#connections.values()&#93; .map((connection) =&gt; connection.getSnapshot()) .sort — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:103](<../../../../electron/domains/worldview/model/WorldView.cjs#L103>)
- &#91;...this.#connections.values()&#93; .map — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:103](<../../../../electron/domains/worldview/model/WorldView.cjs#L103>)
- this.#connections.values — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:103](<../../../../electron/domains/worldview/model/WorldView.cjs#L103>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:80](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L80>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:83](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L83>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:85](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L85>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:86](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L86>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:87](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L87>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:175](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L175>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:176](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L176>) — static-call-site; coverage not established.

<a id="s-0395158829b4d4d9"></a>

## WorldView.getSnapshot.&lt;anonymous@98:14&gt;

[electron/domains/worldview/model/WorldView.cjs:98](<../../../../electron/domains/worldview/model/WorldView.cjs#L98>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldView.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-faf13c5bef6e06a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| &#91;entityId, position&#93; | &#91;any, any&#93; | compiler-inferred | required |

Returns: { entityId: any; position: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:100](<../../../../electron/domains/worldview/model/WorldView.cjs#L100>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-909496cb9e614b91"></a>

## WorldView.getSnapshot.&lt;anonymous@102:15&gt;

[electron/domains/worldview/model/WorldView.cjs:102](<../../../../electron/domains/worldview/model/WorldView.cjs#L102>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldView.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-faf13c5bef6e06a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- a.entityId.localeCompare — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:102](<../../../../electron/domains/worldview/model/WorldView.cjs#L102>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-88f2d05ac9789360"></a>

## WorldView.getSnapshot.&lt;anonymous@104:14&gt;

[electron/domains/worldview/model/WorldView.cjs:104](<../../../../electron/domains/worldview/model/WorldView.cjs#L104>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldView.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-faf13c5bef6e06a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connection | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- connection.getSnapshot — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:104](<../../../../electron/domains/worldview/model/WorldView.cjs#L104>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4ae8a1243ed14c19"></a>

## WorldView.getSnapshot.&lt;anonymous@105:15&gt;

[electron/domains/worldview/model/WorldView.cjs:105](<../../../../electron/domains/worldview/model/WorldView.cjs#L105>) · ArrowFunction · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldView.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-faf13c5bef6e06a9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- a.id.localeCompare — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:105](<../../../../electron/domains/worldview/model/WorldView.cjs#L105>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-884f536a40ebcefd"></a>

## WorldView.revision

[electron/domains/worldview/model/WorldView.cjs:109](<../../../../electron/domains/worldview/model/WorldView.cjs#L109>) · GetAccessor · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Content revision for this in-memory graph only; not an Entity/Identity revision or a persisted global concurrency token.

Purpose evidence: jsdoc.

Lexical owner: [WorldView](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-fe849b72a66216d2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldView.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-faf13c5bef6e06a9>) — [electron/domains/worldview/model/WorldView.cjs:111](<../../../../electron/domains/worldview/model/WorldView.cjs#L111>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- createHash("sha256") .update(JSON.stringify(this.getSnapshot())) .digest — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:110](<../../../../electron/domains/worldview/model/WorldView.cjs#L110>)
- createHash("sha256") .update — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:110](<../../../../electron/domains/worldview/model/WorldView.cjs#L110>)
- createHash — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:110](<../../../../electron/domains/worldview/model/WorldView.cjs#L110>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/worldview/model/WorldView.cjs:111](<../../../../electron/domains/worldview/model/WorldView.cjs#L111>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
