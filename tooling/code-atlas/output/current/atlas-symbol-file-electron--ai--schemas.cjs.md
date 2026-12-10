# electron/ai/schemas.cjs: symbols

[Atlas](<atlas-index.md>) / [Retained AI runtime](<atlas-module-ai-runtime.md>) / [electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>) (Module)
- [providerId](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-0cc761e7c918d390>) (SchemaBinding)
- [credentialInput](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-498dcf3f5bc309b9>) (SchemaBinding)
- [credentialProvider](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-825c894f9ec2c8a6>) (SchemaBinding)
- [parseCredential](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-b69a42e30e64ae53>) (FunctionDeclaration)
- [settingsSchema](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-8ba0e90781335f19>) (SchemaBinding)
- [settingsSchema.&lt;anonymous@63:11&gt;](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-a66127900a2feade>) (ArrowFunction)
- [settingsSchema.&lt;anonymous@65:5&gt;](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6c86ee84b752632d>) (ArrowFunction)
- [geminiModel](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-921c06bec1f7b775>) (SchemaBinding)
- [geminiPage](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-e713a4a7a50835af>) (SchemaBinding)
- [tokenCount](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-d14ec7fa599c6e72>) (SchemaBinding)
- [geminiChunk](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-1006ebe764b63685>) (SchemaBinding)

<a id="s-6693489ec78adeba"></a>

## electron/ai/schemas.cjs

[electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>) · Module · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- require — module-loader; [electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)
- require — module-loader; [electron/ai/schemas.cjs:5](<../../../../electron/ai/schemas.cjs#L5>)
- require — module-loader; [electron/ai/schemas.cjs:7](<../../../../electron/ai/schemas.cjs#L7>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-0cc761e7c918d390"></a>

## providerId

[electron/ai/schemas.cjs:11](<../../../../electron/ai/schemas.cjs#L11>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: providerId ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)).

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- z.enum — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:11](<../../../../electron/ai/schemas.cjs#L11>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-498dcf3f5bc309b9"></a>

## credentialInput

[electron/ai/schemas.cjs:18](<../../../../electron/ai/schemas.cjs#L18>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: credentialInput ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)).

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- z .object({ providerId: z.enum(&#91;"gemini", "nvidia", "openrouter"&#93;), apiKey: z .string() .trim() .min(10) .max(512) // Authorization keys (AQ.*) contain dots; legacy AIza keys do no — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:18](<../../../../electron/ai/schemas.cjs#L18>)
- z .object — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:18](<../../../../electron/ai/schemas.cjs#L18>)
- z.enum — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:20](<../../../../electron/ai/schemas.cjs#L20>)
- z .string() .trim() .min(10) .max(512) // Authorization keys (AQ.*) contain dots; legacy AIza keys do not. .regex — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:21](<../../../../electron/ai/schemas.cjs#L21>)
- z .string() .trim() .min(10) .max — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:21](<../../../../electron/ai/schemas.cjs#L21>)
- z .string() .trim() .min — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:21](<../../../../electron/ai/schemas.cjs#L21>)
- z .string() .trim — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:21](<../../../../electron/ai/schemas.cjs#L21>)
- z .string — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:21](<../../../../electron/ai/schemas.cjs#L21>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-825c894f9ec2c8a6"></a>

## credentialProvider

[electron/ai/schemas.cjs:30](<../../../../electron/ai/schemas.cjs#L30>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: credentialProvider ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)).

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- z .object({ providerId: z.enum(&#91;"gemini", "nvidia", "openrouter"&#93;), }) .strict — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:30](<../../../../electron/ai/schemas.cjs#L30>)
- z .object — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:30](<../../../../electron/ai/schemas.cjs#L30>)
- z.enum — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:32](<../../../../electron/ai/schemas.cjs#L32>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-b69a42e30e64ae53"></a>

## parseCredential

[electron/ai/schemas.cjs:36](<../../../../electron/ai/schemas.cjs#L36>) · FunctionDeclaration · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

Validates supported credential operations with content-free errors; retired infrastructure credentials cannot be configured.

Purpose evidence: jsdoc.

Exported as: parseCredential ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)).

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [parse](<atlas-symbol-file-electron--shared--validation.cjs.md#s-f29367528a73f24d>) — [electron/ai/schemas.cjs:37](<../../../../electron/ai/schemas.cjs#L37>)

**Called by (statically resolved):**

- [CredentialStore.save](<atlas-symbol-file-electron--ai--credential-store.cjs.md#s-90de1f87bcc17c41>) — [electron/ai/credential-store.cjs:89](<../../../../electron/ai/credential-store.cjs#L89>)
- [&lt;anonymous@60:107&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-d5e4abde66901bf1>) — [electron/ai/credential-store.test.cjs:66](<../../../../electron/ai/credential-store.test.cjs#L66>)
- [&lt;anonymous@60:107&gt;.&lt;anonymous@77:7&gt;](<atlas-symbol-file-electron--ai--credential-store.test.cjs.md#s-2b581fd4c57ce0b2>) — [electron/ai/credential-store.test.cjs:77](<../../../../electron/ai/credential-store.test.cjs#L77>)
- [registerAiIpc.&lt;anonymous@288:28&gt;.&lt;anonymous@289:23&gt;](<atlas-symbol-file-electron--ai--ipc.cjs.md#s-0178a032d2ce45a2>) — [electron/ai/ipc.cjs:290](<../../../../electron/ai/ipc.cjs#L290>)
- [ModelAccess.connect](<atlas-symbol-file-electron--ai--model-access.cjs.md#s-3cf8d263269c28d9>) — [electron/ai/model-access.cjs:70](<../../../../electron/ai/model-access.cjs#L70>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:66](<../../../../electron/ai/credential-store.test.cjs#L66>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:77](<../../../../electron/ai/credential-store.test.cjs#L77>) — static-call-site; coverage not established.
- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-8ba0e90781335f19"></a>

## settingsSchema

[electron/ai/schemas.cjs:48](<../../../../electron/ai/schemas.cjs#L48>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: settingsSchema ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)).

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 37.

- z .object({ schemaVersion: z.literal(1), providerId, modelId: z.string().min(1).max(200).nullable(), contextWindow: z.number().int().min(2048).max(REMOTE_CONTEXT_LIMIT), outputLimi — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:48](<../../../../electron/ai/schemas.cjs#L48>)
- z .object({ schemaVersion: z.literal(1), providerId, modelId: z.string().min(1).max(200).nullable(), contextWindow: z.number().int().min(2048).max(REMOTE_CONTEXT_LIMIT), outputLimi — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:48](<../../../../electron/ai/schemas.cjs#L48>)
- z .object({ schemaVersion: z.literal(1), providerId, modelId: z.string().min(1).max(200).nullable(), contextWindow: z.number().int().min(2048).max(REMOTE_CONTEXT_LIMIT), outputLimi — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:48](<../../../../electron/ai/schemas.cjs#L48>)
- z .object — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:48](<../../../../electron/ai/schemas.cjs#L48>)
- z.literal — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:50](<../../../../electron/ai/schemas.cjs#L50>)
- z.string().min(1).max(200).nullable — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:52](<../../../../electron/ai/schemas.cjs#L52>)
- z.string().min(1).max — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:52](<../../../../electron/ai/schemas.cjs#L52>)
- z.string().min — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:52](<../../../../electron/ai/schemas.cjs#L52>)
- 29 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-a66127900a2feade"></a>

## settingsSchema.&lt;anonymous@63:11&gt;

[electron/ai/schemas.cjs:63](<../../../../electron/ai/schemas.cjs#L63>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [settingsSchema](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-8ba0e90781335f19>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| v | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-6c86ee84b752632d"></a>

## settingsSchema.&lt;anonymous@65:5&gt;

[electron/ai/schemas.cjs:65](<../../../../electron/ai/schemas.cjs#L65>) · ArrowFunction · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [settingsSchema](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-8ba0e90781335f19>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| v | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-921c06bec1f7b775"></a>

## geminiModel

[electron/ai/schemas.cjs:67](<../../../../electron/ai/schemas.cjs#L67>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 20.

- z.object — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:67](<../../../../electron/ai/schemas.cjs#L67>)
- z .string() .regex(/^models\\/&#91;A-Za-z0-9._-&#93;+$/) .max — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:68](<../../../../electron/ai/schemas.cjs#L68>)
- z .string() .regex — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:68](<../../../../electron/ai/schemas.cjs#L68>)
- z .string — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:68](<../../../../electron/ai/schemas.cjs#L68>)
- z.string().max(200).optional — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:72](<../../../../electron/ai/schemas.cjs#L72>)
- z.string().max — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:72](<../../../../electron/ai/schemas.cjs#L72>)
- z.string — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:72](<../../../../electron/ai/schemas.cjs#L72>)
- z.array — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:73](<../../../../electron/ai/schemas.cjs#L73>)
- 12 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-e713a4a7a50835af"></a>

## geminiPage

[electron/ai/schemas.cjs:78](<../../../../electron/ai/schemas.cjs#L78>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: geminiPage ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)).

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- z.object — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:78](<../../../../electron/ai/schemas.cjs#L78>)
- z.array(geminiModel).max(1000).default — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:79](<../../../../electron/ai/schemas.cjs#L79>)
- z.array(geminiModel).max — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:79](<../../../../electron/ai/schemas.cjs#L79>)
- z.array — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:79](<../../../../electron/ai/schemas.cjs#L79>)
- z.string().max(4096).optional — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:80](<../../../../electron/ai/schemas.cjs#L80>)
- z.string().max — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:80](<../../../../electron/ai/schemas.cjs#L80>)
- z.string — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:80](<../../../../electron/ai/schemas.cjs#L80>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-d14ec7fa599c6e72"></a>

## tokenCount

[electron/ai/schemas.cjs:82](<../../../../electron/ai/schemas.cjs#L82>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- z.number().int().nonnegative().optional — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:82](<../../../../electron/ai/schemas.cjs#L82>)
- z.number().int().nonnegative — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:82](<../../../../electron/ai/schemas.cjs#L82>)
- z.number().int — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:82](<../../../../electron/ai/schemas.cjs#L82>)
- z.number — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:82](<../../../../electron/ai/schemas.cjs#L82>)

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.

<a id="s-1006ebe764b63685"></a>

## geminiChunk

[electron/ai/schemas.cjs:83](<../../../../electron/ai/schemas.cjs#L83>) · SchemaBinding · production · [Retained AI runtime](<atlas-module-ai-runtime.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: geminiChunk ([electron/ai/schemas.cjs:1](<../../../../electron/ai/schemas.cjs#L1>)).

Lexical owner: [electron/ai/schemas.cjs](<atlas-symbol-file-electron--ai--schemas.cjs.md#s-6693489ec78adeba>).

Contract evidence: zod-syntax-candidate. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 28.

- z.object — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:83](<../../../../electron/ai/schemas.cjs#L83>)
- z .array( z.object({ index: z.number().int().optional(), content: z .object({ parts: z .array( z.object({ text: z.string().optional(), thought: z.boolean().optional(), }), ) .optio — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:84](<../../../../electron/ai/schemas.cjs#L84>)
- z .array( z.object({ index: z.number().int().optional(), content: z .object({ parts: z .array( z.object({ text: z.string().optional(), thought: z.boolean().optional(), }), ) .optio — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:84](<../../../../electron/ai/schemas.cjs#L84>)
- z .array — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:84](<../../../../electron/ai/schemas.cjs#L84>)
- z.object — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:86](<../../../../electron/ai/schemas.cjs#L86>)
- z.number().int().optional — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:87](<../../../../electron/ai/schemas.cjs#L87>)
- z.number().int — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:87](<../../../../electron/ai/schemas.cjs#L87>)
- z.number — external-or-dynamic-dispatch; [electron/ai/schemas.cjs:87](<../../../../electron/ai/schemas.cjs#L87>)
- 20 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/ai/credential-store.test.cjs:7](<../../../../electron/ai/credential-store.test.cjs#L7>) — file-import-only; coverage not established.
- [tests/integration/architecture-contract.test.cjs:251](<../../../../tests/integration/architecture-contract.test.cjs#L251>) — file-import-only; coverage not established.
