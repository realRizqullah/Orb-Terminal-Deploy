# scripts/nvidia-agent-live.cjs: symbols

[Atlas](<atlas-index.md>) / [Development and acceptance tooling](<atlas-module-tooling.md>) / [scripts/nvidia-agent-live.cjs:1](<../../../../scripts/nvidia-agent-live.cjs#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [scripts/nvidia-agent-live.cjs](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-5d0480917ed71577>) (Module)
- [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>) (FunctionDeclaration)
- [main.checkpoint](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-85370e4efbb7ee50>) (ArrowFunction)
- [main.&lt;anonymous@23:27&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-b9be4c9dc8bec7ab>) (ArrowFunction)
- [main.stopChecks](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-04efcabd7b419a15>) (ArrowFunction)
- [main.stopChecks.&lt;anonymous@70:9&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-7d915aeee68c7b8e>) (ArrowFunction)
- [main.stopChecks.&lt;anonymous@70:9&gt;.&lt;anonymous@72:13&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-751a5c89891ba817>) (ArrowFunction)
- [main.&lt;anonymous@78:39&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-ae0d543aa08b67ca>) (ArrowFunction)
- [main.&lt;anonymous@83:25&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-7ad23355b408f5dc>) (ArrowFunction)
- [main.&lt;anonymous@84:25&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-b1f681fb01c07778>) (ArrowFunction)
- [main.&lt;anonymous@127:7&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-0e119b1f665626af>) (ArrowFunction)
- [main.&lt;anonymous@134:52&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-655f733f1c46078f>) (ArrowFunction)
- [main.&lt;anonymous@148:41&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-59b9367e400cf321>) (ArrowFunction)
- [main.&lt;anonymous@166:9&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-843af5b4c3d902f7>) (ArrowFunction)
- [main.&lt;anonymous@198:14&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-b138bc53642681b0>) (ArrowFunction)
- [&lt;anonymous@214:14&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-4363da0e382d5e59>) (ArrowFunction)

<a id="s-5d0480917ed71577"></a>

## scripts/nvidia-agent-live.cjs

[scripts/nvidia-agent-live.cjs:1](<../../../../scripts/nvidia-agent-live.cjs#L1>) · Module · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

- [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>) — [scripts/nvidia-agent-live.cjs:214](<../../../../scripts/nvidia-agent-live.cjs#L214>)

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 6.

- require — module-loader; [scripts/nvidia-agent-live.cjs:3](<../../../../scripts/nvidia-agent-live.cjs#L3>)
- require — module-loader; [scripts/nvidia-agent-live.cjs:4](<../../../../scripts/nvidia-agent-live.cjs#L4>)
- require — module-loader; [scripts/nvidia-agent-live.cjs:5](<../../../../scripts/nvidia-agent-live.cjs#L5>)
- require — module-loader; [scripts/nvidia-agent-live.cjs:6](<../../../../scripts/nvidia-agent-live.cjs#L6>)
- require — module-loader; [scripts/nvidia-agent-live.cjs:7](<../../../../scripts/nvidia-agent-live.cjs#L7>)
- main().catch — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:214](<../../../../scripts/nvidia-agent-live.cjs#L214>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-8cf215b42662a709"></a>

## main

[scripts/nvidia-agent-live.cjs:8](<../../../../scripts/nvidia-agent-live.cjs#L8>) · FunctionDeclaration · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/nvidia-agent-live.cjs](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-5d0480917ed71577>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

- [main.checkpoint](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-85370e4efbb7ee50>) — [scripts/nvidia-agent-live.cjs:76](<../../../../scripts/nvidia-agent-live.cjs#L76>)
- [main.stopChecks](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-04efcabd7b419a15>) — [scripts/nvidia-agent-live.cjs:77](<../../../../scripts/nvidia-agent-live.cjs#L77>)
- [main.stopChecks](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-04efcabd7b419a15>) — [scripts/nvidia-agent-live.cjs:93](<../../../../scripts/nvidia-agent-live.cjs#L93>)
- [main.checkpoint](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-85370e4efbb7ee50>) — [scripts/nvidia-agent-live.cjs:94](<../../../../scripts/nvidia-agent-live.cjs#L94>)
- [main.checkpoint](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-85370e4efbb7ee50>) — [scripts/nvidia-agent-live.cjs:108](<../../../../scripts/nvidia-agent-live.cjs#L108>)
- [readModelRun](<atlas-symbol-file-electron--ai--run-store.cjs.md#s-35a03a82587e8b57>) — [scripts/nvidia-agent-live.cjs:130](<../../../../scripts/nvidia-agent-live.cjs#L130>)

**Called by (statically resolved):**

- [scripts/nvidia-agent-live.cjs](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-5d0480917ed71577>) — [scripts/nvidia-agent-live.cjs:214](<../../../../scripts/nvidia-agent-live.cjs#L214>)

Unresolved / external call sites: 82.

- process.argv.includes — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:9](<../../../../scripts/nvidia-agent-live.cjs#L9>)
- fs.mkdtemp — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:10](<../../../../scripts/nvidia-agent-live.cjs#L10>)
- path.join — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:11](<../../../../scripts/nvidia-agent-live.cjs#L11>)
- os.tmpdir — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:11](<../../../../scripts/nvidia-agent-live.cjs#L11>)
- path.resolve — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:13](<../../../../scripts/nvidia-agent-live.cjs#L13>)
- fs.mkdir — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:14](<../../../../scripts/nvidia-agent-live.cjs#L14>)
- process.argv.find((a) =&gt; a.startsWith("--model="))?.slice — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:23](<../../../../scripts/nvidia-agent-live.cjs#L23>)
- process.argv.find — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:23](<../../../../scripts/nvidia-agent-live.cjs#L23>)
- 74 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-85370e4efbb7ee50"></a>

## main.checkpoint

[scripts/nvidia-agent-live.cjs:16](<../../../../scripts/nvidia-agent-live.cjs#L16>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| name | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>) — [scripts/nvidia-agent-live.cjs:76](<../../../../scripts/nvidia-agent-live.cjs#L76>)
- [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>) — [scripts/nvidia-agent-live.cjs:94](<../../../../scripts/nvidia-agent-live.cjs#L94>)
- [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>) — [scripts/nvidia-agent-live.cjs:108](<../../../../scripts/nvidia-agent-live.cjs#L108>)

Unresolved / external call sites: 2.

- console.log — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:17](<../../../../scripts/nvidia-agent-live.cjs#L17>)
- JSON.stringify — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:17](<../../../../scripts/nvidia-agent-live.cjs#L17>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b9be4c9dc8bec7ab"></a>

## main.&lt;anonymous@23:27&gt;

[scripts/nvidia-agent-live.cjs:23](<../../../../scripts/nvidia-agent-live.cjs#L23>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| a | any | compiler-inferred | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- a.startsWith — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:23](<../../../../scripts/nvidia-agent-live.cjs#L23>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-04efcabd7b419a15"></a>

## main.stopChecks

[scripts/nvidia-agent-live.cjs:43](<../../../../scripts/nvidia-agent-live.cjs#L43>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

- [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>) — [scripts/nvidia-agent-live.cjs:77](<../../../../scripts/nvidia-agent-live.cjs#L77>)
- [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>) — [scripts/nvidia-agent-live.cjs:93](<../../../../scripts/nvidia-agent-live.cjs#L93>)

Unresolved / external call sites: 15.

- page.getByRole("button", { name: "SETTINGS", exact: true }).click — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:44](<../../../../scripts/nvidia-agent-live.cjs#L44>)
- page.getByRole — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:44](<../../../../scripts/nvidia-agent-live.cjs#L44>)
- page .locator("details") .filter({ has: page .locator("summary") .filter({ hasText: /^LLM Backend \\/ Front Office$/ }), }) .first — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:45](<../../../../scripts/nvidia-agent-live.cjs#L45>)
- page .locator("details") .filter — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:45](<../../../../scripts/nvidia-agent-live.cjs#L45>)
- page .locator — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:45](<../../../../scripts/nvidia-agent-live.cjs#L45>)
- page .locator("summary") .filter — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:48](<../../../../scripts/nvidia-agent-live.cjs#L48>)
- page .locator — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:48](<../../../../scripts/nvidia-agent-live.cjs#L48>)
- details.getAttribute — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:53](<../../../../scripts/nvidia-agent-live.cjs#L53>)
- 7 additional sites in [symbol-index.json](<atlas-symbol-index.json>).

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7d915aeee68c7b8e"></a>

## main.stopChecks.&lt;anonymous@70:9&gt;

[scripts/nvidia-agent-live.cjs:70](<../../../../scripts/nvidia-agent-live.cjs#L70>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main.stopChecks](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-04efcabd7b419a15>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 2.

- &#91;...document.querySelectorAll("button")&#93;.find — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:71](<../../../../scripts/nvidia-agent-live.cjs#L71>)
- document.querySelectorAll — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:71](<../../../../scripts/nvidia-agent-live.cjs#L71>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-751a5c89891ba817"></a>

## main.stopChecks.&lt;anonymous@70:9&gt;.&lt;anonymous@72:13&gt;

[scripts/nvidia-agent-live.cjs:72](<../../../../scripts/nvidia-agent-live.cjs#L72>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main.stopChecks.&lt;anonymous@70:9&gt;](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-7d915aeee68c7b8e>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| b | any | compiler-inferred | required |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- b.textContent.trim — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:72](<../../../../scripts/nvidia-agent-live.cjs#L72>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ae0d543aa08b67ca"></a>

## main.&lt;anonymous@78:39&gt;

[scripts/nvidia-agent-live.cjs:78](<../../../../scripts/nvidia-agent-live.cjs#L78>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: string (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-7ad23355b408f5dc"></a>

## main.&lt;anonymous@83:25&gt;

[scripts/nvidia-agent-live.cjs:83](<../../../../scripts/nvidia-agent-live.cjs#L83>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.orbistryDesktop.vault.rescan — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:83](<../../../../scripts/nvidia-agent-live.cjs#L83>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b1f681fb01c07778"></a>

## main.&lt;anonymous@84:25&gt;

[scripts/nvidia-agent-live.cjs:84](<../../../../scripts/nvidia-agent-live.cjs#L84>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.orbistryDesktop.ai.editContextBox — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:85](<../../../../scripts/nvidia-agent-live.cjs#L85>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-0e119b1f665626af"></a>

## main.&lt;anonymous@127:7&gt;

[scripts/nvidia-agent-live.cjs:127](<../../../../scripts/nvidia-agent-live.cjs#L127>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: unknown (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- window.orbistryDesktop.ai.listConversations — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:127](<../../../../scripts/nvidia-agent-live.cjs#L127>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-655f733f1c46078f"></a>

## main.&lt;anonymous@134:52&gt;

[scripts/nvidia-agent-live.cjs:134](<../../../../scripts/nvidia-agent-live.cjs#L134>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: boolean (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-59b9367e400cf321"></a>

## main.&lt;anonymous@148:41&gt;

[scripts/nvidia-agent-live.cjs:148](<../../../../scripts/nvidia-agent-live.cjs#L148>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: { modelId: any; providerId: any; outputLimit: any; streaming: any; } (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-843af5b4c3d902f7"></a>

## main.&lt;anonymous@166:9&gt;

[scripts/nvidia-agent-live.cjs:166](<../../../../scripts/nvidia-agent-live.cjs#L166>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-b138bc53642681b0"></a>

## main.&lt;anonymous@198:14&gt;

[scripts/nvidia-agent-live.cjs:198](<../../../../scripts/nvidia-agent-live.cjs#L198>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [main](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-8cf215b42662a709>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-4363da0e382d5e59"></a>

## &lt;anonymous@214:14&gt;

[scripts/nvidia-agent-live.cjs:214](<../../../../scripts/nvidia-agent-live.cjs#L214>) · ArrowFunction · tooling · [Development and acceptance tooling](<atlas-module-tooling.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [scripts/nvidia-agent-live.cjs](<atlas-symbol-file-scripts--nvidia-agent-live.cjs.md#s-5d0480917ed71577>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| (none) | — | source syntax | — |

Returns: void (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- console.error — external-or-dynamic-dispatch; [scripts/nvidia-agent-live.cjs:215](<../../../../scripts/nvidia-agent-live.cjs#L215>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
