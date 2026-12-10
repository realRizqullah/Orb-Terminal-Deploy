# features/worldview/entity/interface/entity-sidebar.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/interface/entity-sidebar.tsx:1](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/interface/entity-sidebar.tsx](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-cd3110e6f6e726d4>) (Module)
- [EntitySidebar](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-75cb0e0db7a742df>) (FunctionDeclaration)
- [EntitySidebar.&lt;anonymous@16:13&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-17da6fa8655429f8>) (FunctionType)
- [EntitySidebar.&lt;anonymous@33:20&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-0bb765f50de3191e>) (ArrowFunction)
- [EntitySidebar.&lt;anonymous@44:23&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-d5e480b9b954feea>) (ArrowFunction)
- [EntitySidebar.&lt;anonymous@44:23&gt;.&lt;anonymous@50:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-e48e6415c530482e>) (ArrowFunction)

<a id="s-cd3110e6f6e726d4"></a>

## features/worldview/entity/interface/entity-sidebar.tsx

[features/worldview/entity/interface/entity-sidebar.tsx:1](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-75cb0e0db7a742df"></a>

## EntitySidebar

[features/worldview/entity/interface/entity-sidebar.tsx:7](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L7>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Lists current WorldView entities without reading sources; selection delegates to the existing camera controls.

Purpose evidence: jsdoc.

Exported as: EntitySidebar ([features/worldview/entity/interface/entity-sidebar.tsx:1](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-sidebar.tsx](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-cd3110e6f6e726d4>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entities,   selectedId,   disabled,   onSelect, } | Readonly&lt;{ entities: readonly WorldViewEntity&#91;&#93;; selectedId?: string; disabled: boolean; onSelect: (id: string) =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-sidebar.tsx:18](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L18>)
- entities.map — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-sidebar.tsx:44](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L44>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-17da6fa8655429f8"></a>

## EntitySidebar.&lt;anonymous@16:13&gt;

[features/worldview/entity/interface/entity-sidebar.tsx:16](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L16>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntitySidebar](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-75cb0e0db7a742df>).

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

<a id="s-0bb765f50de3191e"></a>

## EntitySidebar.&lt;anonymous@33:20&gt;

[features/worldview/entity/interface/entity-sidebar.tsx:33](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L33>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntitySidebar](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-75cb0e0db7a742df>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setMinimized — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-sidebar.tsx:33](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L33>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-d5e480b9b954feea"></a>

## EntitySidebar.&lt;anonymous@44:23&gt;

[features/worldview/entity/interface/entity-sidebar.tsx:44](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L44>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntitySidebar](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-75cb0e0db7a742df>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- entity.name.slice — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-sidebar.tsx:60](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L60>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e48e6415c530482e"></a>

## EntitySidebar.&lt;anonymous@44:23&gt;.&lt;anonymous@50:22&gt;

[features/worldview/entity/interface/entity-sidebar.tsx:50](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L50>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntitySidebar.&lt;anonymous@44:23&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-sidebar.tsx.md#s-d5e480b9b954feea>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onSelect — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-sidebar.tsx:50](<../../../../features/worldview/entity/interface/entity-sidebar.tsx#L50>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
