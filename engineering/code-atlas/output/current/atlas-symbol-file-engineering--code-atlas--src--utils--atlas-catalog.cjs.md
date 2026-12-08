# engineering/code-atlas/src/utils/atlas-catalog.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>) (Module)
- [LEGACY_OUTPUT_PREFIX](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-32243a3008b2362d>) (VariableDeclaration)
- [OUTPUT_PREFIX](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-62118c6653dbf61a>) (VariableDeclaration)
- [compare](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-94868029e00dc7c4>) (FunctionDeclaration)
- [artifactPath](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e3d3323fcecb81ac>) (FunctionDeclaration)
- [MODULES](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e1d38d44c90ead48>) (VariableDeclaration)
- [MODULES.&lt;anonymous@212:7&gt;](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-02d8755c378352d2>) (ArrowFunction)
- [moduleFor](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-884caf77ceff0e2d>) (FunctionDeclaration)
- [roleFor](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-ac3a75e4bbe6886c>) (FunctionDeclaration)
- [portable](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-0531b4e128379841>) (FunctionDeclaration)

<a id="s-35d12b05c283559a"></a>

## engineering/code-atlas/src/utils/atlas-catalog.cjs

[engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- require — module-loader; [engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)
- Map — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:11](<../../src/utils/atlas-catalog.cjs#L11>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-32243a3008b2362d"></a>

## LEGACY_OUTPUT_PREFIX

[engineering/code-atlas/src/utils/atlas-catalog.cjs:3](<../../src/utils/atlas-catalog.cjs#L3>) · VariableDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: LEGACY_OUTPUT_PREFIX ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-62118c6653dbf61a"></a>

## OUTPUT_PREFIX

[engineering/code-atlas/src/utils/atlas-catalog.cjs:4](<../../src/utils/atlas-catalog.cjs#L4>) · VariableDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: OUTPUT_PREFIX ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-94868029e00dc7c4"></a>

## compare

[engineering/code-atlas/src/utils/atlas-catalog.cjs:7](<../../src/utils/atlas-catalog.cjs#L7>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Sorts generated identifiers by code-unit order, independent of host locale.

Purpose evidence: jsdoc.

Exported as: compare ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |
| b | any | compiler-inferred | required |

Returns: 0 &#124; 1 &#124; -1 (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [selectCallEdges.&lt;anonymous@91:16&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f5ccad9e2cc679bd>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:98](<../../src/renderers/atlas-render-graphs.cjs#L98>)
- [selectCallEdges.&lt;anonymous@145:13&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2560259bad2eb89f>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:146](<../../src/renderers/atlas-render-graphs.cjs#L146>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e3d3323fcecb81ac"></a>

## artifactPath

[engineering/code-atlas/src/utils/atlas-catalog.cjs:31](<../../src/utils/atlas-catalog.cjs#L31>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Maps legacy generator keys to collision-resistant, convention-compliant canonical artifact paths.

Purpose evidence: jsdoc.

Exported as: artifactPath ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [buildAtlas.&lt;anonymous@232:23&gt;](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-b8f2d266aa2e65c4>) — [engineering/code-atlas/src/cli/atlas-generate.cjs:232](<../../src/cli/atlas-generate.cjs#L232>)
- [link](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-2b9b47349bf93f66>) — [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:25](<../../src/renderers/atlas-render-artifacts.cjs#L25>)
- [link](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-2b9b47349bf93f66>) — [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:26](<../../src/renderers/atlas-render-artifacts.cjs#L26>)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2a9e5471f866466c>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:37](<../../src/renderers/atlas-render-graphs.cjs#L37>)
- [dependencySvg.&lt;anonymous@35:19&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-2a9e5471f866466c>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:40](<../../src/renderers/atlas-render-graphs.cjs#L40>)
- [callSvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f8ab58936e992f70>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:170](<../../src/renderers/atlas-render-graphs.cjs#L170>)
- [callSvg.&lt;anonymous@181:17&gt;.&lt;anonymous@183:54&gt;](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-137db94e732a6026>) — [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:185](<../../src/renderers/atlas-render-graphs.cjs#L185>)

Unresolved / external call sites: 15.

- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:32](<../../src/utils/atlas-catalog.cjs#L32>)
- file.slice — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:33](<../../src/utils/atlas-catalog.cjs#L33>)
- NAMED_ARTIFACTS.get — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:34](<../../src/utils/atlas-catalog.cjs#L34>)
- path.posix.extname — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:37](<../../src/utils/atlas-catalog.cjs#L37>)
- relative.slice — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:38](<../../src/utils/atlas-catalog.cjs#L38>)
- stem.replaceAll — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:39](<../../src/utils/atlas-catalog.cjs#L39>)
- stem.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:41](<../../src/utils/atlas-catalog.cjs#L41>)
- stem.slice("modules/".length).replaceAll — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:43](<../../src/utils/atlas-catalog.cjs#L43>)
- 7 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-e1d38d44c90ead48"></a>

## MODULES

[engineering/code-atlas/src/utils/atlas-catalog.cjs:55](<../../src/utils/atlas-catalog.cjs#L55>) · VariableDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Exported as: MODULES ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- &#91; &#91; "entity-domain", "Entity domain", "Owns stable Entity keys, metadata, logical ports and recorded Vault references. Adapts shared Markdown persistence.", "electron/domains/entit — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:55](<../../src/utils/atlas-catalog.cjs#L55>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-02d8755c378352d2"></a>

## MODULES.&lt;anonymous@212:7&gt;

[engineering/code-atlas/src/utils/atlas-catalog.cjs:212](<../../src/utils/atlas-catalog.cjs#L212>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [MODULES](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e1d38d44c90ead48>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| &#91;id, name, purpose, owns&#93; | &#91;any, any, any, any&#93; | compiler-inferred | required |

Returns: { id: any; name: any; purpose: any; owns: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-884caf77ceff0e2d"></a>

## moduleFor

[engineering/code-atlas/src/utils/atlas-catalog.cjs:215](<../../src/utils/atlas-catalog.cjs#L215>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Assigns one editorial owner using existing source paths; no source is moved or evaluated.

Purpose evidence: jsdoc.

Exported as: moduleFor ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: "worldview" &#124; "agents" &#124; "vault" &#124; "knowledge" &#124; "tooling" &#124; "application" &#124; "connection" &#124; "shared" &#124; "worldview-domain" &#124; "portal-entities" &#124; "portal-knowledge" &#124; "portal-documents" &#124; "desktop" &#124; "connectors" &#124; "entity-domain" &#124; "identity" &#124; "examples" &#124; "contracts" &#124; "portal-worldview" &#124; "portal-agents" &#124; "portal-chat" &#124; "portal-settings" &#124; "portal-shell" &#124; "providers" &#124; "ai-runtime" &#124; "configuration" (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:38](<../../src/analyzers/atlas-analyze-powershell.cjs#L38>)
- [analyze](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-0d721388070921e3>) — [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:277](<../../src/analyzers/atlas-analyze-repository.cjs#L277>)

Unresolved / external call sites: 39.

- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:216](<../../src/utils/atlas-catalog.cjs#L216>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:217](<../../src/utils/atlas-catalog.cjs#L217>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:218](<../../src/utils/atlas-catalog.cjs#L218>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:219](<../../src/utils/atlas-catalog.cjs#L219>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:220](<../../src/utils/atlas-catalog.cjs#L220>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:221](<../../src/utils/atlas-catalog.cjs#L221>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:222](<../../src/utils/atlas-catalog.cjs#L222>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:223](<../../src/utils/atlas-catalog.cjs#L223>)
- 31 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ac3a75e4bbe6886c"></a>

## roleFor

[engineering/code-atlas/src/utils/atlas-catalog.cjs:283](<../../src/utils/atlas-catalog.cjs#L283>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Classifies evidence sources without equating test association with executable coverage.

Purpose evidence: jsdoc.

Exported as: roleFor ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: "test" &#124; "tooling" &#124; "configuration" &#124; "declaration" &#124; "example" &#124; "production" (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>) — [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:39](<../../src/analyzers/atlas-analyze-powershell.cjs#L39>)
- [analyze](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-0d721388070921e3>) — [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:278](<../../src/analyzers/atlas-analyze-repository.cjs#L278>)
- [analyze](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-0d721388070921e3>) — [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:661](<../../src/analyzers/atlas-analyze-repository.cjs#L661>)

Unresolved / external call sites: 7.

- /\\.test\\.&#91;cm&#93;?&#91;jt&#93;sx?$/.test — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:284](<../../src/utils/atlas-catalog.cjs#L284>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:285](<../../src/utils/atlas-catalog.cjs#L285>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:286](<../../src/utils/atlas-catalog.cjs#L286>)
- /\\.d\\.&#91;cm&#93;?ts$/.test — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:287](<../../src/utils/atlas-catalog.cjs#L287>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:287](<../../src/utils/atlas-catalog.cjs#L287>)
- file.startsWith — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:289](<../../src/utils/atlas-catalog.cjs#L289>)
- /^(app&#124;components&#124;features&#124;electron)\\//.test — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:290](<../../src/utils/atlas-catalog.cjs#L290>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0531b4e128379841"></a>

## portable

[engineering/code-atlas/src/utils/atlas-catalog.cjs:295](<../../src/utils/atlas-catalog.cjs#L295>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Normalizes generated paths so output is byte-identical across supported operating systems.

Purpose evidence: jsdoc.

Exported as: portable ([engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>)).

Lexical owner: [engineering/code-atlas/src/utils/atlas-catalog.cjs](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-35d12b05c283559a>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| file | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [analyze.&lt;anonymous@178:21&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-9aeeb5acb9eb82d8>) — [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:178](<../../src/analyzers/atlas-analyze-repository.cjs#L178>)
- [analyze.&lt;anonymous@187:29&gt;.&lt;anonymous@188:15&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-5a790ee884d6e36c>) — [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:190](<../../src/analyzers/atlas-analyze-repository.cjs#L190>)
- [existingArtifacts.visit](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-68d59065450e0107>) — [engineering/code-atlas/src/cli/atlas-generate.cjs:280](<../../src/cli/atlas-generate.cjs#L280>)

Unresolved / external call sites: 2.

- file.split(path.sep).join — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:296](<../../src/utils/atlas-catalog.cjs#L296>)
- file.split — external-or-dynamic-dispatch; [engineering/code-atlas/src/utils/atlas-catalog.cjs:296](<../../src/utils/atlas-catalog.cjs#L296>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
