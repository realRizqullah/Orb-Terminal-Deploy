# features/worldview/entity-persistence.test.cjs: symbols

[Atlas](<atlas-index.md>) / [WorldView (Portal)](<atlas-module-portal-worldview.md>) / [features/worldview/entity-persistence.test.cjs:1](<../../../../features/worldview/entity-persistence.test.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [features/worldview/entity-persistence.test.cjs](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-7457a739bfcb6ce9>) (Module)
- [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.deleteStarted](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-aff33ca48967a3f9>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.releaseDelete](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-4bad7c3c12cd8e2a>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.request](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-a355b94360846e24>) (MethodDeclaration)
- [&lt;anonymous@18:90&gt;.request.&lt;anonymous@41:51&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-c28b86fe5f716cbf>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.request.&lt;anonymous@66:33&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-49357795658fdb97>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.request.&lt;anonymous@74:17&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-58a4adc93fa3357e>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.&lt;anonymous@147:34&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-4b567d9cfb319751>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.&lt;anonymous@152:40&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-a1852c19668b7a52>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.&lt;anonymous@169:34&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-a6c6adeb4477f1dc>) (ArrowFunction)
- [&lt;anonymous@18:90&gt;.&lt;anonymous@175:34&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-076c9968caf0dca7>) (ArrowFunction)

<a id="s-7457a739bfcb6ce9"></a>

## features/worldview/entity-persistence.test.cjs

[features/worldview/entity-persistence.test.cjs:1](<../../../../features/worldview/entity-persistence.test.cjs#L1>) · Module · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 4.

- require — module-loader; [features/worldview/entity-persistence.test.cjs:1](<../../../../features/worldview/entity-persistence.test.cjs#L1>)
- require — module-loader; [features/worldview/entity-persistence.test.cjs:2](<../../../../features/worldview/entity-persistence.test.cjs#L2>)
- require — module-loader; [features/worldview/entity-persistence.test.cjs:15](<../../../../features/worldview/entity-persistence.test.cjs#L15>)
- test — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:18](<../../../../features/worldview/entity-persistence.test.cjs#L18>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-6f7f2cae7ec65a64"></a>

## &lt;anonymous@18:90&gt;

[features/worldview/entity-persistence.test.cjs:18](<../../../../features/worldview/entity-persistence.test.cjs#L18>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [features/worldview/entity-persistence.test.cjs](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-7457a739bfcb6ce9>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [sessionLoadWorldView](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-e45733ebea67bfb9>) — [features/worldview/entity-persistence.test.cjs:85](<../../../../features/worldview/entity-persistence.test.cjs#L85>)
- [sessionGetWorldViewPersistence](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-4e1a95e122892d83>) — [features/worldview/entity-persistence.test.cjs:86](<../../../../features/worldview/entity-persistence.test.cjs#L86>)
- [sessionAddEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-1d19d583c34523ae>) — [features/worldview/entity-persistence.test.cjs:95](<../../../../features/worldview/entity-persistence.test.cjs#L95>)
- [sessionMoveEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-526ba425d6b1304a>) — [features/worldview/entity-persistence.test.cjs:96](<../../../../features/worldview/entity-persistence.test.cjs#L96>)
- [sessionFlushWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-d4401df39706794c>) — [features/worldview/entity-persistence.test.cjs:97](<../../../../features/worldview/entity-persistence.test.cjs#L97>)
- [sessionGetWorldViewPersistence](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-4e1a95e122892d83>) — [features/worldview/entity-persistence.test.cjs:98](<../../../../features/worldview/entity-persistence.test.cjs#L98>)
- [sessionLoadWorldView](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-e45733ebea67bfb9>) — [features/worldview/entity-persistence.test.cjs:103](<../../../../features/worldview/entity-persistence.test.cjs#L103>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:104](<../../../../features/worldview/entity-persistence.test.cjs#L104>)
- [sessionUpdateEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-38548dc2ca3c2902>) — [features/worldview/entity-persistence.test.cjs:106](<../../../../features/worldview/entity-persistence.test.cjs#L106>)
- [sessionFlushWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-d4401df39706794c>) — [features/worldview/entity-persistence.test.cjs:107](<../../../../features/worldview/entity-persistence.test.cjs#L107>)
- [sessionGetWorldViewPersistence](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-4e1a95e122892d83>) — [features/worldview/entity-persistence.test.cjs:108](<../../../../features/worldview/entity-persistence.test.cjs#L108>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:109](<../../../../features/worldview/entity-persistence.test.cjs#L109>)
- [sessionRetryWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-4851fe6d0cf98d60>) — [features/worldview/entity-persistence.test.cjs:111](<../../../../features/worldview/entity-persistence.test.cjs#L111>)
- [sessionGetWorldViewPersistence](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-4e1a95e122892d83>) — [features/worldview/entity-persistence.test.cjs:112](<../../../../features/worldview/entity-persistence.test.cjs#L112>)
- [sessionLoadWorldView](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-e45733ebea67bfb9>) — [features/worldview/entity-persistence.test.cjs:114](<../../../../features/worldview/entity-persistence.test.cjs#L114>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:115](<../../../../features/worldview/entity-persistence.test.cjs#L115>)
- [sessionLoadWorldView](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-e45733ebea67bfb9>) — [features/worldview/entity-persistence.test.cjs:116](<../../../../features/worldview/entity-persistence.test.cjs#L116>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:117](<../../../../features/worldview/entity-persistence.test.cjs#L117>)
- [sessionAddConnector](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-89e4e141bcc037b4>) — [features/worldview/entity-persistence.test.cjs:119](<../../../../features/worldview/entity-persistence.test.cjs#L119>)
- [sessionAddConnector](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-89e4e141bcc037b4>) — [features/worldview/entity-persistence.test.cjs:129](<../../../../features/worldview/entity-persistence.test.cjs#L129>)
- [sessionFlushWorldViewWrites](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-d4401df39706794c>) — [features/worldview/entity-persistence.test.cjs:139](<../../../../features/worldview/entity-persistence.test.cjs#L139>)
- [sessionRemoveEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-db8f2d53c7f70c72>) — [features/worldview/entity-persistence.test.cjs:142](<../../../../features/worldview/entity-persistence.test.cjs#L142>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:145](<../../../../features/worldview/entity-persistence.test.cjs#L145>)
- [sessionGetConnectors](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-27158f8a90fd6973>) — [features/worldview/entity-persistence.test.cjs:147](<../../../../features/worldview/entity-persistence.test.cjs#L147>)
- [sessionRemoveEntity](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-db8f2d53c7f70c72>) — [features/worldview/entity-persistence.test.cjs:157](<../../../../features/worldview/entity-persistence.test.cjs#L157>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:160](<../../../../features/worldview/entity-persistence.test.cjs#L160>)
- [&lt;anonymous@18:90&gt;.releaseDelete](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-4bad7c3c12cd8e2a>) — [features/worldview/entity-persistence.test.cjs:165](<../../../../features/worldview/entity-persistence.test.cjs#L165>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:167](<../../../../features/worldview/entity-persistence.test.cjs#L167>)
- [sessionGetConnectors](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-27158f8a90fd6973>) — [features/worldview/entity-persistence.test.cjs:169](<../../../../features/worldview/entity-persistence.test.cjs#L169>)
- [sessionLoadWorldView](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-e45733ebea67bfb9>) — [features/worldview/entity-persistence.test.cjs:172](<../../../../features/worldview/entity-persistence.test.cjs#L172>)
- [sessionGetEntities](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-5733890619c06e17>) — [features/worldview/entity-persistence.test.cjs:173](<../../../../features/worldview/entity-persistence.test.cjs#L173>)
- [sessionGetConnectors](<atlas-symbol-file-features--worldview--backend--worldview-session.ts.md#s-27158f8a90fd6973>) — [features/worldview/entity-persistence.test.cjs:175](<../../../../features/worldview/entity-persistence.test.cjs#L175>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 30.

- Map — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:19](<../../../../features/worldview/entity-persistence.test.cjs#L19>)
- Map — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:20](<../../../../features/worldview/entity-persistence.test.cjs#L20>)
- assert.equal — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:86](<../../../../features/worldview/entity-persistence.test.cjs#L86>)
- assert.equal — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:98](<../../../../features/worldview/entity-persistence.test.cjs#L98>)
- assert.deepEqual — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:99](<../../../../features/worldview/entity-persistence.test.cjs#L99>)
- roots.get("Universe-A").get — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:99](<../../../../features/worldview/entity-persistence.test.cjs#L99>)
- roots.get — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:99](<../../../../features/worldview/entity-persistence.test.cjs#L99>)
- assert.deepEqual — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:104](<../../../../features/worldview/entity-persistence.test.cjs#L104>)
- 22 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-aff33ca48967a3f9"></a>

## &lt;anonymous@18:90&gt;.deleteStarted

[features/worldview/entity-persistence.test.cjs:24](<../../../../features/worldview/entity-persistence.test.cjs#L24>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@18:90&gt;.request](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-a355b94360846e24>) — [features/worldview/entity-persistence.test.cjs:65](<../../../../features/worldview/entity-persistence.test.cjs#L65>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity-persistence.test.cjs:65](<../../../../features/worldview/entity-persistence.test.cjs#L65>) — static-call-site; coverage not established.

<a id="s-4bad7c3c12cd8e2a"></a>

## &lt;anonymous@18:90&gt;.releaseDelete

[features/worldview/entity-persistence.test.cjs:25](<../../../../features/worldview/entity-persistence.test.cjs#L25>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>) — [features/worldview/entity-persistence.test.cjs:165](<../../../../features/worldview/entity-persistence.test.cjs#L165>)

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

- [features/worldview/entity-persistence.test.cjs:165](<../../../../features/worldview/entity-persistence.test.cjs#L165>) — static-call-site; coverage not established.

<a id="s-a355b94360846e24"></a>

## &lt;anonymous@18:90&gt;.request

[features/worldview/entity-persistence.test.cjs:30](<../../../../features/worldview/entity-persistence.test.cjs#L30>) · MethodDeclaration · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

Emulates metadata persistence without any source-content capability.

Purpose evidence: jsdoc.

Lexical owner: [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| operation | any | compiler-inferred | required |
| input | any | compiler-inferred | required |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [&lt;anonymous@18:90&gt;.deleteStarted](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-aff33ca48967a3f9>) — [features/worldview/entity-persistence.test.cjs:65](<../../../../features/worldview/entity-persistence.test.cjs#L65>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 22.

- roots.has — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:31](<../../../../features/worldview/entity-persistence.test.cjs#L31>)
- roots.set — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:32](<../../../../features/worldview/entity-persistence.test.cjs#L32>)
- Map — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:32](<../../../../features/worldview/entity-persistence.test.cjs#L32>)
- roots.get — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:33](<../../../../features/worldview/entity-persistence.test.cjs#L33>)
- connectorRoots.has — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:34](<../../../../features/worldview/entity-persistence.test.cjs#L34>)
- connectorRoots.set — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:35](<../../../../features/worldview/entity-persistence.test.cjs#L35>)
- connectorRoots.get — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:36](<../../../../features/worldview/entity-persistence.test.cjs#L36>)
- &#91;...records.values()&#93;.map — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:41](<../../../../features/worldview/entity-persistence.test.cjs#L41>)
- 14 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-c28b86fe5f716cbf"></a>

## &lt;anonymous@18:90&gt;.request.&lt;anonymous@41:51&gt;

[features/worldview/entity-persistence.test.cjs:41](<../../../../features/worldview/entity-persistence.test.cjs#L41>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;.request](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-a355b94360846e24>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| entity | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- structuredClone — external-or-dynamic-dispatch; [features/worldview/entity-persistence.test.cjs:42](<../../../../features/worldview/entity-persistence.test.cjs#L42>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-49357795658fdb97"></a>

## &lt;anonymous@18:90&gt;.request.&lt;anonymous@66:33&gt;

[features/worldview/entity-persistence.test.cjs:66](<../../../../features/worldview/entity-persistence.test.cjs#L66>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;.request](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-a355b94360846e24>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| resolve | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-58a4adc93fa3357e"></a>

## &lt;anonymous@18:90&gt;.request.&lt;anonymous@74:17&gt;

[features/worldview/entity-persistence.test.cjs:74](<../../../../features/worldview/entity-persistence.test.cjs#L74>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;.request](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-a355b94360846e24>).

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

No direct static call/import association found; coverage unknown.

<a id="s-4b567d9cfb319751"></a>

## &lt;anonymous@18:90&gt;.&lt;anonymous@147:34&gt;

[features/worldview/entity-persistence.test.cjs:147](<../../../../features/worldview/entity-persistence.test.cjs#L147>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connector | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a1852c19668b7a52"></a>

## &lt;anonymous@18:90&gt;.&lt;anonymous@152:40&gt;

[features/worldview/entity-persistence.test.cjs:152](<../../../../features/worldview/entity-persistence.test.cjs#L152>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| resolve | any | compiler-inferred | required |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-a6c6adeb4477f1dc"></a>

## &lt;anonymous@18:90&gt;.&lt;anonymous@169:34&gt;

[features/worldview/entity-persistence.test.cjs:169](<../../../../features/worldview/entity-persistence.test.cjs#L169>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connector | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-076c9968caf0dca7"></a>

## &lt;anonymous@18:90&gt;.&lt;anonymous@175:34&gt;

[features/worldview/entity-persistence.test.cjs:175](<../../../../features/worldview/entity-persistence.test.cjs#L175>) · ArrowFunction · test · [WorldView (Portal)](<atlas-module-portal-worldview.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [&lt;anonymous@18:90&gt;](<atlas-symbol-file-features--worldview--entity-persistence.test.cjs.md#s-6f7f2cae7ec65a64>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| connector | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
