const { z } = require("zod");
const connectionContracts = require("../../connection/contracts/connection-schema.cjs");
const { identifier } = connectionContracts;
const position = z
  .object({
    x: z.number().finite().min(-1e9).max(1e9),
    y: z.number().finite().min(-1e9).max(1e9),
  })
  .strict();

module.exports = {
  identifier,
  position,
  ...connectionContracts,
};
