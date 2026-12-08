# features/worldview/world-search.tsx: symbols

[Atlas](<atlas-index.md>) / [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>) / [features/worldview/world-search.tsx:1](<../../../../features/worldview/world-search.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/world-search.tsx](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-0ec0d6115014346c>) (Module)
- [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>) (FunctionDeclaration)
- [WorldSearch.&lt;anonymous@17:13&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-3f83da81ad36cff7>) (FunctionType)
- [WorldSearch.&lt;anonymous@29:9&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-b0467110ed6bf905>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@29:9&gt;.&lt;anonymous@31:26&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-8b0fe894be413bdc>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@46:21&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-1d362b8c74ebd9d6>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@50:20&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-db858cad6c91c016>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@51:22&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-08e90937e4acbbdb>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@65:22&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-b213212f5e098d8f>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@81:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-f236f2b739f0c15a>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@81:28&gt;.&lt;anonymous@86:30&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-f510e42bf0d31416>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@81:28&gt;.&lt;anonymous@94:33&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-01cacd169efc2f00>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@81:28&gt;.&lt;anonymous@97:30&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-148264b2293003a9>) (ArrowFunction)

<a id="s-0ec0d6115014346c"></a>

## features/worldview/world-search.tsx

[features/worldview/world-search.tsx:1](<../../../../features/worldview/world-search.tsx#L1>) · Module · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-180b85110d84f723"></a>

## WorldSearch

[features/worldview/world-search.tsx:11](<../../../../features/worldview/world-search.tsx#L11>) · FunctionDeclaration · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

Searches names and user-authored tags already loaded in WorldView.

Purpose evidence: jsdoc.

Exported as: WorldSearch ([features/worldview/world-search.tsx:1](<../../../../features/worldview/world-search.tsx#L1>)).

Lexical owner: [features/worldview/world-search.tsx](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-0ec0d6115014346c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   disabled,   onSelect, } | Readonly&lt;{ vaultPath: string &#124; null; disabled: boolean; onSelect: (id: string) =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 8.

- useState — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:19](<../../../../features/worldview/world-search.tsx#L19>)
- useState — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:20](<../../../../features/worldview/world-search.tsx#L20>)
- useSyncExternalStore — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:21](<../../../../features/worldview/world-search.tsx#L21>)
- query.trim().toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:26](<../../../../features/worldview/world-search.tsx#L26>)
- query.trim — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:26](<../../../../features/worldview/world-search.tsx#L26>)
- chips.filter — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:28](<../../../../features/worldview/world-search.tsx#L28>)
- Boolean — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:58](<../../../../features/worldview/world-search.tsx#L58>)
- results.map — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:81](<../../../../features/worldview/world-search.tsx#L81>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3f83da81ad36cff7"></a>

## WorldSearch.&lt;anonymous@17:13&gt;

[features/worldview/world-search.tsx:17](<../../../../features/worldview/world-search.tsx#L17>) · FunctionType · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| id | string | annotation | required |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b0467110ed6bf905"></a>

## WorldSearch.&lt;anonymous@29:9&gt;

[features/worldview/world-search.tsx:29](<../../../../features/worldview/world-search.tsx#L29>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| chip | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- chip.name.toLocaleLowerCase().includes — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:30](<../../../../features/worldview/world-search.tsx#L30>)
- chip.name.toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:30](<../../../../features/worldview/world-search.tsx#L30>)
- chip.tags.some — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:31](<../../../../features/worldview/world-search.tsx#L31>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8b0fe894be413bdc"></a>

## WorldSearch.&lt;anonymous@29:9&gt;.&lt;anonymous@31:26&gt;

[features/worldview/world-search.tsx:31](<../../../../features/worldview/world-search.tsx#L31>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch.&lt;anonymous@29:9&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-b0467110ed6bf905>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| tag | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- tag.toLocaleLowerCase().includes — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:31](<../../../../features/worldview/world-search.tsx#L31>)
- tag.toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:31](<../../../../features/worldview/world-search.tsx#L31>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-1d362b8c74ebd9d6"></a>

## WorldSearch.&lt;anonymous@46:21&gt;

[features/worldview/world-search.tsx:46](<../../../../features/worldview/world-search.tsx#L46>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setQuery — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:47](<../../../../features/worldview/world-search.tsx#L47>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:48](<../../../../features/worldview/world-search.tsx#L48>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-db858cad6c91c016"></a>

## WorldSearch.&lt;anonymous@50:20&gt;

[features/worldview/world-search.tsx:50](<../../../../features/worldview/world-search.tsx#L50>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:50](<../../../../features/worldview/world-search.tsx#L50>)
- Boolean — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:50](<../../../../features/worldview/world-search.tsx#L50>)
- query.trim — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:50](<../../../../features/worldview/world-search.tsx#L50>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-08e90937e4acbbdb"></a>

## WorldSearch.&lt;anonymous@51:22&gt;

[features/worldview/world-search.tsx:51](<../../../../features/worldview/world-search.tsx#L51>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:52](<../../../../features/worldview/world-search.tsx#L52>)
- onSelect — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:54](<../../../../features/worldview/world-search.tsx#L54>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:55](<../../../../features/worldview/world-search.tsx#L55>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b213212f5e098d8f"></a>

## WorldSearch.&lt;anonymous@65:22&gt;

[features/worldview/world-search.tsx:65](<../../../../features/worldview/world-search.tsx#L65>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- setQuery — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:66](<../../../../features/worldview/world-search.tsx#L66>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:67](<../../../../features/worldview/world-search.tsx#L67>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f236f2b739f0c15a"></a>

## WorldSearch.&lt;anonymous@81:28&gt;

[features/worldview/world-search.tsx:81](<../../../../features/worldview/world-search.tsx#L81>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| chip | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- chip.tags .filter((tag) =&gt; tag.toLocaleLowerCase().includes(normalized), ) .map((tag) =&gt; &#96;#${tag}&#96;) .join — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:93](<../../../../features/worldview/world-search.tsx#L93>)
- chip.tags .filter((tag) =&gt; tag.toLocaleLowerCase().includes(normalized), ) .map — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:93](<../../../../features/worldview/world-search.tsx#L93>)
- chip.tags .filter — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:93](<../../../../features/worldview/world-search.tsx#L93>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f510e42bf0d31416"></a>

## WorldSearch.&lt;anonymous@81:28&gt;.&lt;anonymous@86:30&gt;

[features/worldview/world-search.tsx:86](<../../../../features/worldview/world-search.tsx#L86>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch.&lt;anonymous@81:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-f236f2b739f0c15a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- onSelect — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:87](<../../../../features/worldview/world-search.tsx#L87>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:88](<../../../../features/worldview/world-search.tsx#L88>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-01cacd169efc2f00"></a>

## WorldSearch.&lt;anonymous@81:28&gt;.&lt;anonymous@94:33&gt;

[features/worldview/world-search.tsx:94](<../../../../features/worldview/world-search.tsx#L94>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch.&lt;anonymous@81:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-f236f2b739f0c15a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| tag | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- tag.toLocaleLowerCase().includes — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:95](<../../../../features/worldview/world-search.tsx#L95>)
- tag.toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:95](<../../../../features/worldview/world-search.tsx#L95>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-148264b2293003a9"></a>

## WorldSearch.&lt;anonymous@81:28&gt;.&lt;anonymous@97:30&gt;

[features/worldview/world-search.tsx:97](<../../../../features/worldview/world-search.tsx#L97>) · ArrowFunction · production · [WorldView and Knowledge Cards (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch.&lt;anonymous@81:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-f236f2b739f0c15a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| tag | any | compiler-inferred | required |

Returns: string (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
