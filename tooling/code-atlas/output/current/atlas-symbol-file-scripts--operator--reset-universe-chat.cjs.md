# scripts/operator/reset-universe-chat.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/operator/reset-universe-chat.cjs:1](<../../../../scripts/operator/reset-universe-chat.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/operator/reset-universe-chat.cjs](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-e604c831a967d94b>) (Module)
- [main](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-24e907d1d47631f9>) (FunctionDeclaration)
- [&lt;anonymous@18:14&gt;](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-9e3aa44f3023c95c>) (ArrowFunction)

<a id="s-e604c831a967d94b"></a>

## scripts/operator/reset-universe-chat.cjs

[scripts/operator/reset-universe-chat.cjs:1](<../../../../scripts/operator/reset-universe-chat.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-24e907d1d47631f9>) — [scripts/operator/reset-universe-chat.cjs:18](<../../../../scripts/operator/reset-universe-chat.cjs#L18>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- require — module-loader; [scripts/operator/reset-universe-chat.cjs:1](<../../../../scripts/operator/reset-universe-chat.cjs#L1>)
- require — module-loader; [scripts/operator/reset-universe-chat.cjs:2](<../../../../scripts/operator/reset-universe-chat.cjs#L2>)
- main().catch — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:18](<../../../../scripts/operator/reset-universe-chat.cjs#L18>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-24e907d1d47631f9"></a>

## main

[scripts/operator/reset-universe-chat.cjs:5](<../../../../scripts/operator/reset-universe-chat.cjs#L5>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Requires explicit existing profile/Universe paths. Defaults to a content-free preview; --apply clears history and non-NVIDIA configuration.

Purpose evidence: jsdoc.

Lexical owner: [scripts/operator/reset-universe-chat.cjs](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-e604c831a967d94b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [scripts/operator/reset-universe-chat.cjs:11](<../../../../scripts/operator/reset-universe-chat.cjs#L11>)

**Called by (statically resolved):**

- [scripts/operator/reset-universe-chat.cjs](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-e604c831a967d94b>) — [scripts/operator/reset-universe-chat.cjs:18](<../../../../scripts/operator/reset-universe-chat.cjs#L18>)

Unresolved / external call sites: 6.

- process.argv.slice — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:6](<../../../../scripts/operator/reset-universe-chat.cjs#L6>)
- Error — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:8](<../../../../scripts/operator/reset-universe-chat.cjs#L8>)
- path.resolve — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:12](<../../../../scripts/operator/reset-universe-chat.cjs#L12>)
- path.resolve — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:13](<../../../../scripts/operator/reset-universe-chat.cjs#L13>)
- process.stdout.write — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:16](<../../../../scripts/operator/reset-universe-chat.cjs#L16>)
- JSON.stringify — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:16](<../../../../scripts/operator/reset-universe-chat.cjs#L16>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-9e3aa44f3023c95c"></a>

## &lt;anonymous@18:14&gt;

[scripts/operator/reset-universe-chat.cjs:18](<../../../../scripts/operator/reset-universe-chat.cjs#L18>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/operator/reset-universe-chat.cjs](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-e604c831a967d94b>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/operator/reset-universe-chat.cjs:19](<../../../../scripts/operator/reset-universe-chat.cjs#L19>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
