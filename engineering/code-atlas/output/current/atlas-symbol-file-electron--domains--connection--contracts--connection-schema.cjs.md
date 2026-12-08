# electron/domains/connection/contracts/connection-schema.cjs: symbols

[Atlas](<atlas-index.md>) / [Connection relationships](<atlas-module-connection.md>) / [electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>) (Module)
- [identifier](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-d0a919e5ca1c329b>) (SchemaBinding)
- [legacyAnchorId](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-2409e3eff815c976>) (SchemaBinding)
- [connectorFields](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-08bd9904d2abdd24>) (SchemaBinding)
- [connectorRecordSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-3bd94bdf763f843a>) (FunctionDeclaration)
- [connectorRecordSchema.&lt;anonymous@23:7&gt;](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-a870fe947e31ce6a>) (ArrowFunction)
- [connectorSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-05f4c152e1abcd4e>) (SchemaBinding)
- [legacyConnectorSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-e779206b98040372>) (VariableDeclaration)
- [connectionSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8cd930870f019417>) (SchemaBinding)

<a id="s-8b4cf174d9cf6424"></a>

## electron/domains/connection/contracts/connection-schema.cjs

[electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>) · Module · production · [Connection relationships](<atlas-module-connection.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d0a919e5ca1c329b"></a>

## identifier

[electron/domains/connection/contracts/connection-schema.cjs:3](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L3>) · SchemaBinding · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: identifier ([electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>)).

Lexical owner: [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- z.string().regex — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:3](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L3>)
- z.string — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:3](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L3>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2409e3eff815c976"></a>

## legacyAnchorId

[electron/domains/connection/contracts/connection-schema.cjs:4](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L4>) · SchemaBinding · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- z.enum — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:4](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L4>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-08bd9904d2abdd24"></a>

## connectorFields

[electron/domains/connection/contracts/connection-schema.cjs:5](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L5>) · SchemaBinding · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- z.string().trim().min(1).max — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:9](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L9>)
- z.string().trim().min — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:9](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L9>)
- z.string().trim — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:9](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L9>)
- z.string — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:9](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L9>)
- z.string().max — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:10](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L10>)
- z.string — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:10](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L10>)
- z.enum — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:11](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L11>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3bd94bdf763f843a"></a>

## connectorRecordSchema

[electron/domains/connection/contracts/connection-schema.cjs:14](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L14>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sourcePortId | any | compiler-inferred | required |
| targetPortId | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [connectorSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-05f4c152e1abcd4e>) — [electron/domains/connection/contracts/connection-schema.cjs:28](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L28>)
- [legacyConnectorSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-e779206b98040372>) — [electron/domains/connection/contracts/connection-schema.cjs:32](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L32>)

Unresolved / external call sites: 3.

- z .object({ ...connectorFields, sourcePortId, targetPortId, }) .strict() .refine — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:15](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L15>)
- z .object({ ...connectorFields, sourcePortId, targetPortId, }) .strict — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:15](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L15>)
- z .object — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:15](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L15>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a870fe947e31ce6a"></a>

## connectorRecordSchema.&lt;anonymous@23:7&gt;

[electron/domains/connection/contracts/connection-schema.cjs:23](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L23>) · ArrowFunction · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [connectorRecordSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-3bd94bdf763f843a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-05f4c152e1abcd4e"></a>

## connectorSchema

[electron/domains/connection/contracts/connection-schema.cjs:28](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L28>) · SchemaBinding · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: connectorSchema ([electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>)).

Lexical owner: [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

- [connectorRecordSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-3bd94bdf763f843a>) — [electron/domains/connection/contracts/connection-schema.cjs:28](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L28>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- z.literal — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:29](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L29>)
- z.literal — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:30](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L30>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e779206b98040372"></a>

## legacyConnectorSchema

[electron/domains/connection/contracts/connection-schema.cjs:32](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L32>) · VariableDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: legacyConnectorSchema ([electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>)).

Lexical owner: [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>).

**Calls (statically resolved):**

- [connectorRecordSchema](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-3bd94bdf763f843a>) — [electron/domains/connection/contracts/connection-schema.cjs:32](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L32>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8cd930870f019417"></a>

## connectionSchema

[electron/domains/connection/contracts/connection-schema.cjs:36](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L36>) · SchemaBinding · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: connectionSchema ([electron/domains/connection/contracts/connection-schema.cjs:1](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L1>)).

Lexical owner: [electron/domains/connection/contracts/connection-schema.cjs](<atlas-symbol-file-electron--domains--connection--contracts--connection-schema.cjs.md#s-8b4cf174d9cf6424>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 17.

- z .object({ id: identifier, source: z .object({ entityId: identifier, portId: z.literal("output"), }) .strict(), target: z .object({ entityId: identifier, portId: z.literal("input" — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:36](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L36>)
- z .object — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:36](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L36>)
- z .object({ entityId: identifier, portId: z.literal("output"), }) .strict — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:39](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L39>)
- z .object — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:39](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L39>)
- z.literal — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:42](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L42>)
- z .object({ entityId: identifier, portId: z.literal("input"), }) .strict — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:45](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L45>)
- z .object — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:45](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L45>)
- z.literal — external-or-dynamic-dispatch; [electron/domains/connection/contracts/connection-schema.cjs:48](<../../../../electron/domains/connection/contracts/connection-schema.cjs#L48>)
- 9 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
