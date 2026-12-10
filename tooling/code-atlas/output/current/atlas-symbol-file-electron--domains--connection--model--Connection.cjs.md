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
- [&lt;anonymous@96:82&gt;.&lt;anonymous@116:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-a30c5a093ca1b08e>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:117](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L117>)
- [&lt;anonymous@96:82&gt;.&lt;anonymous@123:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-454cbd1fd6859b61>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:124](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L124>)
- [&lt;anonymous@96:82&gt;.&lt;anonymous@136:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-d5aaea86ff4b3cc1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:137](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L137>)

Unresolved / external call sites: 1.

- connectionSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:12](<../../../../electron/domains/connection/model/Connection.cjs#L12>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:117](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L117>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:124](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L124>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:137](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L137>) — static-call-site; coverage not established.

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
- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-0c46bafd5c869252>) — [electron/domains/worldview/services/WorldViewService.cjs:101](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L101>)
- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-e229cc287f0fb8bf>) — [electron/domains/worldview/services/WorldViewService.cjs:112](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L112>)
- [&lt;anonymous@96:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5aea9e9d8e3829c1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:99](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L99>)
- [&lt;anonymous@96:82&gt;.&lt;anonymous@129:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-f023f5d7bfd6fb5f>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:130](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L130>)
- [&lt;anonymous@96:82&gt;.&lt;anonymous@132:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-cb26a04432327a0b>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:133](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L133>)
- [&lt;anonymous@148:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-40695f0375d5933c>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:150](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L150>)
- [&lt;anonymous@148:105&gt;.&lt;anonymous@151:17&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-7341fd88448aff1d>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:151](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L151>)
- [&lt;anonymous@148:105&gt;.&lt;anonymous@153:5&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-8cd41880fd9c859f>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:153](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L153>)
- [&lt;anonymous@148:105&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-40695f0375d5933c>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:156](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L156>)
- [&lt;anonymous@181:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-257c4bb4fbc54b63>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:183](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L183>)
- [&lt;anonymous@181:85&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-257c4bb4fbc54b63>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:184](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L184>)
- [&lt;anonymous@368:89&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-dcb970d1187a60b3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:370](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L370>)
- [&lt;anonymous@368:89&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-dcb970d1187a60b3>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:371](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L371>)

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:21](<../../../../electron/domains/connection/model/Connection.cjs#L21>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:99](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L99>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:130](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L130>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:133](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L133>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:150](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L150>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:151](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L151>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:153](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L153>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:156](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L156>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:183](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L183>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:184](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L184>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:370](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L370>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:371](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L371>) — static-call-site; coverage not established.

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
- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-0c46bafd5c869252>) — [electron/domains/worldview/services/WorldViewService.cjs:102](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L102>)
- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-e229cc287f0fb8bf>) — [electron/domains/worldview/services/WorldViewService.cjs:113](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L113>)
- [&lt;anonymous@96:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5aea9e9d8e3829c1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:100](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L100>)
- [&lt;anonymous@96:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5aea9e9d8e3829c1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:112](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L112>)
- [&lt;anonymous@96:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5aea9e9d8e3829c1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:113](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L113>)
- [&lt;anonymous@96:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5aea9e9d8e3829c1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:114](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L114>)

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:38](<../../../../electron/domains/connection/model/Connection.cjs#L38>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:100](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L100>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:112](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L112>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:113](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L113>) — static-call-site; coverage not established.
- [electron/domains/worldview/tests/worldview-domain.test.cjs:114](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L114>) — static-call-site; coverage not established.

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

- [&lt;anonymous@96:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5aea9e9d8e3829c1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:108](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L108>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:108](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L108>) — static-call-site; coverage not established.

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

- [WorldViewService.createConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-0c46bafd5c869252>) — [electron/domains/worldview/services/WorldViewService.cjs:108](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L108>)
- [WorldViewService.updateConnection](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-e229cc287f0fb8bf>) — [electron/domains/worldview/services/WorldViewService.cjs:126](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L126>)
- [&lt;anonymous@96:82&gt;](<atlas-symbol-file-electron--domains--worldview--tests--worldview-domain.test.cjs.md#s-5aea9e9d8e3829c1>) — [electron/domains/worldview/tests/worldview-domain.test.cjs:107](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L107>)

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/model/Connection.cjs:47](<../../../../electron/domains/connection/model/Connection.cjs#L47>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:107](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L107>) — static-call-site; coverage not established.
