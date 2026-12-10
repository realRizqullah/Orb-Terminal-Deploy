# features/worldview/world-search.tsx: symbols

[Atlas](<atlas-index.md>) / [WorldView (Portal)](<atlas-module-portal-worldview.md>) / [features/worldview/world-search.tsx:1](<../../../../features/worldview/world-search.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/world-search.tsx](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-0ec0d6115014346c>) (Module)
- [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>) (FunctionDeclaration)
- [WorldSearch.&lt;anonymous@17:13&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-3f83da81ad36cff7>) (FunctionType)
- [WorldSearch.&lt;anonymous@29:9&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-b0467110ed6bf905>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@29:9&gt;.&lt;anonymous@31:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-dcfb494a600b46b4>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@48:21&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-2e1805536e5f4870>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@52:20&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-2cbf24d8a4f830cc>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@53:22&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-649a1734d07b4974>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@67:22&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-df8e58ce84c46298>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@83:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-2c1bc2d28ad8858e>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@83:28&gt;.&lt;anonymous@88:30&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-c2ad200d65e1ca76>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@83:28&gt;.&lt;anonymous@96:33&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-8b0d6dd51fd7b2d9>) (ArrowFunction)
- [WorldSearch.&lt;anonymous@83:28&gt;.&lt;anonymous@99:30&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-588123e4be735098>) (ArrowFunction)

<a id="s-0ec0d6115014346c"></a>

## features/worldview/world-search.tsx

[features/worldview/world-search.tsx:1](<../../../../features/worldview/world-search.tsx#L1>) · Module · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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

[features/worldview/world-search.tsx:11](<../../../../features/worldview/world-search.tsx#L11>) · FunctionDeclaration · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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
- entities.filter — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:28](<../../../../features/worldview/world-search.tsx#L28>)
- Boolean — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:60](<../../../../features/worldview/world-search.tsx#L60>)
- results.map — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:83](<../../../../features/worldview/world-search.tsx#L83>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-3f83da81ad36cff7"></a>

## WorldSearch.&lt;anonymous@17:13&gt;

[features/worldview/world-search.tsx:17](<../../../../features/worldview/world-search.tsx#L17>) · FunctionType · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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

[features/worldview/world-search.tsx:29](<../../../../features/worldview/world-search.tsx#L29>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- entity.name.toLocaleLowerCase().includes — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:30](<../../../../features/worldview/world-search.tsx#L30>)
- entity.name.toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:30](<../../../../features/worldview/world-search.tsx#L30>)
- entity.tags.some — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:31](<../../../../features/worldview/world-search.tsx#L31>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-dcfb494a600b46b4"></a>

## WorldSearch.&lt;anonymous@29:9&gt;.&lt;anonymous@31:28&gt;

[features/worldview/world-search.tsx:31](<../../../../features/worldview/world-search.tsx#L31>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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

- tag.toLocaleLowerCase().includes — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:32](<../../../../features/worldview/world-search.tsx#L32>)
- tag.toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:32](<../../../../features/worldview/world-search.tsx#L32>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2e1805536e5f4870"></a>

## WorldSearch.&lt;anonymous@48:21&gt;

[features/worldview/world-search.tsx:48](<../../../../features/worldview/world-search.tsx#L48>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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

- setQuery — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:49](<../../../../features/worldview/world-search.tsx#L49>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:50](<../../../../features/worldview/world-search.tsx#L50>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2cbf24d8a4f830cc"></a>

## WorldSearch.&lt;anonymous@52:20&gt;

[features/worldview/world-search.tsx:52](<../../../../features/worldview/world-search.tsx#L52>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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

- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:52](<../../../../features/worldview/world-search.tsx#L52>)
- Boolean — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:52](<../../../../features/worldview/world-search.tsx#L52>)
- query.trim — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:52](<../../../../features/worldview/world-search.tsx#L52>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-649a1734d07b4974"></a>

## WorldSearch.&lt;anonymous@53:22&gt;

[features/worldview/world-search.tsx:53](<../../../../features/worldview/world-search.tsx#L53>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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

- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:54](<../../../../features/worldview/world-search.tsx#L54>)
- onSelect — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:56](<../../../../features/worldview/world-search.tsx#L56>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:57](<../../../../features/worldview/world-search.tsx#L57>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-df8e58ce84c46298"></a>

## WorldSearch.&lt;anonymous@67:22&gt;

[features/worldview/world-search.tsx:67](<../../../../features/worldview/world-search.tsx#L67>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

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

- setQuery — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:68](<../../../../features/worldview/world-search.tsx#L68>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:69](<../../../../features/worldview/world-search.tsx#L69>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2c1bc2d28ad8858e"></a>

## WorldSearch.&lt;anonymous@83:28&gt;

[features/worldview/world-search.tsx:83](<../../../../features/worldview/world-search.tsx#L83>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-180b85110d84f723>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- entity.tags .filter((tag) =&gt; tag.toLocaleLowerCase().includes(normalized), ) .map((tag) =&gt; &#96;#${tag}&#96;) .join — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:95](<../../../../features/worldview/world-search.tsx#L95>)
- entity.tags .filter((tag) =&gt; tag.toLocaleLowerCase().includes(normalized), ) .map — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:95](<../../../../features/worldview/world-search.tsx#L95>)
- entity.tags .filter — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:95](<../../../../features/worldview/world-search.tsx#L95>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c2ad200d65e1ca76"></a>

## WorldSearch.&lt;anonymous@83:28&gt;.&lt;anonymous@88:30&gt;

[features/worldview/world-search.tsx:88](<../../../../features/worldview/world-search.tsx#L88>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch.&lt;anonymous@83:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-2c1bc2d28ad8858e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- onSelect — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:89](<../../../../features/worldview/world-search.tsx#L89>)
- setOpen — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:90](<../../../../features/worldview/world-search.tsx#L90>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8b0d6dd51fd7b2d9"></a>

## WorldSearch.&lt;anonymous@83:28&gt;.&lt;anonymous@96:33&gt;

[features/worldview/world-search.tsx:96](<../../../../features/worldview/world-search.tsx#L96>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch.&lt;anonymous@83:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-2c1bc2d28ad8858e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| tag | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- tag.toLocaleLowerCase().includes — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:97](<../../../../features/worldview/world-search.tsx#L97>)
- tag.toLocaleLowerCase — external-or-dynamic-dispatch; [features/worldview/world-search.tsx:97](<../../../../features/worldview/world-search.tsx#L97>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-588123e4be735098"></a>

## WorldSearch.&lt;anonymous@83:28&gt;.&lt;anonymous@99:30&gt;

[features/worldview/world-search.tsx:99](<../../../../features/worldview/world-search.tsx#L99>) · ArrowFunction · production · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [WorldSearch.&lt;anonymous@83:28&gt;](<atlas-symbol-file-features--worldview--world-search.tsx.md#s-2c1bc2d28ad8858e>).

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
