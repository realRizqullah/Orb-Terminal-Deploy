# electron/ai/credential-store.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/credential-store.cjs:1](<../../../../electron/ai/credential-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/credential-store.cjs](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51bf10c31e41a7f0>) (Module)
- [schema](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-d39f126b5538dbe2>) (SchemaBinding)
- [validateCredentialState](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-731a1033b83097a0>) (FunctionDeclaration)
- [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>) (ClassDeclaration)
- [CredentialStore.constructor](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-c3ec2387b1e982dc>) (Constructor)
- [CredentialStore.available](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-5d79dce1672016ec>) (MethodDeclaration)
- [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) (MethodDeclaration)
- [CredentialStore.status](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-6deac3cdad9379fd>) (MethodDeclaration)
- [CredentialStore.save](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-90de1f87bcc17c41>) (MethodDeclaration)
- [CredentialStore.save.&lt;anonymous@90:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-bbfc70920175a20a>) (ArrowFunction)
- [CredentialStore.remove](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-0d88914ec492727c>) (MethodDeclaration)
- [CredentialStore.remove.&lt;anonymous@113:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51efeca07e433874>) (ArrowFunction)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) (MethodDeclaration)

<a id="s-51bf10c31e41a7f0"></a>

## electron/ai/credential-store.cjs

[electron/ai/credential-store.cjs:1](<../../../../electron/ai/credential-store.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [electron/ai/credential-store.cjs:1](<../../../../electron/ai/credential-store.cjs#L1>)
- require — module-loader; [electron/ai/credential-store.cjs:2](<../../../../electron/ai/credential-store.cjs#L2>)
- require — module-loader; [electron/ai/credential-store.cjs:9](<../../../../electron/ai/credential-store.cjs#L9>)
- require — module-loader; [electron/ai/credential-store.cjs:10](<../../../../electron/ai/credential-store.cjs#L10>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-d39f126b5538dbe2"></a>

## schema

[electron/ai/credential-store.cjs:11](<../../../../electron/ai/credential-store.cjs#L11>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/credential-store.cjs](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51bf10c31e41a7f0>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 23.

- z .object({ schemaVersion: z.literal(1), gemini: z .string() .max(16384) .regex(/^&#91;A-Za-z0-9+/&#93;+={0,2}$/) .nullable(), }) .extend({ huggingface: z .string() .max(16384) .regex(/^&#91;A — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:11](<../../../../electron/ai/credential-store.cjs#L11>)
- z .object({ schemaVersion: z.literal(1), gemini: z .string() .max(16384) .regex(/^&#91;A-Za-z0-9+/&#93;+={0,2}$/) .nullable(), }) .extend — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:11](<../../../../electron/ai/credential-store.cjs#L11>)
- z .object — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:11](<../../../../electron/ai/credential-store.cjs#L11>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:13](<../../../../electron/ai/credential-store.cjs#L13>)
- z .string() .max(16384) .regex(/^&#91;A-Za-z0-9+/&#93;+={0,2}$/) .nullable — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:14](<../../../../electron/ai/credential-store.cjs#L14>)
- z .string() .max(16384) .regex — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:14](<../../../../electron/ai/credential-store.cjs#L14>)
- z .string() .max — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:14](<../../../../electron/ai/credential-store.cjs#L14>)
- z .string — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:14](<../../../../electron/ai/credential-store.cjs#L14>)
- 15 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-731a1033b83097a0"></a>

## validateCredentialState

[electron/ai/credential-store.cjs:43](<../../../../electron/ai/credential-store.cjs#L43>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Validates encrypted storage metadata without decrypting or exposing invalid field values. Used by normal reads and reset preflight; malformed state throws a safe storage error.

Purpose evidence: jsdoc.

Exported as: validateCredentialState ([electron/ai/credential-store.cjs:1](<../../../../electron/ai/credential-store.cjs#L1>)).

Lexical owner: [electron/ai/credential-store.cjs](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51bf10c31e41a7f0>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| value | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/credential-store.cjs:46](<../../../../electron/ai/credential-store.cjs#L46>)

**Called by (statically resolved):**

- [resetBackend](<atlas-symbol-file-electron--ai--backend-reset.cjs.md#s-514309030c1ec5ac>) — [electron/ai/backend-reset.cjs:102](<../../../../electron/ai/backend-reset.cjs#L102>)

Unresolved / external call sites: 1.

- schema.safeParse — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:44](<../../../../electron/ai/credential-store.cjs#L44>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-ceace3674828cd5c"></a>

## CredentialStore

[electron/ai/credential-store.cjs:53](<../../../../electron/ai/credential-store.cjs#L53>) · ClassDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: CredentialStore ([electron/ai/credential-store.cjs:1](<../../../../electron/ai/credential-store.cjs#L1>)).

Lexical owner: [electron/ai/credential-store.cjs](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51bf10c31e41a7f0>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-c3ec2387b1e982dc"></a>

## CredentialStore.constructor

[electron/ai/credential-store.cjs:54](<../../../../electron/ai/credential-store.cjs#L54>) · Constructor · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| directory | any | compiler-inferred | required |
| safeStorage | any | compiler-inferred | required |

Returns: CredentialStore (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [serialQueue](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-1356bc7897b9f19e>) — [electron/ai/credential-store.cjs:57](<../../../../electron/ai/credential-store.cjs#L57>)

**Called by (statically resolved):**

- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:17](<../../../../electron/ai/credential-store.test.cjs#L17>)
- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:28](<../../../../electron/ai/credential-store.test.cjs#L28>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:44](<../../../../electron/ai/credential-store.test.cjs#L44>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:48](<../../../../electron/ai/credential-store.test.cjs#L48>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:98](<../../../../electron/ai/credential-store.test.cjs#L98>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:108](<../../../../electron/ai/credential-store.test.cjs#L108>)
- [&lt;anonymous@155:22&gt;](<atlas-symbol-file-electron--main.cjs.md#s-636c9c969938dc30>) — [electron/main.cjs:194](<../../../../electron/main.cjs#L194>)
- [scripts/diagnostics/nvidia-thinking-probe-main.cjs](<atlas-symbol-file-scripts--diagnostics--nvidia-thinking-probe-main.cjs.md#s-1efccda01078e61d>) — [scripts/diagnostics/nvidia-thinking-probe-main.cjs:46](<../../../../scripts/diagnostics/nvidia-thinking-probe-main.cjs#L46>)

Unresolved / external call sites: 1.

- path.join — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:55](<../../../../electron/ai/credential-store.cjs#L55>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:17](<../../../../electron/ai/credential-store.test.cjs#L17>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:28](<../../../../electron/ai/credential-store.test.cjs#L28>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:44](<../../../../electron/ai/credential-store.test.cjs#L44>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:48](<../../../../electron/ai/credential-store.test.cjs#L48>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:98](<../../../../electron/ai/credential-store.test.cjs#L98>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:108](<../../../../electron/ai/credential-store.test.cjs#L108>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-5d79dce1672016ec"></a>

## CredentialStore.available

[electron/ai/credential-store.cjs:59](<../../../../electron/ai/credential-store.cjs#L59>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [CredentialStore.status](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-6deac3cdad9379fd>) — [electron/ai/credential-store.cjs:85](<../../../../electron/ai/credential-store.cjs#L85>)
- [CredentialStore.save.&lt;anonymous@90:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-bbfc70920175a20a>) — [electron/ai/credential-store.cjs:91](<../../../../electron/ai/credential-store.cjs#L91>)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) — [electron/ai/credential-store.cjs:130](<../../../../electron/ai/credential-store.cjs#L130>)

Unresolved / external call sites: 2.

- this.encryption.isEncryptionAvailable — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:61](<../../../../electron/ai/credential-store.cjs#L61>)
- this.encryption.getSelectedStorageBackend — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:62](<../../../../electron/ai/credential-store.cjs#L62>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-f2534d2eb1417e1f"></a>

## CredentialStore.read

[electron/ai/credential-store.cjs:66](<../../../../electron/ai/credential-store.cjs#L66>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Reads and validates encrypted configuration without decrypting keys; missing state gets an empty schema and malformed storage produces a content-free error.

Purpose evidence: jsdoc.

Lexical owner: [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-ff8f80da3d9f62f7>) — [electron/ai/credential-store.cjs:68](<../../../../electron/ai/credential-store.cjs#L68>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/credential-store.cjs:74](<../../../../electron/ai/credential-store.cjs#L74>)

**Called by (statically resolved):**

- [CredentialStore.status](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-6deac3cdad9379fd>) — [electron/ai/credential-store.cjs:82](<../../../../electron/ai/credential-store.cjs#L82>)
- [CredentialStore.save.&lt;anonymous@90:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-bbfc70920175a20a>) — [electron/ai/credential-store.cjs:96](<../../../../electron/ai/credential-store.cjs#L96>)
- [CredentialStore.remove.&lt;anonymous@113:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51efeca07e433874>) — [electron/ai/credential-store.cjs:114](<../../../../electron/ai/credential-store.cjs#L114>)
- [CredentialStore.get](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-99efcd0ee33c1552>) — [electron/ai/credential-store.cjs:124](<../../../../electron/ai/credential-store.cjs#L124>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:129](<../../../../electron/ai/credential-store.test.cjs#L129>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:129](<../../../../electron/ai/credential-store.test.cjs#L129>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-6deac3cdad9379fd"></a>

## CredentialStore.status

[electron/ai/credential-store.cjs:80](<../../../../electron/ai/credential-store.cjs#L80>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| providerId | string | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/credential-store.cjs:81](<../../../../electron/ai/credential-store.cjs#L81>)
- [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) — [electron/ai/credential-store.cjs:82](<../../../../electron/ai/credential-store.cjs#L82>)
- [CredentialStore.available](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-5d79dce1672016ec>) — [electron/ai/credential-store.cjs:85](<../../../../electron/ai/credential-store.cjs#L85>)

**Called by (statically resolved):**

- [CredentialStore.save.&lt;anonymous@90:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-bbfc70920175a20a>) — [electron/ai/credential-store.cjs:108](<../../../../electron/ai/credential-store.cjs#L108>)
- [CredentialStore.remove.&lt;anonymous@113:23&gt;](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-51efeca07e433874>) — [electron/ai/credential-store.cjs:117](<../../../../electron/ai/credential-store.cjs#L117>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:46](<../../../../electron/ai/credential-store.test.cjs#L46>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:99](<../../../../electron/ai/credential-store.test.cjs#L99>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:127](<../../../../electron/ai/credential-store.test.cjs#L127>)

Unresolved / external call sites: 1.

- Boolean — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:84](<../../../../electron/ai/credential-store.cjs#L84>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:46](<../../../../electron/ai/credential-store.test.cjs#L46>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:99](<../../../../electron/ai/credential-store.test.cjs#L99>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:127](<../../../../electron/ai/credential-store.test.cjs#L127>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-90de1f87bcc17c41"></a>

## CredentialStore.save

[electron/ai/credential-store.cjs:88](<../../../../electron/ai/credential-store.cjs#L88>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parseCredential](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-b69a42e30e64ae53>) — [electron/ai/credential-store.cjs:89](<../../../../electron/ai/credential-store.cjs#L89>)

**Called by (statically resolved):**

- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:18](<../../../../electron/ai/credential-store.test.cjs#L18>)
- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:19](<../../../../electron/ai/credential-store.test.cjs#L19>)
- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:20](<../../../../electron/ai/credential-store.test.cjs#L20>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:45](<../../../../electron/ai/credential-store.test.cjs#L45>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:47](<../../../../electron/ai/credential-store.test.cjs#L47>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:102](<../../../../electron/ai/credential-store.test.cjs#L102>)
- [&lt;anonymous@88:111&gt;.&lt;anonymous@112:5&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-7f1a4a9e0ba4a5d9>) — [electron/ai/credential-store.test.cjs:112](<../../../../electron/ai/credential-store.test.cjs#L112>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:120](<../../../../electron/ai/credential-store.test.cjs#L120>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:134](<../../../../electron/ai/credential-store.test.cjs#L134>)

Unresolved / external call sites: 1.

- this.queue — signature-only-candidate; [electron/ai/credential-store.cjs:90](<../../../../electron/ai/credential-store.cjs#L90>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:18](<../../../../electron/ai/credential-store.test.cjs#L18>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:19](<../../../../electron/ai/credential-store.test.cjs#L19>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:20](<../../../../electron/ai/credential-store.test.cjs#L20>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:45](<../../../../electron/ai/credential-store.test.cjs#L45>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:47](<../../../../electron/ai/credential-store.test.cjs#L47>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:102](<../../../../electron/ai/credential-store.test.cjs#L102>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:112](<../../../../electron/ai/credential-store.test.cjs#L112>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:120](<../../../../electron/ai/credential-store.test.cjs#L120>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:134](<../../../../electron/ai/credential-store.test.cjs#L134>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-bbfc70920175a20a"></a>

## CredentialStore.save.&lt;anonymous@90:23&gt;

[electron/ai/credential-store.cjs:90](<../../../../electron/ai/credential-store.cjs#L90>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [CredentialStore.save](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-90de1f87bcc17c41>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [CredentialStore.available](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-5d79dce1672016ec>) — [electron/ai/credential-store.cjs:91](<../../../../electron/ai/credential-store.cjs#L91>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/credential-store.cjs:92](<../../../../electron/ai/credential-store.cjs#L92>)
- [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) — [electron/ai/credential-store.cjs:96](<../../../../electron/ai/credential-store.cjs#L96>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/credential-store.cjs:102](<../../../../electron/ai/credential-store.cjs#L102>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/ai/credential-store.cjs:107](<../../../../electron/ai/credential-store.cjs#L107>)
- [CredentialStore.status](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-6deac3cdad9379fd>) — [electron/ai/credential-store.cjs:108](<../../../../electron/ai/credential-store.cjs#L108>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- this.encryption .encryptString(apiKey) .toString — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:98](<../../../../electron/ai/credential-store.cjs#L98>)
- this.encryption .encryptString — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:98](<../../../../electron/ai/credential-store.cjs#L98>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-0d88914ec492727c"></a>

## CredentialStore.remove

[electron/ai/credential-store.cjs:111](<../../../../electron/ai/credential-store.cjs#L111>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/credential-store.cjs:112](<../../../../electron/ai/credential-store.cjs#L112>)

**Called by (statically resolved):**

- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:30](<../../../../electron/ai/credential-store.test.cjs#L30>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:55](<../../../../electron/ai/credential-store.test.cjs#L55>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:126](<../../../../electron/ai/credential-store.test.cjs#L126>)

Unresolved / external call sites: 1.

- this.queue — signature-only-candidate; [electron/ai/credential-store.cjs:113](<../../../../electron/ai/credential-store.cjs#L113>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:30](<../../../../electron/ai/credential-store.test.cjs#L30>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:55](<../../../../electron/ai/credential-store.test.cjs#L55>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:126](<../../../../electron/ai/credential-store.test.cjs#L126>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-51efeca07e433874"></a>

## CredentialStore.remove.&lt;anonymous@113:23&gt;

[electron/ai/credential-store.cjs:113](<../../../../electron/ai/credential-store.cjs#L113>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [CredentialStore.remove](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-0d88914ec492727c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) — [electron/ai/credential-store.cjs:114](<../../../../electron/ai/credential-store.cjs#L114>)
- [writeJson](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9f4a72bcae949d72>) — [electron/ai/credential-store.cjs:116](<../../../../electron/ai/credential-store.cjs#L116>)
- [CredentialStore.status](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-6deac3cdad9379fd>) — [electron/ai/credential-store.cjs:117](<../../../../electron/ai/credential-store.cjs#L117>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.

<a id="s-99efcd0ee33c1552"></a>

## CredentialStore.get

[electron/ai/credential-store.cjs:122](<../../../../electron/ai/credential-store.cjs#L122>) · MethodDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Decrypts only the selected provider key through OS storage; missing or invalid credentials fail without returning ciphertext or parser details.

Purpose evidence: jsdoc.

Lexical owner: [CredentialStore](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-ceace3674828cd5c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| providerId | string | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/credential-store.cjs:123](<../../../../electron/ai/credential-store.cjs#L123>)
- [CredentialStore.read](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-f2534d2eb1417e1f>) — [electron/ai/credential-store.cjs:124](<../../../../electron/ai/credential-store.cjs#L124>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/credential-store.cjs:126](<../../../../electron/ai/credential-store.cjs#L126>)
- [CredentialStore.available](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-5d79dce1672016ec>) — [electron/ai/credential-store.cjs:130](<../../../../electron/ai/credential-store.cjs#L130>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/credential-store.cjs:131](<../../../../electron/ai/credential-store.cjs#L131>)
- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/credential-store.cjs:136](<../../../../electron/ai/credential-store.cjs#L136>)
- [ModelRuntimeError.constructor](<atlas-symbol-file-electron--shared--runtime-errors.cjs.md#s-66422d0cde496ce3>) — [electron/ai/credential-store.cjs:143](<../../../../electron/ai/credential-store.cjs#L143>)

**Called by (statically resolved):**

- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:29](<../../../../electron/ai/credential-store.test.cjs#L29>)
- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:31](<../../../../electron/ai/credential-store.test.cjs#L31>)
- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:32](<../../../../electron/ai/credential-store.test.cjs#L32>)
- [&lt;anonymous@9:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-aad1779139eb9465>) — [electron/ai/credential-store.test.cjs:33](<../../../../electron/ai/credential-store.test.cjs#L33>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:49](<../../../../electron/ai/credential-store.test.cjs#L49>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:50](<../../../../electron/ai/credential-store.test.cjs#L50>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:56](<../../../../electron/ai/credential-store.test.cjs#L56>)
- [&lt;anonymous@36:90&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-974e4ec44b888715>) — [electron/ai/credential-store.test.cjs:57](<../../../../electron/ai/credential-store.test.cjs#L57>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:100](<../../../../electron/ai/credential-store.test.cjs#L100>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:108](<../../../../electron/ai/credential-store.test.cjs#L108>)
- [&lt;anonymous@88:111&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-cf72c2b16faedb2f>) — [electron/ai/credential-store.test.cjs:125](<../../../../electron/ai/credential-store.test.cjs#L125>)

Unresolved / external call sites: 2.

- this.encryption.decryptString — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:138](<../../../../electron/ai/credential-store.cjs#L138>)
- Buffer.from — external-or-dynamic-dispatch; [electron/ai/credential-store.cjs:139](<../../../../electron/ai/credential-store.cjs#L139>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:29](<../../../../electron/ai/credential-store.test.cjs#L29>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:31](<../../../../electron/ai/credential-store.test.cjs#L31>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:32](<../../../../electron/ai/credential-store.test.cjs#L32>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:33](<../../../../electron/ai/credential-store.test.cjs#L33>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:49](<../../../../electron/ai/credential-store.test.cjs#L49>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:50](<../../../../electron/ai/credential-store.test.cjs#L50>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:56](<../../../../electron/ai/credential-store.test.cjs#L56>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:57](<../../../../electron/ai/credential-store.test.cjs#L57>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:100](<../../../../electron/ai/credential-store.test.cjs#L100>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:108](<../../../../electron/ai/credential-store.test.cjs#L108>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:125](<../../../../electron/ai/credential-store.test.cjs#L125>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:6](<../../../../electron/ai/credential-store.test.cjs#L6>) — file-import-only; coverage not established.
- [scripts/acceptance/electron-entity-runtime-live-main.cjs:15](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L15>) — file-import-only; coverage not established.
