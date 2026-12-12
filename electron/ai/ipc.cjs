const {
  ModelRuntimeError,
  serializeModelError,
} = require("./model-errors.cjs");
const {
  z,
  parse,
  parseCredential,
  credentialProvider,
} = require("./schemas.cjs");
const { checkRemoteModel } = require("./model-check.cjs");
const { ModelPullService } = require("./model-pull.cjs");
const path = require("node:path");
const {
  ProviderUsageService,
  observeProviderUsage,
} = require("./provider-usage.cjs");
const { ModelAccess } = require("./model-access.cjs");
const API_VERSION = 24;
const { createRequestLogger } = require("./request-logger.cjs");

/** Registers version-gated provider, construction and assignment operations through the trusted main-frame bridge. Mutations retain ChatService admission control. */
function registerAiIpc({
  ipcMain,
  getVault,
  service,
  registry,
  provider,
  credentials,
  agents,
  chooseAvatar,
  chooseBackdrop,
  researchKnowledge,
  requestLoggerFactory = createRequestLogger,
}) {
  const compatible = new Set();
  const entityAgents =
    new (require("./agents/entity-agents.cjs").EntityAgentService)({
      agents,
      registry,
      getVault,
    });
  const nvidiaOnly =
    registry?.providers?.entries?.().every(([id]) => id === "nvidia") === true;
  const checks = new Map();
  const clients = new Map();
  const usage = new ProviderUsageService({ credentials, registry, agents });
  const modelAccess = new ModelAccess(credentials);
  const usageChanged = () => {
    for (const sender of clients.values())
      if (!sender.isDestroyed?.()) sender.send?.("ai:usageChanged");
  };
  for (const id of ["ollama", "gemini", "nvidia", "openrouter"]) {
    let adapter;
    try {
      adapter =
        registry?.providerFor?.(id) ?? (id === "ollama" ? provider : null);
    } catch {
      continue;
    }
    observeProviderUsage(adapter, id, credentials, usage, usageChanged);
  }
  const pulls = new ModelPullService(provider, (status) => {
    for (const sender of clients.values())
      if (!sender.isDestroyed()) sender.send("ai:pull", status);
  });
  ipcMain.handle("ai:handshake", (event, version) => {
    if (version === API_VERSION) {
      compatible.add(event.sender.id);
      if (!clients.has(event.sender.id)) {
        clients.set(event.sender.id, event.sender);
        event.sender.once?.("destroyed", () => {
          clients.delete(event.sender.id);
          compatible.delete(event.sender.id);
          pulls.cancelOwner(event.sender.id);
          void service.cancel?.(event.sender.id);
        });
      }
    } else {
      compatible.delete(event.sender.id);
      clients.delete(event.sender.id);
    }
    return { apiVersion: API_VERSION };
  });
  const handle = (name, operation) =>
    ipcMain.handle(`ai:${name}`, async (event, input) => {
      const requestLogger =
        name === "chat"
          ? requestLoggerFactory({
              requestId: input?.requestId,
              mode: "agent",
            })
          : null;
      requestLogger?.step("REQUEST_RECEIVED", {
        messageCharacters:
          typeof input?.userMessage === "string"
            ? input.userMessage.length
            : null,
      });
      try {
        if (!compatible.has(event.sender.id))
          throw new ModelRuntimeError(
            "MODEL_RESTART_REQUIRED",
            "Restart Orbistry to load the matching desktop backend.",
          );
        if (
          nvidiaOnly &&
          [
            "saveCredential",
            "removeCredential",
            "settings",
            "checkRemoteModel",
          ].includes(name) &&
          input?.providerId !== "nvidia" &&
          (name !== "settings" || input?.providerId !== undefined)
        )
          throw new ModelRuntimeError(
            "PROVIDER_UNAVAILABLE",
            "Only NVIDIA is enabled after the provider reset.",
          );
        if (
          nvidiaOnly &&
          name === "connectCredential" &&
          !input?.apiKey?.startsWith("nvapi-")
        )
          throw new ModelRuntimeError(
            "PROVIDER_UNAVAILABLE",
            "Use an NVIDIA API key.",
          );
        if (nvidiaOnly && name === "pullModel")
          throw new ModelRuntimeError(
            "PROVIDER_UNAVAILABLE",
            "Local model downloads were removed from the active provider configuration.",
          );
        const value = await operation(event, input, requestLogger);
        requestLogger?.step("RESULT_RETURNED");
        requestLogger?.finish();
        return { ok: true, value };
      } catch (error) {
        requestLogger?.fail(error);
        requestLogger?.finish(
          error?.code === "MODEL_CANCELLED" ? "cancelled" : "error",
          error,
        );
        if (!(error instanceof ModelRuntimeError))
          console.error(
            "Orbistry runtime operation failed.",
            error?.name ?? "Error",
          );
        return { ok: false, error: serializeModelError(error) };
      }
    });
  handle("pullStatus", () => pulls.list());
  handle("connectCredential", (_, input) =>
    service.exclusive(async () => {
      const result = await modelAccess.connect(input);
      if (result.saved) {
        usage.invalidate(result.providerId);
        usageChanged();
      }
      return result;
    }),
  );
  handle("pullModel", (event, model) => {
    service.assertIdle();
    return pulls.start(model, event.sender.id);
  });
  handle("cancelPull", (event, model) => {
    if (typeof model !== "string")
      throw new ModelRuntimeError(
        "MODEL_INVALID_REQUEST",
        "Invalid model name.",
      );
    return pulls.cancel(model, event.sender.id);
  });
  handle("getStatus", () => provider.getStatus());
  handle("openRouterUsage", (_, input) => {
    const options = parse(
      z.object({ refresh: z.boolean().optional() }).strict(),
      input ?? {},
    );
    return usage.legacyGet(options);
  });
  handle("providerUsage", (_, input) => {
    const options = parse(
      z
        .object({
          refresh: z.boolean().optional(),
          agentId: z.string().min(1).max(120).optional(),
        })
        .strict(),
      input ?? {},
    );
    return usage.get(options);
  });
  handle("listModels", () => provider.listModels());
  handle("testModel", (_, model) =>
    service.exclusive(() => provider.testModel(model)),
  );
  handle("models", () => registry.state());
  handle("getAgent", (_, id) => agents.get(id));
  handle("deleteAgent", (_, input) =>
    service.exclusive(() => agents.archive(input)),
  );
  handle("listEntityAgents", (_, input) => entityAgents.list(input));
  handle("assignEntityAgent", (_, input) =>
    service.exclusive(() => entityAgents.assign(input)),
  );
  handle("removeEntityAgent", (_, input) =>
    service.exclusive(() => entityAgents.remove(input)),
  );
  handle("openEntityAgent", (_, input) => entityAgents.open(input));
  handle("clearEntityAgentChat", (_, input) =>
    service.exclusive(() => entityAgents.clearChat(input)),
  );
  handle("retrieveEntityAgentKnowledge", (_, input) =>
    entityAgents.retrieve(input),
  );
  handle("sendEntityAgent", (event, input) =>
    service.runAssignedRequest(event.sender.id, input?.requestId, (signal) =>
      entityAgents.send(input, signal),
    ),
  );
  const inactive = () =>
    require("./agents/assigned-chat.cjs").inactiveIntegration();
  handle("listAgents", () => agents.list());
  handle("createAgent", (_, input) =>
    service.exclusive(() => agents.create(input)),
  );
  handle("getVaultIdentity", async () => ({
    vaultPath: (await service.store(getVault())).root,
  }));
  handle("saveAgentConstruction", (_, input) =>
    service.saveConstruction(getVault(), input),
  );
  if (researchKnowledge) {
    handle("proposeKnowledge", inactive);
    handle("retrieveKnowledge", inactive);
  }
  handle("saveAgent", (_, input) => agents.save(input));
  handle("chooseAgentAvatar", () => chooseAvatar());
  handle("chooseAgentBackdrop", (_, kind) =>
    chooseBackdrop(parse(z.enum(["banner", "wallpaper"]), kind)),
  );
  handle("checkRemoteModel", (event, input) => {
    const { providerId, model } = parse(
      z
        .object({
          providerId: z.enum(["gemini", "nvidia", "openrouter"]),
          model: z
            .string()
            .min(1)
            .max(200)
            .regex(/^~?[A-Za-z0-9][A-Za-z0-9._:/-]*$/),
        })
        .strict(),
      input,
    );
    return service.exclusive(async () => {
      const controller = new AbortController();
      const abort = () =>
        controller.abort(
          new ModelRuntimeError("MODEL_CANCELLED", "Model check stopped."),
        );
      checks.set(event.sender.id, abort);
      event.sender.once?.("destroyed", abort);
      try {
        const result = await checkRemoteModel(
          registry.providerFor(providerId),
          providerId,
          model,
          controller.signal,
        );
        modelAccess.recordCheck(result);
        return result;
      } finally {
        checks.delete(event.sender.id);
        event.sender.removeListener?.("destroyed", abort);
      }
    });
  });
  handle("stopModelChecks", (event) => {
    checks.get(event.sender.id)?.();
  });
  handle("checkNvidiaModel", (_, model) =>
    service.exclusive(() => registry.providerFor("nvidia").probe(model)),
  );
  handle("saveCredential", (_, input) =>
    service.exclusive(async () => {
      const parsed = parseCredential(input);
      const value = await credentials.save(parsed);
      modelAccess.clearChecks(input.providerId);
      usage.invalidate(input.providerId);
      usageChanged();
      return value;
    }),
  );
  handle("removeCredential", (_, input) =>
    service.exclusive(async () => {
      const parsed = parse(credentialProvider, input);
      const value = await credentials.remove(parsed);
      modelAccess.clearChecks(input.providerId);
      usage.invalidate(input.providerId);
      usageChanged();
      return value;
    }),
  );
  handle("settings", (_, input) =>
    service.exclusive(async () => {
      const value = await registry.save(input);
      usage.selectionChanged();
      usageChanged();
      return value;
    }),
  );
  handle("listConversations", () => service.list(getVault()));
  handle("createConversation", (_, input) => service.create(getVault(), input));
  handle("renameConversation", (_, input) => service.rename(getVault(), input));
  handle("deleteConversation", (_, id) => service.remove(getVault(), id));
  handle("deleteMessage", (_, input) =>
    service.deleteMessage(getVault(), input),
  );
  handle("clearConversations", () => service.clear(getVault()));
  handle("resumeConversation", (_, id) => service.resume(getVault(), id));
  handle("gatewayActivity", (_, id) => service.gatewayActivity(getVault(), id));
  handle("cancel", (event, id) => service.cancel(event.sender.id, id));
  handle("chat", (event, input, requestLogger) =>
    pulls.list().some((p) => p.phase === "model-pulling")
      ? Promise.reject(
          new ModelRuntimeError(
            "MODEL_BUSY",
            "A model is downloading. Finish or cancel the download first.",
          ),
        )
      : service.run(
          getVault(),
          event.sender.id,
          input,
          (value) => {
            if (event.sender.isDestroyed()) return false;
            event.sender.send("ai:event", value);
            return true;
          },
          requestLogger,
        ),
  );
  return entityAgents;
}

module.exports = { API_VERSION, registerAiIpc };
