const { z } = require("zod");

const moduleSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    purpose: z.string(),
    owns: z.string(),
    files: z.array(z.string()).optional(),
  })
  .strict();
const moduleCatalogSchema = z.array(
  moduleSchema.extend({ files: z.array(z.string()) }).strict(),
);

const symbolSchema = z
  .object({
    id: z.string().min(1),
    anchor: z.string().min(1),
    name: z.string().min(1),
    qualifiedName: z.string().min(1),
    kind: z.string().min(1),
    file: z.string().min(1),
    line: z.number().int().positive(),
    column: z.number().int().positive(),
    endLine: z.number().int().positive(),
    module: z.string().min(1),
    role: z.string().min(1),
    callable: z.boolean(),
    purpose: z
      .object({ text: z.string(), evidence: z.string().min(1) })
      .passthrough(),
    exports: z.array(z.unknown()),
    callers: z.array(z.unknown()),
    callees: z.array(z.unknown()),
    relatedTests: z.array(z.unknown()),
  })
  .passthrough();

const schemas = [
  [
    "engineering/code-atlas/output/current/atlas-manifest.json",
    z
      .object({
        schemaVersion: z.literal(1),
        generator: z.literal(
          "engineering/code-atlas/src/cli/atlas-generate.cjs",
        ),
        generatedAt: z.string().datetime(),
        commitSha: z.string().min(1),
        files: z.array(z.string().min(1)).min(1),
      })
      .strict(),
  ],
  [
    "engineering/code-atlas/output/current/atlas-module-catalog.json",
    moduleCatalogSchema,
  ],
  [
    "engineering/code-atlas/output/current/atlas-symbol-index.json",
    z
      .object({
        schemaVersion: z.literal(1),
        inventory: z.array(z.string()),
        files: z.array(z.unknown()),
        symbols: z.array(symbolSchema),
        dependencies: z.array(z.unknown()),
        exports: z.array(z.unknown()),
        calls: z.array(z.unknown()),
        unresolvedCalls: z.array(z.unknown()),
        diagnostics: z.array(z.unknown()),
      })
      .passthrough(),
  ],
  [
    "engineering/code-atlas/output/current/atlas-dependency-graph.json",
    z
      .object({
        scope: z.literal("literal-runtime-production-imports"),
        modules: z.array(moduleSchema),
        edges: z.array(
          z
            .object({
              from: z.string().min(1),
              to: z.string().min(1),
              sites: z.number().int().positive(),
              evidence: z.array(
                z
                  .object({
                    file: z.string().min(1),
                    line: z.number().int().positive(),
                    target: z.string().min(1),
                    deferred: z.boolean(),
                  })
                  .strict(),
              ),
            })
            .strict(),
        ),
      })
      .strict(),
  ],
];

/** Validates the canonical machine-readable artifacts before they are written or accepted. */
function validateOutput(artifacts) {
  const errors = [];
  for (const [file, schema] of schemas) {
    const content = artifacts.get(file);
    if (content === undefined) {
      errors.push(`${file}: required output is missing`);
      continue;
    }
    let value;
    try {
      value = JSON.parse(content);
    } catch (error) {
      errors.push(`${file}: invalid JSON (${error.message})`);
      continue;
    }
    const result = schema.safeParse(value);
    if (!result.success)
      for (const issue of result.error.issues)
        errors.push(
          `${file}${issue.path.length ? `:${issue.path.join(".")}` : ""}: ${issue.message}`,
        );
  }
  return errors;
}

module.exports = { validateOutput };
