# Scripts

Scripts are grouped by their role. `npm` commands remain the supported shortcuts
for routine build, test, and audit workflows; not every manual utility is a
release or CI step.

| Directory or file | Purpose                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `acceptance/`     | Electron UI, packaged-app, and end-to-end acceptance checks. `*-main.cjs` files are test launch shims; run the corresponding smoke runner. |
| `audit/`          | Source, architecture, release-content, and package audits. Some are invoked by `npm` or CI.                                                |
| `build/`          | Build preparation and export helpers, including a manual core-only package builder.                                                        |
| `diagnostics/`    | Opt-in NVIDIA provider diagnostics; these can make live provider requests and are not routine CI tests.                                    |
| `fixtures/`       | Synthetic test inputs and transport mocks; not standalone application features.                                                            |
| `operator/`       | Explicit local maintenance and knowledge-review commands. Review arguments carefully because some commands modify profile data.            |
| `reports/`        | Engineering and performance reports.                                                                                                       |
| `code-atlas.cjs`  | Compatibility entry point delegating to the maintained Code Atlas CLI.                                                                     |

The general Node test suite is under `electron/`, `features/`,
`tooling/code-atlas/tests/`, and `tests/integration/`, and runs with
`npm test`. Electron acceptance runners are available individually through
their `npm` scripts in `package.json` or by invoking the named runner directly.
Their `*-main.cjs` shims and fixtures should not be run as ordinary tests.

The unreferenced legacy daily-price smoke wrapper and the unused context-tools
fixture helper were removed. The retired-market assertions in
`worldview-price-check.cjs` remain exercised by the WorldView smoke.
