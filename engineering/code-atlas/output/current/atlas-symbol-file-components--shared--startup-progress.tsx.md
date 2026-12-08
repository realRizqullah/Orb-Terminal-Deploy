# components/shared/startup-progress.tsx: symbols

[Atlas](<atlas-index.md>) / [Portal shell](<atlas-module-portal-shell.md>) / [components/shared/startup-progress.tsx:1](<../../../../components/shared/startup-progress.tsx#L1>)

Compiler-inferred contracts exclude external/global types. No static relationship establishes execution, authorization or coverage.

## Declarations

- [components/shared/startup-progress.tsx](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-22be0c9658d2c4e0>) (Module)
- [StartupProgressProps](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-f6e7aade6d40a10d>) (TypeAliasDeclaration)
- [StartupProgressProps.&lt;anonymous@7:15&gt;](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-ca987100a2f67f4f>) (FunctionType)
- [StartupProgress](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-dddd0ea9248149c3>) (FunctionDeclaration)

<a id="s-22be0c9658d2c4e0"></a>

## components/shared/startup-progress.tsx

[components/shared/startup-progress.tsx:1](<../../../../components/shared/startup-progress.tsx#L1>) · Module · production · [Portal shell](<atlas-module-portal-shell.md>)

Source-file initialization scope; call edges here describe top-level expressions.

Purpose evidence: structural.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-f6e7aade6d40a10d"></a>

## StartupProgressProps

[components/shared/startup-progress.tsx:3](<../../../../components/shared/startup-progress.tsx#L3>) · TypeAliasDeclaration · production · [Portal shell](<atlas-module-portal-shell.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [components/shared/startup-progress.tsx](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-22be0c9658d2c4e0>).

Contract evidence: typescript-declaration. [Full declaration index](<atlas-contract-index.json>).

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 0.


**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.

<a id="s-ca987100a2f67f4f"></a>

## StartupProgressProps.&lt;anonymous@7:15&gt;

[components/shared/startup-progress.tsx:7](<../../../../components/shared/startup-progress.tsx#L7>) · FunctionType · production · [Portal shell](<atlas-module-portal-shell.md>)

No purpose documentation on this declaration; inspect the linked implementation.

Purpose evidence: undocumented.

Lexical owner: [StartupProgressProps](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-f6e7aade6d40a10d>).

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

<a id="s-dddd0ea9248149c3"></a>

## StartupProgress

[components/shared/startup-progress.tsx:11](<../../../../components/shared/startup-progress.tsx#L11>) · FunctionDeclaration · production · [Portal shell](<atlas-module-portal-shell.md>)

Displays the current release and startup progress with recovery controls.

Purpose evidence: jsdoc.

Exported as: StartupProgress ([components/shared/startup-progress.tsx:1](<../../../../components/shared/startup-progress.tsx#L1>)).

Lexical owner: [components/shared/startup-progress.tsx](<atlas-symbol-file-components--shared--startup-progress.tsx.md#s-22be0c9658d2c4e0>).

| Parameter | Contract | Evidence | Optional / rest |
| --- | --- | --- | --- |
| {   progress,   label,   error,   onContinue, } | StartupProgressProps | annotation | required |

Returns: any (compiler-inferred). Implementation present.

**Calls (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

**Called by (statically resolved):**

No resolved sites. This does not prove absence of runtime callers or callees.

Unresolved / external call sites: 1.

- version.replace — external-or-dynamic-dispatch; [components/shared/startup-progress.tsx:28](<../../../../components/shared/startup-progress.tsx#L28>)

**Related tests / acceptance harnesses:**

No direct static call/import association found; coverage unknown.
