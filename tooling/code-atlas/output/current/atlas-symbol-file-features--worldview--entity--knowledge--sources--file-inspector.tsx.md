# features/worldview/entity/knowledge/sources/file-inspector.tsx: symbols

[Atlas](<atlas-index.md>) / [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>) / [features/worldview/entity/knowledge/sources/file-inspector.tsx:1](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity/knowledge/sources/file-inspector.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-4b0ceabe338c557c>) (Module)
- [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>) (FunctionDeclaration)
- [FileInspector.&lt;anonymous@22:13&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-26fbd0f43159862d>) (FunctionType)
- [FileInspector.&lt;anonymous@23:12&gt;](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-28ad16ad0c50ff78>) (FunctionType)
- [FileInspector.selectedSource](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-dbe80b3d52f6653c>) (FunctionExpression)
- [FileInspector.revealSource](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-f6ab70345d7071f4>) (FunctionDeclaration)
- [FileInspector.unassignSource](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-74c4d7a9083f3a2d>) (FunctionDeclaration)
- [FileInspector.selectSource](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-2d65b436da543913>) (FunctionDeclaration)
- [FileInspector.renderSource](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-cdf9f41e116322d9>) (FunctionExpression)

<a id="s-4b0ceabe338c557c"></a>

## features/worldview/entity/knowledge/sources/file-inspector.tsx

[features/worldview/entity/knowledge/sources/file-inspector.tsx:1](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L1>) · Module · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-92dc7117e8565531"></a>

## FileInspector

[features/worldview/entity/knowledge/sources/file-inspector.tsx:12](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L12>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Inspects every assigned file, including overflow/missing sources; locate and unassign never read original contents.

Purpose evidence: jsdoc.

Exported as: FileInspector ([features/worldview/entity/knowledge/sources/file-inspector.tsx:1](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L1>)).

Lexical owner: [features/worldview/entity/knowledge/sources/file-inspector.tsx](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-4b0ceabe338c557c>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   entity,   vaultPath,   sourceId,   onSelect,   onClose, } | Readonly&lt;{ entity: WorldViewEntity; vaultPath: string; sourceId: string &#124; null; onSelect: (id: string) =&gt; void; onClose: () =&gt; void; }&gt; | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [useConfirmation](<atlas-symbol-file-features--dialogs--use-confirmation.tsx.md#s-68cb241f4bfc872f>) — [features/worldview/entity/knowledge/sources/file-inspector.tsx:27](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L27>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:25](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L25>)
- useState — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:26](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L26>)
- sources.find — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:30](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L30>)
- sources.map — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:110](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L110>)
- source.sizeBytes.toLocaleString — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:146](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L146>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-26fbd0f43159862d"></a>

## FileInspector.&lt;anonymous@22:13&gt;

[features/worldview/entity/knowledge/sources/file-inspector.tsx:22](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L22>) · FunctionType · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>).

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

<a id="s-28ad16ad0c50ff78"></a>

## FileInspector.&lt;anonymous@23:12&gt;

[features/worldview/entity/knowledge/sources/file-inspector.tsx:23](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L23>) · FunctionType · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>).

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

<a id="s-dbe80b3d52f6653c"></a>

## FileInspector.selectedSource

[features/worldview/entity/knowledge/sources/file-inspector.tsx:31](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L31>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Finds the selected exact source ID without relying on duplicate filenames.

Purpose evidence: jsdoc.

Lexical owner: [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f6ab70345d7071f4"></a>

## FileInspector.revealSource

[features/worldview/entity/knowledge/sources/file-inspector.tsx:39](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L39>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Locates the source through the desktop's existing OS shell capability after validating its Universe reference.

Purpose evidence: jsdoc.

Lexical owner: [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/knowledge/sources/file-inspector.tsx:43](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L43>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 3.

- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:41](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L41>)
- worldViewRequireBridge().request — declaration-without-runtime-body; [features/worldview/entity/knowledge/sources/file-inspector.tsx:43](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L43>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:48](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L48>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-74c4d7a9083f3a2d"></a>

## FileInspector.unassignSource

[features/worldview/entity/knowledge/sources/file-inspector.tsx:57](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L57>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Confirms removal of one entity association; only its Markdown index is written.

Purpose evidence: jsdoc.

Lexical owner: [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: Promise&lt;void&gt; (annotation). Implementation present.

**Calls (statically resolved):**

- [sessionFlushWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-d4401df39706794c>) — [features/worldview/entity/knowledge/sources/file-inspector.tsx:67](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L67>)
- [worldViewRequireBridge](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1853d0bb56f7966e>) — [features/worldview/entity/knowledge/sources/file-inspector.tsx:68](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L68>)
- [sessionReplaceEntitySources](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-c9d115e02544dfba>) — [features/worldview/entity/knowledge/sources/file-inspector.tsx:72](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L72>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 7.

- setBusy — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:59](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L59>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:60](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L60>)
- confirm — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:62](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L62>)
- worldViewRequireBridge().request — declaration-without-runtime-body; [features/worldview/entity/knowledge/sources/file-inspector.tsx:68](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L68>)
- onSelect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:73](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L73>)
- setError — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:75](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L75>)
- setBusy — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:81](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L81>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-2d65b436da543913"></a>

## FileInspector.selectSource

[features/worldview/entity/knowledge/sources/file-inspector.tsx:86](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L86>) · FunctionDeclaration · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Selects a list item for metadata review without dragging the entity or moving the camera.

Purpose evidence: jsdoc.

Lexical owner: [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| event | React.MouseEvent&lt;HTMLButtonElement&gt; | annotation | required |

Returns: void (annotation). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- onSelect — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:88](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L88>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-cdf9f41e116322d9"></a>

## FileInspector.renderSource

[features/worldview/entity/knowledge/sources/file-inspector.tsx:111](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L111>) · FunctionExpression · production · [Entity Knowledge Cards and readers](<atlas-module-portal-knowledge.md>)

Preserves access to all assignments rather than silently hiding buildings beyond capacity.

Purpose evidence: jsdoc.

Lexical owner: [FileInspector](<atlas-symbol-file-features--worldview--entity--knowledge--sources--file-inspector.tsx.md#s-92dc7117e8565531>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| item | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- item.sizeBytes?.toLocaleString — external-or-dynamic-dispatch; [features/worldview/entity/knowledge/sources/file-inspector.tsx:125](<../../../../features/worldview/entity/knowledge/sources/file-inspector.tsx#L125>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
