# electron/domains/worldview/contracts/worldview-schema.cjs: symbols

[Atlas](<atlas-index.md>) / [WorldView domain aggregate](<atlas-module-worldview-domain.md>) / [electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/worldview/contracts/worldview-schema.cjs](<atlas-symbol-file-electron--domains--worldview--contracts--worldview-schema.cjs.md#s-08a2eb900a56dc7c>) (Module)
- [position](<atlas-symbol-file-electron--domains--worldview--contracts--worldview-schema.cjs.md#s-02cbdd6b0b89cce7>) (SchemaBinding)

<a id="s-08a2eb900a56dc7c"></a>

## electron/domains/worldview/contracts/worldview-schema.cjs

[electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>) · Module · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [electron/domains/worldview/contracts/worldview-schema.cjs:1](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L1>)
- require — module-loader; [electron/domains/worldview/contracts/worldview-schema.cjs:2](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L2>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-02cbdd6b0b89cce7"></a>

## position

[electron/domains/worldview/contracts/worldview-schema.cjs:4](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L4>) · SchemaBinding · production · [WorldView domain aggregate](<atlas-module-worldview-domain.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/worldview/contracts/worldview-schema.cjs](<atlas-symbol-file-electron--domains--worldview--contracts--worldview-schema.cjs.md#s-08a2eb900a56dc7c>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 10.

- z .object({ x: z.number().finite().min(-1e9).max(1e9), y: z.number().finite().min(-1e9).max(1e9), }) .strict — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:4](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L4>)
- z .object — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:4](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L4>)
- z.number().finite().min(-1e9).max — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:6](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L6>)
- z.number().finite().min — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:6](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L6>)
- z.number().finite — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:6](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L6>)
- z.number — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:6](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L6>)
- z.number().finite().min(-1e9).max — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:7](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L7>)
- z.number().finite().min — external-or-dynamic-dispatch; [electron/domains/worldview/contracts/worldview-schema.cjs:7](<../../../../electron/domains/worldview/contracts/worldview-schema.cjs#L7>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
