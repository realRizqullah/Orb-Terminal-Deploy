# electron/shared/domain-invariants.cjs: symbols

[Atlas](<atlas-index.md>) / [Shared deterministic infrastructure](<atlas-module-shared.md>) / [electron/shared/domain-invariants.cjs:1](<../../../../electron/shared/domain-invariants.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/shared/domain-invariants.cjs](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-71f33a9f84797f74>) (Module)
- [WorldViewError](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-d9f0a840df753f26>) (ClassDeclaration)
- [WorldViewError.constructor](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-e2992c09f62739cf>) (Constructor)
- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) (FunctionDeclaration)

<a id="s-71f33a9f84797f74"></a>

## electron/shared/domain-invariants.cjs

[electron/shared/domain-invariants.cjs:1](<../../../../electron/shared/domain-invariants.cjs#L1>) · Module · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d9f0a840df753f26"></a>

## WorldViewError

[electron/shared/domain-invariants.cjs:2](<../../../../electron/shared/domain-invariants.cjs#L2>) · ClassDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Identifies domain validation/conflict failures without exposing source contents or granting authority.

Purpose evidence: jsdoc.

Exported as: WorldViewError ([electron/shared/domain-invariants.cjs:1](<../../../../electron/shared/domain-invariants.cjs#L1>)), WorldViewError ([electron/domains/worldview/contracts/worldview-errors.cjs:1](<../../../../electron/domains/worldview/contracts/worldview-errors.cjs#L1>)).

Lexical owner: [electron/shared/domain-invariants.cjs](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-71f33a9f84797f74>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e2992c09f62739cf"></a>

## WorldViewError.constructor

[electron/shared/domain-invariants.cjs:4](<../../../../electron/shared/domain-invariants.cjs#L4>) · Constructor · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Accepts a stable classification and a safe, actionable message; performs no I/O.

Purpose evidence: jsdoc.

Lexical owner: [WorldViewError](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-d9f0a840df753f26>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| code | any | compiler-inferred | required |
| message | any | compiler-inferred | required |

Returns: WorldViewError (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [requireInvariant](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-fddc1d4a0204a930>) — [electron/shared/domain-invariants.cjs:13](<../../../../electron/shared/domain-invariants.cjs#L13>)

Unresolved / external call sites: 1.

- super — external-or-dynamic-dispatch; [electron/shared/domain-invariants.cjs:5](<../../../../electron/shared/domain-invariants.cjs#L5>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-fddc1d4a0204a930"></a>

## requireInvariant

[electron/shared/domain-invariants.cjs:12](<../../../../electron/shared/domain-invariants.cjs#L12>) · FunctionDeclaration · production · [Shared deterministic infrastructure](<atlas-module-shared.md>)

Rejects a failed invariant with a structured domain error; no state is modified.

Purpose evidence: jsdoc.

Exported as: requireInvariant ([electron/shared/domain-invariants.cjs:1](<../../../../electron/shared/domain-invariants.cjs#L1>)), requireInvariant ([electron/domains/worldview/contracts/worldview-errors.cjs:1](<../../../../electron/domains/worldview/contracts/worldview-errors.cjs#L1>)).

Lexical owner: [electron/shared/domain-invariants.cjs](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-71f33a9f84797f74>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| condition | any | compiler-inferred | required |
| code | any | compiler-inferred | required |
| message | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [WorldViewError.constructor](<atlas-symbol-file-electron--shared--domain-invariants.cjs.md#s-e2992c09f62739cf>) — [electron/shared/domain-invariants.cjs:13](<../../../../electron/shared/domain-invariants.cjs#L13>)

**Called by (statically resolved):**

- [Connection.constructor](<atlas-symbol-file-electron--domains--connection--model--Connection.cjs.md#s-c67e332acc024c04>) — [electron/domains/connection/model/Connection.cjs:13](<../../../../electron/domains/connection/model/Connection.cjs#L13>)
- [directConnections](<atlas-symbol-file-electron--domains--connection--queries--connection-queries.cjs.md#s-1252758896e0c5f5>) — [electron/domains/connection/queries/connection-queries.cjs:7](<../../../../electron/domains/connection/queries/connection-queries.cjs#L7>)
- [Connection.constructor](<atlas-symbol-file-electron--domains--worldview--model--Connection.cjs.md#s-d6c1ec5a51d80cca>) — [electron/domains/worldview/model/Connection.cjs:13](<../../../../electron/domains/worldview/model/Connection.cjs#L13>)
- [WorldView.addEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-0cd5cfb0b1a25a46>) — [electron/domains/worldview/model/WorldView.cjs:24](<../../../../electron/domains/worldview/model/WorldView.cjs#L24>)
- [WorldView.moveEntity](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-83e62edbac47a530>) — [electron/domains/worldview/model/WorldView.cjs:33](<../../../../electron/domains/worldview/model/WorldView.cjs#L33>)
- [WorldView.connect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-b9d4b5be93e28587>) — [electron/domains/worldview/model/WorldView.cjs:52](<../../../../electron/domains/worldview/model/WorldView.cjs#L52>)
- [WorldView.connect](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-b9d4b5be93e28587>) — [electron/domains/worldview/model/WorldView.cjs:57](<../../../../electron/domains/worldview/model/WorldView.cjs#L57>)
- [WorldView.updateConnection](<atlas-symbol-file-electron--domains--worldview--model--WorldView.cjs.md#s-03ecb17a95699c7f>) — [electron/domains/worldview/model/WorldView.cjs:73](<../../../../electron/domains/worldview/model/WorldView.cjs#L73>)
- [WorldViewService.permit](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-7eb083003411ca77>) — [electron/domains/worldview/services/WorldViewService.cjs:26](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L26>)
- [WorldViewService.listDirectConnections](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-15c8bfe28e94300e>) — [electron/domains/worldview/services/WorldViewService.cjs:146](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L146>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
