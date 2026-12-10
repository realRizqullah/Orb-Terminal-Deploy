const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const config = require("../../config/atlas-config.json");
const {
  LEGACY_OUTPUT_PREFIX,
  MODULES,
  OUTPUT_PREFIX,
  artifactPath,
  portable,
} = require("../utils/atlas-catalog.cjs");
const {
  analyze,
  compare,
} = require("../analyzers/atlas-analyze-repository.cjs");
const { discoverIpc } = require("../analyzers/atlas-analyze-ipc.cjs");
const {
  appendPowerShell,
} = require("../analyzers/atlas-analyze-powershell.cjs");
const { render } = require("../renderers/atlas-render-artifacts.cjs");
const { validateOutput } = require("../validators/atlas-validate-output.cjs");

const PREFIX = OUTPUT_PREFIX;
const OUTPUT_ROOT = config.outputDirectory + "/";
const MANIFEST = PREFIX + "atlas-manifest.json";
const EXCLUDED = new Set([
  "node_modules",
  ".git",
  ".next",
  "out",
  "dist",
  "release",
  "test-results",
  "tmp",
  "temp",
  ".cache",
  "coverage",
  ".codex",
  ".agents",
  ".engine",
  ".orb",
  ".wonnyy",
  "vault",
  "vaults",
  "user-data",
  "app-data",
  "research-outbox",
  "secrets",
  "credentials",
  "tokens",
  ".venv",
  "venv",
  "__pycache__",
]);

/** Defines repository intelligence scope; excludes local state/secrets and its own generated artifacts. */
function included(file) {
  if (
    file.startsWith(OUTPUT_ROOT) ||
    file.startsWith(LEGACY_OUTPUT_PREFIX) ||
    file.split("/").some((part) => EXCLUDED.has(part))
  )
    return false;
  const base = path.posix.basename(file);
  return (
    !/^\.env(?!\.example$)/.test(base) &&
    !/(?:\.engine-private\.pem|\.tsbuildinfo|\.log|\.db|\.sqlite\d?)$/.test(
      base,
    ) &&
    !/^(?:provider-credentials|model-settings|vault-settings|agents|credentials|tokens)\.json$/.test(
      base,
    ) &&
    !file.startsWith("public/pdfjs/") &&
    file !== "public/pdf.worker.min.mjs"
  );
}

/** Inventories ignored-aware repository files using ripgrep; fails if source paths are symlinks or escape the root. */
function inventory(root) {
  const files = execFileSync(
    "rg",
    [
      "--files",
      "--hidden",
      "-g",
      "!.git",
      "-g",
      "!node_modules",
      "-g",
      "!docs/code-atlas",
      "-g",
      "!tooling/code-atlas/output",
      "-g",
      "!.next",
      "-g",
      "!out",
      "-g",
      "!dist",
      "-g",
      "!tmp",
      "-g",
      "!test-results",
    ],
    { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
  )
    .trim()
    .split(/\r?\n/)
    .filter(Boolean)
    .map(portable)
    .filter(included)
    .sort(compare);
  for (const file of files) {
    const absolute = path.resolve(root, file);
    if (
      !absolute.startsWith(path.resolve(root) + path.sep) ||
      fs.lstatSync(absolute).isSymbolicLink()
    )
      throw new Error(`Unsafe Atlas input path: ${file}`);
  }
  return files;
}

/** Builds artifacts in memory; reads only inventoried code, selected JSON contracts and package declarations. */
function buildAtlas(
  root,
  {
    files = inventory(root),
    architecture = true,
    generatedAt = new Date().toISOString(),
    commitSha = execFileSync("git", ["rev-parse", "HEAD"], {
      cwd: root,
      encoding: "utf8",
    }).trim(),
  } = {},
) {
  const { data, state } = analyze(root, files);
  appendPowerShell(root, files, data);
  data.ipc = discoverIpc(state);
  data.jsonContracts = [];
  const packageInfo = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  );
  if (data.diagnostics.length)
    throw new Error(
      `Atlas analysis found ${data.diagnostics.length} syntax diagnostics: ${JSON.stringify(data.diagnostics)}`,
    );
  const rendered = render(data, packageInfo, { architecture });
  rendered.set(
    "noncode/docs/code-atlas/module-catalog.json",
    JSON.stringify(
      MODULES.map((module) => ({
        ...module,
        files: data.files
          .filter((file) => file.module === module.id)
          .map((file) => file.file),
      })),
      null,
      2,
    ) + "\n",
  );
  rendered.set(
    "noncode/docs/code-atlas/ipc-contracts.json",
    JSON.stringify(data.ipc, null, 2) + "\n",
  );
  const largeFiles = data.files
    .filter((file) => file.lines >= config.largeFileThresholdLines)
    .map(({ file, lines, role, module }) => ({ file, lines, role, module }));
  const undocumentedSymbols = data.symbols.filter(
    (symbol) => symbol.callable && symbol.purpose.evidence === "undocumented",
  );
  const unresolvedDependencies = data.dependencies.filter(
    (dependency) => dependency.status === "unresolved",
  );
  rendered.set(
    "noncode/docs/code-atlas/quality-report.json",
    JSON.stringify(
      {
        schemaVersion: config.schemaVersion,
        generatedAt,
        commitSha,
        verified: {
          inventoriedFiles: data.files.length,
          symbols: data.symbols.length,
          resolvedCallSites: data.calls.length,
          dependencies: data.dependencies.length,
          unresolvedLocalDependencies: unresolvedDependencies.length,
          unresolvedCalls: data.unresolvedCalls.length,
          ipcOperations: data.ipc.length,
          syntaxDiagnostics: data.diagnostics.length,
        },
        heuristics: {
          largeFileThresholdLines: config.largeFileThresholdLines,
          largeFiles,
          undocumentedCallableDeclarations: undocumentedSymbols.length,
        },
        notAssessed: [
          "Unused or unreachable exports",
          "Runtime execution reachability",
          "Permission correctness beyond statically visible contracts",
        ],
      },
      null,
      2,
    ) + "\n",
  );
  const auditReport = [
    "# Repository audit report",
    "",
    `- Generated: ${generatedAt}`,
    `- Repository commit: ${commitSha}`,
    `- Static syntax diagnostics: ${data.diagnostics.length}`,
    `- Inventoried source files: ${data.files.length}`,
    `- Statically resolved call sites: ${data.calls.length}`,
    `- Unresolved local imports: ${unresolvedDependencies.length}`,
    "",
    "## Evidence classification",
    "",
    "File inventory, declarations, literal imports, call sites, and registered IPC operations are statically verified from the checked-out source. File-size and missing-documentation indicators are heuristics. Static edges do not prove runtime reachability, authorization, or successful execution.",
    "",
    "## Review indicators",
    "",
    `- Large files at or above ${config.largeFileThresholdLines} lines: ${largeFiles.length}`,
    `- Callable declarations without purpose documentation: ${undocumentedSymbols.length}`,
    "- Unused/unreachable exports are not currently assessed.",
    "",
    "Machine-readable quality data: [atlas-quality-report.json](<atlas-quality-report.json>)",
    "",
  ].join("\n");
  rendered.set("noncode/docs/code-atlas/audit-report.md", auditReport);

  const artifacts = new Map(
    [...rendered].map(([file, content]) => [artifactPath(file), content]),
  );
  const outputPaths = [...artifacts.keys()];
  if (new Set(outputPaths).size !== outputPaths.length)
    throw new Error("Atlas artifact naming produced a path collision.");
  const owned = [...artifacts.keys(), MANIFEST].sort(compare);
  artifacts.set(
    MANIFEST,
    JSON.stringify(
      {
        schemaVersion: config.schemaVersion,
        generator: "tooling/code-atlas/src/cli/atlas-generate.cjs",
        generatedAt,
        commitSha,
        files: owned,
      },
      null,
      2,
    ) + "\n",
  );
  return { data, artifacts };
}

/** Lists existing Atlas files without following links, rejecting non-files and unsafe generated output ancestors. */
function existingArtifacts(root) {
  const found = [];
  const outputDirectory = path.join(root, ...config.outputDirectory.split("/"));
  const base = outputDirectory;
  for (
    let directory = base;
    directory !== root;
    directory = path.dirname(directory)
  )
    if (
      fs.existsSync(directory) &&
      (fs.lstatSync(directory).isSymbolicLink() ||
        !fs.lstatSync(directory).isDirectory())
    )
      throw new Error(`Unsafe Atlas output directory: ${directory}`);
  /** Traverses only the generated output directory and reports repository-relative file names. */
  function visit(directory) {
    if (!fs.existsSync(directory)) return;
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isSymbolicLink())
        throw new Error(`Refusing linked Atlas artifact: ${target}`);
      if (entry.isDirectory()) visit(target);
      else if (entry.isFile())
        found.push(portable(path.relative(root, target)));
      else throw new Error(`Unexpected Atlas filesystem entry: ${target}`);
    }
  }
  visit(base);
  return found.sort(compare);
}

/** Validates generated relative links, explicit symbol anchors and source-line bounds against virtual artifacts and the source inventory. */
function validateLinks(root, artifacts, data) {
  const errors = [];
  const known = new Set(data.inventory);
  const lineCounts = new Map(data.files.map((file) => [file.file, file.lines]));
  for (const [file, content] of artifacts) {
    if (!/\.(?:md|svg)$/.test(file)) continue;
    const targets = file.endsWith(".md")
      ? [...content.matchAll(/\]\(<([^>]+)>\)/g)].map((match) => match[1])
      : [...content.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    for (const target of targets) {
      if (/^(?:https?:|mailto:)/.test(target)) continue;
      const [relative, fragment] = target.split("#");
      const resolved = path.posix.normalize(
        path.posix.join(path.posix.dirname(file), relative),
      );
      if (resolved.startsWith("../") || path.posix.isAbsolute(resolved)) {
        errors.push(`${file}: escaped target ${target}`);
        continue;
      }
      const generated = artifacts.get(resolved);
      if (generated === undefined && !known.has(resolved)) {
        errors.push(`${file}: missing target ${target}`);
        continue;
      }
      if (
        fragment &&
        generated !== undefined &&
        !generated.includes(`id="${fragment}"`)
      )
        errors.push(`${file}: missing generated anchor ${target}`);
      if (fragment && generated === undefined && /^L\d+$/.test(fragment)) {
        const lines =
          lineCounts.get(resolved) ??
          fs.readFileSync(path.join(root, resolved), "utf8").split(/\r?\n/)
            .length;
        if (+fragment.slice(1) < 1 || +fragment.slice(1) > lines)
          errors.push(`${file}: source line out of bounds ${target}`);
      }
    }
  }
  return errors;
}

/** Compares exact generated bytes and reports stale/missing/extra files without mutating the repository. */
function checkAtlas(root, artifacts, data) {
  const issues = [
    ...validateOutput(artifacts),
    ...validateLinks(root, artifacts, data),
  ];
  const existing = existingArtifacts(root);
  for (const [file, content] of artifacts) {
    if (!existing.includes(file)) issues.push(`Missing: ${file}`);
    else if (fs.readFileSync(path.join(root, file), "utf8") !== content)
      issues.push(`Stale: ${file}`);
  }
  for (const file of existing)
    if (!artifacts.has(file)) issues.push(`Unexpected: ${file}`);
  return issues;
}

/** Writes only generated Atlas artifacts. Removes obsolete previously owned files, while refusing to overwrite/delete unexpected manual files. */
function writeAtlas(root, artifacts, data) {
  const validationErrors = [
    ...validateOutput(artifacts),
    ...validateLinks(root, artifacts, data),
  ];
  if (validationErrors.length) throw new Error(validationErrors.join("\n"));
  const existing = existingArtifacts(root);
  const previous = existing.includes(MANIFEST)
    ? JSON.parse(fs.readFileSync(path.join(root, MANIFEST), "utf8")).files
    : [];
  if (
    !Array.isArray(previous) ||
    previous.some(
      (file) =>
        typeof file !== "string" ||
        !file.startsWith(PREFIX) ||
        path.posix.normalize(file) !== file,
    )
  )
    throw new Error("Invalid Atlas ownership manifest.");
  const unexpected = existing.filter((file) => !previous.includes(file));
  if (unexpected.length)
    throw new Error(
      `Unowned Atlas files require review; preserved: ${unexpected.join(", ")}`,
    );
  for (const [file, content] of artifacts) {
    const absolute = path.resolve(root, file);
    const outputDirectory = path.resolve(
      root,
      ...config.outputDirectory.split("/"),
    );
    if (!absolute.startsWith(outputDirectory + path.sep))
      throw new Error(`Unsafe output path: ${file}`);
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, content, "utf8");
  }
  for (const file of previous)
    if (!artifacts.has(file) && existing.includes(file))
      fs.unlinkSync(path.join(root, file));
}

/** Creates an immutable, date-scoped copy of the exact current artifacts. */
function writeSnapshot(
  root,
  artifacts,
  date = new Date().toISOString().slice(0, 10),
) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    new Date(`${date}T00:00:00.000Z`).toISOString().slice(0, 10) !== date
  )
    throw new Error(`Invalid snapshot date: ${date}`);
  const relative = `${config.snapshotDirectory}/${date}`;
  const destination = path.join(root, ...relative.split("/"));
  if (fs.existsSync(destination))
    throw new Error(`Snapshot already exists and is immutable: ${relative}`);
  const current = path.resolve(root, ...config.outputDirectory.split("/"));
  fs.mkdirSync(destination, { recursive: true });
  for (const [file, content] of artifacts) {
    const absolute = path.resolve(root, file);
    if (!absolute.startsWith(current + path.sep))
      throw new Error(`Unsafe snapshot source: ${file}`);
    fs.writeFileSync(
      path.join(destination, path.basename(file)),
      content,
      "utf8",
    );
  }
}

/** Runs generation, immutable snapshot creation, or read-only output verification from the repository root. */
function main(args = process.argv.slice(2)) {
  const modes = new Set(["--check", "--validate", "--snapshot"]);
  if (args.length > 1 || (args.length === 1 && !modes.has(args[0])))
    throw new Error(
      "Usage: node tooling/code-atlas/src/cli/atlas-generate.cjs [--check|--validate|--snapshot]",
    );
  const root = path.resolve(__dirname, "../../../..");
  const mode = args[0] ?? "generate";
  const existing = existingArtifacts(root);
  let generatedAt = new Date().toISOString();
  if (mode === "--check" || mode === "--validate") {
    if (existing.includes(MANIFEST)) {
      const currentManifest = JSON.parse(
        fs.readFileSync(path.join(root, MANIFEST), "utf8"),
      );
      generatedAt = currentManifest.generatedAt;
    }
  }
  const commitSha = execFileSync("git", ["rev-parse", "HEAD"], {
    cwd: root,
    encoding: "utf8",
  }).trim();
  const { data, artifacts } = buildAtlas(root, { generatedAt, commitSha });
  if (mode === "--check" || mode === "--validate") {
    const issues = checkAtlas(root, artifacts, data);
    if (issues.length) throw new Error(issues.join("\n"));
    console.log(
      `Atlas check passed: ${artifacts.size} artifacts, exact bytes and documentation links verified.`,
    );
    return;
  }
  writeAtlas(root, artifacts, data);
  if (mode === "--snapshot")
    writeSnapshot(root, artifacts, generatedAt.slice(0, 10));
  console.log(
    `Atlas generated: ${artifacts.size} artifacts, ${data.files.length} source files, ${data.symbols.length} symbols, ${data.calls.length} resolved call sites.`,
  );
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  inventory,
  included,
  main,
  buildAtlas,
  validateOutput,
  validateLinks,
  checkAtlas,
  writeAtlas,
  writeSnapshot,
};
