# features/worldview/entity/interface/entity-actions.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity UI](<atlas-module-portal-entities.md>) / [features/worldview/entity/interface/entity-actions.tsx:1](<../../../../features/worldview/entity/interface/entity-actions.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/interface/entity-actions.tsx](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-6f031d580395f30c>) (Module)
- [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>) (FunctionDeclaration)
- [EntityActions.&lt;anonymous@22:15&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-8a97ad878d8eedee>) (FunctionType)
- [EntityActions.&lt;anonymous@23:13&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-ca3222728d0ea568>) (FunctionType)
- [EntityActions.&lt;anonymous@24:11&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-98468a1cee606950>) (FunctionType)
- [EntityActions.&lt;anonymous@25:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-7a1659d051b9845c>) (FunctionType)
- [EntityActions.&lt;anonymous@26:13&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-6ad6af3166a6a828>) (FunctionType)
- [EntityActions.&lt;anonymous@27:14&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-29f4a5738490008e>) (FunctionType)
- [EntityActions.&lt;anonymous@28:13&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-7015933a6cfbcd58>) (FunctionType)
- [EntityActions.&lt;anonymous@29:15&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-65c7f8d2beaf9379>) (FunctionType)
- [EntityActions.act](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-0ec40187b96d4dc7>) (FunctionDeclaration)
- [EntityActions.act.&lt;anonymous@33:24&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-dcb1aa26708ffb87>) (FunctionType)
- [EntityActions.&lt;anonymous@83:20&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-a180f2f0615b7aac>) (ArrowFunction)
- [EntityActions.&lt;anonymous@99:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-2c482f2fab2b3624>) (ArrowFunction)
- [EntityActions.&lt;anonymous@106:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-2a989e6164988593>) (ArrowFunction)
- [EntityActions.&lt;anonymous@113:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-c7a34f46950c2d65>) (ArrowFunction)
- [EntityActions.&lt;anonymous@126:42&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-af0ec19c69c68cba>) (ArrowFunction)

<a id="s-6f031d580395f30c"></a>

## features/worldview/entity/interface/entity-actions.tsx

[features/worldview/entity/interface/entity-actions.tsx:1](<../../../../features/worldview/entity/interface/entity-actions.tsx#L1>) · Module · production · [Entity UI](<atlas-module-portal-entities.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-725a647399d9e395"></a>

## EntityActions

[features/worldview/entity/interface/entity-actions.tsx:8](<../../../../features/worldview/entity/interface/entity-actions.tsx#L8>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Displays selected entity actions, including assignment access when its canvas control is occluded by another entity.

Purpose evidence: jsdoc.

Exported as: EntityActions ([features/worldview/entity/interface/entity-actions.tsx:1](<../../../../features/worldview/entity/interface/entity-actions.tsx#L1>)).

Lexical owner: [features/worldview/entity/interface/entity-actions.tsx](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-6f031d580395f30c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entity,   disabled,   onOpenCard,   onAssign,   onEdit,   onBackendIdentity,   onAgents,   onSources,   onDelete,   onDeselect, } | Readonly&lt;{ entity: WorldViewEntity; disabled: boolean; onOpenCard: () =&gt; void; onAssign: () =&gt; void; onEdit: () =&gt; void; onBackendIdentity: () =&gt; void; onAgents: () =&gt; void; onSources: () =&gt; void; onDelete: () =&gt; void; onDeselect: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [entityTextColor](<atlas-symbol-file-features--worldview--entity--entity-colors.ts.md#s-3223a153be2a9e58>) — [features/worldview/entity/interface/entity-actions.tsx:50](<../../../../features/worldview/entity/interface/entity-actions.tsx#L50>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-actions.tsx:31](<../../../../features/worldview/entity/interface/entity-actions.tsx#L31>)
- entity.name.charAt — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-actions.tsx:53](<../../../../features/worldview/entity/interface/entity-actions.tsx#L53>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8a97ad878d8eedee"></a>

## EntityActions.&lt;anonymous@22:15&gt;

[features/worldview/entity/interface/entity-actions.tsx:22](<../../../../features/worldview/entity/interface/entity-actions.tsx#L22>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-ca3222728d0ea568"></a>

## EntityActions.&lt;anonymous@23:13&gt;

[features/worldview/entity/interface/entity-actions.tsx:23](<../../../../features/worldview/entity/interface/entity-actions.tsx#L23>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-98468a1cee606950"></a>

## EntityActions.&lt;anonymous@24:11&gt;

[features/worldview/entity/interface/entity-actions.tsx:24](<../../../../features/worldview/entity/interface/entity-actions.tsx#L24>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-7a1659d051b9845c"></a>

## EntityActions.&lt;anonymous@25:22&gt;

[features/worldview/entity/interface/entity-actions.tsx:25](<../../../../features/worldview/entity/interface/entity-actions.tsx#L25>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-6ad6af3166a6a828"></a>

## EntityActions.&lt;anonymous@26:13&gt;

[features/worldview/entity/interface/entity-actions.tsx:26](<../../../../features/worldview/entity/interface/entity-actions.tsx#L26>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-29f4a5738490008e"></a>

## EntityActions.&lt;anonymous@27:14&gt;

[features/worldview/entity/interface/entity-actions.tsx:27](<../../../../features/worldview/entity/interface/entity-actions.tsx#L27>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-7015933a6cfbcd58"></a>

## EntityActions.&lt;anonymous@28:13&gt;

[features/worldview/entity/interface/entity-actions.tsx:28](<../../../../features/worldview/entity/interface/entity-actions.tsx#L28>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-65c7f8d2beaf9379"></a>

## EntityActions.&lt;anonymous@29:15&gt;

[features/worldview/entity/interface/entity-actions.tsx:29](<../../../../features/worldview/entity/interface/entity-actions.tsx#L29>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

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

<a id="s-0ec40187b96d4dc7"></a>

## EntityActions.act

[features/worldview/entity/interface/entity-actions.tsx:33](<../../../../features/worldview/entity/interface/entity-actions.tsx#L33>) · FunctionDeclaration · production · [Entity UI](<atlas-module-portal-entities.md>)

Closes the disclosure before running an existing entity action.

Purpose evidence: jsdoc.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| action | () =&gt; void | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [EntityActions.&lt;anonymous@99:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-2c482f2fab2b3624>) — [features/worldview/entity/interface/entity-actions.tsx:99](<../../../../features/worldview/entity/interface/entity-actions.tsx#L99>)
- [EntityActions.&lt;anonymous@106:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-2a989e6164988593>) — [features/worldview/entity/interface/entity-actions.tsx:106](<../../../../features/worldview/entity/interface/entity-actions.tsx#L106>)
- [EntityActions.&lt;anonymous@113:22&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-c7a34f46950c2d65>) — [features/worldview/entity/interface/entity-actions.tsx:113](<../../../../features/worldview/entity/interface/entity-actions.tsx#L113>)
- [EntityActions.&lt;anonymous@126:42&gt;](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-af0ec19c69c68cba>) — [features/worldview/entity/interface/entity-actions.tsx:126](<../../../../features/worldview/entity/interface/entity-actions.tsx#L126>)

Unresolved / external call sites: 2.

- setMore — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-actions.tsx:34](<../../../../features/worldview/entity/interface/entity-actions.tsx#L34>)
- action — declaration-without-runtime-body; [features/worldview/entity/interface/entity-actions.tsx:35](<../../../../features/worldview/entity/interface/entity-actions.tsx#L35>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-dcb1aa26708ffb87"></a>

## EntityActions.act.&lt;anonymous@33:24&gt;

[features/worldview/entity/interface/entity-actions.tsx:33](<../../../../features/worldview/entity/interface/entity-actions.tsx#L33>) · FunctionType · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions.act](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-0ec40187b96d4dc7>).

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

<a id="s-a180f2f0615b7aac"></a>

## EntityActions.&lt;anonymous@83:20&gt;

[features/worldview/entity/interface/entity-actions.tsx:83](<../../../../features/worldview/entity/interface/entity-actions.tsx#L83>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- setMore — external-or-dynamic-dispatch; [features/worldview/entity/interface/entity-actions.tsx:83](<../../../../features/worldview/entity/interface/entity-actions.tsx#L83>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2c482f2fab2b3624"></a>

## EntityActions.&lt;anonymous@99:22&gt;

[features/worldview/entity/interface/entity-actions.tsx:99](<../../../../features/worldview/entity/interface/entity-actions.tsx#L99>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [EntityActions.act](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-0ec40187b96d4dc7>) — [features/worldview/entity/interface/entity-actions.tsx:99](<../../../../features/worldview/entity/interface/entity-actions.tsx#L99>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2a989e6164988593"></a>

## EntityActions.&lt;anonymous@106:22&gt;

[features/worldview/entity/interface/entity-actions.tsx:106](<../../../../features/worldview/entity/interface/entity-actions.tsx#L106>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [EntityActions.act](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-0ec40187b96d4dc7>) — [features/worldview/entity/interface/entity-actions.tsx:106](<../../../../features/worldview/entity/interface/entity-actions.tsx#L106>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c7a34f46950c2d65"></a>

## EntityActions.&lt;anonymous@113:22&gt;

[features/worldview/entity/interface/entity-actions.tsx:113](<../../../../features/worldview/entity/interface/entity-actions.tsx#L113>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [EntityActions.act](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-0ec40187b96d4dc7>) — [features/worldview/entity/interface/entity-actions.tsx:113](<../../../../features/worldview/entity/interface/entity-actions.tsx#L113>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-af0ec19c69c68cba"></a>

## EntityActions.&lt;anonymous@126:42&gt;

[features/worldview/entity/interface/entity-actions.tsx:126](<../../../../features/worldview/entity/interface/entity-actions.tsx#L126>) · ArrowFunction · production · [Entity UI](<atlas-module-portal-entities.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [EntityActions](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-725a647399d9e395>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [EntityActions.act](<atlas-symbol-file-features--worldview--entity--interface--entity-actions.tsx.md#s-0ec40187b96d4dc7>) — [features/worldview/entity/interface/entity-actions.tsx:126](<../../../../features/worldview/entity/interface/entity-actions.tsx#L126>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
