const { _electron: electron } = require("playwright");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const assert = require("node:assert/strict");

/** Verifies the packaged core retains Backend Identity and no general Engine package/runtime surfaces. */
async function main() {
  const executablePath = path.resolve(process.argv[2]);
  const archive = path.join(
    path.dirname(executablePath),
    "resources",
    "app.asar",
  );
  const entries = (await import("@electron/asar"))
    .listPackage(archive)
    .map((entry) => entry.replaceAll("\\", "/"));
  for (const expected of [
    "/electron/engines/backend-identity/identity-runtime.cjs",
    "/electron/domains/entity/knowledge/backend-identity-service.cjs",
  ])
    assert.ok(
      entries.includes(expected),
      "Missing Backend Identity file " + expected,
    );
  for (const absent of [
    "/electron/engines/registry/registry.cjs",
    "/electron/engines/native.cjs",
    "/packages/yahoo-finance/index.cjs",
    "/electron/financial-service.cjs",
    "/electron/excel-service.cjs",
    ...["yahoo-finance2", "unzipper", "ssf"].map(
      (name) => "/node_modules/" + name + "/package.json",
    ),
  ])
    assert.ok(
      !entries.includes(absent),
      "Unexpected packaged Engine file " + absent,
    );

  const root = await fs.mkdtemp(path.join(os.tmpdir(), "orb-core-"));
  const vaultPath = path.join(root, "Universe");
  await fs.mkdir(vaultPath);
  await fs.writeFile(
    path.join(vaultPath, "about.md"),
    "# About\nLocal Markdown for the fixture.",
  );
  const env = { ...process.env, ORBISTRY_VAULT_PATH: vaultPath };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.ELECTRON_START_URL;
  let app;
  try {
    app = await electron.launch({
      executablePath,
      args: ["--user-data-dir=" + path.join(root, "profile"), "--hidden"],
      env,
      timeout: 40000,
    });
    assert.ok(await app.evaluate(({ app }) => app.isPackaged));
    const page = await app.firstWindow();
    await page.locator(".startup-screen").waitFor({ state: "hidden" });
    await page
      .getByRole("heading", { name: "WorldView", exact: true })
      .waitFor();
    const request = (operation, input = {}) =>
      page.evaluate(
        ({ operation, input }) =>
          window.orbistryDesktop.worldview.request(operation, input),
        { operation, input: { vaultPath, id: "core-fixture", ...input } },
      );
    await request("save", {
      entity: {
        id: "core-fixture",
        name: "Core fixture",
        icon: "",
        tags: [],
        color: "#263f4b",
        position: { x: 0, y: 0 },
      },
    });
    await request("assign", { sourceRefs: ["about.md"] });
    await request("knowledge-apply", {
      draft: "# About\nsource: about.md",
      revision: null,
    });
    await request("identity-generate");
    assert.equal((await request("identity-status")).status, "fresh");
    assert.match(
      JSON.stringify(await request("identity-chunks")),
      /Local Markdown/,
    );
    assert.equal(
      await page.evaluate(() => window.orbistryDesktop.ai.enginePackageCatalog),
      undefined,
    );
    console.log(
      "Packaged WorldView and Backend Identity passed; general Engine APIs and packages are absent.",
    );
  } finally {
    if (app) await app.close();
    await fs.rm(root, { recursive: true, force: true });
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
