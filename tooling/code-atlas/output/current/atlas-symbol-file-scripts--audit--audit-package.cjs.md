# scripts/audit/audit-package.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/audit/audit-package.cjs:1](<../../../../scripts/audit/audit-package.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/audit/audit-package.cjs](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-5ba2cbf4cd23679d>) (Module)
- [&lt;anonymous@9:8&gt;](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-522aa98de561252b>) (ArrowFunction)
- [&lt;anonymous@12:30&gt;](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-d9e90b0c3c1b7186>) (ArrowFunction)
- [size](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-d9f3b28c5a0598a8>) (FunctionDeclaration)
- [size.&lt;anonymous@57:7&gt;](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-92c547caa3af6441>) (ArrowFunction)
- [&lt;anonymous@72:13&gt;](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-a55394ac3d0793dd>) (ArrowFunction)
- [&lt;anonymous@73:10&gt;](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-b2803292f5eb711c>) (ArrowFunction)

<a id="s-5ba2cbf4cd23679d"></a>

## scripts/audit/audit-package.cjs

[scripts/audit/audit-package.cjs:1](<../../../../scripts/audit/audit-package.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [size](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-d9f3b28c5a0598a8>) — [scripts/audit/audit-package.cjs:66](<../../../../scripts/audit/audit-package.cjs#L66>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 35.

- require — module-loader; [scripts/audit/audit-package.cjs:1](<../../../../scripts/audit/audit-package.cjs#L1>)
- require — module-loader; [scripts/audit/audit-package.cjs:2](<../../../../scripts/audit/audit-package.cjs#L2>)
- require — module-loader; [scripts/audit/audit-package.cjs:3](<../../../../scripts/audit/audit-package.cjs#L3>)
- require — module-loader; [scripts/audit/audit-package.cjs:4](<../../../../scripts/audit/audit-package.cjs#L4>)
- path.resolve — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:5](<../../../../scripts/audit/audit-package.cjs#L5>)
- path.join — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:6](<../../../../scripts/audit/audit-package.cjs#L6>)
- asar .listPackage(archive) .map — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:7](<../../../../scripts/audit/audit-package.cjs#L7>)
- asar .listPackage — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:7](<../../../../scripts/audit/audit-package.cjs#L7>)
- 27 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-522aa98de561252b"></a>

## &lt;anonymous@9:8&gt;

[scripts/audit/audit-package.cjs:9](<../../../../scripts/audit/audit-package.cjs#L9>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/audit/audit-package.cjs](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-5ba2cbf4cd23679d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entry | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- entry.replaceAll — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:9](<../../../../scripts/audit/audit-package.cjs#L9>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d9e90b0c3c1b7186"></a>

## &lt;anonymous@12:30&gt;

[scripts/audit/audit-package.cjs:12](<../../../../scripts/audit/audit-package.cjs#L12>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/audit/audit-package.cjs](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-5ba2cbf4cd23679d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entry | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- forbidden.test — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:12](<../../../../scripts/audit/audit-package.cjs#L12>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d9f3b28c5a0598a8"></a>

## size

[scripts/audit/audit-package.cjs:53](<../../../../scripts/audit/audit-package.cjs#L53>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/audit/audit-package.cjs](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-5ba2cbf4cd23679d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [size.&lt;anonymous@57:7&gt;](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-92c547caa3af6441>) — [scripts/audit/audit-package.cjs:60](<../../../../scripts/audit/audit-package.cjs#L60>)
- [scripts/audit/audit-package.cjs](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-5ba2cbf4cd23679d>) — [scripts/audit/audit-package.cjs:66](<../../../../scripts/audit/audit-package.cjs#L66>)

Unresolved / external call sites: 2.

- fs .readdirSync(target, { withFileTypes: true }) .reduce — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:54](<../../../../scripts/audit/audit-package.cjs#L54>)
- fs .readdirSync — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:54](<../../../../scripts/audit/audit-package.cjs#L54>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-92c547caa3af6441"></a>

## size.&lt;anonymous@57:7&gt;

[scripts/audit/audit-package.cjs:57](<../../../../scripts/audit/audit-package.cjs#L57>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [size](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-d9f3b28c5a0598a8>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sum | any | compiler-inferred | required |
| entry | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [size](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-d9f3b28c5a0598a8>) — [scripts/audit/audit-package.cjs:60](<../../../../scripts/audit/audit-package.cjs#L60>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- entry.isDirectory — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:59](<../../../../scripts/audit/audit-package.cjs#L59>)
- path.join — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:60](<../../../../scripts/audit/audit-package.cjs#L60>)
- fs.statSync — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:61](<../../../../scripts/audit/audit-package.cjs#L61>)
- path.join — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:61](<../../../../scripts/audit/audit-package.cjs#L61>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a55394ac3d0793dd"></a>

## &lt;anonymous@72:13&gt;

[scripts/audit/audit-package.cjs:72](<../../../../scripts/audit/audit-package.cjs#L72>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/audit/audit-package.cjs](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-5ba2cbf4cd23679d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- /\\.(exe&#124;blockmap)$/.test — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:72](<../../../../scripts/audit/audit-package.cjs#L72>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b2803292f5eb711c"></a>

## &lt;anonymous@73:10&gt;

[scripts/audit/audit-package.cjs:73](<../../../../scripts/audit/audit-package.cjs#L73>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/audit/audit-package.cjs](<atlas-symbol-file-scripts--audit--audit-package.cjs.md#s-5ba2cbf4cd23679d>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | any | compiler-inferred | required |

Returns: { name: any; bytes: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- fs.statSync — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:75](<../../../../scripts/audit/audit-package.cjs#L75>)
- path.join — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:75](<../../../../scripts/audit/audit-package.cjs#L75>)
- path.dirname — external-or-dynamic-dispatch; [scripts/audit/audit-package.cjs:75](<../../../../scripts/audit/audit-package.cjs#L75>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
