# electron/ai/read-limited-json.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/read-limited-json.cjs:1](<../../../../electron/ai/read-limited-json.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/read-limited-json.cjs](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-c7f761e9133892f4>) (Module)
- [readLimitedJson](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-85c322ae948c54f1>) (FunctionDeclaration)
- [readLimitedJson.&lt;anonymous@4:65&gt;](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-f1c093c5ced1bbb2>) (ArrowFunction)

<a id="s-c7f761e9133892f4"></a>

## electron/ai/read-limited-json.cjs

[electron/ai/read-limited-json.cjs:1](<../../../../electron/ai/read-limited-json.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- require — module-loader; [electron/ai/read-limited-json.cjs:1](<../../../../electron/ai/read-limited-json.cjs#L1>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-85c322ae948c54f1"></a>

## readLimitedJson

[electron/ai/read-limited-json.cjs:4](<../../../../electron/ai/read-limited-json.cjs#L4>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Reads a bounded JSON response stream without retaining an unbounded provider body.

Purpose evidence: jsdoc.

Exported as: readLimitedJson ([electron/ai/read-limited-json.cjs:1](<../../../../electron/ai/read-limited-json.cjs#L1>)).

Lexical owner: [electron/ai/read-limited-json.cjs](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-c7f761e9133892f4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| response | any | compiler-inferred | required |
| limit | number | compiler-inferred | optional, default present |
| touch | () =&gt; void | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/read-limited-json.cjs:10](<../../../../electron/ai/read-limited-json.cjs#L10>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/read-limited-json.cjs:17](<../../../../electron/ai/read-limited-json.cjs#L17>)

**Called by (statically resolved):**

- [OllamaProvider.request](<atlas-symbol-file-electron--ai--providers--ollama-provider.cjs.md#s-35307b242f4f5560>) — [electron/ai/providers/ollama-provider.cjs:186](<../../../../electron/ai/providers/ollama-provider.cjs#L186>)

Unresolved / external call sites: 6.

- chunks.push — external-or-dynamic-dispatch; [electron/ai/read-limited-json.cjs:11](<../../../../electron/ai/read-limited-json.cjs#L11>)
- touch — signature-only-candidate; [electron/ai/read-limited-json.cjs:12](<../../../../electron/ai/read-limited-json.cjs#L12>)
- JSON.parse — external-or-dynamic-dispatch; [electron/ai/read-limited-json.cjs:15](<../../../../electron/ai/read-limited-json.cjs#L15>)
- new TextDecoder("utf-8", { fatal: true }).decode — external-or-dynamic-dispatch; [electron/ai/read-limited-json.cjs:15](<../../../../electron/ai/read-limited-json.cjs#L15>)
- TextDecoder — external-or-dynamic-dispatch; [electron/ai/read-limited-json.cjs:15](<../../../../electron/ai/read-limited-json.cjs#L15>)
- Buffer.concat — external-or-dynamic-dispatch; [electron/ai/read-limited-json.cjs:15](<../../../../electron/ai/read-limited-json.cjs#L15>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f1c093c5ced1bbb2"></a>

## readLimitedJson.&lt;anonymous@4:65&gt;

[electron/ai/read-limited-json.cjs:4](<../../../../electron/ai/read-limited-json.cjs#L4>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [readLimitedJson](<atlas-symbol-file-electron--ai--read-limited-json.cjs.md#s-85c322ae948c54f1>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
