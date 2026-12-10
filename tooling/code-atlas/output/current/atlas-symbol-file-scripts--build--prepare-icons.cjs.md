# scripts/build/prepare-icons.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/build/prepare-icons.cjs:1](<../../../../scripts/build/prepare-icons.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/build/prepare-icons.cjs](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-1154f9e678947054>) (Module)
- [main](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-51564905c6600ec3>) (FunctionDeclaration)
- [main.png](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-f3d9ac9fb2c26de3>) (ArrowFunction)
- [main.&lt;anonymous@32:24&gt;](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-3c6f08f6fb2bdc73>) (ArrowFunction)
- [main.&lt;anonymous@37:17&gt;](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-63f0e13117240b34>) (ArrowFunction)
- [&lt;anonymous@53:14&gt;](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-5618704c1d406e70>) (ArrowFunction)

<a id="s-1154f9e678947054"></a>

## scripts/build/prepare-icons.cjs

[scripts/build/prepare-icons.cjs:1](<../../../../scripts/build/prepare-icons.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-51564905c6600ec3>) — [scripts/build/prepare-icons.cjs:53](<../../../../scripts/build/prepare-icons.cjs#L53>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [scripts/build/prepare-icons.cjs:1](<../../../../scripts/build/prepare-icons.cjs#L1>)
- require — module-loader; [scripts/build/prepare-icons.cjs:2](<../../../../scripts/build/prepare-icons.cjs#L2>)
- require — module-loader; [scripts/build/prepare-icons.cjs:3](<../../../../scripts/build/prepare-icons.cjs#L3>)
- main().catch — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:53](<../../../../scripts/build/prepare-icons.cjs#L53>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-51564905c6600ec3"></a>

## main

[scripts/build/prepare-icons.cjs:4](<../../../../scripts/build/prepare-icons.cjs#L4>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/build/prepare-icons.cjs](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-1154f9e678947054>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [main.png](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-f3d9ac9fb2c26de3>) — [scripts/build/prepare-icons.cjs:25](<../../../../scripts/build/prepare-icons.cjs#L25>)
- [main.png](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-f3d9ac9fb2c26de3>) — [scripts/build/prepare-icons.cjs:29](<../../../../scripts/build/prepare-icons.cjs#L29>)

**Called by (statically resolved):**

- [scripts/build/prepare-icons.cjs](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-1154f9e678947054>) — [scripts/build/prepare-icons.cjs:53](<../../../../scripts/build/prepare-icons.cjs#L53>)

Unresolved / external call sites: 18.

- path.resolve — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:5](<../../../../scripts/build/prepare-icons.cjs#L5>)
- path.join — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:6](<../../../../scripts/build/prepare-icons.cjs#L6>)
- loadImage — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:7](<../../../../scripts/build/prepare-icons.cjs#L7>)
- path.join — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:8](<../../../../scripts/build/prepare-icons.cjs#L8>)
- fs.mkdirSync — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:24](<../../../../scripts/build/prepare-icons.cjs#L24>)
- fs.writeFileSync — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:26](<../../../../scripts/build/prepare-icons.cjs#L26>)
- path.join — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:26](<../../../../scripts/build/prepare-icons.cjs#L26>)
- fs.writeFileSync — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:27](<../../../../scripts/build/prepare-icons.cjs#L27>)
- 10 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f3d9ac9fb2c26de3"></a>

## main.png

[scripts/build/prepare-icons.cjs:10](<../../../../scripts/build/prepare-icons.cjs#L10>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-51564905c6600ec3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| size | any | compiler-inferred | required |
| white | boolean | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [main](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-51564905c6600ec3>) — [scripts/build/prepare-icons.cjs:25](<../../../../scripts/build/prepare-icons.cjs#L25>)
- [main](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-51564905c6600ec3>) — [scripts/build/prepare-icons.cjs:29](<../../../../scripts/build/prepare-icons.cjs#L29>)
- [main.&lt;anonymous@32:24&gt;](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-3c6f08f6fb2bdc73>) — [scripts/build/prepare-icons.cjs:32](<../../../../scripts/build/prepare-icons.cjs#L32>)

Unresolved / external call sites: 6.

- createCanvas — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:11](<../../../../scripts/build/prepare-icons.cjs#L11>)
- c.getContext — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:12](<../../../../scripts/build/prepare-icons.cjs#L12>)
- Math.min — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:13](<../../../../scripts/build/prepare-icons.cjs#L13>)
- ctx.drawImage — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:16](<../../../../scripts/build/prepare-icons.cjs#L16>)
- ctx.fillRect — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:20](<../../../../scripts/build/prepare-icons.cjs#L20>)
- c.toBuffer — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:22](<../../../../scripts/build/prepare-icons.cjs#L22>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3c6f08f6fb2bdc73"></a>

## main.&lt;anonymous@32:24&gt;

[scripts/build/prepare-icons.cjs:32](<../../../../scripts/build/prepare-icons.cjs#L32>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-51564905c6600ec3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| size | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [main.png](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-f3d9ac9fb2c26de3>) — [scripts/build/prepare-icons.cjs:32](<../../../../scripts/build/prepare-icons.cjs#L32>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-63f0e13117240b34"></a>

## main.&lt;anonymous@37:17&gt;

[scripts/build/prepare-icons.cjs:37](<../../../../scripts/build/prepare-icons.cjs#L37>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-51564905c6600ec3>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| size | any | compiler-inferred | required |
| index | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- header.writeUInt16LE — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:41](<../../../../scripts/build/prepare-icons.cjs#L41>)
- header.writeUInt16LE — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:42](<../../../../scripts/build/prepare-icons.cjs#L42>)
- header.writeUInt32LE — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:43](<../../../../scripts/build/prepare-icons.cjs#L43>)
- header.writeUInt32LE — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:44](<../../../../scripts/build/prepare-icons.cjs#L44>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-5618704c1d406e70"></a>

## &lt;anonymous@53:14&gt;

[scripts/build/prepare-icons.cjs:53](<../../../../scripts/build/prepare-icons.cjs#L53>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/build/prepare-icons.cjs](<atlas-symbol-file-scripts--build--prepare-icons.cjs.md#s-1154f9e678947054>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| error | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/build/prepare-icons.cjs:54](<../../../../scripts/build/prepare-icons.cjs#L54>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
