# features/worldview/entities.ts: symbols

[Atlas](<atlas-index.md>) / [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>) / [features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>) (Module)
- [CHIP_HALF_SIZE](<atlas-symbol-file-features--worldview--entities.ts.md#s-dabb54245e3f599c>) (VariableDeclaration)
- [CHIP_THICKNESS](<atlas-symbol-file-features--worldview--entities.ts.md#s-eb254807f0d8fbdf>) (VariableDeclaration)
- [DEFAULT_CHIP_COLOR](<atlas-symbol-file-features--worldview--entities.ts.md#s-58bb934d374b15fb>) (VariableDeclaration)
- [KnowledgeMenu](<atlas-symbol-file-features--worldview--entities.ts.md#s-167fc1fa78541d16>) (TypeAliasDeclaration)
- [DEFAULT_KNOWLEDGE_MENUS](<atlas-symbol-file-features--worldview--entities.ts.md#s-572c93aa85f50524>) (VariableDeclaration)
- [WorldViewEntity](<atlas-symbol-file-features--worldview--entities.ts.md#s-64ee42badef833fe>) (TypeAliasDeclaration)
- [EntityDraft](<atlas-symbol-file-features--worldview--entities.ts.md#s-1552e0a17ea08fbc>) (TypeAliasDeclaration)
- [suggestEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-75334e04a182eb6c>) (FunctionDeclaration)
- [suggestEntityTags.scoreWords](<atlas-symbol-file-features--worldview--entities.ts.md#s-b782b5eb54f0a884>) (FunctionDeclaration)
- [suggestEntityTags.&lt;anonymous@78:81&gt;](<atlas-symbol-file-features--worldview--entities.ts.md#s-3464563bd9c80e1f>) (ArrowFunction)
- [suggestEntityTags.&lt;anonymous@84:81&gt;](<atlas-symbol-file-features--worldview--entities.ts.md#s-30c3f987ea12f2ed>) (ArrowFunction)
- [parseEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-d1ad03293a7509c4>) (FunctionDeclaration)
- [snapEntityPosition](<atlas-symbol-file-features--worldview--entities.ts.md#s-852a56870d16ebdf>) (FunctionDeclaration)
- [entityPositionsOverlap](<atlas-symbol-file-features--worldview--entities.ts.md#s-c45080b3b2823164>) (FunctionDeclaration)
- [findAvailableEntityPosition](<atlas-symbol-file-features--worldview--entities.ts.md#s-9b9b54a17effb84a>) (FunctionDeclaration)

<a id="s-ec46195c2d370799"></a>

## features/worldview/entities.ts

[features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>) · Module · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- Set — external-or-dynamic-dispatch; [features/worldview/entities.ts:34](<../../../../features/worldview/entities.ts#L34>)
- "a an and are as at be by for from in is it of on or the to with file files document documents".split — external-or-dynamic-dispatch; [features/worldview/entities.ts:35](<../../../../features/worldview/entities.ts#L35>)

**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-dabb54245e3f599c"></a>

## CHIP_HALF_SIZE

[features/worldview/entities.ts:5](<../../../../features/worldview/entities.ts#L5>) · VariableDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

A entity covers two world units on each axis, with its center anchored to an integer cell.

Purpose evidence: jsdoc.

Exported as: CHIP_HALF_SIZE ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-eb254807f0d8fbdf"></a>

## CHIP_THICKNESS

[features/worldview/entities.ts:6](<../../../../features/worldview/entities.ts#L6>) · VariableDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: CHIP_THICKNESS ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-58bb934d374b15fb"></a>

## DEFAULT_CHIP_COLOR

[features/worldview/entities.ts:7](<../../../../features/worldview/entities.ts#L7>) · VariableDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: DEFAULT_CHIP_COLOR ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-167fc1fa78541d16"></a>

## KnowledgeMenu

[features/worldview/entities.ts:8](<../../../../features/worldview/entities.ts#L8>) · TypeAliasDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: KnowledgeMenu ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-572c93aa85f50524"></a>

## DEFAULT_KNOWLEDGE_MENUS

[features/worldview/entities.ts:9](<../../../../features/worldview/entities.ts#L9>) · VariableDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: DEFAULT_KNOWLEDGE_MENUS ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-64ee42badef833fe"></a>

## WorldViewEntity

[features/worldview/entities.ts:12](<../../../../features/worldview/entities.ts#L12>) · TypeAliasDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: WorldViewEntity ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-1552e0a17ea08fbc"></a>

## EntityDraft

[features/worldview/entities.ts:28](<../../../../features/worldview/entities.ts#L28>) · TypeAliasDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: EntityDraft ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-75334e04a182eb6c"></a>

## suggestEntityTags

[features/worldview/entities.ts:45](<../../../../features/worldview/entities.ts#L45>) · FunctionDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Suggests up to twelve local metadata tags, favoring name/category terms and repeated filename terms. Existing tags retain their spelling/order. Suggestions fit the editor's 500-character and 100-tag limits. Accepts filenames only and performs no file reads, persistence or remote requests.

Purpose evidence: jsdoc.

Exported as: suggestEntityTags ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | string | annotation | required |
| category | string | annotation | required |
| filenames | readonly string&#91;&#93; | annotation | required |
| existing | readonly string&#91;&#93; | annotation | required |

Returns: string&#91;&#93; (annotation). Implementation present.

**Calls (statically resolved):**

- [suggestEntityTags.scoreWords](<atlas-symbol-file-features--worldview--entities.ts.md#s-b782b5eb54f0a884>) — [features/worldview/entities.ts:71](<../../../../features/worldview/entities.ts#L71>)
- [suggestEntityTags.scoreWords](<atlas-symbol-file-features--worldview--entities.ts.md#s-b782b5eb54f0a884>) — [features/worldview/entities.ts:72](<../../../../features/worldview/entities.ts#L72>)
- [suggestEntityTags.scoreWords](<atlas-symbol-file-features--worldview--entities.ts.md#s-b782b5eb54f0a884>) — [features/worldview/entities.ts:74](<../../../../features/worldview/entities.ts#L74>)

**Called by (statically resolved):**

- [EntityDialog.handleGenerateTags](<atlas-symbol-file-features--entities--entity-dialog.tsx.md#s-284436c07340de18>) — [features/entities/entity-dialog.tsx:137](<../../../../features/entities/entity-dialog.tsx#L137>)
- [&lt;anonymous@12:99&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-fe915a1e894df031>) — [features/worldview/entities.test.cjs:14](<../../../../features/worldview/entities.test.cjs#L14>)
- [&lt;anonymous@12:99&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-fe915a1e894df031>) — [features/worldview/entities.test.cjs:30](<../../../../features/worldview/entities.test.cjs#L30>)
- [&lt;anonymous@12:99&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-fe915a1e894df031>) — [features/worldview/entities.test.cjs:31](<../../../../features/worldview/entities.test.cjs#L31>)
- [&lt;anonymous@12:99&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-fe915a1e894df031>) — [features/worldview/entities.test.cjs:36](<../../../../features/worldview/entities.test.cjs#L36>)
- [&lt;anonymous@12:99&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-fe915a1e894df031>) — [features/worldview/entities.test.cjs:37](<../../../../features/worldview/entities.test.cjs#L37>)
- [&lt;anonymous@12:99&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-fe915a1e894df031>) — [features/worldview/entities.test.cjs:45](<../../../../features/worldview/entities.test.cjs#L45>)

Unresolved / external call sites: 9.

- Map — external-or-dynamic-dispatch; [features/worldview/entities.ts:51](<../../../../features/worldview/entities.ts#L51>)
- filename.replace — external-or-dynamic-dispatch; [features/worldview/entities.ts:74](<../../../../features/worldview/entities.ts#L74>)
- Set — external-or-dynamic-dispatch; [features/worldview/entities.ts:76](<../../../../features/worldview/entities.ts#L76>)
- existing.map — external-or-dynamic-dispatch; [features/worldview/entities.ts:77](<../../../../features/worldview/entities.ts#L77>)
- &#91;...scores&#93;.sort — external-or-dynamic-dispatch; [features/worldview/entities.ts:83](<../../../../features/worldview/entities.ts#L83>)
- seen.has — external-or-dynamic-dispatch; [features/worldview/entities.ts:92](<../../../../features/worldview/entities.ts#L92>)
- &#91;...tags, word&#93;.join — external-or-dynamic-dispatch; [features/worldview/entities.ts:92](<../../../../features/worldview/entities.ts#L92>)
- tags.push — external-or-dynamic-dispatch; [features/worldview/entities.ts:93](<../../../../features/worldview/entities.ts#L93>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [features/worldview/entities.test.cjs:14](<../../../../features/worldview/entities.test.cjs#L14>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:30](<../../../../features/worldview/entities.test.cjs#L30>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:31](<../../../../features/worldview/entities.test.cjs#L31>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:36](<../../../../features/worldview/entities.test.cjs#L36>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:37](<../../../../features/worldview/entities.test.cjs#L37>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:45](<../../../../features/worldview/entities.test.cjs#L45>) — static-call-site; coverage not established.
- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-b782b5eb54f0a884"></a>

## suggestEntityTags.scoreWords

[features/worldview/entities.ts:53](<../../../../features/worldview/entities.ts#L53>) · FunctionDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Weighs normalized words while retaining multilingual letters and excluding generic words and bare numbers.

Purpose evidence: jsdoc.

Lexical owner: [suggestEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-75334e04a182eb6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| text | string | annotation | required |
| weight | number | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [suggestEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-75334e04a182eb6c>) — [features/worldview/entities.ts:71](<../../../../features/worldview/entities.ts#L71>)
- [suggestEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-75334e04a182eb6c>) — [features/worldview/entities.ts:72](<../../../../features/worldview/entities.ts#L72>)
- [suggestEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-75334e04a182eb6c>) — [features/worldview/entities.ts:74](<../../../../features/worldview/entities.ts#L74>)

Unresolved / external call sites: 8.

- text .replace(/(&#91;a-z&#93;)(&#91;A-Z&#93;)/g, "$1 $2") .normalize("NFKC") .toLocaleLowerCase("en") .match — external-or-dynamic-dispatch; [features/worldview/entities.ts:55](<../../../../features/worldview/entities.ts#L55>)
- text .replace(/(&#91;a-z&#93;)(&#91;A-Z&#93;)/g, "$1 $2") .normalize("NFKC") .toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/entities.ts:55](<../../../../features/worldview/entities.ts#L55>)
- text .replace(/(&#91;a-z&#93;)(&#91;A-Z&#93;)/g, "$1 $2") .normalize — external-or-dynamic-dispatch; [features/worldview/entities.ts:55](<../../../../features/worldview/entities.ts#L55>)
- text .replace — external-or-dynamic-dispatch; [features/worldview/entities.ts:55](<../../../../features/worldview/entities.ts#L55>)
- TAG_STOP_WORDS.has — external-or-dynamic-dispatch; [features/worldview/entities.ts:64](<../../../../features/worldview/entities.ts#L64>)
- /^\\d+$/.test — external-or-dynamic-dispatch; [features/worldview/entities.ts:65](<../../../../features/worldview/entities.ts#L65>)
- scores.set — external-or-dynamic-dispatch; [features/worldview/entities.ts:68](<../../../../features/worldview/entities.ts#L68>)
- scores.get — external-or-dynamic-dispatch; [features/worldview/entities.ts:68](<../../../../features/worldview/entities.ts#L68>)

**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-3464563bd9c80e1f"></a>

## suggestEntityTags.&lt;anonymous@78:81&gt;

[features/worldview/entities.ts:78](<../../../../features/worldview/entities.ts#L78>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Recognizes equivalent manual tags without changing their spelling.

Purpose evidence: jsdoc.

Lexical owner: [suggestEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-75334e04a182eb6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| tag | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- tag.normalize("NFKC").toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/entities.ts:80](<../../../../features/worldview/entities.ts#L80>)
- tag.normalize — external-or-dynamic-dispatch; [features/worldview/entities.ts:80](<../../../../features/worldview/entities.ts#L80>)

**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-30c3f987ea12f2ed"></a>

## suggestEntityTags.&lt;anonymous@84:81&gt;

[features/worldview/entities.ts:84](<../../../../features/worldview/entities.ts#L84>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Prioritizes metadata relevance, preserving encounter order for ties.

Purpose evidence: jsdoc.

Lexical owner: [suggestEntityTags](<atlas-symbol-file-features--worldview--entities.ts.md#s-75334e04a182eb6c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: number (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-d1ad03293a7509c4"></a>

## parseEntityTags

[features/worldview/entities.ts:101](<../../../../features/worldview/entities.ts#L101>) · FunctionDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Trims and deduplicates comma-separated tags without performing storage or indexing.

Purpose evidence: jsdoc.

Exported as: parseEntityTags ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| input | string | annotation | required |

Returns: string&#91;&#93; (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [EntityDialog.handleSubmit](<atlas-symbol-file-features--entities--entity-dialog.tsx.md#s-e21224b13757c400>) — [features/entities/entity-dialog.tsx:111](<../../../../features/entities/entity-dialog.tsx#L111>)
- [EntityDialog.handleGenerateTags](<atlas-symbol-file-features--entities--entity-dialog.tsx.md#s-284436c07340de18>) — [features/entities/entity-dialog.tsx:136](<../../../../features/entities/entity-dialog.tsx#L136>)
- [&lt;anonymous@58:83&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-7bbf0579a7be5061>) — [features/worldview/entities.test.cjs:62](<../../../../features/worldview/entities.test.cjs#L62>)
- [&lt;anonymous@58:83&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-7bbf0579a7be5061>) — [features/worldview/entities.test.cjs:65](<../../../../features/worldview/entities.test.cjs#L65>)

Unresolved / external call sites: 4.

- Set — external-or-dynamic-dispatch; [features/worldview/entities.ts:102](<../../../../features/worldview/entities.ts#L102>)
- input.split — external-or-dynamic-dispatch; [features/worldview/entities.ts:103](<../../../../features/worldview/entities.ts#L103>)
- value.trim — external-or-dynamic-dispatch; [features/worldview/entities.ts:104](<../../../../features/worldview/entities.ts#L104>)
- tags.add — external-or-dynamic-dispatch; [features/worldview/entities.ts:105](<../../../../features/worldview/entities.ts#L105>)

**Related tests / acceptance harnesses:**

- [features/worldview/entities.test.cjs:62](<../../../../features/worldview/entities.test.cjs#L62>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:65](<../../../../features/worldview/entities.test.cjs#L65>) — static-call-site; coverage not established.
- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-852a56870d16ebdf"></a>

## snapEntityPosition

[features/worldview/entities.ts:111](<../../../../features/worldview/entities.ts#L111>) · FunctionDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Returns the nearest integer world anchor; all platform corners then lie on grid vertices.

Purpose evidence: jsdoc.

Exported as: snapEntityPosition ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| position | Point | annotation | required |

Returns: Point (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@58:83&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-7bbf0579a7be5061>) — [features/worldview/entities.test.cjs:59](<../../../../features/worldview/entities.test.cjs#L59>)
- [&lt;anonymous@58:83&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-7bbf0579a7be5061>) — [features/worldview/entities.test.cjs:60](<../../../../features/worldview/entities.test.cjs#L60>)
- [findAvailableEntityPosition](<atlas-symbol-file-features--worldview--entities.ts.md#s-9b9b54a17effb84a>) — [features/worldview/entities.ts:133](<../../../../features/worldview/entities.ts#L133>)

Unresolved / external call sites: 2.

- Math.round — external-or-dynamic-dispatch; [features/worldview/entities.ts:112](<../../../../features/worldview/entities.ts#L112>)
- Math.round — external-or-dynamic-dispatch; [features/worldview/entities.ts:112](<../../../../features/worldview/entities.ts#L112>)

**Related tests / acceptance harnesses:**

- [features/worldview/entities.test.cjs:59](<../../../../features/worldview/entities.test.cjs#L59>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:60](<../../../../features/worldview/entities.test.cjs#L60>) — static-call-site; coverage not established.
- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-c45080b3b2823164"></a>

## entityPositionsOverlap

[features/worldview/entities.ts:116](<../../../../features/worldview/entities.ts#L116>) · FunctionDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Tests equal-sized world footprints, allowing shared borders but preventing overlap.

Purpose evidence: jsdoc.

Exported as: entityPositionsOverlap ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| first | Point | annotation | required |
| second | Point | annotation | required |

Returns: boolean (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@69:91&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-d939211f0a7c71e7>) — [features/worldview/entities.test.cjs:84](<../../../../features/worldview/entities.test.cjs#L84>)
- [&lt;anonymous@69:91&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-d939211f0a7c71e7>) — [features/worldview/entities.test.cjs:90](<../../../../features/worldview/entities.test.cjs#L90>)
- [&lt;anonymous@69:91&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-d939211f0a7c71e7>) — [features/worldview/entities.test.cjs:91](<../../../../features/worldview/entities.test.cjs#L91>)
- [&lt;anonymous@95:68&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-61a44d7cf9d41564>) — [features/worldview/entities.test.cjs:109](<../../../../features/worldview/entities.test.cjs#L109>)
- [findAvailableEntityPosition](<atlas-symbol-file-features--worldview--entities.ts.md#s-9b9b54a17effb84a>) — [features/worldview/entities.ts:145](<../../../../features/worldview/entities.ts#L145>)

Unresolved / external call sites: 2.

- Math.abs — external-or-dynamic-dispatch; [features/worldview/entities.ts:118](<../../../../features/worldview/entities.ts#L118>)
- Math.abs — external-or-dynamic-dispatch; [features/worldview/entities.ts:119](<../../../../features/worldview/entities.ts#L119>)

**Related tests / acceptance harnesses:**

- [features/worldview/entities.test.cjs:84](<../../../../features/worldview/entities.test.cjs#L84>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:90](<../../../../features/worldview/entities.test.cjs#L90>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:91](<../../../../features/worldview/entities.test.cjs#L91>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:109](<../../../../features/worldview/entities.test.cjs#L109>) — static-call-site; coverage not established.
- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.

<a id="s-9b9b54a17effb84a"></a>

## findAvailableEntityPosition

[features/worldview/entities.ts:128](<../../../../features/worldview/entities.ts#L128>) · FunctionDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Finds a free snapped anchor near target, ignoring the entity being moved if supplied. Searches finite expanding rings; 2n + 2 guarantees space for n equal-size platforms. Returns world units without mutating entities or performing persistence.

Purpose evidence: jsdoc.

Exported as: findAvailableEntityPosition ([features/worldview/entities.ts:1](<../../../../features/worldview/entities.ts#L1>)).

Lexical owner: [features/worldview/entities.ts](<atlas-symbol-file-features--worldview--entities.ts.md#s-ec46195c2d370799>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| target | Point | annotation | required |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |
| excludeId | string | annotation | optional |

Returns: Point (annotation). Implementation present.

**Calls (statically resolved):**

- [snapEntityPosition](<atlas-symbol-file-features--worldview--entities.ts.md#s-852a56870d16ebdf>) — [features/worldview/entities.ts:133](<../../../../features/worldview/entities.ts#L133>)
- [entityPositionsOverlap](<atlas-symbol-file-features--worldview--entities.ts.md#s-c45080b3b2823164>) — [features/worldview/entities.ts:145](<../../../../features/worldview/entities.ts#L145>)

**Called by (statically resolved):**

- [&lt;anonymous@69:91&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-d939211f0a7c71e7>) — [features/worldview/entities.test.cjs:76](<../../../../features/worldview/entities.test.cjs#L76>)
- [&lt;anonymous@95:68&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-61a44d7cf9d41564>) — [features/worldview/entities.test.cjs:101](<../../../../features/worldview/entities.test.cjs#L101>)
- [&lt;anonymous@95:68&gt;](<atlas-symbol-file-features--worldview--entities.test.cjs.md#s-61a44d7cf9d41564>) — [features/worldview/entities.test.cjs:104](<../../../../features/worldview/entities.test.cjs#L104>)
- [WorldView.connectWorldCanvas.stopDrag](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-01a03a61df8075b7>) — [features/worldview/worldview.tsx:679](<../../../../features/worldview/worldview.tsx#L679>)
- [WorldView.connectWorldCanvas.createEntity](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-7ba85eb9b71c45c5>) — [features/worldview/worldview.tsx:757](<../../../../features/worldview/worldview.tsx#L757>)
- [WorldView.connectWorldCanvas.nudgeEntity](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-29317763b5db0ea9>) — [features/worldview/worldview.tsx:778](<../../../../features/worldview/worldview.tsx#L778>)

Unresolved / external call sites: 4.

- Math.max — external-or-dynamic-dispatch; [features/worldview/entities.ts:139](<../../../../features/worldview/entities.ts#L139>)
- Math.abs — external-or-dynamic-dispatch; [features/worldview/entities.ts:139](<../../../../features/worldview/entities.ts#L139>)
- Math.abs — external-or-dynamic-dispatch; [features/worldview/entities.ts:139](<../../../../features/worldview/entities.ts#L139>)
- Error — external-or-dynamic-dispatch; [features/worldview/entities.ts:163](<../../../../features/worldview/entities.ts#L163>)

**Related tests / acceptance harnesses:**

- [features/worldview/entities.test.cjs:76](<../../../../features/worldview/entities.test.cjs#L76>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:101](<../../../../features/worldview/entities.test.cjs#L101>) — static-call-site; coverage not established.
- [features/worldview/entities.test.cjs:104](<../../../../features/worldview/entities.test.cjs#L104>) — static-call-site; coverage not established.
- [features/worldview/chip-labels.test.cjs:21](<../../../../features/worldview/chip-labels.test.cjs#L21>) — file-import-only; coverage not established.
- [features/worldview/entities.test.cjs:9](<../../../../features/worldview/entities.test.cjs#L9>) — file-import-only; coverage not established.
