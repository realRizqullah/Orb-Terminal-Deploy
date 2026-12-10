# features/worldview/entity/dialogue/chip-icon.ts: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/dialogue/chip-icon.ts:1](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/dialogue/chip-icon.ts](<atlas-symbol-file-features--worldview--entity--dialogue--chip-icon.ts.md#s-19b04eef7130ea53>) (Module)
- [readChipIcon](<atlas-symbol-file-features--worldview--entity--dialogue--chip-icon.ts.md#s-fddeabb3b34d4ed4>) (FunctionDeclaration)

<a id="s-19b04eef7130ea53"></a>

## features/worldview/entity/dialogue/chip-icon.ts

[features/worldview/entity/dialogue/chip-icon.ts:1](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:10](<../../../../features/worldview/entity/entity-colors.test.cjs#L10>) — file-import-only; coverage not established.

<a id="s-fddeabb3b34d4ed4"></a>

## readChipIcon

[features/worldview/entity/dialogue/chip-icon.ts:8](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L8>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Decodes an explicitly chosen PNG/JPEG/WebP into a small PNG data URL for the frontend session. Rejects unsupported, oversized, or undecodable images; no upload, file write, or Vault access occurs.

Purpose evidence: jsdoc.

Exported as: readChipIcon ([features/worldview/entity/dialogue/chip-icon.ts:1](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L1>)).

Lexical owner: [features/worldview/entity/dialogue/chip-icon.ts](<atlas-symbol-file-features--worldview--entity--dialogue--chip-icon.ts.md#s-19b04eef7130ea53>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | File | annotation | required |

Returns: Promise&lt;string&gt; (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [EntityDialog.handleIconUpload](<atlas-symbol-file-features--worldview--entity--dialogue--entity-dialog.tsx.md#s-3bd5379beedaba20>) — [features/worldview/entity/dialogue/entity-dialog.tsx:173](<../../../../features/worldview/entity/dialogue/entity-dialog.tsx#L173>)
- [&lt;anonymous@47:61&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-345e9f63102940eb>) — [features/worldview/entity/entity-colors.test.cjs:49](<../../../../features/worldview/entity/entity-colors.test.cjs#L49>)
- [&lt;anonymous@47:61&gt;](<atlas-symbol-file-features--worldview--entity--entity-colors.test.cjs.md#s-345e9f63102940eb>) — [features/worldview/entity/entity-colors.test.cjs:53](<../../../../features/worldview/entity/entity-colors.test.cjs#L53>)

Unresolved / external call sites: 11.

- &#91;"image/png", "image/jpeg", "image/webp"&#93;.includes — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:9](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L9>)
- Error — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:10](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L10>)
- Error — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:12](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L12>)
- createImageBitmap — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:13](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L13>)
- document.createElement — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:15](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L15>)
- canvas.getContext — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:18](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L18>)
- Error — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:19](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L19>)
- Math.min — external-or-dynamic-dispatch; [features/worldview/entity/dialogue/chip-icon.ts:20](<../../../../features/worldview/entity/dialogue/chip-icon.ts#L20>)
- 3 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/entity/entity-colors.test.cjs:49](<../../../../features/worldview/entity/entity-colors.test.cjs#L49>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:53](<../../../../features/worldview/entity/entity-colors.test.cjs#L53>) — static-call-site; coverage not established.
- [features/worldview/entity/entity-colors.test.cjs:10](<../../../../features/worldview/entity/entity-colors.test.cjs#L10>) — file-import-only; coverage not established.
