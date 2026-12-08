const { z } = require("zod");

const identifier = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const legacyAnchorId = z.enum(["north", "east", "south", "west"]);
const connectorFields = {
  id: identifier,
  sourceEntityId: identifier,
  targetEntityId: identifier,
  name: z.string().trim().min(1).max(160),
  definition: z.string().max(16000),
  direction: z.enum(["directed", "undirected"]),
};

function connectorRecordSchema(sourcePortId, targetPortId) {
  return z
    .object({
      ...connectorFields,
      sourcePortId,
      targetPortId,
    })
    .strict()
    .refine(
      (value) => value.sourceEntityId !== value.targetEntityId,
      "Choose another entity.",
    );
}

const connectorSchema = connectorRecordSchema(
  z.literal("output"),
  z.literal("input"),
);
const legacyConnectorSchema = connectorRecordSchema(
  legacyAnchorId,
  legacyAnchorId,
);
const connectionSchema = z
  .object({
    id: identifier,
    source: z
      .object({
        entityId: identifier,
        portId: z.literal("output"),
      })
      .strict(),
    target: z
      .object({
        entityId: identifier,
        portId: z.literal("input"),
      })
      .strict(),
    metadata: z
      .object({
        name: z.string().trim().min(1).max(160),
        purpose: z.string().max(16000),
      })
      .strict(),
    direction: z.enum(["directed", "undirected"]),
  })
  .strict();

module.exports = {
  identifier,
  connectorSchema,
  legacyConnectorSchema,
  connectionSchema,
};
