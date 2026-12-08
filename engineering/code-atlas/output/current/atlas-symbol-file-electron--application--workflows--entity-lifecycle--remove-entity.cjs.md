# electron/application/workflows/entity-lifecycle/remove-entity.cjs: symbols

[Atlas](<atlas-index.md>) / [Application workflows](<atlas-module-application.md>) / [electron/application/workflows/entity-lifecycle/remove-entity.cjs:1](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/application/workflows/entity-lifecycle/remove-entity.cjs](<atlas-symbol-file-electron--application--workflows--entity-lifecycle--remove-entity.cjs.md#s-7518364e7b668092>) (Module)
- [removeEntityWorkflow](<atlas-symbol-file-electron--application--workflows--entity-lifecycle--remove-entity.cjs.md#s-b4a934783381b943>) (FunctionDeclaration)

<a id="s-7518364e7b668092"></a>

## electron/application/workflows/entity-lifecycle/remove-entity.cjs

[electron/application/workflows/entity-lifecycle/remove-entity.cjs:1](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L1>) · Module · production · [Application workflows](<atlas-module-application.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b4a934783381b943"></a>

## removeEntityWorkflow

[electron/application/workflows/entity-lifecycle/remove-entity.cjs:2](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L2>) · FunctionDeclaration · production · [Application workflows](<atlas-module-application.md>)

Coordinates safe Entity removal across relationship, Knowledge and Entity persistence ports.

Purpose evidence: jsdoc.

Exported as: removeEntityWorkflow ([electron/application/workflows/entity-lifecycle/remove-entity.cjs:1](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L1>)).

Lexical owner: [electron/application/workflows/entity-lifecycle/remove-entity.cjs](<atlas-symbol-file-electron--application--workflows--entity-lifecycle--remove-entity.cjs.md#s-7518364e7b668092>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entityId | any | compiler-inferred | required |
| {     validateEntity,     findConnections,     deleteConnection,     deleteKnowledge,     deleteEntityRecord,   } | { validateEntity: any; findConnections: any; deleteConnection: any; deleteKnowledge: any; deleteEntityRecord: any; } | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldViewService.entityDelete](<atlas-symbol-file-electron--domains--worldview--services--WorldViewService.cjs.md#s-c527967f163ed11f>) — [electron/domains/worldview/services/WorldViewService.cjs:86](<../../../../electron/domains/worldview/services/WorldViewService.cjs#L86>)

Unresolved / external call sites: 8.

- validateEntity — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:12](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L12>)
- findConnections — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:13](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L13>)
- deleteConnection — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:18](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L18>)
- Error — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:23](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L23>)
- deleteKnowledge — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:30](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L30>)
- Error — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:34](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L34>)
- deleteEntityRecord — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:40](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L40>)
- Error — external-or-dynamic-dispatch; [electron/application/workflows/entity-lifecycle/remove-entity.cjs:44](<../../../../electron/application/workflows/entity-lifecycle/remove-entity.cjs#L44>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
