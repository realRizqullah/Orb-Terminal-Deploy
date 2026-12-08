const { z, parse } = require("../schemas.cjs");
const { validateCustomInstructions } = require("./agent-policy.cjs");
const { skillsFor } = require("../skills.cjs");
const { ModelRuntimeError } = require("../model-errors.cjs");
const kinds = [
  "Context",
  "Personality",
  "Skill",
  "LLM",
  "Workflow",
  "Knowledge",
  "Output",
];
const identifier = z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/);
const imageReference = z
  .object({
    type: z.literal("local-asset"),
    assetId: z.string().regex(/^[a-f0-9]{64}$/),
  })
  .strict()
  .nullable();
const appearanceOptions = z
  .object({
    wallpaperMode: z.enum(["none", "dots", "image"]),
    dim: z.number().int().min(0).max(90),
    fontSize: z.union([
      z.literal(14),
      z.literal(15),
      z.literal(16),
      z.literal(18),
    ]),
  })
  .strict();
const appearanceSchema = appearanceOptions
  .extend({ banner: imageReference, wallpaper: imageReference })
  .strict();
const defaultAppearance = () => ({
  banner: null,
  wallpaper: null,
  wallpaperMode: "none",
  dim: 60,
  fontSize: 15,
});
const nodeSchema = z
  .object({
    id: identifier,
    kind: z.enum(kinds),
    x: z.number().finite().min(0).max(880),
    y: z.number().finite().min(0).max(520),
    config: z
      .object({
        instructions: z.string().max(1200).optional(),
        maxTokens: z.number().int().min(64).max(8000).optional(),
        providerId: z
          .enum(["ollama", "openrouter", "gemini", "nvidia", "huggingface"])
          .optional(),
        modelId: z.string().trim().max(240).optional(),
        skillId: z.enum(["knowledge-consolidation"]).optional(),
        mode: z
          .enum(["bound-only", "single-pass", "preview-only", "text"])
          .optional(),
      })
      .strict(),
  })
  .strict();
const configSchema = z
  .object({
    displayName: z
      .string()
      .trim()
      .min(1)
      .max(120)
      .refine((value) => !/[\u0000-\u001f\u007f]/u.test(value)),
    description: z.string().trim().max(240),
    personality: z.string().max(2000),
    instructions: z.string().max(8000),
    nodes: z.array(nodeSchema).max(23),
    edges: z
      .array(z.object({ from: identifier, to: identifier }).strict())
      .max(32),
  })
  .strict();
const avatarSchema = z.union([
  z
    .object({
      type: z.literal("letter"),
      letter: z.string().regex(/^[A-Z0-9]$/),
    })
    .strict(),
  z
    .object({
      type: z.literal("local-asset"),
      assetId: z.string().regex(/^[a-f0-9]{64}$/),
    })
    .strict(),
]);
const stateSchema = z
  .object({
    revision: z.number().int().min(1),
    draftRevision: z.number().int().min(1),
    activeRevision: z.number().int().min(0),
    draft: configSchema,
    active: configSchema.nullable(),
    draftAvatar: avatarSchema,
    draftAppearance: appearanceSchema.optional(),
    log: z
      .array(
        z
          .object({
            revision: z.number().int(),
            action: z.enum(["draft", "apply", "profile"]),
            at: z.string().datetime(),
          })
          .strict(),
      )
      .max(20),
  })
  .strict();
function defaults(row, generic = false) {
  return {
    displayName: row.displayName,
    description: row.description ?? "",
    personality: row.personality ?? "",
    instructions: row.customInstructions,
    nodes: [
      {
        id: "context",
        kind: "Context",
        x: 64,
        y: 160,
        config: { mode: "bound-only" },
      },
      { id: "llm", kind: "LLM", x: 352, y: 160, config: {} },
      {
        id: "output",
        kind: "Output",
        x: 640,
        y: 160,
        config: { mode: "text" },
      },
      {
        id: "skill",
        kind: "Skill",
        x: 352,
        y: 368,
        config:
          !generic && skillsFor(row.id).length
            ? { skillId: skillsFor(row.id)[0] }
            : {},
      },
    ],
    edges: [
      { from: "context", to: "llm" },
      { from: "llm", to: "output" },
      { from: "skill", to: "llm" },
    ],
  };
}
function invalid(message) {
  throw new ModelRuntimeError("MODEL_INVALID_REQUEST", message);
}
/** Validates saved or applied Agent graphs and rejects removed Engine nodes. */
function validateConstruction(value, agentId, apply = false) {
  const config = parse(configSchema, value);
  const nodes = new Map(config.nodes.map((node) => [node.id, node]));
  if (
    nodes.size !== config.nodes.length ||
    new Set(
      config.nodes.map((node) => node.kind),
    ).size !== config.nodes.length
  )
    invalid("Use unique node IDs and at most one node of each category.");
  const fields = {
    Context: ["mode"],
    Personality: ["instructions"],
    Skill: ["skillId"],
    LLM: ["providerId", "modelId"],
    Workflow: ["mode", "instructions"],
    Knowledge: ["mode", "maxTokens"],
    Output: ["mode", "instructions"],
  };
  const modes = {
    Context: "bound-only",
    Workflow: "single-pass",
    Knowledge: "preview-only",
    Output: "text",
  };
  for (const node of config.nodes) {
    if (
      Object.keys(node.config).some((key) => !fields[node.kind].includes(key))
    )
      invalid(`Unsupported ${node.kind} ${node.id} configuration.`);
    if (modes[node.kind] && node.config.mode !== modes[node.kind])
      invalid(`${node.kind} must use ${modes[node.kind]} mode.`);
    if (node.config.instructions)
      validateCustomInstructions(node.config.instructions);
    if (
      node.kind === "Skill" &&
      node.config.skillId &&
      !skillsFor(agentId).includes(node.config.skillId)
    )
      invalid("This skill is not registered for this agent.");
    if (
      node.kind === "LLM" &&
      Boolean(node.config.providerId) !== Boolean(node.config.modelId)
    )
      invalid("Choose both a provider and model, or inherit the shared model.");
  }
  const edges = new Set();
  for (const edge of config.edges) {
    const from = nodes.get(edge.from),
      to = nodes.get(edge.to),
      key = edge.from + ":" + edge.to;
    if (
      !from ||
      !to ||
      edges.has(key) ||
      from.id === to.id ||
      !(
        (from.kind === "LLM" && to.kind === "Output") ||
        (!["LLM", "Output"].includes(from.kind) && to.kind === "LLM")
      )
    )
      invalid(
        "Connect inputs to LLM, then LLM to Output. Duplicate or cyclic connections are not allowed.",
      );
    edges.add(key);
  }
  if (apply) {
    for (const kind of ["Context", "LLM", "Output"])
      if (!config.nodes.some((node) => node.kind === kind))
        invalid("An active graph needs Context, LLM and Output.");
    for (const node of config.nodes)
      if (
        node.kind !== "Output" &&
        !config.edges.some((edge) => edge.from === node.id)
      )
        invalid(`Connect ${node.kind} ${node.id} before applying.`);
  }
  validateCustomInstructions(config.instructions);
  validateCustomInstructions(config.personality);
  const preferences = [
    config.instructions,
    config.personality ? "Personality preferences:\n" + config.personality : "",
    ...config.nodes
      .filter((node) =>
        config.edges.some(
          (edge) =>
            edge.from === node.id ||
            (node.kind === "Output" && edge.to === node.id),
        ),
      )
      .map((node) =>
        node.config.instructions
          ? `${node.kind} preferences:\n${node.config.instructions}`
          : "",
      ),
  ]
    .filter(Boolean)
    .join("\n\n");
  validateCustomInstructions(preferences);
  return {
    config,
    preferences,
    model: config.nodes.find((node) => node.kind === "LLM")?.config ?? {},
    skills: config.nodes
      .filter(
        (node) =>
          node.kind === "Skill" &&
          node.config.skillId &&
          config.edges.some((edge) => edge.from === node.id),
      )
      .map((node) => node.config.skillId),
  };
}
module.exports = {
  appearanceSchema,
  appearanceOptions,
  defaultAppearance,
  configSchema,
  stateSchema,
  avatarSchema,
  defaults,
  validateConstruction,
};
