# electron/domains/connection/queries/connection-queries.cjs: symbols

[Atlas](<atlas-index.md>) / [Connection relationships](<atlas-module-connection.md>) / [electron/domains/connection/queries/connection-queries.cjs:1](<../../../../electron/domains/connection/queries/connection-queries.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/connection/queries/connection-queries.cjs](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-755688410cd7f4cc>) (Module)
- [directConnections](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-1252758896e0c5f5>) (FunctionDeclaration)
- [directConnections.&lt;anonymous@13:13&gt;](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-9edb076d16b67c89>) (ArrowFunction)
- [directConnections.&lt;anonymous@22:10&gt;](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-96f35bbd4c8a4f27>) (ArrowFunction)

<a id="s-755688410cd7f4cc"></a>

## electron/domains/connection/queries/connection-queries.cjs

[electron/domains/connection/queries/connection-queries.cjs:1](<../../../../electron/domains/connection/queries/connection-queries.cjs#L1>) · Module · production · [Connection relationships](<atlas-module-connection.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [electron/domains/connection/queries/connection-queries.cjs:1](<../../../../electron/domains/connection/queries/connection-queries.cjs#L1>)
- require — module-loader; [electron/domains/connection/queries/connection-queries.cjs:2](<../../../../electron/domains/connection/queries/connection-queries.cjs#L2>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1252758896e0c5f5"></a>

## directConnections

[electron/domains/connection/queries/connection-queries.cjs:5](<../../../../electron/domains/connection/queries/connection-queries.cjs#L5>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Filters one-hop relationship DTOs only. Undirected edges are visible in both directions; never traverses or reads neighbor knowledge.

Purpose evidence: jsdoc.

Exported as: directConnections ([electron/domains/connection/queries/connection-queries.cjs:1](<../../../../electron/domains/connection/queries/connection-queries.cjs#L1>)), directConnections ([electron/domains/worldview/queries/connection-queries.cjs:1](<../../../../electron/domains/worldview/queries/connection-queries.cjs#L1>)).

Lexical owner: [electron/domains/connection/queries/connection-queries.cjs](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-755688410cd7f4cc>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connections | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |
| direction | string | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/domains/connection/queries/connection-queries.cjs:7](<../../../../electron/domains/connection/queries/connection-queries.cjs#L7>)

**Called by (statically resolved):**

- [WorldView.getDirectConnections](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-cb9a93bed2cc1e07>) — [electron/domains/worldview/model/WorldView.cjs:85](<../../../../electron/domains/worldview/model/WorldView.cjs#L85>)

Unresolved / external call sites: 4.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/connection/queries/connection-queries.cjs:6](<../../../../electron/domains/connection/queries/connection-queries.cjs#L6>)
- &#91;"both", "input", "output"&#93;.includes — external-or-dynamic-dispatch; [electron/domains/connection/queries/connection-queries.cjs:8](<../../../../electron/domains/connection/queries/connection-queries.cjs#L8>)
- connections .filter((connection) =&gt; { const source = connection.source.entityId === entityId, target = connection.target.entityId === entityId; return direction === "both" &#124;&#124; conne — external-or-dynamic-dispatch; [electron/domains/connection/queries/connection-queries.cjs:12](<../../../../electron/domains/connection/queries/connection-queries.cjs#L12>)
- connections .filter — external-or-dynamic-dispatch; [electron/domains/connection/queries/connection-queries.cjs:12](<../../../../electron/domains/connection/queries/connection-queries.cjs#L12>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9edb076d16b67c89"></a>

## directConnections.&lt;anonymous@13:13&gt;

[electron/domains/connection/queries/connection-queries.cjs:13](<../../../../electron/domains/connection/queries/connection-queries.cjs#L13>) · ArrowFunction · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [directConnections](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-1252758896e0c5f5>).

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

<a id="s-96f35bbd4c8a4f27"></a>

## directConnections.&lt;anonymous@22:10&gt;

[electron/domains/connection/queries/connection-queries.cjs:22](<../../../../electron/domains/connection/queries/connection-queries.cjs#L22>) · ArrowFunction · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [directConnections](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-1252758896e0c5f5>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connection | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [electron/domains/connection/queries/connection-queries.cjs:22](<../../../../electron/domains/connection/queries/connection-queries.cjs#L22>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
