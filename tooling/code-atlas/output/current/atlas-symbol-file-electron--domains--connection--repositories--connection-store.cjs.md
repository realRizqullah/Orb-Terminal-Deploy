# electron/domains/connection/repositories/connection-store.cjs: symbols

[Atlas](<atlas-index.md>) / [Connection relationships](<atlas-module-connection.md>) / [electron/domains/connection/repositories/connection-store.cjs:1](<../../../../electron/domains/connection/repositories/connection-store.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>) (Module)
- [connectorPath](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd8df2ca27d4f3d7>) (FunctionDeclaration)
- [readConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-606b06f2044f941a>) (FunctionDeclaration)
- [loadConnectors](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-1a7273094f424f47>) (FunctionDeclaration)
- [loadConnectors.readRelationships](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-a574ad7da46709fe>) (FunctionExpression)
- [entityConnectionFilterForDelete](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-cfe1fbd1f44d33ce>) (FunctionDeclaration)
- [entityConnectionFilterForDelete.&lt;anonymous@100:14&gt;](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-352e806f5dd2ada3>) (ArrowFunction)
- [entityConnectionFilterForDelete.&lt;anonymous@104:5&gt;](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-9e885d0662c443e9>) (ArrowFunction)
- [createConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-1a5aec21b1f978c0>) (FunctionDeclaration)
- [createConnector.writeRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4dd500d8a48b08d3>) (FunctionExpression)
- [updateConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-ee87ff2932b55248>) (FunctionDeclaration)
- [updateConnector.editRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-04af123185e3fc76>) (FunctionExpression)
- [deleteConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd186d64f142980e>) (FunctionDeclaration)
- [deleteConnector.removeRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-748f499c3c7636c7>) (FunctionExpression)

<a id="s-4fb8ea703654f006"></a>

## electron/domains/connection/repositories/connection-store.cjs

[electron/domains/connection/repositories/connection-store.cjs:1](<../../../../electron/domains/connection/repositories/connection-store.cjs#L1>) · Module · production · [Connection relationships](<atlas-module-connection.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [electron/domains/connection/repositories/connection-store.cjs:1](<../../../../electron/domains/connection/repositories/connection-store.cjs#L1>)
- require — module-loader; [electron/domains/connection/repositories/connection-store.cjs:2](<../../../../electron/domains/connection/repositories/connection-store.cjs#L2>)
- require — module-loader; [electron/domains/connection/repositories/connection-store.cjs:6](<../../../../electron/domains/connection/repositories/connection-store.cjs#L6>)
- require — module-loader; [electron/domains/connection/repositories/connection-store.cjs:9](<../../../../electron/domains/connection/repositories/connection-store.cjs#L9>)
- require — module-loader; [electron/domains/connection/repositories/connection-store.cjs:13](<../../../../electron/domains/connection/repositories/connection-store.cjs#L13>)
- require — module-loader; [electron/domains/connection/repositories/connection-store.cjs:18](<../../../../electron/domains/connection/repositories/connection-store.cjs#L18>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-dd8df2ca27d4f3d7"></a>

## connectorPath

[electron/domains/connection/repositories/connection-store.cjs:21](<../../../../electron/domains/connection/repositories/connection-store.cjs#L21>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Resolves a protected relationship record inside the existing WorldView metadata namespace. Invalid IDs/links throw.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/connection/repositories/connection-store.cjs:26](<../../../../electron/domains/connection/repositories/connection-store.cjs#L26>)
- [rejectSymlink](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-9c54bb8c8118a45d>) — [electron/domains/connection/repositories/connection-store.cjs:30](<../../../../electron/domains/connection/repositories/connection-store.cjs#L30>)

**Called by (statically resolved):**

- [readConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-606b06f2044f941a>) — [electron/domains/connection/repositories/connection-store.cjs:36](<../../../../electron/domains/connection/repositories/connection-store.cjs#L36>)
- [loadConnectors.readRelationships](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-a574ad7da46709fe>) — [electron/domains/connection/repositories/connection-store.cjs:66](<../../../../electron/domains/connection/repositories/connection-store.cjs#L66>)
- [createConnector.writeRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4dd500d8a48b08d3>) — [electron/domains/connection/repositories/connection-store.cjs:117](<../../../../electron/domains/connection/repositories/connection-store.cjs#L117>)
- [deleteConnector.removeRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-748f499c3c7636c7>) — [electron/domains/connection/repositories/connection-store.cjs:173](<../../../../electron/domains/connection/repositories/connection-store.cjs#L173>)

Unresolved / external call sites: 4.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:22](<../../../../electron/domains/connection/repositories/connection-store.cjs#L22>)
- fs.realpath — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:23](<../../../../electron/domains/connection/repositories/connection-store.cjs#L23>)
- path.join — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:25](<../../../../electron/domains/connection/repositories/connection-store.cjs#L25>)
- path.join — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:29](<../../../../electron/domains/connection/repositories/connection-store.cjs#L29>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-606b06f2044f941a"></a>

## readConnector

[electron/domains/connection/repositories/connection-store.cjs:35](<../../../../electron/domains/connection/repositories/connection-store.cjs#L35>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Reads and validates one bounded record, rejecting corrupt or misidentified metadata.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |
| { migrateLegacy = true } | { migrateLegacy?: boolean; } | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd8df2ca27d4f3d7>) — [electron/domains/connection/repositories/connection-store.cjs:36](<../../../../electron/domains/connection/repositories/connection-store.cjs#L36>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/domains/connection/repositories/connection-store.cjs:54](<../../../../electron/domains/connection/repositories/connection-store.cjs#L54>)

**Called by (statically resolved):**

- [loadConnectors.readRelationships](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-a574ad7da46709fe>) — [electron/domains/connection/repositories/connection-store.cjs:80](<../../../../electron/domains/connection/repositories/connection-store.cjs#L80>)
- [createConnector.writeRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4dd500d8a48b08d3>) — [electron/domains/connection/repositories/connection-store.cjs:119](<../../../../electron/domains/connection/repositories/connection-store.cjs#L119>)
- [updateConnector.editRelationship](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-04af123185e3fc76>) — [electron/domains/connection/repositories/connection-store.cjs:143](<../../../../electron/domains/connection/repositories/connection-store.cjs#L143>)

Unresolved / external call sites: 10.

- fs.stat — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:37](<../../../../electron/domains/connection/repositories/connection-store.cjs#L37>)
- stats.isFile — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:38](<../../../../electron/domains/connection/repositories/connection-store.cjs#L38>)
- Error — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:39](<../../../../electron/domains/connection/repositories/connection-store.cjs#L39>)
- fs.readFile — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:40](<../../../../electron/domains/connection/repositories/connection-store.cjs#L40>)
- JSON.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:41](<../../../../electron/domains/connection/repositories/connection-store.cjs#L41>)
- legacyConnectorSchema.safeParse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:42](<../../../../electron/domains/connection/repositories/connection-store.cjs#L42>)
- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:44](<../../../../electron/domains/connection/repositories/connection-store.cjs#L44>)
- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:49](<../../../../electron/domains/connection/repositories/connection-store.cjs#L49>)
- 2 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-1a7273094f424f47"></a>

## loadConnectors

[electron/domains/connection/repositories/connection-store.cjs:63](<../../../../electron/domains/connection/repositories/connection-store.cjs#L63>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Loads every independent relationship and optionally migrates old anchors.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| { migrateLegacy = true } | { migrateLegacy?: boolean; } | compiler-inferred | optional, default present |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [entityConnectionFilterForDelete](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-cfe1fbd1f44d33ce>) — [electron/domains/connection/repositories/connection-store.cjs:94](<../../../../electron/domains/connection/repositories/connection-store.cjs#L94>)

Unresolved / external call sites: 1.

- withWorldViewMutation — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:65](<../../../../electron/domains/connection/repositories/connection-store.cjs#L65>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-a574ad7da46709fe"></a>

## loadConnectors.readRelationships

[electron/domains/connection/repositories/connection-store.cjs:65](<../../../../electron/domains/connection/repositories/connection-store.cjs#L65>) · FunctionExpression · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [loadConnectors](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-1a7273094f424f47>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd8df2ca27d4f3d7>) — [electron/domains/connection/repositories/connection-store.cjs:66](<../../../../electron/domains/connection/repositories/connection-store.cjs#L66>)
- [readConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-606b06f2044f941a>) — [electron/domains/connection/repositories/connection-store.cjs:80](<../../../../electron/domains/connection/repositories/connection-store.cjs#L80>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- fs.readdir — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:69](<../../../../electron/domains/connection/repositories/connection-store.cjs#L69>)
- entries.sort — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:76](<../../../../electron/domains/connection/repositories/connection-store.cjs#L76>)
- entry.endsWith — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:77](<../../../../electron/domains/connection/repositories/connection-store.cjs#L77>)
- connectors.push — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:79](<../../../../electron/domains/connection/repositories/connection-store.cjs#L79>)
- entry.slice — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:80](<../../../../electron/domains/connection/repositories/connection-store.cjs#L80>)
- issues.push — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:84](<../../../../electron/domains/connection/repositories/connection-store.cjs#L84>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-cfe1fbd1f44d33ce"></a>

## entityConnectionFilterForDelete

[electron/domains/connection/repositories/connection-store.cjs:92](<../../../../electron/domains/connection/repositories/connection-store.cjs#L92>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Finds every persisted relationship touching an Entity without migrating or otherwise changing records.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| entityId | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [loadConnectors](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-1a7273094f424f47>) — [electron/domains/connection/repositories/connection-store.cjs:94](<../../../../electron/domains/connection/repositories/connection-store.cjs#L94>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 5.

- identifier.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:93](<../../../../electron/domains/connection/repositories/connection-store.cjs#L93>)
- Error — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:98](<../../../../electron/domains/connection/repositories/connection-store.cjs#L98>)
- issues .map((issue) =&gt; &#96;${issue.index}: ${issue.message}&#96;) .join — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:99](<../../../../electron/domains/connection/repositories/connection-store.cjs#L99>)
- issues .map — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:99](<../../../../electron/domains/connection/repositories/connection-store.cjs#L99>)
- connectors.filter — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:103](<../../../../electron/domains/connection/repositories/connection-store.cjs#L103>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-352e806f5dd2ada3"></a>

## entityConnectionFilterForDelete.&lt;anonymous@100:14&gt;

[electron/domains/connection/repositories/connection-store.cjs:100](<../../../../electron/domains/connection/repositories/connection-store.cjs#L100>) · ArrowFunction · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [entityConnectionFilterForDelete](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-cfe1fbd1f44d33ce>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| issue | any | compiler-inferred | required |

Returns: string (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-9e885d0662c443e9"></a>

## entityConnectionFilterForDelete.&lt;anonymous@104:5&gt;

[electron/domains/connection/repositories/connection-store.cjs:104](<../../../../electron/domains/connection/repositories/connection-store.cjs#L104>) · ArrowFunction · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [entityConnectionFilterForDelete](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-cfe1fbd1f44d33ce>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connector | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-1a5aec21b1f978c0"></a>

## createConnector

[electron/domains/connection/repositories/connection-store.cjs:111](<../../../../electron/domains/connection/repositories/connection-store.cjs#L111>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Creates one immutable identity after validating both entities. Exact retries succeed, ID collisions reject, all other records survive.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:112](<../../../../electron/domains/connection/repositories/connection-store.cjs#L112>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:114](<../../../../electron/domains/connection/repositories/connection-store.cjs#L114>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-4dd500d8a48b08d3"></a>

## createConnector.writeRelationship

[electron/domains/connection/repositories/connection-store.cjs:114](<../../../../electron/domains/connection/repositories/connection-store.cjs#L114>) · FunctionExpression · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [createConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-1a5aec21b1f978c0>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd8df2ca27d4f3d7>) — [electron/domains/connection/repositories/connection-store.cjs:117](<../../../../electron/domains/connection/repositories/connection-store.cjs#L117>)
- [readConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-606b06f2044f941a>) — [electron/domains/connection/repositories/connection-store.cjs:119](<../../../../electron/domains/connection/repositories/connection-store.cjs#L119>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/domains/connection/repositories/connection-store.cjs:126](<../../../../electron/domains/connection/repositories/connection-store.cjs#L126>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:115](<../../../../electron/domains/connection/repositories/connection-store.cjs#L115>)
- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:116](<../../../../electron/domains/connection/repositories/connection-store.cjs#L116>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:120](<../../../../electron/domains/connection/repositories/connection-store.cjs#L120>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:120](<../../../../electron/domains/connection/repositories/connection-store.cjs#L120>)
- Error — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:122](<../../../../electron/domains/connection/repositories/connection-store.cjs#L122>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:128](<../../../../electron/domains/connection/repositories/connection-store.cjs#L128>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-ee87ff2932b55248"></a>

## updateConnector

[electron/domains/connection/repositories/connection-store.cjs:136](<../../../../electron/domains/connection/repositories/connection-store.cjs#L136>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Updates semantic fields of one saved connection atomically. Expected prior metadata rejects stale edits, while exact retries succeed. Invalid endpoints or missing records throw.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| input | any | compiler-inferred | required |
| previousInput | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:137](<../../../../electron/domains/connection/repositories/connection-store.cjs#L137>)
- connectorSchema.parse — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:138](<../../../../electron/domains/connection/repositories/connection-store.cjs#L138>)
- Error — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:140](<../../../../electron/domains/connection/repositories/connection-store.cjs#L140>)
- withWorldViewMutation — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:142](<../../../../electron/domains/connection/repositories/connection-store.cjs#L142>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-04af123185e3fc76"></a>

## updateConnector.editRelationship

[electron/domains/connection/repositories/connection-store.cjs:142](<../../../../electron/domains/connection/repositories/connection-store.cjs#L142>) · FunctionExpression · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [updateConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-ee87ff2932b55248>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [readConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-606b06f2044f941a>) — [electron/domains/connection/repositories/connection-store.cjs:143](<../../../../electron/domains/connection/repositories/connection-store.cjs#L143>)
- [writeTextAtomic](<atlas-symbol-file-electron--infrastructure--persistence--json-store.cjs.md#s-a17861d9479c47b0>) — [electron/domains/connection/repositories/connection-store.cjs:160](<../../../../electron/domains/connection/repositories/connection-store.cjs#L160>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 9.

- Error — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:151](<../../../../electron/domains/connection/repositories/connection-store.cjs#L151>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:152](<../../../../electron/domains/connection/repositories/connection-store.cjs#L152>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:152](<../../../../electron/domains/connection/repositories/connection-store.cjs#L152>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:154](<../../../../electron/domains/connection/repositories/connection-store.cjs#L154>)
- JSON.stringify — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:154](<../../../../electron/domains/connection/repositories/connection-store.cjs#L154>)
- Error — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:155](<../../../../electron/domains/connection/repositories/connection-store.cjs#L155>)
- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:158](<../../../../electron/domains/connection/repositories/connection-store.cjs#L158>)
- entityReadWorldViewRecord — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:159](<../../../../electron/domains/connection/repositories/connection-store.cjs#L159>)
- 1 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-dd186d64f142980e"></a>

## deleteConnector

[electron/domains/connection/repositories/connection-store.cjs:170](<../../../../electron/domains/connection/repositories/connection-store.cjs#L170>) · FunctionDeclaration · production · [Connection relationships](<atlas-module-connection.md>)

Deletes only the specified relationship metadata, allowing safe retries without touching entities or Universe sources.

Purpose evidence: jsdoc.

Lexical owner: [electron/domains/connection/repositories/connection-store.cjs](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-4fb8ea703654f006>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| root | any | compiler-inferred | required |
| id | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- withWorldViewMutation — signature-only-candidate; [electron/domains/connection/repositories/connection-store.cjs:172](<../../../../electron/domains/connection/repositories/connection-store.cjs#L172>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.

<a id="s-748f499c3c7636c7"></a>

## deleteConnector.removeRelationship

[electron/domains/connection/repositories/connection-store.cjs:172](<../../../../electron/domains/connection/repositories/connection-store.cjs#L172>) · FunctionExpression · production · [Connection relationships](<atlas-module-connection.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [deleteConnector](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd186d64f142980e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [connectorPath](<atlas-symbol-file-electron--domains--connection--repositories--connection-store.cjs.md#s-dd8df2ca27d4f3d7>) — [electron/domains/connection/repositories/connection-store.cjs:173](<../../../../electron/domains/connection/repositories/connection-store.cjs#L173>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- fs.unlink — external-or-dynamic-dispatch; [electron/domains/connection/repositories/connection-store.cjs:175](<../../../../electron/domains/connection/repositories/connection-store.cjs#L175>)

**Related tests / acceptance harnesses:**

- [electron/domains/worldview/tests/worldview-domain.test.cjs:15](<../../../../electron/domains/worldview/tests/worldview-domain.test.cjs#L15>) — file-import-only; coverage not established.
