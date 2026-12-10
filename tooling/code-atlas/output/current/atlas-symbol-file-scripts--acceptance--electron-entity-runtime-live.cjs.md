# scripts/acceptance/electron-entity-runtime-live.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/acceptance/electron-entity-runtime-live.cjs:1](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/acceptance/electron-entity-runtime-live.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-4dd7fe3c00f662b8>) (Module)
- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-3663b4aaa801fb5b>) (FunctionDeclaration)
- [main.authorize](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-27d9063da053ee3c>) (ArrowFunction)
- [&lt;anonymous@77:14&gt;](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-8c1816df8966a39f>) (ArrowFunction)

<a id="s-4dd7fe3c00f662b8"></a>

## scripts/acceptance/electron-entity-runtime-live.cjs

[scripts/acceptance/electron-entity-runtime-live.cjs:1](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-3663b4aaa801fb5b>) — [scripts/acceptance/electron-entity-runtime-live.cjs:77](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L77>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- require — module-loader; [scripts/acceptance/electron-entity-runtime-live.cjs:1](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L1>)
- require — module-loader; [scripts/acceptance/electron-entity-runtime-live.cjs:2](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L2>)
- require — module-loader; [scripts/acceptance/electron-entity-runtime-live.cjs:3](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L3>)
- require — module-loader; [scripts/acceptance/electron-entity-runtime-live.cjs:4](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L4>)
- require — module-loader; [scripts/acceptance/electron-entity-runtime-live.cjs:8](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L8>)
- require — module-loader; [scripts/acceptance/electron-entity-runtime-live.cjs:11](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L11>)
- require — module-loader; [scripts/acceptance/electron-entity-runtime-live.cjs:14](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L14>)
- main().catch — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:77](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L77>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3663b4aaa801fb5b"></a>

## main

[scripts/acceptance/electron-entity-runtime-live.cjs:17](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L17>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Offline acceptance for Backend Identity compilation and authorized source retrieval.

Purpose evidence: jsdoc.

Lexical owner: [scripts/acceptance/electron-entity-runtime-live.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-4dd7fe3c00f662b8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [saveKnowledgeIndex](<atlas-symbol-file-electron--domains--entity--knowledge--knowledge-store.cjs.md#s-f4860bd4ffb7b4c8>) — [scripts/acceptance/electron-entity-runtime-live.cjs:36](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L36>)
- [createIdentityRuntime](<atlas-symbol-file-electron--engines--backend-identity--identity-runtime.cjs.md#s-f3672ac091501d51>) — [scripts/acceptance/electron-entity-runtime-live.cjs:43](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L43>)

**Called by (statically resolved):**

- [scripts/acceptance/electron-entity-runtime-live.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-4dd7fe3c00f662b8>) — [scripts/acceptance/electron-entity-runtime-live.cjs:77](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L77>)

Unresolved / external call sites: 23.

- fs.mkdtemp — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:18](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L18>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:19](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L19>)
- os.tmpdir — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:19](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L19>)
- fs.writeFile — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:22](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L22>)
- path.join — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:23](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L23>)
- entitySaveWorldViewRecord — signature-only-candidate; [scripts/acceptance/electron-entity-runtime-live.cjs:26](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L26>)
- assignWorldViewFiles — signature-only-candidate; [scripts/acceptance/electron-entity-runtime-live.cjs:35](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L35>)
- runtime.generate — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:54](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L54>)
- 15 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [scripts/acceptance/electron-entity-runtime-live.cjs:77](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L77>) — static-call-site; coverage not established.

<a id="s-27d9063da053ee3c"></a>

## main.authorize

[scripts/acceptance/electron-entity-runtime-live.cjs:44](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L44>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-3663b4aaa801fb5b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { entityId, permission } | { entityId: any; permission: any; } | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91; "entity:read", "knowledge:read", "identity:compile", "capability:execute", &#93;.includes — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:46](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L46>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8c1816df8966a39f"></a>

## &lt;anonymous@77:14&gt;

[scripts/acceptance/electron-entity-runtime-live.cjs:77](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L77>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/acceptance/electron-entity-runtime-live.cjs](<atlas-symbol-file-scripts--acceptance--electron-entity-runtime-live.cjs.md#s-4dd7fe3c00f662b8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/acceptance/electron-entity-runtime-live.cjs:78](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L78>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
