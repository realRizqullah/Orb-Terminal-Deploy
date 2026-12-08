# electron/ai/provider-registry.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/provider-registry.cjs:1](<../../../../electron/ai/provider-registry.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/provider-registry.cjs](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-2fcb94ed360f8767>) (Module)
- [ProviderRegistry](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-04ae7733c329d3f4>) (ClassDeclaration)
- [ProviderRegistry.constructor](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-0c6dac7385064eb5>) (Constructor)
- [ProviderRegistry.get](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-aa0c9952767d6afb>) (MethodDeclaration)
- [ProviderRegistry.entries](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-dada83c12861f4df>) (MethodDeclaration)

<a id="s-2fcb94ed360f8767"></a>

## electron/ai/provider-registry.cjs

[electron/ai/provider-registry.cjs:1](<../../../../electron/ai/provider-registry.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [electron/ai/provider-registry.cjs:1](<../../../../electron/ai/provider-registry.cjs#L1>)

**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:9](<../../../../electron/ai/backend-reset.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:9](<../../../../electron/ai/context-limits.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-04ae7733c329d3f4"></a>

## ProviderRegistry

[electron/ai/provider-registry.cjs:3](<../../../../electron/ai/provider-registry.cjs#L3>) · ClassDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: ProviderRegistry ([electron/ai/provider-registry.cjs:1](<../../../../electron/ai/provider-registry.cjs#L1>)).

Lexical owner: [electron/ai/provider-registry.cjs](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-2fcb94ed360f8767>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:9](<../../../../electron/ai/backend-reset.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:9](<../../../../electron/ai/context-limits.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-0c6dac7385064eb5"></a>

## ProviderRegistry.constructor

[electron/ai/provider-registry.cjs:4](<../../../../electron/ai/provider-registry.cjs#L4>) · Constructor · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ProviderRegistry](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-04ae7733c329d3f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| providers | any | compiler-inferred | required |

Returns: ProviderRegistry (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@153:79&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-cc9457bf0d9db2bc>) — [electron/ai/backend-reset.test.cjs:155](<../../../../electron/ai/backend-reset.test.cjs#L155>)
- [&lt;anonymous@22:77&gt;](<atlas-symbol-file-electron--ai--context-limits.test.cjs.md#s-e7c5cbcc1791f23f>) — [electron/ai/context-limits.test.cjs:28](<../../../../electron/ai/context-limits.test.cjs#L28>)
- [ModelRegistry.constructor](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-776a77db3083bdfd>) — [electron/ai/model-registry.cjs:37](<../../../../electron/ai/model-registry.cjs#L37>)
- [&lt;anonymous@152:22&gt;](<atlas-symbol-file-electron--main.cjs.md#s-abe71340e8018e66>) — [electron/main.cjs:193](<../../../../electron/main.cjs#L193>)

Unresolved / external call sites: 2.

- Map — external-or-dynamic-dispatch; [electron/ai/provider-registry.cjs:5](<../../../../electron/ai/provider-registry.cjs#L5>)
- Object.entries — external-or-dynamic-dispatch; [electron/ai/provider-registry.cjs:5](<../../../../electron/ai/provider-registry.cjs#L5>)

**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:155](<../../../../electron/ai/backend-reset.test.cjs#L155>) — static-call-site; coverage not established.
- [electron/ai/context-limits.test.cjs:28](<../../../../electron/ai/context-limits.test.cjs#L28>) — static-call-site; coverage not established.
- [electron/ai/backend-reset.test.cjs:9](<../../../../electron/ai/backend-reset.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:9](<../../../../electron/ai/context-limits.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-aa0c9952767d6afb"></a>

## ProviderRegistry.get

[electron/ai/provider-registry.cjs:7](<../../../../electron/ai/provider-registry.cjs#L7>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ProviderRegistry](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-04ae7733c329d3f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/provider-registry.cjs:10](<../../../../electron/ai/provider-registry.cjs#L10>)

**Called by (statically resolved):**

- [ModelRegistry.providerFor](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-15f5b7d6aec73db6>) — [electron/ai/model-registry.cjs:134](<../../../../electron/ai/model-registry.cjs#L134>)

Unresolved / external call sites: 1.

- this.providers.get — external-or-dynamic-dispatch; [electron/ai/provider-registry.cjs:8](<../../../../electron/ai/provider-registry.cjs#L8>)

**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:9](<../../../../electron/ai/backend-reset.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:9](<../../../../electron/ai/context-limits.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-dada83c12861f4df"></a>

## ProviderRegistry.entries

[electron/ai/provider-registry.cjs:16](<../../../../electron/ai/provider-registry.cjs#L16>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [ProviderRegistry](<atlas-symbol-file-electron--ai--provider-registry.cjs.md#s-04ae7733c329d3f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: {} (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [ModelRegistry.read](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-d98b4cc3aafbf180>) — [electron/ai/model-registry.cjs:44](<../../../../electron/ai/model-registry.cjs#L44>)
- [ModelRegistry.state](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-a10ce2395e5d46a8>) — [electron/ai/model-registry.cjs:55](<../../../../electron/ai/model-registry.cjs#L55>)

Unresolved / external call sites: 1.

- this.providers.entries — external-or-dynamic-dispatch; [electron/ai/provider-registry.cjs:17](<../../../../electron/ai/provider-registry.cjs#L17>)

**Related tests / acceptance harnesses:**

- [electron/ai/backend-reset.test.cjs:9](<../../../../electron/ai/backend-reset.test.cjs#L9>) — file-import-only; coverage not established.
- [electron/ai/context-limits.test.cjs:9](<../../../../electron/ai/context-limits.test.cjs#L9>) — file-import-only; coverage not established.
