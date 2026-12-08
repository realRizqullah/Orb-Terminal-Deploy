/** Isolated desktop acceptance: synthetic transports and temporary user data. */
const { _electron: electron } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");

async function main() {
  const root = await fs.mkdtemp(
    path.join(os.tmpdir(), "orbistry-model-settings-"),
  );
  let app;
  const errors = [];
  const launch = async () => {
    const env = {
      ...process.env,
      ORBISTRY_SMOKE_DATA: path.join(root, "app-data"),
      ORBISTRY_VAULT_PATH: root,
    };
    delete env.ELECTRON_RUN_AS_NODE;
    delete env.ELECTRON_START_URL;
    app = await electron.launch({
      args: [
        path.resolve("scripts/acceptance/electron-online-smoke-main.cjs"),
        "--hidden",
      ],
      env,
      timeout: 30000,
    });
    const page = await app.firstWindow();
    page.setDefaultTimeout(15000);
    page.on("pageerror", (error) => errors.push(error.message));
    await page.getByRole("button", { name: "SETTINGS", exact: true }).click();
    await page.getByRole("heading", { name: "Bring your own key" }).waitFor();
    return page;
  };
  try {
    await fs.writeFile(path.join(root, "note.md"), "Synthetic settings test.");
    let page = await launch();
    assert.equal(await page.locator('input[type="password"]').count(), 1);
    assert.equal(
      await page
        .getByRole("navigation", { name: "AI providers", exact: true })
        .count(),
      0,
    );
    assert.equal(
      await page.getByLabel("Provider confirmation", { exact: true }).count(),
      0,
    );
    const key = page.getByLabel("API Key", { exact: true });
    await key.fill("nvapi-synthetic-smoke-key");
    await page
      .getByRole("button", { name: "Check / Connect", exact: true })
      .click();
    await page.getByText(/NVIDIA identified and key saved securely/).waitFor();
    assert.equal(await key.inputValue(), "");
    const cards = page.locator(".ai-catalog-grid article");
    await cards.filter({ hasText: "nvidia/nemotron-smoke" }).waitFor();
    assert.equal(
      await cards.count(),
      2,
      "The NVIDIA-only runtime lists its available models",
    );
    assert.equal(
      await cards
        .filter({ hasText: "nvidia/nemotron-smoke" })
        .locator(".ai-model-name > small")
        .first()
        .innerText(),
      "NVIDIA NIM",
    );
    // Selecting an NVIDIA card must save its provider and model IDs.
    await cards
      .filter({ hasText: "nvidia/nemotron-smoke" })
      .getByRole("button", { name: "Use online", exact: true })
      .click();
    await page.waitForFunction(
      async () =>
        (await window.orbistryDesktop.ai.models()).settings.modelId ===
        "nvidia/nemotron-smoke",
    );
    assert.equal(
      await app.evaluate(() => globalThis.onlineSmoke.requests.length),
      0,
      "Connecting must not generate paid inference",
    );
    const before = await page.evaluate(() =>
      window.orbistryDesktop.ai.models(),
    );
    assert.equal(before.settings.providerId, "nvidia");
    await fs.mkdir("test-results", { recursive: true });
    await page
      .getByRole("heading", { name: /Choose a model/ })
      .scrollIntoViewIfNeeded();
    await page.screenshot({
      path: "test-results/model-settings-unified-models.png",
    });
    const desktopColumns = await page
      .locator(".ai-catalog-grid")
      .evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(" ").length,
      );
    assert.equal(desktopColumns, 2);
    await fs.mkdir("test-results", { recursive: true });
    await page.screenshot({
      path: "test-results/model-settings-catalog-desktop.png",
    });
    await page.setViewportSize({ width: 620, height: 850 });
    assert.equal(
      await page
        .locator(".ai-catalog-grid")
        .evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").length,
        ),
      1,
    );
    await page.screenshot({
      path: "test-results/model-settings-catalog-narrow.png",
    });
    assert.deepEqual(errors, []);
    console.log(
      "Model settings desktop acceptance passed: automatic provider detection without a picker, encrypted save, no automatic inference, model selection and responsive layout.",
    );
  } finally {
    await app?.close();
    // Only delete the exact temporary test directory created above.
    assert.ok(
      path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep),
    );
    await fs.rm(root, { recursive: true, force: true });
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
