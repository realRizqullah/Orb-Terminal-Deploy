# electron/domains/worldview/model/Connection.cjs: symbols

[Atlas](<atlas-index.md>) / [WorldView domain aggregate](<atlas-module-worldview-domain.md>) / [electron/domains/worldview/model/Connection.cjs:1](<../../../../electron/domains/worldview/model/Connection.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/model/Connection.cjs](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-e137ecb2ea0acd8a>) (Module)
- [Connection](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-6d87363d28890a6c>) (ClassDeclaration)
- [Connection.constructor](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-d6c1ec5a51d80cca>) (Constructor)
- [Connection.fromRecord](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-8e5b9746944b56b7>) (MethodDeclaration)
- [Connection.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-dd337b87b81c5953>) (MethodDeclaration)
- [Connection.withMetadata](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-0ffb60c778ee835c>) (MethodDeclaration)
- [Connection.toRecord](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-8ab560a684d6b70d>) (MethodDeclaration)

<a id="s-e137ecb2ea0acd8a"></a>

## electron/domains/worldview/model/Connection.cjs

[electron/domains/worldview/model/Connection.cjs:1](<../../../../electron/domains/worldview/model/Connection.cjs#L1>) · Module · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- require — module-loader; [electron/domains/worldview/model/Connection.cjs:4](<../../../../electron/domains/worldview/model/Connection.cjs#L4>)
- require — module-loader; [electron/domains/worldview/model/Connection.cjs:5](<../../../../electron/domains/worldview/model/Connection.cjs#L5>)
- require — module-loader; [electron/domains/worldview/model/Connection.cjs:60](<../../../../electron/domains/worldview/model/Connection.cjs#L60>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6d87363d28890a6c"></a>

## Connection

[electron/domains/worldview/model/Connection.cjs:8](<../../../../electron/domains/worldview/model/Connection.cjs#L8>) · ClassDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Immutable relationship value: owns endpoints and descriptive metadata, never Entity knowledge or access grants.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/worldview/model/Connection.cjs](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-e137ecb2ea0acd8a>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d6c1ec5a51d80cca"></a>

## Connection.constructor

[electron/domains/worldview/model/Connection.cjs:11](<../../../../electron/domains/worldview/model/Connection.cjs#L11>) · Constructor · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Validates explicit Output-to-Input roles and distinct endpoints; copies caller state without I/O.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| snapshot | any | compiler-inferred | required |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/worldview/model/Connection.cjs:13](<../../../../electron/domains/worldview/model/Connection.cjs#L13>)

**Called by (statically resolved):**

- [Connection.fromRecord](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-8e5b9746944b56b7>) — [electron/domains/worldview/model/Connection.cjs:22](<../../../../electron/domains/worldview/model/Connection.cjs#L22>)
- [Connection.withMetadata](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-0ffb60c778ee835c>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../electron/domains/worldview/model/Connection.cjs#L42>)

Unresolved / external call sites: 1.

- connectionSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:12](<../../../../electron/domains/worldview/model/Connection.cjs#L12>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8e5b9746944b56b7"></a>

## Connection.fromRecord

[electron/domains/worldview/model/Connection.cjs:20](<../../../../electron/domains/worldview/model/Connection.cjs#L20>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Converts the flat semantic storage/IPC record into logical endpoints.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| record | any | compiler-inferred | required |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.constructor](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-d6c1ec5a51d80cca>) — [electron/domains/worldview/model/Connection.cjs:22](<../../../../electron/domains/worldview/model/Connection.cjs#L22>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:21](<../../../../electron/domains/worldview/model/Connection.cjs#L21>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-dd337b87b81c5953"></a>

## Connection.getSnapshot

[electron/domains/worldview/model/Connection.cjs:37](<../../../../electron/domains/worldview/model/Connection.cjs#L37>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Returns an independent serializable value; caller edits cannot mutate the connection.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [Connection.withMetadata](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-0ffb60c778ee835c>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../electron/domains/worldview/model/Connection.cjs#L42>)

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:38](<../../../../electron/domains/worldview/model/Connection.cjs#L38>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0ffb60c778ee835c"></a>

## Connection.withMetadata

[electron/domains/worldview/model/Connection.cjs:41](<../../../../electron/domains/worldview/model/Connection.cjs#L41>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Returns a new value with the same ID/endpoints; validation occurs before replacing any metadata.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| metadata | any | compiler-inferred | required |
| direction | any | compiler-inferred | optional, default present |

Returns: Connection (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [Connection.constructor](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-d6c1ec5a51d80cca>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../electron/domains/worldview/model/Connection.cjs#L42>)
- [Connection.getSnapshot](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-dd337b87b81c5953>) — [electron/domains/worldview/model/Connection.cjs:42](<../../../../electron/domains/worldview/model/Connection.cjs#L42>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8ab560a684d6b70d"></a>

## Connection.toRecord

[electron/domains/worldview/model/Connection.cjs:45](<../../../../electron/domains/worldview/model/Connection.cjs#L45>) · MethodDeclaration · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Produces the canonical flat semantic record used by IPC and persistence.

Purpose evidence: jsdoc.

Lexical owner: [Connection](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-6d87363d28890a6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/worldview/model/Connection.cjs:47](<../../../../electron/domains/worldview/model/Connection.cjs#L47>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
