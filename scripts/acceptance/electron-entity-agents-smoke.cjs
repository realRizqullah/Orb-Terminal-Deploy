const { _electron: electron } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const os = require("node:os");
const { createChip, readChips } = require("./electron-worldview-smoke.cjs");
const { DEFAULTS } = require("../../electron/ai/model-registry.cjs");

/** Exercises assigned Agent construction, scoped chat, reuse across Entities and the removed Engine UI boundary. */
async function main() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "orbistry-entity-ui-"));
  const vault = path.join(root, "Universe"), data = path.join(root, "app-data");
  let app, page;
  const errors = [];
  try {
    await fs.mkdir(vault);
    await fs.mkdir(data);
    await fs.mkdir("test-results", { recursive: true });
    await fs.writeFile(path.join(data, "model-settings.json"), JSON.stringify({ ...DEFAULTS, providerId: "nvidia" }));
    await fs.writeFile(path.join(vault, "profile.md"), "# Revenue\nTSMC scoped revenue evidence.\n");
    const env = { ...process.env, ORBISTRY_VAULT_PATH: vault, ORBISTRY_SMOKE_DATA: data };
    delete env.ELECTRON_RUN_AS_NODE;
    delete env.ELECTRON_START_URL;
    app = await electron.launch({
      args: [path.resolve("scripts/acceptance/electron-online-smoke-main.cjs"), "--hidden"],
      env,
      timeout: 30000,
    });
    page = await app.firstWindow();
    page.setDefaultTimeout(20000);
    page.on("pageerror", (error) => errors.push(error.message));
    await page.locator(".startup-screen").waitFor({ state: "hidden" });
    await page.getByRole("heading", { name: "WorldView", exact: true }).waitFor();
    await createChip(page, "TSMC");
    const [tsmc] = await readChips(page);
    const repository = path.resolve(__dirname, "../..");
    await app.evaluate(async (_, { root, entityId, repository }) => {
      const require = process.getBuiltinModule("node:module").createRequire(repository + "/package.json");
      await require(repository + "/electron/domains/entity/worldview-store.cjs").assignWorldViewFiles(root, entityId, ["profile.md"]);
      await require(repository + "/electron/domains/entity/knowledge/knowledge-store.cjs").saveKnowledgeIndex(root, entityId, "# About\nsource: profile.md", null, true);
    }, { root: vault, entityId: tsmc.id, repository });
    const openAssignments = async (name) => {
      const button = page.getByRole("button", { name: `Assign agents to ${name}`, exact: true });
      if (await button.isVisible()) return button.click();
      await page.getByRole("list", { name: "WorldView chips", exact: true }).getByRole("button", { name, exact: true }).focus();
      await page.keyboard.press("Enter");
      await page.getByRole("button", { name: "More entity options", exact: true }).click();
      await page.getByRole("button", { name: "Assign / Manage Agents", exact: true }).click();
    };
    await openAssignments("TSMC");
    const manager = page.locator(".entity-agents-dialog");
    await manager.getByRole("textbox", { name: "New entity agent name", exact: true }).fill("Research Agent");
    await manager.getByRole("button", { name: "Create New Agent", exact: true }).click();
    const studio = page.getByRole("region", { name: "Agent Construction Studio", exact: true });
    await studio.waitFor();
    assert.equal(await studio.locator(".studio-engine").count(), 0);
    assert.equal(await studio.getByRole("button", { name: /Add Engine/ }).count(), 0);
    await studio.getByRole("button", { name: /Add Knowledge/ }).click();
    await studio.locator(".studio-knowledge").getByRole("button", { name: "Connect from Knowledge", exact: true }).press("Enter");
    await studio.getByRole("button", { name: "Connect to LLM", exact: true }).click();
    await studio.getByRole("button", { name: "Save & apply", exact: true }).click();
    await studio.getByText("Configuration applied. It will be used on the next request.", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Close agent settings", exact: true }).click();
    await openAssignments("TSMC");
    await manager.getByRole("button", { name: "Chat Agent", exact: true }).click();
    await manager.locator("[data-chat-entity]").waitFor();
    assert.equal(await manager.locator("[data-chat-entity]").getAttribute("data-chat-entity"), tsmc.id);
    assert.equal(await manager.locator("[data-engine-node]").count(), 0);
    assert.equal(await manager.getByRole("button", { name: /Approve & run/ }).count(), 0);
    await manager.getByRole("textbox", { name: "Message assigned agent", exact: true }).fill("Summarize Revenue");
    await manager.getByRole("button", { name: "Send message", exact: true }).click();
    await manager.getByRole("alert").filter({ hasText: "LLM provider is not configured" }).waitFor();
    assert.equal(await manager.locator(".entity-agent-message.user").count(), 1);
    assert.equal(await manager.locator(".entity-agent-message.assistant").count(), 0);
    await manager.screenshot({ path: "test-results/entity-agent-chat.png" });
    await manager.getByRole("button", { name: "Close assigned agents", exact: true }).click();

    await createChip(page, "Peer");
    await openAssignments("Peer");
    await manager.getByRole("combobox", { name: "Existing agent", exact: true }).selectOption({ label: "Research Agent" });
    await manager.getByRole("button", { name: "Assign agent", exact: true }).click();
    await manager.getByRole("button", { name: "Open Workbench", exact: true }).click();
    await studio.waitFor();
    await studio.locator("[data-assigned-entity]").waitFor();
    assert.match(await studio.locator("[data-assigned-entity]").innerText(), /Peer/);
    assert.equal(await studio.locator(".studio-engine").count(), 0);
    assert.deepEqual(errors, []);
    console.log("PASS: Entity Agent construction, Knowledge connection, isolated chat and reuse remain available without Engine UI.");
  } finally {
    await app?.close();
    assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep));
    await fs.rm(root, { recursive: true, force: true });
  }
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
