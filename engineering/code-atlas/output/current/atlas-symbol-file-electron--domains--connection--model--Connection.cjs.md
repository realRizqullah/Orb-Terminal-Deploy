# electron/domains/connection/model/Connection.cjs: symbols

[Atlas](<atlas-index.md>) / [Connection relationships](<atlas-module-connection.md>) / [electron/domains/connection/model/Connection.cjs:1](<../../../../electron/domains/connection/model/Connection.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/connection/model/Connection.cjs](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-3a0eaabf06cc4914>) (Module)
- [Connection](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-e0721758694ed71c>) (ClassDeclaration)
- [Connection.constructor](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-c67e332acc024c04>) (Constructor)
- [Connection.fromRecord](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-b51a59c65841423b>) (MethodDeclaration)
- [Connection.getSnapshot](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-bce81fd6fd579b73>) (MethodDeclaration)
- [Connection.withMetadata](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-5a9e7a221eb11823>) (MethodDeclaration)
- [Connection.toRecord](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-1ec1180ee79a29ad>) (MethodDeclaration)

<a id="s-3a0eaabf06cc4914"></a>

## electron/domains/connection/model/Connection.cjs

[electron/domains/connection/model/Connection.cjs:1](<../../../../electron/domains/connection/model/Connection.cjs#L1>) · Module · production · [Connection relationships](<atlas-module-connection.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [electron/domains/connection/model/Connection.cjs:4](<../../../../electron/domains/connection/model/Connection.cjs#L4>)
- require — module-loader; [electron/domains/connection/model/Connection.cjs:5](<../../../../electron/domains/connection/model/Connection.cjs#L5>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e0721758694ed71c"></a>

## Connection

[electron/domains/connection/model/Connection.cjs:8](<../../../../electron/domains/connection/model/Connection.cjs#L8>) · ClassDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Immutable relationship value: owns endpoints and descriptive metadata, never Entity knowledge or access grants.

Purpose evidence: jsdoc.

Exported as: Connection ([electron/domains/connection/model/Connection.cjs:1](<../../../../electron/domains/connection/model/Connection.cjs#L1>)), Connection ([electron/domains/worldview/model/Connection.cjs:1](<../../../../electron/domains/worldview/model/Connection.cjs#L1>)).

Lexical owner: [electron/domains/connection/model/Connection.cjs](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-3a0eaabf06cc4914>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c67e332acc024c04"></a>

## Connection.constructor

[electron/domains/connection/model/Connection.cjs:11](<../../../../electron/domains/connection/model/Connection.cjs#L11>) · Constructor · production · [Connection relationships](<atlas-module-connection.md>)

Validates explicit Output-to-Input roles and distinct endpoints; copies caller state without I/O.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-e0721758694ed71c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| snapshot | any | compiler-inferred | required |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/connection/model/Connection.cjs:13](<../../../../electron/domains/connection/model/Connection.cjs#L13>)

**Called by (statically resolved):**

- [Connection.fromRecord](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-b51a59c65841423b>) — [electron/domains/connection/model/Connection.cjs:22](<../../../../electron/domains/connection/model/Connection.cjs#L22>)
- [Connection.withMetadata](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-5a9e7a221eb11823>) — [electron/domains/connection/model/Connection.cjs:42](<../../../../electron/domains/connection/model/Connection.cjs#L42>)
- [WorldView.connect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-b9d4b5be93e28587>) — [electron/domains/worldview/model/WorldView.cjs:50](<../../../../electron/domains/worldview/model/WorldView.cjs#L50>)
- [&lt;anonymous@94:82&gt;.&lt;anonymous@114:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-34d2854cbeec94a3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:115](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L115>)
- [&lt;anonymous@94:82&gt;.&lt;anonymous@121:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-10996fca5f96930e>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:122](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L122>)
- [&lt;anonymous@94:82&gt;.&lt;anonymous@134:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-460bc1c434ca7973>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:135](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L135>)

Unresolved / external call sites: 1.

- connectionSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:12](<../../../../electron/domains/connection/model/Connection.cjs#L12>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:115](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L115>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:122](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L122>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:135](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L135>) — static-call-site; coverage not established.

<a id="s-b51a59c65841423b"></a>

## Connection.fromRecord

[electron/domains/connection/model/Connection.cjs:20](<../../../../electron/domains/connection/model/Connection.cjs#L20>) · MethodDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Converts the flat semantic storage/IPC record into logical endpoints.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-e0721758694ed71c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| record | any | compiler-inferred | required |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.constructor](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-c67e332acc024c04>) — [electron/domains/connection/model/Connection.cjs:22](<../../../../electron/domains/connection/model/Connection.cjs#L22>)

**Called by (statically resolved):**

- [WorldViewRepository.read.&lt;anonymous@36:14&gt;](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-35653ad3eb21b8ea>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:36](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L36>)
- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-cc7da6aab55975ad>) — [electron/domains/worldview/services/WorldViewService.cjs:99](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L99>)
- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-05ca0fb58045c8fe>) — [electron/domains/worldview/services/WorldViewService.cjs:110](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L110>)
- [&lt;anonymous@94:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-41fa65c9c29d82f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:97](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L97>)
- [&lt;anonymous@94:82&gt;.&lt;anonymous@127:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-0f57f63b40bdf3ab>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:128](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L128>)
- [&lt;anonymous@94:82&gt;.&lt;anonymous@130:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-f9c4ae3f8e4ca7e3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:131](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L131>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:148](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L148>)
- [&lt;anonymous@146:105&gt;.&lt;anonymous@149:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-3fc7b1a99dd1fcff>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:149](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L149>)
- [&lt;anonymous@146:105&gt;.&lt;anonymous@151:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-52bd72157b67e578>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:151](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L151>)
- [&lt;anonymous@146:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a0f51b22b13951e0>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:154](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L154>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:181](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L181>)
- [&lt;anonymous@179:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb1379464abd2430>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:182](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L182>)
- [&lt;anonymous@366:89&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb0d189ede712780>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:368](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L368>)
- [&lt;anonymous@366:89&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-bb0d189ede712780>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:369](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L369>)

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:21](<../../../../electron/domains/connection/model/Connection.cjs#L21>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:97](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L97>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:128](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L128>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:131](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L131>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:148](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L148>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:149](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L149>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:151](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L151>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:154](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L154>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:181](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L181>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:182](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L182>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:368](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L368>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:369](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L369>) — static-call-site; coverage not established.

<a id="s-bce81fd6fd579b73"></a>

## Connection.getSnapshot

[electron/domains/connection/model/Connection.cjs:37](<../../../../electron/domains/connection/model/Connection.cjs#L37>) · MethodDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Returns an independent serializable value; caller edits cannot mutate the connection.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-e0721758694ed71c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [Connection.withMetadata](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-5a9e7a221eb11823>) — [electron/domains/connection/model/Connection.cjs:42](<../../../../electron/domains/connection/model/Connection.cjs#L42>)
- [WorldView.connect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-b9d4b5be93e28587>) — [electron/domains/worldview/model/WorldView.cjs:51](<../../../../electron/domains/worldview/model/WorldView.cjs#L51>)
- [WorldViewRepository.read.&lt;anonymous@36:14&gt;](<atlas-symbol-file-electron--domains--worldview--repositories--WorldViewRepository.cjs.md#s-35653ad3eb21b8ea>) — [electron/domains/worldview/repositories/WorldViewRepository.cjs:36](<../../../../electron/domains/worldview/repositories/WorldViewRepository.cjs#L36>)
- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-cc7da6aab55975ad>) — [electron/domains/worldview/services/WorldViewService.cjs:100](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L100>)
- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-05ca0fb58045c8fe>) — [electron/domains/worldview/services/WorldViewService.cjs:111](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L111>)
- [&lt;anonymous@94:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-41fa65c9c29d82f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:98](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L98>)
- [&lt;anonymous@94:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-41fa65c9c29d82f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:110](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L110>)
- [&lt;anonymous@94:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-41fa65c9c29d82f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:111](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L111>)
- [&lt;anonymous@94:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-41fa65c9c29d82f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:112](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L112>)

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:38](<../../../../electron/domains/connection/model/Connection.cjs#L38>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:98](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L98>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:110](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L110>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:111](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L111>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:112](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L112>) — static-call-site; coverage not established.

<a id="s-5a9e7a221eb11823"></a>

## Connection.withMetadata

[electron/domains/connection/model/Connection.cjs:41](<../../../../electron/domains/connection/model/Connection.cjs#L41>) · MethodDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Returns a new value with the same ID/endpoints; validation occurs before replacing any metadata.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-e0721758694ed71c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| metadata | any | compiler-inferred | required |
| direction | any | compiler-inferred | optional, default present |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.constructor](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-c67e332acc024c04>) — [electron/domains/connection/model/Connection.cjs:42](<../../../../electron/domains/connection/model/Connection.cjs#L42>)
- [Connection.getSnapshot](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-bce81fd6fd579b73>) — [electron/domains/connection/model/Connection.cjs:42](<../../../../electron/domains/connection/model/Connection.cjs#L42>)

**Called by (statically resolved):**

- [&lt;anonymous@94:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-41fa65c9c29d82f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:106](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L106>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:106](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L106>) — static-call-site; coverage not established.

<a id="s-1ec1180ee79a29ad"></a>

## Connection.toRecord

[electron/domains/connection/model/Connection.cjs:45](<../../../../electron/domains/connection/model/Connection.cjs#L45>) · MethodDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Produces the canonical flat semantic record used by IPC and persistence.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-e0721758694ed71c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-cc7da6aab55975ad>) — [electron/domains/worldview/services/WorldViewService.cjs:106](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L106>)
- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-05ca0fb58045c8fe>) — [electron/domains/worldview/services/WorldViewService.cjs:124](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L124>)
- [&lt;anonymous@94:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-41fa65c9c29d82f3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:105](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L105>)

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:47](<../../../../electron/domains/connection/model/Connection.cjs#L47>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:105](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L105>) — static-call-site; coverage not established.
