const { _electron: electron } = require("playwright");
const fs = require("node:fs/promises"),
  path = require("node:path"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");

/** Exercises the actual production entry/IPC/UI with disposable data and a synthetic NVIDIA adapter. No live credentials or model requests are used. */
async function main() {
  const root = await fs.mkdtemp(
      path.join(os.tmpdir(), "orbistry-reset-desktop-"),
    ),
    profile = path.join(root, "profile"),
    vault = path.join(root, "Universe");
  await fs.mkdir(profile);
  await fs.mkdir(vault);
  let app, page;
  try {
    const agents =
      new (require("../../electron/ai/agents/agent-store.cjs").AgentStore)(
        profile,
      );
    let agent = await agents.create({
      name: "TSMC Research",
      creationId: randomUUID(),
    });
    await agents.saveConstruction({
      id: agent.id,
      action: "apply",
      expectedRevision: 0,
      config: agent.construction.draft,
    });
    await require("../../electron/domains/entity/worldview-store.cjs").entitySaveWorldViewRecord(
      vault,
      {
        id: "tsmc",
        name: "TSMC",
        icon: "",
        tags: ["semiconductor"],
        color: "#263f4b",
        position: { x: 0, y: 0 },
      },
    );
    await require("../../electron/domains/entity/knowledge/knowledge-store.cjs").saveKnowledgeIndex(
      vault,
      "tsmc",
      "# Company\nTSMC research fixture",
      null,
      true,
    );
    const service =
      new (require("../../electron/ai/agents/entity-agents.cjs").EntityAgentService)(
        {
          agents,
          getVault: () => vault,
        },
      );
    const assignment = await service.assign({
      vaultPath: vault,
      entityId: "tsmc",
      agentId: agent.id,
    });
    const definitions = await fs.readFile(agents.file, "utf8");
    await fs.writeFile(
      path.join(profile, "model-settings.json"),
      JSON.stringify({
        ...require("../../electron/ai/model-registry.cjs").DEFAULTS,
        providerId: "nvidia",
        modelId: "fixture/nvidia",
      }),
    );
    const env = { ...process.env, ORBISTRY_VAULT_PATH: vault };
    delete env.ELECTRON_RUN_AS_NODE;
    delete env.ELECTRON_START_URL;
    app = await electron.launch({
      args: [
        path.resolve("electron/main.cjs"),
        "--user-data-dir=" + profile,
        "--hidden",
      ],
      env,
      timeout: 30000,
    });
    page = await app.firstWindow();
    page.setDefaultTimeout(30000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await app.evaluate(({ BrowserWindow }, repository) => {
      const require = process
        .getBuiltinModule("node:module")
        .createRequire(repository + "/package.json");
      const proto = require(
        repository + "/electron/ai/providers/nvidia-provider.cjs",
      ).NvidiaProvider.prototype;
      const model = {
        name: "fixture/nvidia",
        displayName: "Synthetic NVIDIA fixture",
        contextLength: 8192,
        capabilities: ["completion"],
      };
      proto.listModels = async () => [model];
      proto.describeModel = async () => model;
      proto.prepare = async (_model, _settings, signal) =>
        signal?.throwIfAborted();
      proto.getStatus = async () => ({
        online: true,
        configured: true,
        models: [model],
      });
      globalThis.resetFixtureCalls = 0;
      // Usage observation captures complete during startup. Mock the lower
      // transport boundary so the actual captured NVIDIA adapter still runs.
      proto.request = async (resource, init, consume, options = {}) => {
        if (resource !== "chat/completions")
          throw Error("Unexpected fixture transport");
        globalThis.resetFixtureCalls++;
        if (globalThis.auditBlockRequest) {
          globalThis.auditRequestStarted();
          return new Promise((_, reject) => {
            options.signal.throwIfAborted();
            options.signal.addEventListener(
              "abort",
              () => reject(options.signal.reason),
              { once: true },
            );
          });
        }
        const content = JSON.stringify({
          action: "answer",
          answer: "Assigned NVIDIA fixture response after reset.",
        });
        const body = `data: ${JSON.stringify({ choices: [{ delta: { content }, finish_reason: null }] })}\n\ndata: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: "stop" }] })}\n\ndata: [DONE]\n\n`;
        return consume(
          new Response(body, {
            headers: { "content-type": "text/event-stream" },
          }),
          () => {},
        );
      };
      BrowserWindow.getAllWindows()[0].setSize(1440, 960);
    }, process.cwd());
    await page.reload();
    await page.locator(".startup-screen").waitFor({ state: "hidden" });
    await page.getByRole("button", { name: "SETTINGS", exact: true }).click();
    await page
      .getByRole("heading", { name: "Settings", exact: true })
      .waitFor();
    assert.equal(
      await page
        .getByRole("button", { name: "AI Infrastructure", exact: true })
        .count(),
      0,
    );
    assert.equal(await page.locator(".infrastructure").count(), 0);
    assert.equal(
      await page.getByRole("button", { name: "Engines", exact: true }).count(),
      0,
    );
    assert.equal(
      await page.evaluate(() => window.orbistryDesktop.ai.enginePackageCatalog),
      undefined,
    );
    assert.equal(
      await page.evaluate(() => window.orbistryDesktop.ai.executeEngine),
      undefined,
    );
    await page.getByRole("button", { name: "General", exact: true }).click();
    await page.screenshot({
      path: "test-results/infrastructure-removal-settings.png",
    });
    await page.getByRole("button", { name: "AGENT", exact: true }).click();
    await page
      .getByRole("heading", { name: "Ask Orbistry.", exact: true })
      .waitFor();
    const policy = await page.evaluate(async () => {
      const api = window.orbistryDesktop.ai;
      const models = await api.models();
      let rejected;
      try {
        await api.chat({ userMessage: "Universe prompt" });
      } catch (error) {
        rejected = { code: error.code, message: error.message };
      }
      return {
        providers: models.providers.map((item) => item.id),
        rejected,
        history: await api.listConversations(),
      };
    });
    assert.deepEqual(policy.providers, ["nvidia"]);
    assert.match(
      policy.rejected?.message ?? JSON.stringify(policy),
      /Universe chat has been reset/,
    );
    assert.equal(policy.history.length, 0);
    await page.locator(".gateway-agent").first().click();
    await page
      .getByRole("dialog", { name: "Assigned agent details" })
      .waitFor();
    await page
      .getByRole("button", { name: "Ask through Gateway", exact: true })
      .click();
    await page
      .getByRole("textbox", { name: "Message agent", exact: true })
      .fill("Review this assigned Entity");
    await page
      .getByRole("button", { name: "Send message", exact: true })
      .click();
    await page
      .getByText("Assigned NVIDIA fixture response after reset.", {
        exact: true,
      })
      .waitFor();
    assert.equal(await app.evaluate(() => globalThis.resetFixtureCalls), 1);
    const state = await service.open({
      vaultPath: vault,
      assignmentId: assignment.id,
    });
    assert.equal(state.session.messages.length, 2);
    assert.equal(await fs.readFile(agents.file, "utf8"), definitions);
    assert.equal(errors.length, 0, errors.join("\n"));
    await page.screenshot({ path: "test-results/backend-reset-native.png" });
    await app.evaluate(() => {
      globalThis.auditBlockRequest = true;
      globalThis.auditReady = new Promise((resolve) => {
        globalThis.auditRequestStarted = resolve;
      });
    });
    const cancellationId = randomUUID();
    await page.evaluate(
      ({ vault, assignmentId, requestId }) => {
        window.auditPending = window.orbistryDesktop.ai.sendEntityAgent({
          vaultPath: vault,
          assignmentId,
          requestId,
          message: "Cancel this synthetic request",
        });
      },
      { vault, assignmentId: assignment.id, requestId: cancellationId },
    );
    await app.evaluate(() => globalThis.auditReady);
    assert.equal(
      await page.evaluate(
        (id) => window.orbistryDesktop.ai.cancel(id),
        cancellationId,
      ),
      true,
    );
    const cancelled = await page.evaluate(() => window.auditPending);
    assert.match(cancelled.session.error, /stopped/i);
    assert.equal(cancelled.session.messages.at(-1).role, "user");
    assert.equal(await app.evaluate(() => globalThis.resetFixtureCalls), 2);
    assert.equal(await fs.readFile(agents.file, "utf8"), definitions);
    const proof = {
      mode: "offline-production-entry",
      providers: policy.providers,
      universeGenerationRejected: true,
      assignedChatPassed: true,
      infrastructureRemoved: true,
      assignedCancellationPassed: true,
      definitionsPreserved: true,
      engineApisAbsent: true,

      engineSettingsAbsent: true,

      pageErrors: errors.length,
    };
    await fs.writeFile(
      "test-results/backend-reset-native-proof.json",
      JSON.stringify(proof, null, 2),
    );
    console.log(JSON.stringify(proof));
  } catch (error) {
    await page?.screenshot({
      path: "test-results/backend-reset-native-failure.png",
    });
    console.error(await page?.locator(".gateway-main").innerText());
    throw error;
  } finally {
    await app?.close();
    assert.ok(
      path.resolve(root).startsWith(path.resolve(os.tmpdir()) + path.sep),
    );
    await fs.rm(root, { recursive: true, force: true });
  }
}
main().catch((error) => {
  console.error(error.stack);
  process.exitCode = 1;
});
