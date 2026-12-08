# Development and acceptance tooling

[Atlas](<atlas-index.md>) / [All symbols and callers/callees](<atlas-symbol-tooling.md>)

Owns CLI commands, package/build tooling, architecture checks, Atlas generation and acceptance harnesses.

Owns: scripts/. This ownership is editorial; source locations and import edges below are generated facts.

69 source files; 843 callable declarations; 4 contract declarations.

## Entry points and exported symbols

Candidates from compiler export tables and methods on exported classes. Registration, availability, authorization and runtime reachability must be checked separately.

| Symbol | Source | Kind |
| --- | --- | --- |
| [discoverIpc](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-ipc.cjs.md#s-440ba0495704fa57>) | [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:4](<../../src/analyzers/atlas-analyze-ipc.cjs#L4>) | FunctionDeclaration |
| [appendPowerShell](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-powershell.cjs.md#s-487fb68f9c19dc7a>) | [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:9](<../../src/analyzers/atlas-analyze-powershell.cjs#L9>) | FunctionDeclaration |
| [compare](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-d1230b0c355ac21e>) | [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:24](<../../src/analyzers/atlas-analyze-repository.cjs#L24>) | FunctionDeclaration |
| [anchor](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-6529213bc53b8324>) | [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:29](<../../src/analyzers/atlas-analyze-repository.cjs#L29>) | FunctionDeclaration |
| [resolveLocal](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-f93dabda1868d45b>) | [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:36](<../../src/analyzers/atlas-analyze-repository.cjs#L36>) | FunctionDeclaration |
| [analyze](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-analyze-repository.cjs.md#s-0d721388070921e3>) | [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:161](<../../src/analyzers/atlas-analyze-repository.cjs#L161>) | FunctionDeclaration |
| [included](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-7b4359519e700fdc>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:57](<../../src/cli/atlas-generate.cjs#L57>) | FunctionDeclaration |
| [inventory](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-a3c991c20a06230d>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:79](<../../src/cli/atlas-generate.cjs#L79>) | FunctionDeclaration |
| [buildAtlas](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-4ba9dad0e01737b2>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:124](<../../src/cli/atlas-generate.cjs#L124>) | FunctionDeclaration |
| [validateLinks](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-877031c896461570>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:289](<../../src/cli/atlas-generate.cjs#L289>) | FunctionDeclaration |
| [checkAtlas](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-a7bea970942f3cac>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:333](<../../src/cli/atlas-generate.cjs#L333>) | FunctionDeclaration |
| [writeAtlas](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-4cdf4f59082b89e7>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:350](<../../src/cli/atlas-generate.cjs#L350>) | FunctionDeclaration |
| [writeSnapshot](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-6cf0e660f7b56d08>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:392](<../../src/cli/atlas-generate.cjs#L392>) | FunctionDeclaration |
| [main](<atlas-symbol-file-engineering--code-atlas--src--cli--atlas-generate.cjs.md#s-78ebbdafa5f3dd9e>) | [engineering/code-atlas/src/cli/atlas-generate.cjs:421](<../../src/cli/atlas-generate.cjs#L421>) | FunctionDeclaration |
| [md](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-6ed62ea74eb8716c>) | [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:11](<../../src/renderers/atlas-render-artifacts.cjs#L11>) | FunctionDeclaration |
| [link](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-2b9b47349bf93f66>) | [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:24](<../../src/renderers/atlas-render-artifacts.cjs#L24>) | FunctionDeclaration |
| [moduleEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-420aa87afa72d1c0>) | [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:65](<../../src/renderers/atlas-render-artifacts.cjs#L65>) | FunctionDeclaration |
| [render](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-artifacts.cjs.md#s-843f4dd402e595c7>) | [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:559](<../../src/renderers/atlas-render-artifacts.cjs#L559>) | FunctionDeclaration |
| [dependencySvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-79547977310ed11b>) | [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:20](<../../src/renderers/atlas-render-graphs.cjs#L20>) | FunctionDeclaration |
| [selectCallEdges](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-8ada9bca23079bcf>) | [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:67](<../../src/renderers/atlas-render-graphs.cjs#L67>) | FunctionDeclaration |
| [callSvg](<atlas-symbol-file-engineering--code-atlas--src--renderers--atlas-render-graphs.cjs.md#s-f8ab58936e992f70>) | [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:167](<../../src/renderers/atlas-render-graphs.cjs#L167>) | FunctionDeclaration |
| [LEGACY_OUTPUT_PREFIX](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-32243a3008b2362d>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:3](<../../src/utils/atlas-catalog.cjs#L3>) | VariableDeclaration |
| [OUTPUT_PREFIX](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-62118c6653dbf61a>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:4](<../../src/utils/atlas-catalog.cjs#L4>) | VariableDeclaration |
| [compare](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-94868029e00dc7c4>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:7](<../../src/utils/atlas-catalog.cjs#L7>) | FunctionDeclaration |
| [artifactPath](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e3d3323fcecb81ac>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:31](<../../src/utils/atlas-catalog.cjs#L31>) | FunctionDeclaration |
| [MODULES](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-e1d38d44c90ead48>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:55](<../../src/utils/atlas-catalog.cjs#L55>) | VariableDeclaration |
| [moduleFor](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-884caf77ceff0e2d>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:215](<../../src/utils/atlas-catalog.cjs#L215>) | FunctionDeclaration |
| [roleFor](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-ac3a75e4bbe6886c>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:283](<../../src/utils/atlas-catalog.cjs#L283>) | FunctionDeclaration |
| [portable](<atlas-symbol-file-engineering--code-atlas--src--utils--atlas-catalog.cjs.md#s-0531b4e128379841>) | [engineering/code-atlas/src/utils/atlas-catalog.cjs:295](<../../src/utils/atlas-catalog.cjs#L295>) | FunctionDeclaration |
| [validateOutput](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-6ebdd98239e4ef16>) | [engineering/code-atlas/src/validators/atlas-validate-output.cjs:106](<../../src/validators/atlas-validate-output.cjs#L106>) | FunctionDeclaration |
| [readChips](<atlas-symbol-file-scripts--acceptance--electron-worldview-smoke.cjs.md#s-422285efe4868031>) | [scripts/acceptance/electron-worldview-smoke.cjs:233](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L233>) | FunctionDeclaration |
| [createChip](<atlas-symbol-file-scripts--acceptance--electron-worldview-smoke.cjs.md#s-b5a3dcd15adcf63d>) | [scripts/acceptance/electron-worldview-smoke.cjs:253](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L253>) | FunctionDeclaration |
| [verifyUniverseAssignments](<atlas-symbol-file-scripts--acceptance--worldview-phase03-check.cjs.md#s-e41c3ee908e93807>) | [scripts/acceptance/worldview-phase03-check.cjs:80](<../../../../scripts/acceptance/worldview-phase03-check.cjs#L80>) | FunctionDeclaration |
| [verifyKnowledgeCards](<atlas-symbol-file-scripts--acceptance--worldview-phase04-check.cjs.md#s-735eeedac3d937b3>) | [scripts/acceptance/worldview-phase04-check.cjs:13](<../../../../scripts/acceptance/worldview-phase04-check.cjs#L13>) | FunctionDeclaration |
| [verifyManualIndex](<atlas-symbol-file-scripts--acceptance--worldview-phase05-check.cjs.md#s-bb1cef23f8fb8b75>) | [scripts/acceptance/worldview-phase05-check.cjs:18](<../../../../scripts/acceptance/worldview-phase05-check.cjs#L18>) | FunctionDeclaration |
| [verifyUniversalConnectors](<atlas-symbol-file-scripts--acceptance--worldview-phase06-check.cjs.md#s-415abacc0c6fdfcd>) | [scripts/acceptance/worldview-phase06-check.cjs:51](<../../../../scripts/acceptance/worldview-phase06-check.cjs#L51>) | FunctionDeclaration |
| [verifyWorldTagSearch](<atlas-symbol-file-scripts--acceptance--worldview-phase07-check.cjs.md#s-0e57f6b27fe7cda5>) | [scripts/acceptance/worldview-phase07-check.cjs:15](<../../../../scripts/acceptance/worldview-phase07-check.cjs#L15>) | FunctionDeclaration |
| [verifyImageCarousels](<atlas-symbol-file-scripts--acceptance--worldview-phase08-check.cjs.md#s-068f9f179c8b9d27>) | [scripts/acceptance/worldview-phase08-check.cjs:16](<../../../../scripts/acceptance/worldview-phase08-check.cjs#L16>) | FunctionDeclaration |
| [verifyDailyPrices](<atlas-symbol-file-scripts--acceptance--worldview-price-check.cjs.md#s-d7ac309422afe186>) | [scripts/acceptance/worldview-price-check.cjs:6](<../../../../scripts/acceptance/worldview-price-check.cjs#L6>) | FunctionDeclaration |
| [runtimeImports](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-f03ed73432be48ab>) | [scripts/audit/audit-architecture.cjs:41](<../../../../scripts/audit/audit-architecture.cjs#L41>) | FunctionDeclaration |
| [dependencyCycles](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-519c7982a25643d8>) | [scripts/audit/audit-architecture.cjs:104](<../../../../scripts/audit/audit-architecture.cjs#L104>) | FunctionDeclaration |
| [auditArchitecture](<atlas-symbol-file-scripts--audit--audit-architecture.cjs.md#s-b92801371032ffaa>) | [scripts/audit/audit-architecture.cjs:153](<../../../../scripts/audit/audit-architecture.cjs#L153>) | FunctionDeclaration |
| [auditSource](<atlas-symbol-file-scripts--audit--audit-source.cjs.md#s-4af7de434a7530b4>) | [scripts/audit/audit-source.cjs:8](<../../../../scripts/audit/audit-source.cjs#L8>) | FunctionDeclaration |
| [main](<atlas-symbol-file-scripts--enable-entity-agent-read-access.cjs.md#s-86d517edd5e58413>) | [scripts/enable-entity-agent-read-access.cjs:12](<../../../../scripts/enable-entity-agent-read-access.cjs#L12>) | FunctionDeclaration |
| [openContextTools](<atlas-symbol-file-scripts--fixtures--chat-context-tools.cjs.md#s-e7640695526089a7>) | [scripts/fixtures/chat-context-tools.cjs:2](<../../../../scripts/fixtures/chat-context-tools.cjs#L2>) | FunctionDeclaration |
| [cmapPdf](<atlas-symbol-file-scripts--fixtures--cmap-pdf.cjs.md#s-8d66225473a2ebb8>) | [scripts/fixtures/cmap-pdf.cjs:3](<../../../../scripts/fixtures/cmap-pdf.cjs#L3>) | FunctionDeclaration |
| [imagePdf](<atlas-symbol-file-scripts--fixtures--image-pdf.cjs.md#s-1b7b36e15c54a255>) | [scripts/fixtures/image-pdf.cjs:3](<../../../../scripts/fixtures/image-pdf.cjs#L3>) | FunctionDeclaration |
| [AgentStore](<atlas-symbol-file-scripts--fixtures--legacy-agents.cjs.md#s-acce7c85d61089bf>) | [scripts/fixtures/legacy-agents.cjs:6](<../../../../scripts/fixtures/legacy-agents.cjs#L6>) | ClassDeclaration |
| [createOnlineSmokeFetch](<atlas-symbol-file-scripts--fixtures--online-smoke-fetch.cjs.md#s-973fc4236a88815b>) | [scripts/fixtures/online-smoke-fetch.cjs:2](<../../../../scripts/fixtures/online-smoke-fetch.cjs#L2>) | FunctionDeclaration |
| [textPdf](<atlas-symbol-file-scripts--fixtures--text-pdf.cjs.md#s-471938689fc127a1>) | [scripts/fixtures/text-pdf.cjs:2](<../../../../scripts/fixtures/text-pdf.cjs#L2>) | FunctionDeclaration |
| [reportSection](<atlas-symbol-file-scripts--report-section.cjs.md#s-832510fa6a604520>) | [scripts/report-section.cjs:5](<../../../../scripts/report-section.cjs#L5>) | FunctionDeclaration |
| [&lt;script&gt;](<atlas-symbol-file-engineering--code-atlas--src--analyzers--atlas-powershell-parser.ps1.md#s-745f10258874e340>) | [engineering/code-atlas/src/analyzers/atlas-powershell-parser.ps1:1](<../../src/analyzers/atlas-powershell-parser.ps1#L1>) | PowerShellScript |

## Depends on

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Depended on by

Literal runtime production-file imports only; lazy imports are included. Type, test, tool and external dependencies remain available in the full index.

No cross-module production imports in this view.

## Contracts

- [moduleSchema](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-4020553b0ba368e5>) — zod-syntax-candidate; local schema/type.
- [moduleCatalogSchema](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-1ea3803beeb853a0>) — zod-syntax-candidate; local schema/type.
- [symbolSchema](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-9d06af446e1784dc>) — zod-syntax-candidate; local schema/type.
- [schemas](<atlas-symbol-file-engineering--code-atlas--src--validators--atlas-validate-output.cjs.md#s-e4d6aa33a2f38d14>) — zod-syntax-candidate; local schema/type.

## Source inventory

| File | Role | Declarations |
| --- | --- | --- |
| [engineering/code-atlas/src/analyzers/atlas-analyze-ipc.cjs:1](<../../src/analyzers/atlas-analyze-ipc.cjs#L1>) | tooling | 10 |
| [engineering/code-atlas/src/analyzers/atlas-analyze-powershell.cjs:1](<../../src/analyzers/atlas-analyze-powershell.cjs#L1>) | tooling | 9 |
| [engineering/code-atlas/src/analyzers/atlas-analyze-repository.cjs:1](<../../src/analyzers/atlas-analyze-repository.cjs#L1>) | tooling | 45 |
| [engineering/code-atlas/src/cli/atlas-generate.cjs:1](<../../src/cli/atlas-generate.cjs#L1>) | tooling | 24 |
| [engineering/code-atlas/src/renderers/atlas-render-artifacts.cjs:1](<../../src/renderers/atlas-render-artifacts.cjs#L1>) | tooling | 52 |
| [engineering/code-atlas/src/renderers/atlas-render-graphs.cjs:1](<../../src/renderers/atlas-render-graphs.cjs#L1>) | tooling | 17 |
| [engineering/code-atlas/src/utils/atlas-catalog.cjs:1](<../../src/utils/atlas-catalog.cjs#L1>) | tooling | 9 |
| [engineering/code-atlas/src/validators/atlas-validate-output.cjs:1](<../../src/validators/atlas-validate-output.cjs#L1>) | tooling | 5 |
| [engineering/code-atlas/tests/atlas-generator.test.cjs:1](<../../tests/atlas-generator.test.cjs#L1>) | test | 43 |
| [scripts/acceptance/electron-agent-gateway-smoke.cjs:1](<../../../../scripts/acceptance/electron-agent-gateway-smoke.cjs#L1>) | tooling | 4 |
| [scripts/acceptance/electron-appearance-smoke.cjs:1](<../../../../scripts/acceptance/electron-appearance-smoke.cjs#L1>) | tooling | 30 |
| [scripts/acceptance/electron-backend-identity-smoke.cjs:1](<../../../../scripts/acceptance/electron-backend-identity-smoke.cjs#L1>) | tooling | 15 |
| [scripts/acceptance/electron-backend-reset-smoke.cjs:1](<../../../../scripts/acceptance/electron-backend-reset-smoke.cjs#L1>) | tooling | 25 |
| [scripts/acceptance/electron-construction-smoke.cjs:1](<../../../../scripts/acceptance/electron-construction-smoke.cjs#L1>) | tooling | 32 |
| [scripts/acceptance/electron-core-only.cjs:1](<../../../../scripts/acceptance/electron-core-only.cjs#L1>) | tooling | 8 |
| [scripts/acceptance/electron-daily-price-smoke.cjs:1](<../../../../scripts/acceptance/electron-daily-price-smoke.cjs#L1>) | tooling | 2 |
| [scripts/acceptance/electron-empty-agents-smoke.cjs:1](<../../../../scripts/acceptance/electron-empty-agents-smoke.cjs#L1>) | tooling | 8 |
| [scripts/acceptance/electron-entity-agents-smoke.cjs:1](<../../../../scripts/acceptance/electron-entity-agents-smoke.cjs#L1>) | tooling | 5 |
| [scripts/acceptance/electron-entity-runtime-live-main.cjs:1](<../../../../scripts/acceptance/electron-entity-runtime-live-main.cjs#L1>) | tooling | 7 |
| [scripts/acceptance/electron-entity-runtime-live.cjs:1](<../../../../scripts/acceptance/electron-entity-runtime-live.cjs#L1>) | tooling | 3 |
| [scripts/acceptance/electron-markdown-editor-smoke.cjs:1](<../../../../scripts/acceptance/electron-markdown-editor-smoke.cjs#L1>) | tooling | 10 |
| [scripts/acceptance/electron-message-retry-smoke.cjs:1](<../../../../scripts/acceptance/electron-message-retry-smoke.cjs#L1>) | tooling | 17 |
| [scripts/acceptance/electron-model-settings-smoke.cjs:1](<../../../../scripts/acceptance/electron-model-settings-smoke.cjs#L1>) | tooling | 9 |
| [scripts/acceptance/electron-online-smoke-main.cjs:1](<../../../../scripts/acceptance/electron-online-smoke-main.cjs#L1>) | tooling | 1 |
| [scripts/acceptance/electron-openrouter-live-catalog.cjs:1](<../../../../scripts/acceptance/electron-openrouter-live-catalog.cjs#L1>) | tooling | 3 |
| [scripts/acceptance/electron-openrouter-live-main.cjs:1](<../../../../scripts/acceptance/electron-openrouter-live-main.cjs#L1>) | tooling | 1 |
| [scripts/acceptance/electron-packaged-smoke.cjs:1](<../../../../scripts/acceptance/electron-packaged-smoke.cjs#L1>) | tooling | 11 |
| [scripts/acceptance/electron-pdf-image-smoke.cjs:1](<../../../../scripts/acceptance/electron-pdf-image-smoke.cjs#L1>) | tooling | 13 |
| [scripts/acceptance/electron-provider-budget-smoke.cjs:1](<../../../../scripts/acceptance/electron-provider-budget-smoke.cjs#L1>) | tooling | 15 |
| [scripts/acceptance/electron-release-smoke-main.cjs:1](<../../../../scripts/acceptance/electron-release-smoke-main.cjs#L1>) | tooling | 0 |
| [scripts/acceptance/electron-release-smoke.cjs:1](<../../../../scripts/acceptance/electron-release-smoke.cjs#L1>) | tooling | 9 |
| [scripts/acceptance/electron-smoke-main.cjs:1](<../../../../scripts/acceptance/electron-smoke-main.cjs#L1>) | tooling | 1 |
| [scripts/acceptance/electron-startup-smoke-main.cjs:1](<../../../../scripts/acceptance/electron-startup-smoke-main.cjs#L1>) | tooling | 4 |
| [scripts/acceptance/electron-startup-smoke.cjs:1](<../../../../scripts/acceptance/electron-startup-smoke.cjs#L1>) | tooling | 19 |
| [scripts/acceptance/electron-usage-monitor-smoke.cjs:1](<../../../../scripts/acceptance/electron-usage-monitor-smoke.cjs#L1>) | tooling | 28 |
| [scripts/acceptance/electron-worldview-smoke.cjs:1](<../../../../scripts/acceptance/electron-worldview-smoke.cjs#L1>) | tooling | 81 |
| [scripts/acceptance/worldview-phase03-check.cjs:1](<../../../../scripts/acceptance/worldview-phase03-check.cjs#L1>) | tooling | 30 |
| [scripts/acceptance/worldview-phase04-check.cjs:1](<../../../../scripts/acceptance/worldview-phase04-check.cjs#L1>) | tooling | 10 |
| [scripts/acceptance/worldview-phase05-check.cjs:1](<../../../../scripts/acceptance/worldview-phase05-check.cjs#L1>) | tooling | 23 |
| [scripts/acceptance/worldview-phase06-check.cjs:1](<../../../../scripts/acceptance/worldview-phase06-check.cjs#L1>) | tooling | 39 |
| [scripts/acceptance/worldview-phase07-check.cjs:1](<../../../../scripts/acceptance/worldview-phase07-check.cjs#L1>) | tooling | 20 |
| [scripts/acceptance/worldview-phase08-check.cjs:1](<../../../../scripts/acceptance/worldview-phase08-check.cjs#L1>) | tooling | 15 |
| [scripts/acceptance/worldview-price-check.cjs:1](<../../../../scripts/acceptance/worldview-price-check.cjs#L1>) | tooling | 4 |
| [scripts/audit/audit-architecture.cjs:1](<../../../../scripts/audit/audit-architecture.cjs#L1>) | tooling | 17 |
| [scripts/audit/audit-package.cjs:1](<../../../../scripts/audit/audit-package.cjs#L1>) | tooling | 6 |
| [scripts/audit/audit-source.cjs:1](<../../../../scripts/audit/audit-source.cjs#L1>) | tooling | 3 |
| [scripts/audit/release-secret-audit.cjs:1](<../../../../scripts/audit/release-secret-audit.cjs#L1>) | tooling | 3 |
| [scripts/audit/release-size-audit.cjs:1](<../../../../scripts/audit/release-size-audit.cjs#L1>) | tooling | 10 |
| [scripts/build/build-core-only.cjs:1](<../../../../scripts/build/build-core-only.cjs#L1>) | tooling | 2 |
| [scripts/build/prepare-icons.cjs:1](<../../../../scripts/build/prepare-icons.cjs#L1>) | tooling | 5 |
| [scripts/build/prepare-pdf-worker.cjs:1](<../../../../scripts/build/prepare-pdf-worker.cjs#L1>) | tooling | 0 |
| [scripts/build/secure-export.cjs:1](<../../../../scripts/build/secure-export.cjs#L1>) | tooling | 3 |
| [scripts/code-atlas.cjs:1](<../../../../scripts/code-atlas.cjs#L1>) | tooling | 0 |
| [scripts/enable-entity-agent-read-access.cjs:1](<../../../../scripts/enable-entity-agent-read-access.cjs#L1>) | tooling | 4 |
| [scripts/fixtures/chat-context-tools.cjs:1](<../../../../scripts/fixtures/chat-context-tools.cjs#L1>) | tooling | 1 |
| [scripts/fixtures/cmap-pdf.cjs:1](<../../../../scripts/fixtures/cmap-pdf.cjs#L1>) | tooling | 2 |
| [scripts/fixtures/image-pdf.cjs:1](<../../../../scripts/fixtures/image-pdf.cjs#L1>) | tooling | 2 |
| [scripts/fixtures/legacy-agents.cjs:1](<../../../../scripts/fixtures/legacy-agents.cjs#L1>) | tooling | 2 |
| [scripts/fixtures/online-smoke-fetch.cjs:1](<../../../../scripts/fixtures/online-smoke-fetch.cjs#L1>) | tooling | 17 |
| [scripts/fixtures/text-pdf.cjs:1](<../../../../scripts/fixtures/text-pdf.cjs#L1>) | tooling | 4 |
| [scripts/knowledge-review.cjs:1](<../../../../scripts/knowledge-review.cjs#L1>) | tooling | 3 |
| [scripts/nvidia-agent-live.cjs:1](<../../../../scripts/nvidia-agent-live.cjs#L1>) | tooling | 15 |
| [scripts/nvidia-thinking-probe-main.cjs:1](<../../../../scripts/nvidia-thinking-probe-main.cjs#L1>) | tooling | 6 |
| [scripts/nvidia-thinking-probe.cjs:1](<../../../../scripts/nvidia-thinking-probe.cjs#L1>) | tooling | 4 |
| [scripts/report-section.cjs:1](<../../../../scripts/report-section.cjs#L1>) | tooling | 1 |
| [scripts/reset-universe-chat.cjs:1](<../../../../scripts/reset-universe-chat.cjs#L1>) | tooling | 2 |
| [scripts/runtime-kernel-report.cjs:1](<../../../../scripts/runtime-kernel-report.cjs#L1>) | tooling | 7 |
| [tests/integration/architecture-contract.test.cjs:1](<../../../../tests/integration/architecture-contract.test.cjs#L1>) | test | 16 |
| [engineering/code-atlas/src/analyzers/atlas-powershell-parser.ps1:1](<../../src/analyzers/atlas-powershell-parser.ps1#L1>) | tooling | 1 |
