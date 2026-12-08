# electron/ai/model-errors.test.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/model-errors.test.cjs:1](<../../../../electron/ai/model-errors.test.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/model-errors.test.cjs](<atlas-symbol-file-electron--ai--model-errors.test.cjs.md#s-2a6bc291546a88e8>) (Module)
- [&lt;anonymous@8:71&gt;](<atlas-symbol-file-electron--ai--model-errors.test.cjs.md#s-4cc4c0e0ca6c5e4c>) (ArrowFunction)

<a id="s-2a6bc291546a88e8"></a>

## electron/ai/model-errors.test.cjs

[electron/ai/model-errors.test.cjs:1](<../../../../electron/ai/model-errors.test.cjs#L1>) · Module · test · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [electron/ai/model-errors.test.cjs:1](<../../../../electron/ai/model-errors.test.cjs#L1>)
- require — module-loader; [electron/ai/model-errors.test.cjs:2](<../../../../electron/ai/model-errors.test.cjs#L2>)
- require — module-loader; [electron/ai/model-errors.test.cjs:6](<../../../../electron/ai/model-errors.test.cjs#L6>)
- test — external-or-dynamic-dispatch; [electron/ai/model-errors.test.cjs:8](<../../../../electron/ai/model-errors.test.cjs#L8>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4cc4c0e0ca6c5e4c"></a>

## &lt;anonymous@8:71&gt;

[electron/ai/model-errors.test.cjs:8](<../../../../electron/ai/model-errors.test.cjs#L8>) · ArrowFunction · test · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/model-errors.test.cjs](<atlas-symbol-file-electron--ai--model-errors.test.cjs.md#s-2a6bc291546a88e8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [serializeModelError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-0a992a8fcd9686e4>) — [electron/ai/model-errors.test.cjs:10](<../../../../electron/ai/model-errors.test.cjs#L10>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/model-errors.test.cjs:11](<../../../../electron/ai/model-errors.test.cjs#L11>)
- [serializeModelError](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-0a992a8fcd9686e4>) — [electron/ai/model-errors.test.cjs:20](<../../../../electron/ai/model-errors.test.cjs#L20>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- assert.deepEqual — external-or-dynamic-dispatch; [electron/ai/model-errors.test.cjs:9](<../../../../electron/ai/model-errors.test.cjs#L9>)
- assert.equal — external-or-dynamic-dispatch; [electron/ai/model-errors.test.cjs:19](<../../../../electron/ai/model-errors.test.cjs#L19>)
- Error — external-or-dynamic-dispatch; [electron/ai/model-errors.test.cjs:20](<../../../../electron/ai/model-errors.test.cjs#L20>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
