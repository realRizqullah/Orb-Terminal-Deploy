const assert = require("node:assert/strict");
const test = require("node:test");
const {
  ModelRuntimeError,
  serializeModelError,
} = require("./model-errors.cjs");

test("model IPC serialization preserves structured runtime failures", () => {
  assert.deepEqual(
    serializeModelError(
      new ModelRuntimeError("MODEL_OFFLINE", "Offline", { endpoint: "local" }),
    ),
    {
      code: "MODEL_OFFLINE",
      message: "Offline",
      details: { endpoint: "local" },
    },
  );
  assert.equal(
    serializeModelError(new Error("Unexpected")).code,
    "MODEL_INTERNAL_ERROR",
  );
});
