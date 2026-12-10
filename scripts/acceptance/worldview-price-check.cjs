const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");

/** Confirms the retired market widgets and provider controls are absent from maintained UI entry points. */
async function verifyDailyPrices() {
  const repository = path.resolve(__dirname, "../..");
  const files = [
    "features/worldview/entity/knowledge/indexer/default/knowledge-workspace.tsx",
    "features/worldview/world-search.tsx",
    "electron/preload.cjs",
    "electron/main.cjs",
  ];
  const text = (
    await Promise.all(
      files.map((file) => fs.readFile(path.join(repository, file), "utf8")),
    )
  ).join("\n");
  for (const removed of [
    "yahooPrice",
    "dailyPrice",
    "daily-price",
    "enginePackageCatalog",
    "executeEngine",
  ])
    assert.equal(
      text.includes(removed),
      false,
      `${removed} must not be available in maintained UI surfaces`,
    );
  return { status: "passed", retiredSurfaceAssertions: 5 };
}

if (require.main === module)
  verifyDailyPrices()
    .then((result) =>
      console.log(
        "PASS: retired market and Engine UI surfaces are absent.",
        result,
      ),
    )
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });

module.exports = { verifyDailyPrices };
