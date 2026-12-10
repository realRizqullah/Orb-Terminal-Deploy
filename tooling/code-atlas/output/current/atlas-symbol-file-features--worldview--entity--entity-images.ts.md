# features/worldview/entity/entity-images.ts: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/entity-images.ts:1](<../../../../features/worldview/entity/entity-images.ts#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/entity-images.ts](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-70778f4ce4d02432>) (Module)
- [createEntityImageCache](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-00dfd6dc325544b2>) (FunctionDeclaration)
- [createEntityImageCache.&lt;anonymous@8:13&gt;](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-ebf590302165898b>) (FunctionType)
- [createEntityImageCache.&lt;anonymous@9:12&gt;](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-0e5ce183ce2f0edc>) (FunctionType)
- [createEntityImageCache.sync](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-0feef757d90a5679>) (FunctionDeclaration)
- [createEntityImageCache.sync.iconLoaded](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-f761403ad73aa25a>) (FunctionExpression)
- [createEntityImageCache.sync.iconFailed](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-393f5f13f2fd41e9>) (FunctionExpression)
- [createEntityImageCache.dispose](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-4e164f629bec7c36>) (FunctionDeclaration)

<a id="s-70778f4ce4d02432"></a>

## features/worldview/entity/entity-images.ts

[features/worldview/entity/entity-images.ts:1](<../../../../features/worldview/entity/entity-images.ts#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-00dfd6dc325544b2"></a>

## createEntityImageCache

[features/worldview/entity/entity-images.ts:7](<../../../../features/worldview/entity/entity-images.ts#L7>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Owns decoded session icons for one canvas; sync/dispose release unused image handlers. Calls onChange after decoding and onError on a failed image; never performs remote requests.

Purpose evidence: jsdoc.

Exported as: createEntityImageCache ([features/worldview/entity/entity-images.ts:1](<../../../../features/worldview/entity/entity-images.ts#L1>)).

Lexical owner: [features/worldview/entity/entity-images.ts](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-70778f4ce4d02432>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| onChange | () =&gt; void | annotation | required |
| onError | () =&gt; void | annotation | required |

Returns: { images: ReadonlyMap&lt;string, CanvasImageSource&gt;; sync: (entities: readonly WorldViewEntity&#91;&#93;) =&gt; void; dispose: () =&gt; void; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [WorldView.connectWorldCanvas](<atlas-symbol-file-features--worldview--worldview.tsx.md#s-c833108e20e77104>) — [features/worldview/worldview.tsx:276](<../../../../features/worldview/worldview.tsx#L276>)

Unresolved / external call sites: 2.

- Map — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:11](<../../../../features/worldview/entity/entity-images.ts#L11>)
- Map — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:12](<../../../../features/worldview/entity/entity-images.ts#L12>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ebf590302165898b"></a>

## createEntityImageCache.&lt;anonymous@8:13&gt;

[features/worldview/entity/entity-images.ts:8](<../../../../features/worldview/entity/entity-images.ts#L8>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createEntityImageCache](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-00dfd6dc325544b2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0e5ce183ce2f0edc"></a>

## createEntityImageCache.&lt;anonymous@9:12&gt;

[features/worldview/entity/entity-images.ts:9](<../../../../features/worldview/entity/entity-images.ts#L9>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createEntityImageCache](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-00dfd6dc325544b2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Declaration only; no runtime body indexed.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0feef757d90a5679"></a>

## createEntityImageCache.sync

[features/worldview/entity/entity-images.ts:16](<../../../../features/worldview/entity/entity-images.ts#L16>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Loads newly referenced data icons and removes images no longer used by any entity.

Purpose evidence: jsdoc.

Lexical owner: [createEntityImageCache](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-00dfd6dc325544b2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entities | readonly WorldViewEntity&#91;&#93; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 11.

- Set — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:17](<../../../../features/worldview/entity/entity-images.ts#L17>)
- sources.add — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:19](<../../../../features/worldview/entity/entity-images.ts#L19>)
- images.keys — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:20](<../../../../features/worldview/entity/entity-images.ts#L20>)
- sources.has — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:21](<../../../../features/worldview/entity/entity-images.ts#L21>)
- images.delete — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:21](<../../../../features/worldview/entity/entity-images.ts#L21>)
- sources.has — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:23](<../../../../features/worldview/entity/entity-images.ts#L23>)
- pending.delete — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:26](<../../../../features/worldview/entity/entity-images.ts#L26>)
- images.has — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:30](<../../../../features/worldview/entity/entity-images.ts#L30>)
- 3 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f761403ad73aa25a"></a>

## createEntityImageCache.sync.iconLoaded

[features/worldview/entity/entity-images.ts:34](<../../../../features/worldview/entity/entity-images.ts#L34>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createEntityImageCache.sync](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-0feef757d90a5679>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- pending.get — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:35](<../../../../features/worldview/entity/entity-images.ts#L35>)
- pending.delete — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:36](<../../../../features/worldview/entity/entity-images.ts#L36>)
- images.set — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:37](<../../../../features/worldview/entity/entity-images.ts#L37>)
- onChange — declaration-without-runtime-body; [features/worldview/entity/entity-images.ts:38](<../../../../features/worldview/entity/entity-images.ts#L38>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-393f5f13f2fd41e9"></a>

## createEntityImageCache.sync.iconFailed

[features/worldview/entity/entity-images.ts:41](<../../../../features/worldview/entity/entity-images.ts#L41>) · FunctionExpression · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createEntityImageCache.sync](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-0feef757d90a5679>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- pending.get — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:42](<../../../../features/worldview/entity/entity-images.ts#L42>)
- pending.delete — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:43](<../../../../features/worldview/entity/entity-images.ts#L43>)
- onError — declaration-without-runtime-body; [features/worldview/entity/entity-images.ts:44](<../../../../features/worldview/entity/entity-images.ts#L44>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4e164f629bec7c36"></a>

## createEntityImageCache.dispose

[features/worldview/entity/entity-images.ts:51](<../../../../features/worldview/entity/entity-images.ts#L51>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Releases all pending callbacks so an unmounted WorldView cannot schedule new paints.

Purpose evidence: jsdoc.

Lexical owner: [createEntityImageCache](<atlas-symbol-file-features--worldview--entity--entity-images.ts.md#s-00dfd6dc325544b2>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- pending.values — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:53](<../../../../features/worldview/entity/entity-images.ts#L53>)
- pending.clear — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:57](<../../../../features/worldview/entity/entity-images.ts#L57>)
- images.clear — external-or-dynamic-dispatch; [features/worldview/entity/entity-images.ts:58](<../../../../features/worldview/entity/entity-images.ts#L58>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
