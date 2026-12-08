# Orbistry Architecture Baseline

Baseline captured before the requested repository restructuring.

## Revision and worktree

- HEAD: `e52727289e7d727b79bb6cfccad2d30c7106d370`
- The worktree had 611 changed paths at inspection time, including changes and deletions under `electron/`, `features/`, `scripts/`, and `docs/`. Results below describe that working tree, not a clean checkout.
- No source files were moved or changed for the restructuring during this baseline.

## Existing structure

- Frontend: `app/`, `components/`, `features/`, and `types/`.
- Electron runtime: `electron/main.cjs` and `electron/preload.cjs`.
- Backend modules already include `electron/core/`, `electron/domains/`, `electron/ai/`, `electron/engines/backend-identity/`, and `electron/shared/`.
- There are no current `electron/application/`, `electron/bootstrap/`, or `electron/infrastructure/` directories.
- `components/app-shell.tsx` currently composes the active application views and coordinates application-level UI state.
- `electron/main.cjs` currently assembles services and registers several Vault and AI IPC handlers; WorldView IPC registration is delegated to `electron/core/ipc/worldview-ipc.cjs`.
- The Code Atlas implementation is in `scripts/code-atlas.cjs` and `scripts/code-atlas/`. Its generator currently targets `docs/code-atlas/`. A non-writing analysis produced 304 inventoried files, 5,233 symbols, 4,466 resolved call sites, and 364 artifacts in memory.

## Baseline checks

| Check                            | Result                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------- |
| `npm.cmd test`                   | Passed: 353 tests, 0 failures                                                 |
| `npm.cmd run typecheck`          | Passed                                                                        |
| `npm.cmd run build`              | Passed; static Next.js export completed                                       |
| `npm.cmd run audit:architecture` | Passed with 0 violations, 0 unresolved local imports, and 0 dependency cycles |
| `npm.cmd run format:check`       | Failed on 11 existing files; see list below                                   |

The architecture audit covered 169 source files and 542 runtime imports. It reported one deferred renderer-to-shared import from `features/model-settings/model-settings.tsx` to `electron/shared/context-limits.cjs`; it was not classified as a violation.

Formatting failures:

- `features/agents/agent-construction.tsx`
- `features/agents/knowledge-proposal.tsx`
- `features/agents/legacy-agent-workspace.tsx`
- `features/chat/chat-panel.tsx`
- `features/chat/conversation-history.tsx`
- `features/worldview/backend-identity-window.tsx`
- `electron/ai/agents/agent-construction.cjs`
- `electron/ai/agents/agent-store.test.cjs`
- `electron/ai/providers/ollama-provider.cjs`
- `electron/ai/read-limited-json.cjs`
- `electron/ai/schemas.cjs`

## Restructuring risks

- The existing worktree is substantially modified, including many files that would be affected by the proposed moves. Any relocation must preserve these working-tree edits and must not stage, discard, or overwrite them.
- Frontend features and several backend domains already have capability-based boundaries. Moving those modules solely to match a reference tree would add risk without demonstrated benefit.
- The Code Atlas move is a distinct, concrete migration: its source currently lives under `scripts/`, while its generator output points into `docs/`.
- `electron/main.cjs` and `components/app-shell.tsx` combine multiple composition responsibilities and should be evaluated before extraction rather than moved wholesale.

## Post-restructure verification

The preceding sections record the pre-change baseline. The following results describe the completed restructuring worktree and must not be interpreted as baseline results:

| Check                            | Result                                                                                                                              |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `npm.cmd test`                   | Passed: 353 tests, 0 failures                                                                                                       |
| `npm.cmd run typecheck`          | Passed                                                                                                                              |
| `npm.cmd run build`              | Passed; optimized static export and local-resource security step completed                                                          |
| `npm.cmd run audit:architecture` | Passed: 176 source files, 553 runtime imports, 0 violations, 0 unresolved local imports, and 0 dependency cycles                    |
| `npm.cmd run test:atlas`         | Passed: 8 tests, 0 failures                                                                                                         |
| `npm.cmd run atlas:check`        | Passed: 380 artifacts, exact bytes and documentation links verified                                                                 |
| `npm.cmd run atlas:validate`     | Passed: generated JSON output schemas, links, and exact artifacts verified                                                          |
| `npm.cmd run format:check`       | Still reports the same 11 pre-existing files listed above; every file changed by the restructuring passed a targeted Prettier check |

The Code Atlas source and generated output now live under `engineering/code-atlas/`. The remaining legacy output files were compared against the normalized legacy ownership manifest: all seven existing files were owned, and no unowned file was removed. The frontend composition, Connection domain, Entity-removal workflow, and persistence implementations were relocated behind the compatibility boundaries described in `RESTRUCTURE_PLAN.md`. Cleanup then removed one statically unreferenced helper and all verified-empty project directories outside dependency, build, and state trees; dynamically loaded worker/OCR files and compatibility facades remain.
