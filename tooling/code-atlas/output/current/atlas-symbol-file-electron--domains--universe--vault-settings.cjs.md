# electron/domains/universe/vault-settings.cjs: symbols

[Atlas](<atlas-index.md>) / [Vault and OCR](<atlas-module-vault.md>) / [electron/domains/universe/vault-settings.cjs:1](<../../../../electron/domains/universe/vault-settings.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>) (Module)
- [schema](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-50ae96324fff83c2>) (SchemaBinding)
- [file](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-a911ca47ad119a35>) (ArrowFunction)
- [&lt;anonymous@31:7&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4a90561defcf243>) (ArrowFunction)
- [normalizePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-52abb0192c9554e9>) (FunctionDeclaration)
- [samePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-2ca96549bd947653>) (FunctionDeclaration)
- [isWithin](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-818d7a099c107c6f>) (FunctionDeclaration)
- [mapMemoryPath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e2367a2516772ca9>) (FunctionDeclaration)
- [isSessionPath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e2b76d7f33da9159>) (FunctionDeclaration)
- [isSessionPath.&lt;anonymous@60:5&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-9e71902be29046b8>) (ArrowFunction)
- [hashFile](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-5056033a0917dd1e>) (FunctionDeclaration)
- [copyFileIfMissing](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-fe62d5b936cf191c>) (FunctionDeclaration)
- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) (FunctionDeclaration)
- [copyLegacyMemory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-371001310e0e9a0d>) (FunctionDeclaration)
- [isDirectory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-16e7640982578039>) (FunctionDeclaration)
- [findLegacyVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-7a84450852b4232f>) (FunctionDeclaration)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) (FunctionDeclaration)
- [initializeVault.&lt;anonymous@157:5&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-27f0e70eaf1b0cb2>) (ArrowFunction)
- [saveVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e067e8561c58617c>) (FunctionDeclaration)

<a id="s-604fac0e2eff2149"></a>

## electron/domains/universe/vault-settings.cjs

[electron/domains/universe/vault-settings.cjs:1](<../../../../electron/domains/universe/vault-settings.cjs#L1>) · Module · production · [Vault and OCR](<atlas-module-vault.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 12.

- require — module-loader; [electron/domains/universe/vault-settings.cjs:1](<../../../../electron/domains/universe/vault-settings.cjs#L1>)
- require — module-loader; [electron/domains/universe/vault-settings.cjs:2](<../../../../electron/domains/universe/vault-settings.cjs#L2>)
- require — module-loader; [electron/domains/universe/vault-settings.cjs:3](<../../../../electron/domains/universe/vault-settings.cjs#L3>)
- require — module-loader; [electron/domains/universe/vault-settings.cjs:4](<../../../../electron/domains/universe/vault-settings.cjs#L4>)
- require — module-loader; [electron/domains/universe/vault-settings.cjs:10](<../../../../electron/domains/universe/vault-settings.cjs#L10>)
- require — module-loader; [electron/domains/universe/vault-settings.cjs:14](<../../../../electron/domains/universe/vault-settings.cjs#L14>)
- require — module-loader; [electron/domains/universe/vault-settings.cjs:15](<../../../../electron/domains/universe/vault-settings.cjs#L15>)
- require — module-loader; [electron/domains/universe/vault-settings.cjs:16](<../../../../electron/domains/universe/vault-settings.cjs#L16>)
- 4 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-50ae96324fff83c2"></a>

## schema

[electron/domains/universe/vault-settings.cjs:17](<../../../../electron/domains/universe/vault-settings.cjs#L17>) · SchemaBinding · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- z .object({ schemaVersion: z.literal(1), vaultPath: z.string().min(1).max(32768), }) .strict — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:17](<../../../../electron/domains/universe/vault-settings.cjs#L17>)
- z .object — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:17](<../../../../electron/domains/universe/vault-settings.cjs#L17>)
- z.literal — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:19](<../../../../electron/domains/universe/vault-settings.cjs#L19>)
- z.string().min(1).max — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:20](<../../../../electron/domains/universe/vault-settings.cjs#L20>)
- z.string().min — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:20](<../../../../electron/domains/universe/vault-settings.cjs#L20>)
- z.string — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:20](<../../../../electron/domains/universe/vault-settings.cjs#L20>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-a911ca47ad119a35"></a>

## file

[electron/domains/universe/vault-settings.cjs:23](<../../../../electron/domains/universe/vault-settings.cjs#L23>) · ArrowFunction · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:156](<../../../../electron/domains/universe/vault-settings.cjs#L156>)
- [saveVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e067e8561c58617c>) — [electron/domains/universe/vault-settings.cjs:187](<../../../../electron/domains/universe/vault-settings.cjs#L187>)

Unresolved / external call sites: 1.

- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:23](<../../../../electron/domains/universe/vault-settings.cjs#L23>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-b4a90561defcf243"></a>

## &lt;anonymous@31:7&gt;

[electron/domains/universe/vault-settings.cjs:31](<../../../../electron/domains/universe/vault-settings.cjs#L31>) · ArrowFunction · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| relative | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:31](<../../../../electron/domains/universe/vault-settings.cjs#L31>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-52abb0192c9554e9"></a>

## normalizePath

[electron/domains/universe/vault-settings.cjs:33](<../../../../electron/domains/universe/vault-settings.cjs#L33>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [samePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-2ca96549bd947653>) — [electron/domains/universe/vault-settings.cjs:39](<../../../../electron/domains/universe/vault-settings.cjs#L39>)
- [samePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-2ca96549bd947653>) — [electron/domains/universe/vault-settings.cjs:39](<../../../../electron/domains/universe/vault-settings.cjs#L39>)
- [isWithin](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-818d7a099c107c6f>) — [electron/domains/universe/vault-settings.cjs:43](<../../../../electron/domains/universe/vault-settings.cjs#L43>)
- [isWithin](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-818d7a099c107c6f>) — [electron/domains/universe/vault-settings.cjs:44](<../../../../electron/domains/universe/vault-settings.cjs#L44>)

Unresolved / external call sites: 2.

- path.resolve — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:34](<../../../../electron/domains/universe/vault-settings.cjs#L34>)
- resolved.toLowerCase — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:35](<../../../../electron/domains/universe/vault-settings.cjs#L35>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-2ca96549bd947653"></a>

## samePath

[electron/domains/universe/vault-settings.cjs:38](<../../../../electron/domains/universe/vault-settings.cjs#L38>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| left | any | compiler-inferred | required |
| right | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [normalizePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-52abb0192c9554e9>) — [electron/domains/universe/vault-settings.cjs:39](<../../../../electron/domains/universe/vault-settings.cjs#L39>)
- [normalizePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-52abb0192c9554e9>) — [electron/domains/universe/vault-settings.cjs:39](<../../../../electron/domains/universe/vault-settings.cjs#L39>)

**Called by (statically resolved):**

- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:170](<../../../../electron/domains/universe/vault-settings.cjs#L170>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:176](<../../../../electron/domains/universe/vault-settings.cjs#L176>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-818d7a099c107c6f"></a>

## isWithin

[electron/domains/universe/vault-settings.cjs:42](<../../../../electron/domains/universe/vault-settings.cjs#L42>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| candidate | any | compiler-inferred | required |
| parent | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [normalizePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-52abb0192c9554e9>) — [electron/domains/universe/vault-settings.cjs:43](<../../../../electron/domains/universe/vault-settings.cjs#L43>)
- [normalizePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-52abb0192c9554e9>) — [electron/domains/universe/vault-settings.cjs:44](<../../../../electron/domains/universe/vault-settings.cjs#L44>)

**Called by (statically resolved):**

- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:171](<../../../../electron/domains/universe/vault-settings.cjs#L171>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:171](<../../../../electron/domains/universe/vault-settings.cjs#L171>)

Unresolved / external call sites: 1.

- normalizedCandidate.startsWith — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:47](<../../../../electron/domains/universe/vault-settings.cjs#L47>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-e2367a2516772ca9"></a>

## mapMemoryPath

[electron/domains/universe/vault-settings.cjs:51](<../../../../electron/domains/universe/vault-settings.cjs#L51>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| relative | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:101](<../../../../electron/domains/universe/vault-settings.cjs#L101>)

Unresolved / external call sites: 3.

- relative.split — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:52](<../../../../electron/domains/universe/vault-settings.cjs#L52>)
- parts&#91;0&#93;?.toLowerCase — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:53](<../../../../electron/domains/universe/vault-settings.cjs#L53>)
- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:55](<../../../../electron/domains/universe/vault-settings.cjs#L55>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-e2b76d7f33da9159"></a>

## isSessionPath

[electron/domains/universe/vault-settings.cjs:58](<../../../../electron/domains/universe/vault-settings.cjs#L58>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| relative | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:102](<../../../../electron/domains/universe/vault-settings.cjs#L102>)

Unresolved / external call sites: 1.

- skippedSessionPaths.some — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:59](<../../../../electron/domains/universe/vault-settings.cjs#L59>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-9e71902be29046b8"></a>

## isSessionPath.&lt;anonymous@60:5&gt;

[electron/domains/universe/vault-settings.cjs:60](<../../../../electron/domains/universe/vault-settings.cjs#L60>) · ArrowFunction · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [isSessionPath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e2b76d7f33da9159>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sessionPath | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- relative.startsWith — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:61](<../../../../electron/domains/universe/vault-settings.cjs#L61>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-5056033a0917dd1e"></a>

## hashFile

[electron/domains/universe/vault-settings.cjs:65](<../../../../electron/domains/universe/vault-settings.cjs#L65>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [copyFileIfMissing](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-fe62d5b936cf191c>) — [electron/domains/universe/vault-settings.cjs:82](<../../../../electron/domains/universe/vault-settings.cjs#L82>)
- [copyFileIfMissing](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-fe62d5b936cf191c>) — [electron/domains/universe/vault-settings.cjs:83](<../../../../electron/domains/universe/vault-settings.cjs#L83>)

Unresolved / external call sites: 4.

- createHash — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:66](<../../../../electron/domains/universe/vault-settings.cjs#L66>)
- createReadStream — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:67](<../../../../electron/domains/universe/vault-settings.cjs#L67>)
- hash.update — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:67](<../../../../electron/domains/universe/vault-settings.cjs#L67>)
- hash.digest — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:68](<../../../../electron/domains/universe/vault-settings.cjs#L68>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-fe62d5b936cf191c"></a>

## copyFileIfMissing

[electron/domains/universe/vault-settings.cjs:71](<../../../../electron/domains/universe/vault-settings.cjs#L71>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |
| destination | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/domains/universe/vault-settings.cjs:72](<../../../../electron/domains/universe/vault-settings.cjs#L72>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/universe/vault-settings.cjs:73](<../../../../electron/domains/universe/vault-settings.cjs#L73>)
- [hashFile](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-5056033a0917dd1e>) — [electron/domains/universe/vault-settings.cjs:82](<../../../../electron/domains/universe/vault-settings.cjs#L82>)
- [hashFile](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-5056033a0917dd1e>) — [electron/domains/universe/vault-settings.cjs:83](<../../../../electron/domains/universe/vault-settings.cjs#L83>)

**Called by (statically resolved):**

- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:109](<../../../../electron/domains/universe/vault-settings.cjs#L109>)

Unresolved / external call sites: 7.

- path.dirname — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:72](<../../../../electron/domains/universe/vault-settings.cjs#L72>)
- fs.copyFile — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:75](<../../../../electron/domains/universe/vault-settings.cjs#L75>)
- fs.lstat — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:78](<../../../../electron/domains/universe/vault-settings.cjs#L78>)
- destinationStats.isFile — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:79](<../../../../electron/domains/universe/vault-settings.cjs#L79>)
- Error — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:80](<../../../../electron/domains/universe/vault-settings.cjs#L80>)
- Promise.all — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:81](<../../../../electron/domains/universe/vault-settings.cjs#L81>)
- Error — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:86](<../../../../electron/domains/universe/vault-settings.cjs#L86>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-6a2ffb09c7804ee7"></a>

## copyDirectoryContents

[electron/domains/universe/vault-settings.cjs:92](<../../../../electron/domains/universe/vault-settings.cjs#L92>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| source | any | compiler-inferred | required |
| destination | any | compiler-inferred | required |
| relative | string | compiler-inferred | optional, default present |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [mapMemoryPath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e2367a2516772ca9>) — [electron/domains/universe/vault-settings.cjs:101](<../../../../electron/domains/universe/vault-settings.cjs#L101>)
- [isSessionPath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e2b76d7f33da9159>) — [electron/domains/universe/vault-settings.cjs:102](<../../../../electron/domains/universe/vault-settings.cjs#L102>)
- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/domains/universe/vault-settings.cjs:106](<../../../../electron/domains/universe/vault-settings.cjs#L106>)
- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:107](<../../../../electron/domains/universe/vault-settings.cjs#L107>)
- [copyFileIfMissing](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-fe62d5b936cf191c>) — [electron/domains/universe/vault-settings.cjs:109](<../../../../electron/domains/universe/vault-settings.cjs#L109>)

**Called by (statically resolved):**

- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:107](<../../../../electron/domains/universe/vault-settings.cjs#L107>)
- [copyLegacyMemory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-371001310e0e9a0d>) — [electron/domains/universe/vault-settings.cjs:121](<../../../../electron/domains/universe/vault-settings.cjs#L121>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:177](<../../../../electron/domains/universe/vault-settings.cjs#L177>)

Unresolved / external call sites: 11.

- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:93](<../../../../electron/domains/universe/vault-settings.cjs#L93>)
- fs.readdir — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:94](<../../../../electron/domains/universe/vault-settings.cjs#L94>)
- entry.isSymbolicLink — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:96](<../../../../electron/domains/universe/vault-settings.cjs#L96>)
- Error — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:97](<../../../../electron/domains/universe/vault-settings.cjs#L97>)
- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:98](<../../../../electron/domains/universe/vault-settings.cjs#L98>)
- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:100](<../../../../electron/domains/universe/vault-settings.cjs#L100>)
- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:103](<../../../../electron/domains/universe/vault-settings.cjs#L103>)
- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:104](<../../../../electron/domains/universe/vault-settings.cjs#L104>)
- 3 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-371001310e0e9a0d"></a>

## copyLegacyMemory

[electron/domains/universe/vault-settings.cjs:118](<../../../../electron/domains/universe/vault-settings.cjs#L118>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| vault | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [isDirectory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-16e7640982578039>) — [electron/domains/universe/vault-settings.cjs:120](<../../../../electron/domains/universe/vault-settings.cjs#L120>)
- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:121](<../../../../electron/domains/universe/vault-settings.cjs#L121>)

**Called by (statically resolved):**

- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:151](<../../../../electron/domains/universe/vault-settings.cjs#L151>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:175](<../../../../electron/domains/universe/vault-settings.cjs#L175>)

Unresolved / external call sites: 1.

- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:119](<../../../../electron/domains/universe/vault-settings.cjs#L119>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-16e7640982578039"></a>

## isDirectory

[electron/domains/universe/vault-settings.cjs:124](<../../../../electron/domains/universe/vault-settings.cjs#L124>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [copyLegacyMemory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-371001310e0e9a0d>) — [electron/domains/universe/vault-settings.cjs:120](<../../../../electron/domains/universe/vault-settings.cjs#L120>)
- [findLegacyVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-7a84450852b4232f>) — [electron/domains/universe/vault-settings.cjs:141](<../../../../electron/domains/universe/vault-settings.cjs#L141>)
- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:167](<../../../../electron/domains/universe/vault-settings.cjs#L167>)

Unresolved / external call sites: 4.

- fs.lstat — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:126](<../../../../electron/domains/universe/vault-settings.cjs#L126>)
- stats.isSymbolicLink — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:127](<../../../../electron/domains/universe/vault-settings.cjs#L127>)
- Error — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:128](<../../../../electron/domains/universe/vault-settings.cjs#L128>)
- stats.isDirectory — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:131](<../../../../electron/domains/universe/vault-settings.cjs#L131>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-7a84450852b4232f"></a>

## findLegacyVault

[electron/domains/universe/vault-settings.cjs:138](<../../../../electron/domains/universe/vault-settings.cjs#L138>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| documents | any | compiler-inferred | required |
| target | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [isDirectory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-16e7640982578039>) — [electron/domains/universe/vault-settings.cjs:141](<../../../../electron/domains/universe/vault-settings.cjs#L141>)

**Called by (statically resolved):**

- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:165](<../../../../electron/domains/universe/vault-settings.cjs#L165>)

Unresolved / external call sites: 1.

- path.resolve — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:140](<../../../../electron/domains/universe/vault-settings.cjs#L140>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-b4e974525c7200ad"></a>

## initializeVault

[electron/domains/universe/vault-settings.cjs:147](<../../../../electron/domains/universe/vault-settings.cjs#L147>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: initializeVault ([electron/domains/universe/vault-settings.cjs:1](<../../../../electron/domains/universe/vault-settings.cjs#L1>)).

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |
| documents | any | compiler-inferred | required |
| override | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/domains/universe/vault-settings.cjs:150](<../../../../electron/domains/universe/vault-settings.cjs#L150>)
- [copyLegacyMemory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-371001310e0e9a0d>) — [electron/domains/universe/vault-settings.cjs:151](<../../../../electron/domains/universe/vault-settings.cjs#L151>)
- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/domains/universe/vault-settings.cjs:152](<../../../../electron/domains/universe/vault-settings.cjs#L152>)
- [readJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-ff8f80da3d9f62f7>) — [electron/domains/universe/vault-settings.cjs:155](<../../../../electron/domains/universe/vault-settings.cjs#L155>)
- [file](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-a911ca47ad119a35>) — [electron/domains/universe/vault-settings.cjs:156](<../../../../electron/domains/universe/vault-settings.cjs#L156>)
- [findLegacyVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-7a84450852b4232f>) — [electron/domains/universe/vault-settings.cjs:165](<../../../../electron/domains/universe/vault-settings.cjs#L165>)
- [isDirectory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-16e7640982578039>) — [electron/domains/universe/vault-settings.cjs:167](<../../../../electron/domains/universe/vault-settings.cjs#L167>)
- [samePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-2ca96549bd947653>) — [electron/domains/universe/vault-settings.cjs:170](<../../../../electron/domains/universe/vault-settings.cjs#L170>)
- [isWithin](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-818d7a099c107c6f>) — [electron/domains/universe/vault-settings.cjs:171](<../../../../electron/domains/universe/vault-settings.cjs#L171>)
- [isWithin](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-818d7a099c107c6f>) — [electron/domains/universe/vault-settings.cjs:171](<../../../../electron/domains/universe/vault-settings.cjs#L171>)
- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/domains/universe/vault-settings.cjs:174](<../../../../electron/domains/universe/vault-settings.cjs#L174>)
- [copyLegacyMemory](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-371001310e0e9a0d>) — [electron/domains/universe/vault-settings.cjs:175](<../../../../electron/domains/universe/vault-settings.cjs#L175>)
- [samePath](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-2ca96549bd947653>) — [electron/domains/universe/vault-settings.cjs:176](<../../../../electron/domains/universe/vault-settings.cjs#L176>)
- [copyDirectoryContents](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-6a2ffb09c7804ee7>) — [electron/domains/universe/vault-settings.cjs:177](<../../../../electron/domains/universe/vault-settings.cjs#L177>)
- [safeDirectory](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-d1d727fa0ac82c65>) — [electron/domains/universe/vault-settings.cjs:178](<../../../../electron/domains/universe/vault-settings.cjs#L178>)
- [saveVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-e067e8561c58617c>) — [electron/domains/universe/vault-settings.cjs:179](<../../../../electron/domains/universe/vault-settings.cjs#L179>)

**Called by (statically resolved):**

- [&lt;anonymous@22:60&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-fb3288d2f843181e>) — [electron/domains/universe/vault-settings.test.cjs:24](<../../../../electron/domains/universe/vault-settings.test.cjs#L24>)
- [&lt;anonymous@34:88&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-7b9de3f9b90d6a47>) — [electron/domains/universe/vault-settings.test.cjs:92](<../../../../electron/domains/universe/vault-settings.test.cjs#L92>)
- [&lt;anonymous@154:95&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-65dbb136b4b49b8f>) — [electron/domains/universe/vault-settings.test.cjs:161](<../../../../electron/domains/universe/vault-settings.test.cjs#L161>)
- [&lt;anonymous@154:95&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-65dbb136b4b49b8f>) — [electron/domains/universe/vault-settings.test.cjs:166](<../../../../electron/domains/universe/vault-settings.test.cjs#L166>)
- [&lt;anonymous@154:95&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-65dbb136b4b49b8f>) — [electron/domains/universe/vault-settings.test.cjs:167](<../../../../electron/domains/universe/vault-settings.test.cjs#L167>)
- [&lt;anonymous@174:86&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-9fc96b43a4d079c6>) — [electron/domains/universe/vault-settings.test.cjs:185](<../../../../electron/domains/universe/vault-settings.test.cjs#L185>)
- [&lt;anonymous@202:91&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-553e1b82f5e860a2>) — [electron/domains/universe/vault-settings.test.cjs:215](<../../../../electron/domains/universe/vault-settings.test.cjs#L215>)
- [&lt;anonymous@155:22&gt;](<atlas-symbol-file-electron--main.cjs.md#s-636c9c969938dc30>) — [electron/main.cjs:156](<../../../../electron/main.cjs#L156>)

Unresolved / external call sites: 9.

- path.resolve — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:149](<../../../../electron/domains/universe/vault-settings.cjs#L149>)
- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:152](<../../../../electron/domains/universe/vault-settings.cjs#L152>)
- fs.mkdir — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:160](<../../../../electron/domains/universe/vault-settings.cjs#L160>)
- fs.realpath — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:161](<../../../../electron/domains/universe/vault-settings.cjs#L161>)
- path.join — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:162](<../../../../electron/domains/universe/vault-settings.cjs#L162>)
- path.resolve — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:164](<../../../../electron/domains/universe/vault-settings.cjs#L164>)
- fs.realpath — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:167](<../../../../electron/domains/universe/vault-settings.cjs#L167>)
- Error — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:173](<../../../../electron/domains/universe/vault-settings.cjs#L173>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:24](<../../../../electron/domains/universe/vault-settings.test.cjs#L24>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:92](<../../../../electron/domains/universe/vault-settings.test.cjs#L92>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:161](<../../../../electron/domains/universe/vault-settings.test.cjs#L161>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:166](<../../../../electron/domains/universe/vault-settings.test.cjs#L166>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:167](<../../../../electron/domains/universe/vault-settings.test.cjs#L167>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:185](<../../../../electron/domains/universe/vault-settings.test.cjs#L185>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:215](<../../../../electron/domains/universe/vault-settings.test.cjs#L215>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-27f0e70eaf1b0cb2"></a>

## initializeVault.&lt;anonymous@157:5&gt;

[electron/domains/universe/vault-settings.cjs:157](<../../../../electron/domains/universe/vault-settings.cjs#L157>) · ArrowFunction · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/domains/universe/vault-settings.cjs:157](<../../../../electron/domains/universe/vault-settings.cjs#L157>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-e067e8561c58617c"></a>

## saveVault

[electron/domains/universe/vault-settings.cjs:182](<../../../../electron/domains/universe/vault-settings.cjs#L182>) · FunctionDeclaration · production · [Vault and OCR](<atlas-module-vault.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: saveVault ([electron/domains/universe/vault-settings.cjs:1](<../../../../electron/domains/universe/vault-settings.cjs#L1>)).

Lexical owner: [electron/domains/universe/vault-settings.cjs](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-604fac0e2eff2149>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |
| vaultPath | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/domains/universe/vault-settings.cjs:183](<../../../../electron/domains/universe/vault-settings.cjs#L183>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/domains/universe/vault-settings.cjs:187](<../../../../electron/domains/universe/vault-settings.cjs#L187>)
- [file](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-a911ca47ad119a35>) — [electron/domains/universe/vault-settings.cjs:187](<../../../../electron/domains/universe/vault-settings.cjs#L187>)

**Called by (statically resolved):**

- [initializeVault](<atlas-symbol-file-electron--domains--universe--vault-settings.cjs.md#s-b4e974525c7200ad>) — [electron/domains/universe/vault-settings.cjs:179](<../../../../electron/domains/universe/vault-settings.cjs#L179>)
- [&lt;anonymous@154:95&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-65dbb136b4b49b8f>) — [electron/domains/universe/vault-settings.test.cjs:159](<../../../../electron/domains/universe/vault-settings.test.cjs#L159>)
- [&lt;anonymous@174:86&gt;](<atlas-symbol-file-electron--domains--universe--vault-settings.test.cjs.md#s-9fc96b43a4d079c6>) — [electron/domains/universe/vault-settings.test.cjs:183](<../../../../electron/domains/universe/vault-settings.test.cjs#L183>)
- [selectVaultFolder.&lt;anonymous@72:38&gt;](<atlas-symbol-file-electron--main.cjs.md#s-8a6d30bd42d669ad>) — [electron/main.cjs:74](<../../../../electron/main.cjs#L74>)

Unresolved / external call sites: 1.

- path.resolve — external-or-dynamic-dispatch; [electron/domains/universe/vault-settings.cjs:185](<../../../../electron/domains/universe/vault-settings.cjs#L185>)

**Related tests / acceptance harnesses:**

- [electron/domains/universe/vault-settings.test.cjs:159](<../../../../electron/domains/universe/vault-settings.test.cjs#L159>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:183](<../../../../electron/domains/universe/vault-settings.test.cjs#L183>) — static-call-site; coverage not established.
- [electron/domains/universe/vault-settings.test.cjs:6](<../../../../electron/domains/universe/vault-settings.test.cjs#L6>) — file-import-only; coverage not established.
