# scripts/operator/enable-entity-agent-read-access.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/operator/enable-entity-agent-read-access.cjs:1](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/operator/enable-entity-agent-read-access.cjs](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-d186042fe78f3d48>) (Module)
- [main](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-cafdc6c62f6cd0a8>) (FunctionDeclaration)
- [main.getVault](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-2477313cacfe8b96>) (ArrowFunction)
- [main.&lt;anonymous@29:53&gt;](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-7592b9fd74dd4175>) (ArrowFunction)
- [&lt;anonymous@80:16&gt;](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-228bcab706db904a>) (ArrowFunction)

<a id="s-d186042fe78f3d48"></a>

## scripts/operator/enable-entity-agent-read-access.cjs

[scripts/operator/enable-entity-agent-read-access.cjs:1](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-cafdc6c62f6cd0a8>) — [scripts/operator/enable-entity-agent-read-access.cjs:80](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L80>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [scripts/operator/enable-entity-agent-read-access.cjs:1](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L1>)
- require — module-loader; [scripts/operator/enable-entity-agent-read-access.cjs:2](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L2>)
- require — module-loader; [scripts/operator/enable-entity-agent-read-access.cjs:3](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L3>)
- require — module-loader; [scripts/operator/enable-entity-agent-read-access.cjs:6](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L6>)
- require — module-loader; [scripts/operator/enable-entity-agent-read-access.cjs:9](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L9>)
- main().catch — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:80](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L80>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-cafdc6c62f6cd0a8"></a>

## main

[scripts/operator/enable-entity-agent-read-access.cjs:12](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L12>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Applies the user's standing-read authorization to existing assigned definitions. Backs up definitions beside the original file and preserves unapplied draft changes; does not change source documents, indexes, credentials or unsupported operations.

Purpose evidence: jsdoc.

Exported as: main ([scripts/operator/enable-entity-agent-read-access.cjs:1](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L1>)).

Lexical owner: [scripts/operator/enable-entity-agent-read-access.cjs](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-d186042fe78f3d48>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [AgentStore.constructor](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-9b6fe2fdf076ccf2>) — [scripts/operator/enable-entity-agent-read-access.cjs:25](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L25>)
- [EntityAgentService.constructor](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-8347cde0602dc063>) — [scripts/operator/enable-entity-agent-read-access.cjs:26](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L26>)
- [EntityAgentService.list](<atlas-symbol-file-electron--ai--agents--entity-agents.cjs.md#s-b594f965a3f2eab8>) — [scripts/operator/enable-entity-agent-read-access.cjs:29](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L29>)
- [AgentStore.get](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-9f24f92c5a8d5751>) — [scripts/operator/enable-entity-agent-read-access.cjs:34](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L34>)
- [AgentStore.saveConstruction](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0258750fe452f133>) — [scripts/operator/enable-entity-agent-read-access.cjs:52](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L52>)
- [AgentStore.saveConstruction](<atlas-symbol-file-electron--ai--agents--agent-store.cjs.md#s-0258750fe452f133>) — [scripts/operator/enable-entity-agent-read-access.cjs:59](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L59>)

**Called by (statically resolved):**

- [scripts/operator/enable-entity-agent-read-access.cjs](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-d186042fe78f3d48>) — [scripts/operator/enable-entity-agent-read-access.cjs:80](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L80>)

Unresolved / external call sites: 22.

- process.argv.slice — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:13](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L13>)
- path.isAbsolute — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:17](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L17>)
- path.isAbsolute — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:18](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L18>)
- Error — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:20](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L20>)
- fs.realpath — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:23](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L23>)
- fs.realpath — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:24](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L24>)
- Set — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:28](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L28>)
- (await service.list({ vaultPath: root })).map — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:29](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L29>)
- 14 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2477313cacfe8b96"></a>

## main.getVault

[scripts/operator/enable-entity-agent-read-access.cjs:26](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L26>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-cafdc6c62f6cd0a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7592b9fd74dd4175"></a>

## main.&lt;anonymous@29:53&gt;

[scripts/operator/enable-entity-agent-read-access.cjs:29](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L29>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-cafdc6c62f6cd0a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-228bcab706db904a"></a>

## &lt;anonymous@80:16&gt;

[scripts/operator/enable-entity-agent-read-access.cjs:80](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L80>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/operator/enable-entity-agent-read-access.cjs](<atlas-symbol-file-scripts--operator--enable-entity-agent-read-access.cjs.md#s-d186042fe78f3d48>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/operator/enable-entity-agent-read-access.cjs:81](<../../../../scripts/operator/enable-entity-agent-read-access.cjs#L81>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
