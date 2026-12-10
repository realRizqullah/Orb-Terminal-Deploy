# electron/ai/backend-reset.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/backend-reset.cjs:1](<../../../../electron/ai/backend-reset.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/backend-reset.cjs](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-8a7b8700411de35c>) (Module)
- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) (FunctionDeclaration)
- [inventory](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-c90ed02a14e30edb>) (FunctionDeclaration)
- [optional](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-aff3b9b7c787a88f>) (FunctionDeclaration)
- [hashFile](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-00bd9d033d686013>) (FunctionDeclaration)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) (FunctionDeclaration)
- [resetBackend.&lt;anonymous@82:17&gt;](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-6cc5479a97cee9c9>) (ArrowFunction)
- [resetBackend.&lt;anonymous@86:20&gt;](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-ab5bae290c1454d0>) (ArrowFunction)
- [resetBackend.&lt;anonymous@137:7&gt;](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-f3eaf5e82ab3695f>) (ArrowFunction)

<a id="s-8a7b8700411de35c"></a>

## electron/ai/backend-reset.cjs

[electron/ai/backend-reset.cjs:1](<../../../../electron/ai/backend-reset.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- require — module-loader; [electron/ai/backend-reset.cjs:1](<../../../../electron/ai/backend-reset.cjs#L1>)
- require — module-loader; [electron/ai/backend-reset.cjs:2](<../../../../electron/ai/backend-reset.cjs#L2>)
- require — module-loader; [electron/ai/backend-reset.cjs:3](<../../../../electron/ai/backend-reset.cjs#L3>)
- require — module-loader; [electron/ai/backend-reset.cjs:4](<../../../../electron/ai/backend-reset.cjs#L4>)
- require — module-loader; [electron/ai/backend-reset.cjs:5](<../../../../electron/ai/backend-reset.cjs#L5>)
- require — module-loader; [electron/ai/backend-reset.cjs:6](<../../../../electron/ai/backend-reset.cjs#L6>)
- require — module-loader; [electron/ai/backend-reset.cjs:7](<../../../../electron/ai/backend-reset.cjs#L7>)
- require — module-loader; [electron/ai/backend-reset.cjs:8](<../../../../electron/ai/backend-reset.cjs#L8>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-400fc36f1e396731"></a>

## target

[electron/ai/backend-reset.cjs:11](<../../../../electron/ai/backend-reset.cjs#L11>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Resolves an allowlisted reset target inside an explicit root and rejects linked ancestors. Missing targets are safe no-ops; no provider/source data is read.

Purpose evidence: jsdoc.

Lexical owner: [electron/ai/backend-reset.cjs](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-8a7b8700411de35c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| relative | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [resetBackend.&lt;anonymous@82:17&gt;](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-6cc5479a97cee9c9>) — [electron/ai/backend-reset.cjs:82](<../../../../electron/ai/backend-reset.cjs#L82>)
- [resetBackend.&lt;anonymous@86:20&gt;](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-ab5bae290c1454d0>) — [electron/ai/backend-reset.cjs:86](<../../../../electron/ai/backend-reset.cjs#L86>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:98](<../../../../electron/ai/backend-reset.cjs#L98>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:99](<../../../../electron/ai/backend-reset.cjs#L99>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:105](<../../../../electron/ai/backend-reset.cjs#L105>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:106](<../../../../electron/ai/backend-reset.cjs#L106>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:120](<../../../../electron/ai/backend-reset.cjs#L120>)

Unresolved / external call sites: 9.

- path.resolve — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:12](<../../../../electron/ai/backend-reset.cjs#L12>)
- absolute.startsWith — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:13](<../../../../electron/ai/backend-reset.cjs#L13>)
- Error — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:14](<../../../../electron/ai/backend-reset.cjs#L14>)
- path.relative(root, absolute).split — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:16](<../../../../electron/ai/backend-reset.cjs#L16>)
- path.relative — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:16](<../../../../electron/ai/backend-reset.cjs#L16>)
- path.join — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:17](<../../../../electron/ai/backend-reset.cjs#L17>)
- (await fs.lstat(current)).isSymbolicLink — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:19](<../../../../electron/ai/backend-reset.cjs#L19>)
- fs.lstat — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:19](<../../../../electron/ai/backend-reset.cjs#L19>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-c90ed02a14e30edb"></a>

## inventory

[electron/ai/backend-reset.cjs:29](<../../../../electron/ai/backend-reset.cjs#L29>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Lists only real files/directories below one verified reset target; refuses links instead of following them during removal.

Purpose evidence: jsdoc.

Lexical owner: [electron/ai/backend-reset.cjs](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-8a7b8700411de35c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [inventory](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-c90ed02a14e30edb>) — [electron/ai/backend-reset.cjs:42](<../../../../electron/ai/backend-reset.cjs#L42>)

**Called by (statically resolved):**

- [inventory](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-c90ed02a14e30edb>) — [electron/ai/backend-reset.cjs:42](<../../../../electron/ai/backend-reset.cjs#L42>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:125](<../../../../electron/ai/backend-reset.cjs#L125>)

Unresolved / external call sites: 9.

- fs.readdir — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:32](<../../../../electron/ai/backend-reset.cjs#L32>)
- entry.isSymbolicLink — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:39](<../../../../electron/ai/backend-reset.cjs#L39>)
- Error — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:40](<../../../../electron/ai/backend-reset.cjs#L40>)
- path.join — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:41](<../../../../electron/ai/backend-reset.cjs#L41>)
- entry.isDirectory — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:42](<../../../../electron/ai/backend-reset.cjs#L42>)
- files.push — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:42](<../../../../electron/ai/backend-reset.cjs#L42>)
- entry.isFile — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:43](<../../../../electron/ai/backend-reset.cjs#L43>)
- files.push — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:43](<../../../../electron/ai/backend-reset.cjs#L43>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-aff3b9b7c787a88f"></a>

## optional

[electron/ai/backend-reset.cjs:50](<../../../../electron/ai/backend-reset.cjs#L50>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Reads a known optional configuration file. Invalid JSON aborts the reset before mutation.

Purpose evidence: jsdoc.

Lexical owner: [electron/ai/backend-reset.cjs](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-8a7b8700411de35c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:100](<../../../../electron/ai/backend-reset.cjs#L100>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:101](<../../../../electron/ai/backend-reset.cjs#L101>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:128](<../../../../electron/ai/backend-reset.cjs#L128>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:170](<../../../../electron/ai/backend-reset.cjs#L170>)

Unresolved / external call sites: 2.

- JSON.parse — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:52](<../../../../electron/ai/backend-reset.cjs#L52>)
- fs.readFile — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:52](<../../../../electron/ai/backend-reset.cjs#L52>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-00bd9d033d686013"></a>

## hashFile

[electron/ai/backend-reset.cjs:60](<../../../../electron/ai/backend-reset.cjs#L60>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Hashes retained state in bounded stream chunks. Read errors abort reset verification.

Purpose evidence: jsdoc.

Lexical owner: [electron/ai/backend-reset.cjs](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-8a7b8700411de35c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:114](<../../../../electron/ai/backend-reset.cjs#L114>)
- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:167](<../../../../electron/ai/backend-reset.cjs#L167>)

Unresolved / external call sites: 4.

- createHash — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:61](<../../../../electron/ai/backend-reset.cjs#L61>)
- createReadStream — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:62](<../../../../electron/ai/backend-reset.cjs#L62>)
- hash.update — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:62](<../../../../electron/ai/backend-reset.cjs#L62>)
- hash.digest — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:63](<../../../../electron/ai/backend-reset.cjs#L63>)

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-514309030c1ec5ac"></a>

## resetBackend

[electron/ai/backend-reset.cjs:67](<../../../../electron/ai/backend-reset.cjs#L67>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Plans or applies the explicitly requested history/provider reset. Preserves definitions, construction, assignments and source/index/Identity data; never decrypts credentials or calls a provider.

Purpose evidence: jsdoc.

Exported as: resetBackend ([electron/ai/backend-reset.cjs:1](<../../../../electron/ai/backend-reset.cjs#L1>)).

Lexical owner: [electron/ai/backend-reset.cjs](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-8a7b8700411de35c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| { profile, vault, apply = false } | { profile: any; vault: any; apply?: boolean; } | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) — [electron/ai/backend-reset.cjs:98](<../../../../electron/ai/backend-reset.cjs#L98>)
- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) — [electron/ai/backend-reset.cjs:99](<../../../../electron/ai/backend-reset.cjs#L99>)
- [optional](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-aff3b9b7c787a88f>) — [electron/ai/backend-reset.cjs:100](<../../../../electron/ai/backend-reset.cjs#L100>)
- [optional](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-aff3b9b7c787a88f>) — [electron/ai/backend-reset.cjs:101](<../../../../electron/ai/backend-reset.cjs#L101>)
- [validateCredentialState](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-731a1033b83097a0>) — [electron/ai/backend-reset.cjs:102](<../../../../electron/ai/backend-reset.cjs#L102>)
- [validateSettings](<atlas-symbol-file-electron--ai--model-registry.cjs.md#s-f1f9d1092d51054a>) — [electron/ai/backend-reset.cjs:103](<../../../../electron/ai/backend-reset.cjs#L103>)
- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) — [electron/ai/backend-reset.cjs:105](<../../../../electron/ai/backend-reset.cjs#L105>)
- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) — [electron/ai/backend-reset.cjs:106](<../../../../electron/ai/backend-reset.cjs#L106>)
- [hashFile](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-00bd9d033d686013>) — [electron/ai/backend-reset.cjs:114](<../../../../electron/ai/backend-reset.cjs#L114>)
- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) — [electron/ai/backend-reset.cjs:120](<../../../../electron/ai/backend-reset.cjs#L120>)
- [inventory](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-c90ed02a14e30edb>) — [electron/ai/backend-reset.cjs:125](<../../../../electron/ai/backend-reset.cjs#L125>)
- [optional](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-aff3b9b7c787a88f>) — [electron/ai/backend-reset.cjs:128](<../../../../electron/ai/backend-reset.cjs#L128>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/ai/backend-reset.cjs:150](<../../../../electron/ai/backend-reset.cjs#L150>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/ai/backend-reset.cjs:155](<../../../../electron/ai/backend-reset.cjs#L155>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/ai/backend-reset.cjs:164](<../../../../electron/ai/backend-reset.cjs#L164>)
- [hashFile](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-00bd9d033d686013>) — [electron/ai/backend-reset.cjs:167](<../../../../electron/ai/backend-reset.cjs#L167>)
- [optional](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-aff3b9b7c787a88f>) — [electron/ai/backend-reset.cjs:170](<../../../../electron/ai/backend-reset.cjs#L170>)

**Called by (statically resolved):**

- [&lt;anonymous@129:89&gt;](<atlas-symbol-file-electron--ai--agents--entity-agents.test.cjs.md#s-00d7fc9177096664>) — [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>)
- [&lt;anonymous@77:89&gt;](<atlas-symbol-file-electron--ai--backend-audit.test.cjs.md#s-2b329a7382c5a6fb>) — [electron/ai/backend-audit.test.cjs:87](<../../../../electron/ai/backend-audit.test.cjs#L87>)
- [&lt;anonymous@96:65&gt;](<atlas-symbol-file-electron--ai--backend-audit.test.cjs.md#s-a94d01819c5fe5a5>) — [electron/ai/backend-audit.test.cjs:99](<../../../../electron/ai/backend-audit.test.cjs#L99>)
- [&lt;anonymous@109:67&gt;](<atlas-symbol-file-electron--ai--backend-audit.test.cjs.md#s-2ed6410f2f314d5d>) — [electron/ai/backend-audit.test.cjs:121](<../../../../electron/ai/backend-audit.test.cjs#L121>)
- [&lt;anonymous@126:117&gt;](<atlas-symbol-file-electron--ai--backend-audit.test.cjs.md#s-fca752fd38ef2937>) — [electron/ai/backend-audit.test.cjs:132](<../../../../electron/ai/backend-audit.test.cjs#L132>)
- [&lt;anonymous@126:117&gt;](<atlas-symbol-file-electron--ai--backend-audit.test.cjs.md#s-fca752fd38ef2937>) — [electron/ai/backend-audit.test.cjs:144](<../../../../electron/ai/backend-audit.test.cjs#L144>)
- [&lt;anonymous@96:109&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-aa052c7fcb08e02a>) — [electron/ai/backend-reset.test.cjs:101](<../../../../electron/ai/backend-reset.test.cjs#L101>)
- [&lt;anonymous@96:109&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-aa052c7fcb08e02a>) — [electron/ai/backend-reset.test.cjs:107](<../../../../electron/ai/backend-reset.test.cjs#L107>)
- [&lt;anonymous@96:109&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-aa052c7fcb08e02a>) — [electron/ai/backend-reset.test.cjs:127](<../../../../electron/ai/backend-reset.test.cjs#L127>)
- [&lt;anonymous@134:76&gt;](<atlas-symbol-file-electron--ai--backend-reset.test.cjs.md#s-2432f5aed3f89aea>) — [electron/ai/backend-reset.test.cjs:144](<../../../../electron/ai/backend-reset.test.cjs#L144>)
- [main](<atlas-symbol-file-scripts--operator--reset-universe-chat.cjs.md#s-24e907d1d47631f9>) — [scripts/operator/reset-universe-chat.cjs:11](<../../../../scripts/operator/reset-universe-chat.cjs#L11>)

Unresolved / external call sites: 33.

- fs.realpath — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:68](<../../../../electron/ai/backend-reset.cjs#L68>)
- fs.realpath — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:69](<../../../../electron/ai/backend-reset.cjs#L69>)
- profile.startsWith — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:72](<../../../../electron/ai/backend-reset.cjs#L72>)
- vault.startsWith — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:73](<../../../../electron/ai/backend-reset.cjs#L73>)
- Error — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:75](<../../../../electron/ai/backend-reset.cjs#L75>)
- path.join — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:77](<../../../../electron/ai/backend-reset.cjs#L77>)
- path.join — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:78](<../../../../electron/ai/backend-reset.cjs#L78>)
- path.join — external-or-dynamic-dispatch; [electron/ai/backend-reset.cjs:79](<../../../../electron/ai/backend-reset.cjs#L79>)
- 25 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — static-call-site; coverage not established.
- [electron/ai/backend-audit.test.cjs:87](<../../../../electron/ai/backend-audit.test.cjs#L87>) — static-call-site; coverage not established.
- [electron/ai/backend-audit.test.cjs:99](<../../../../electron/ai/backend-audit.test.cjs#L99>) — static-call-site; coverage not established.
- [electron/ai/backend-audit.test.cjs:121](<../../../../electron/ai/backend-audit.test.cjs#L121>) — static-call-site; coverage not established.
- [electron/ai/backend-audit.test.cjs:132](<../../../../electron/ai/backend-audit.test.cjs#L132>) — static-call-site; coverage not established.
- [electron/ai/backend-audit.test.cjs:144](<../../../../electron/ai/backend-audit.test.cjs#L144>) — static-call-site; coverage not established.
- [electron/ai/backend-reset.test.cjs:101](<../../../../electron/ai/backend-reset.test.cjs#L101>) — static-call-site; coverage not established.
- [electron/ai/backend-reset.test.cjs:107](<../../../../electron/ai/backend-reset.test.cjs#L107>) — static-call-site; coverage not established.
- [electron/ai/backend-reset.test.cjs:127](<../../../../electron/ai/backend-reset.test.cjs#L127>) — static-call-site; coverage not established.
- [electron/ai/backend-reset.test.cjs:144](<../../../../electron/ai/backend-reset.test.cjs#L144>) — static-call-site; coverage not established.
- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-6cc5479a97cee9c9"></a>

## resetBackend.&lt;anonymous@82:17&gt;

[electron/ai/backend-reset.cjs:82](<../../../../electron/ai/backend-reset.cjs#L82>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| relative | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) — [electron/ai/backend-reset.cjs:82](<../../../../electron/ai/backend-reset.cjs#L82>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-ab5bae290c1454d0"></a>

## resetBackend.&lt;anonymous@86:20&gt;

[electron/ai/backend-reset.cjs:86](<../../../../electron/ai/backend-reset.cjs#L86>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| relative | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [target](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-400fc36f1e396731>) — [electron/ai/backend-reset.cjs:86](<../../../../electron/ai/backend-reset.cjs#L86>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.

<a id="s-f3eaf5e82ab3695f"></a>

## resetBackend.&lt;anonymous@137:7&gt;

[electron/ai/backend-reset.cjs:137](<../../../../electron/ai/backend-reset.cjs#L137>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| sum | any | compiler-inferred | required |
| item | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/agents/entity-agents.test.cjs:138](<../../../../electron/ai/agents/entity-agents.test.cjs#L138>) — file-import-only; coverage not established.
- [electron/ai/backend-audit.test.cjs:10](<../../../../electron/ai/backend-audit.test.cjs#L10>) — file-import-only; coverage not established.
- [electron/ai/backend-reset.test.cjs:6](<../../../../electron/ai/backend-reset.test.cjs#L6>) — file-import-only; coverage not established.
