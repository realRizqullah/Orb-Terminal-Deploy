# features/worldview/entity/knowledge/csv-preview/csv-preview.ts: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:1](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/csv-preview/csv-preview.ts](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.ts.md#s-e909cc067893467f>) (Module)
- [decodeCsvPreview](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.ts.md#s-2a7d0b3c28344815>) (FunctionDeclaration)

<a id="s-e909cc067893467f"></a>

## features/worldview/entity/knowledge/csv-preview/csv-preview.ts

[features/worldview/entity/knowledge/csv-preview/csv-preview.ts:1](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:3](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L3>) — file-import-only; coverage not established.

<a id="s-2a7d0b3c28344815"></a>

## decodeCsvPreview

[features/worldview/entity/knowledge/csv-preview/csv-preview.ts:2](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L2>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Decodes comma-separated records for display, preserving quoted newlines and escaped quotes. Malformed quotes throw.

Purpose evidence: jsdoc.

Exported as: decodeCsvPreview ([features/worldview/entity/knowledge/csv-preview/csv-preview.ts:1](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L1>)).

Lexical owner: [features/worldview/entity/knowledge/csv-preview/csv-preview.ts](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.ts.md#s-e909cc067893467f>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| content | string | annotation | required |

Returns: string&#91;&#93;&#91;&#93; (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [CsvTable](<atlas-symbol-file-features--workspace--document-workspace.tsx.md#s-a29cd93c360f27a7>) — [features/workspace/document-workspace.tsx:263](<../../../../features/workspace/document-workspace.tsx#L263>)
- [&lt;anonymous@6:65&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.test.cjs.md#s-38923efdb7287020>) — [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:8](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L8>)
- [&lt;anonymous@6:65&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.test.cjs.md#s-38923efdb7287020>) — [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:17](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L17>)
- [&lt;anonymous@6:65&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.test.cjs.md#s-38923efdb7287020>) — [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:18](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L18>)
- [&lt;anonymous@6:65&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.test.cjs.md#s-38923efdb7287020>) — [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:19](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L19>)
- [&lt;anonymous@6:65&gt;.&lt;anonymous@23:17&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--csv-preview--csv-preview.test.cjs.md#s-d9110e453e6b751e>) — [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:23](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L23>)

Unresolved / external call sites: 7.

- content.replace — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:8](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L8>)
- row.push — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:20](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L20>)
- row.push — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:24](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L24>)
- rows.push — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:25](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L25>)
- Error — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:34](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L34>)
- row.push — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:36](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L36>)
- rows.push — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/csv-preview/csv-preview.ts:37](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.ts#L37>)

**Related tests / acceptance harnesses:**

- [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:8](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L8>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:17](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L17>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:18](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L18>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:19](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L19>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:23](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L23>) — static-call-site; coverage not established.
- [features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs:3](<../../../../features/worldview/entity/knowledge/csv-preview/csv-preview.test.cjs#L3>) — file-import-only; coverage not established.
