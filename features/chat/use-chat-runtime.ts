"use client";

import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import type {
  AiBridge,
  ProviderConnection,
  AgentConfig,
  AgentConstructionConfig,
  AgentAppearanceOptions,
  ModelRuntimeErrorValue,
  ModelPullStatus,
  Conversation,
  ModelSettings,
  ModelCheckResult,
  RegistryState,
  ChatState,
} from "../../types/ai";
import { connectAi } from "./desktop-client";
import { initialRuntime, runtimeReducer } from "./runtime-state";
import { chatErrorMessage } from "./context-readiness";

type Options = {
  gateway?: boolean;
  vaultPath: string | null;
};
const errorState = (error: unknown): ChatState => {
  const code = (error as { code?: string })?.code;
  if (code === "MODEL_CANCELLED") return "CANCELLED";
  if (code === "MODEL_CONTEXT_TOO_LARGE") return "CONTEXT_TOO_LARGE";
  if (code === "CONTEXT_INSUFFICIENT") return "CONTEXT_INSUFFICIENT";
  if (code === "MODEL_RESTART_REQUIRED") return "RESTART_REQUIRED";
  if (code === "MODEL_OFFLINE" || code === "PROVIDER_OFFLINE")
    return "MODEL_OFFLINE";
  if (code === "MODEL_NOT_FOUND" || code === "MODEL_UNAVAILABLE")
    return "MODEL_MISSING";
  return "ERROR";
};

/** Owns desktop conversation/model state. Gateway mode pins the coordinator identity and isolates its local selection without migrating older chats. */
export function useChatRuntime({ vaultPath, gateway = false }: Options) {
  const storagePrefix = gateway ? "orbistry-gateway" : "orbterminal";
  const [runtime, dispatch] = useReducer(runtimeReducer, initialRuntime);
  const [creatingChat, setCreatingChat] = useState(false);
  const [pulls, setPulls] = useState<ModelPullStatus[]>([]);
  const [draft, setDraft] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [registry, setRegistry] = useState<RegistryState | null>(null);
  const [agent, setAgent] = useState<AgentConfig | null>(null);
  const [agents, setAgents] = useState<AgentConfig[]>([]);
  const [activeAgentId, setActiveAgentId] = useState("wonnyy-agent");
  const [switchingAgent, setSwitchingAgent] = useState(false);
  const switchingAgentRef = useRef(false);
  const agentRef = useRef("wonnyy-agent");
  const agentDrafts = useRef(new Map<string, string>());
  const [connected, setConnected] = useState(false);
  const [startup, setStartup] = useState({
    vaultPath,
    progress: 0,
    label: "Connecting desktop services",
    error: null as string | null,
  });
  const [working, setWorking] = useState(false);
  const bridge = useRef<AiBridge | null>(null);
  const session = useRef(0);
  const request = useRef<string | null>(null);
  const eventError = useRef<{
    requestId: string;
    error: ModelRuntimeErrorValue;
  } | null>(null);
  const selected = useRef<Conversation | null>(null);
  const chats = useRef<Conversation[]>([]);
  const mutation = useRef(false);
  const checksStopped = useRef(false);
  const checkedLoadedKeys = useRef(new Set<string>());
  const scanActive = useRef(false);
  const operationDone = useRef<Promise<void>>(Promise.resolve());
  selected.current = conversation;
  chats.current = conversations;

  const fail = useCallback(
    (error: unknown) =>
      dispatch({
        type: "error",
        message: chatErrorMessage(error),
        state: errorState(error),
      }),
    [],
  );
  const accept = useCallback((value: Conversation) => {
    setConversation(value);
    setConversations((current) => [
      value,
      ...current.filter((item) => item.id !== value.id),
    ]);
  }, []);

  useEffect(() => {
    const version = ++session.current;
    setStartup({
      vaultPath,
      progress: 0,
      label: "Connecting desktop services",
      error: null,
    });
    setConnected(false);
    setConversation(null);
    setCreatingChat(false);
    setConversations([]);
    setDraft("");
    setAgent(null);
    setAgents([]);
    agentDrafts.current.clear();
    dispatch({ type: "reset" });
    let unsubscribePull: (() => void) | undefined;
    let unsubscribe: (() => void) | undefined;
    void connectAi()
      .then(async (client) => {
        if (session.current !== version) return;
        bridge.current = client;
        setStartup({
          vaultPath,
          progress: 25,
          label: "Loading provider settings and chat history",
          error: null,
        });
        const updatePull = (value: ModelPullStatus) => {
          if (session.current !== version) return;
          setPulls((current) => [
            ...current.filter((p) => p.model !== value.model),
            value,
          ]);
          if (value.phase === "model-installed")
            void client
              .models()
              .then((models) => {
                if (session.current === version) {
                  setRegistry(models);
                  if (!request.current)
                    dispatch({ type: "reset", state: "READY" });
                }
              })
              .catch(fail);
        };
        unsubscribePull = client.onPull(updatePull);
        (await client.pullStatus()).forEach(updatePull);
        if (session.current !== version) return;
        unsubscribe = client.onEvent((event) => {
          if (
            session.current !== version ||
            event.requestId !== request.current
          )
            return;
          if (event.error)
            eventError.current = {
              requestId: event.requestId,
              error: event.error,
            };
          dispatch({ type: "event", event });
          if (event.conversation) accept(event.conversation);
        });
        const [models, list] = await Promise.all([
          client.models(),
          vaultPath ? client.listConversations() : Promise.resolve([]),
        ]);
        if (session.current !== version) return;
        setRegistry(models);
        setConversations(list);
        let savedId: string | null = null;
        try {
          savedId = localStorage.getItem(
            storagePrefix + "-active-chat:" + vaultPath,
          );
        } catch {}
        // Validate the active Vault before restoring profiles; no duplicate path state is needed.
        if (vaultPath && client.getVaultIdentity)
          await client.getVaultIdentity();
        if (session.current !== version) return;
        const profiles = client.listAgents ? await client.listAgents() : [];
        if (session.current !== version) return;
        setStartup({
          vaultPath,
          progress: 85,
          label: "Restoring agents and workspace",
          error: null,
        });
        let restoredAgent = list.find((c) => c.id === savedId)?.agentId;
        try {
          restoredAgent ??=
            localStorage.getItem(
              storagePrefix + "-active-agent:" + vaultPath,
            ) ?? undefined;
        } catch {}
        const profile = gateway
          ? await client.getAgent("orbistry-universe-gateway")
          : (profiles.find((p) => p.id === restoredAgent) ?? profiles[0]);
        if (!savedId && profile)
          try {
            savedId = localStorage.getItem(
              `${storagePrefix}-active-chat:${vaultPath}:${profile.id}`,
            );
          } catch {}
        setAgents(profiles);
        setAgent(profile ?? null);
        agentRef.current = profile?.id ?? "";
        setActiveAgentId(profile?.id ?? "");
        setConversation(
          list.find(
            (c) => profile && c.id === savedId && c.agentId === profile.id,
          ) ??
            (gateway ? list.find((c) => c.agentId === profile?.id) : null) ??
            null,
        );
        chats.current = list;
        setConnected(true);
        setStartup({
          vaultPath,
          progress: 100,
          label: "Workspace ready",
          error: null,
        });
        dispatch({ type: "reset", state: "READY" });
      })
      .catch((error) => {
        if (session.current === version) {
          setStartup({
            vaultPath,
            progress: 0,
            label: "Startup needs attention",
            error:
              error instanceof Error
                ? error.message
                : "Could not initialize chat services.",
          });
          fail(error);
        }
      });
    return () => {
      session.current++;
      checksStopped.current = true;
      void bridge.current?.stopModelChecks().catch(() => {});
      unsubscribe?.();
      unsubscribePull?.();
      if (request.current)
        void bridge.current?.cancel(request.current).catch(() => {});
      request.current = null;
    };
  }, [vaultPath, accept, fail]);

  useEffect(() => {
    if (!connected || !bridge.current) return;
    try {
      localStorage.setItem(
        storagePrefix + "-active-agent:" + vaultPath,
        activeAgentId,
      );
      if (conversation) {
        localStorage.setItem(
          storagePrefix + "-active-chat:" + vaultPath,
          conversation.id,
        );
        localStorage.setItem(
          `${storagePrefix}-active-chat:${vaultPath}:${activeAgentId}`,
          conversation.id,
        );
      } else {
        localStorage.removeItem(storagePrefix + "-active-chat:" + vaultPath);
        localStorage.removeItem(
          `${storagePrefix}-active-chat:${vaultPath}:${activeAgentId}`,
        );
      }
    } catch {}
  }, [connected, conversation?.id, vaultPath, activeAgentId]);

  const interruptChecks = useCallback(async () => {
    if (!scanActive.current) return;
    checksStopped.current = true;
    checkedLoadedKeys.current.add("gemini");
    checkedLoadedKeys.current.add("nvidia");
    await bridge.current?.stopModelChecks().catch(() => {});
    await operationDone.current;
  }, []);
  // The experiment panel shares backend admission with normal model checks,
  // but has its own request state. Prioritize an explicit user operation and
  // await the existing check/mutation cleanup instead of racing MODEL_BUSY.
  const prepareBasicChat = useCallback(async () => {
    checkedLoadedKeys.current.add("gemini");
    checkedLoadedKeys.current.add("nvidia");
    await interruptChecks();
    await operationDone.current;
  }, [interruptChecks]);
  const operate = useCallback(
    async (
      operation: (client: AiBridge, current: () => boolean) => Promise<void>,
      reportError = true,
    ) => {
      await interruptChecks();
      if (!bridge.current || mutation.current || request.current) return;
      const version = session.current;
      mutation.current = true;
      let release!: () => void;
      operationDone.current = new Promise<void>((resolve) => {
        release = resolve;
      });
      setWorking(true);
      try {
        await operation(bridge.current, () => version === session.current);
        return true;
      } catch (error) {
        if (!reportError) throw error;
        if (version === session.current) fail(error);
        return false;
      } finally {
        mutation.current = false;
        setWorking(false);
        release();
      }
    },
    [fail, interruptChecks],
  );

  const requestError = useCallback(
    (id: string) =>
      eventError.current?.requestId === id ? eventError.current.error : null,
    [],
  );
  const run = useCallback(
    async (text: string, retryOf?: string) => {
      await interruptChecks();
      if (
        request.current ||
        mutation.current ||
        pulls.some((p) => p.phase === "model-pulling") ||
        !text.trim()
      )
        return;
      if (!bridge.current || !conversation) {
        fail(new Error("Create a chat before sending a message."));
        return;
      }
      const client = bridge.current;
      const requestId = crypto.randomUUID();
      const version = session.current;
      request.current = requestId;
      eventError.current = null;
      dispatch({ type: "start", requestId });
      setDraft("");
      try {
        const result = await client.chat({
          conversationId: conversation.id,
          requestId,
          userMessage: text,
          ...(retryOf ? { retryOf } : {}),
        });
        if (version === session.current) {
          accept(result.conversation);
        }
      } catch (error) {
        if (version === session.current) {
          const terminalError = requestError(requestId);
          if (terminalError)
            error = Object.assign(
              new Error(terminalError.message),
              terminalError,
            );
          fail(error);
          setDraft((current) => current || text);
          try {
            const list = await client.listConversations();
            if (version === session.current) {
              setConversations(list);
              const restored =
                list.find((item) => item.id === conversation.id) ?? null;
              setConversation(restored);
            }
          } catch (loadError) {
            if (version === session.current) fail(loadError);
          }
        }
      } finally {
        if (request.current === requestId) request.current = null;
        if (version === session.current) dispatch({ type: "finish" });
      }
    },
    [conversation, requestError, accept, fail, interruptChecks, pulls],
  );

  const stop = useCallback(() => {
    if (!request.current) return;
    const version = session.current;
    dispatch({ type: "stop" });
    void bridge.current?.cancel(request.current).catch((error) => {
      if (version === session.current) fail(error);
    });
  }, [fail]);

  const latest = conversation?.attempts.at(-1);
  const retryMessage =
    latest && ["failed", "cancelled", "interrupted"].includes(latest.status)
      ? conversation?.messages.find((item) => item.id === latest.userMessageId)
      : undefined;
  const retryOnSubmit =
    !!retryMessage &&
    (!draft.trim() || draft.trim() === retryMessage.content.trim());
  const retry = () => {
    if (
      !latest ||
      !["failed", "cancelled", "interrupted"].includes(latest.status)
    )
      return;
    const message = conversation?.messages.find(
      (item) => item.id === latest.userMessageId,
    );
    if (message) void run(message.content, latest.requestId);
  };
  const newChat = () => {
    setCreatingChat(true);
  };
  const createChat = (creationId: string) =>
    operate(async (client, current) => {
      const value = await client.createConversation({
        agentId: gateway ? "orbistry-universe-gateway" : agentRef.current,
        creationId,
      });
      if (!current()) return;
      accept(value);
      setCreatingChat(false);
      setDraft("");
      dispatch({ type: "reset", state: "READY" });
    });
  const selectAgent = (id: string, chatId?: string) => {
    if (
      switchingAgentRef.current ||
      request.current ||
      mutation.current ||
      (gateway
        ? id !== "orbistry-universe-gateway"
        : !agents.some((profile) => profile.id === id))
    )
      return Promise.resolve(false);
    switchingAgentRef.current = true;
    setSwitchingAgent(true);
    return operate(async (client, current) => {
      const profile = await client.getAgent(id);
      if (!current()) return;
      if (agentRef.current !== id)
        agentDrafts.current.set(agentRef.current, draft);
      let savedId = chatId;
      if (!savedId)
        try {
          savedId =
            localStorage.getItem(
              `${storagePrefix}-active-chat:${vaultPath}:${id}`,
            ) ?? undefined;
        } catch {}
      const next =
        conversations.find((c) => c.id === savedId && c.agentId === id) ??
        conversations.find((c) => c.agentId === id) ??
        null;
      setAgent(profile);
      setAgents((profiles) => profiles.map((p) => (p.id === id ? profile : p)));
      agentRef.current = id;
      setActiveAgentId(id);
      setConversation(next);
      setCreatingChat(false);
      setDraft(agentDrafts.current.get(id) ?? "");
      dispatch({ type: "reset", state: "READY" });
    }).finally(() => {
      switchingAgentRef.current = false;
      setSwitchingAgent(false);
    });
  };
  const selectChat = (id: string) => {
    if (request.current || mutation.current) return;
    const value = conversations.find((item) => item.id === id);
    if (value) {
      if (value.agentId !== agentRef.current) {
        void selectAgent(value.agentId ?? "wonnyy-agent", id);
        return;
      }
      setConversation(value);
      dispatch({ type: "reset", state: "READY" });
    }
  };
  const resume = () =>
    void operate(async (client, current) => {
      if (!conversation) return;
      const value = await client.resumeConversation(conversation.id);
      if (!current()) return;
      accept(value);
    });
  const rename = (title: string, id = conversation?.id) =>
    operate(async (client, current) => {
      if (id) {
        const value = await client.renameConversation({
          conversationId: id,
          title,
        });
        if (current()) {
          setConversations((list) =>
            list.map((c) => (c.id === id ? value : c)),
          );
          if (selected.current?.id === id) accept(value);
        }
      }
    });
  const remove = (all: boolean, id = conversation?.id) =>
    operate(async (client, current) => {
      if (all) {
        for (const item of conversations.filter(
          (c) => c.agentId === agentRef.current,
        ))
          await client.deleteConversation(item.id);
      } else if (id) await client.deleteConversation(id);
      if (!current()) return;
      const list = await client.listConversations();
      if (!current()) return;
      setConversations(list);
      if (all || selected.current?.id === id) setConversation(null);
      dispatch({ type: "reset", state: "READY" });
    });
  const deleteMessage = (messageId: string) => {
    const id = conversation?.id;
    if (!id) return;
    const message = conversation.messages.find((item) => item.id === messageId);
    void operate(async (client, current) => {
      if (!client.deleteMessage)
        throw new Error("Restart Orbistry to enable message deletion.");
      const value = await client.deleteMessage({
        conversationId: id,
        messageId,
      });
      if (!current()) return;
      accept(value);
      if (message?.role === "user")
        setDraft((currentDraft) =>
          currentDraft.trim() === message.content.trim() ? "" : currentDraft,
        );
      dispatch({ type: "reset", state: "READY" });
    });
  };
  const refreshModels = () =>
    void operate(async (client, current) => {
      const value = await client.models();
      if (current()) {
        setRegistry(value);
        if (!value.error) dispatch({ type: "reset", state: "READY" });
      }
    });
  const saveSettings = (settings: Partial<ModelSettings>) =>
    void operate(async (client, current) => {
      await client.settings(settings);
      if (!current()) return;
      const value = await client.models();
      if (current()) {
        setRegistry(value);
        dispatch({ type: "reset", state: "READY" });
      }
    });
  const [modelChecks, setModelChecks] = useState<
    Record<string, ModelCheckResult>
  >({});
  const [modelScan, setModelScan] = useState<{
    providerId: "gemini" | "nvidia" | "openrouter";
    running: boolean;
    completed: number;
    total: number;
    model: string | null;
    note: string;
  } | null>(null);
  const clearChecks = (providerId: "gemini" | "nvidia" | "openrouter") =>
    setModelChecks((checks) =>
      Object.fromEntries(
        Object.entries(checks).filter(
          ([, result]) => result.providerId !== providerId,
        ),
      ),
    );
  const scanModels = async (
    client: AiBridge,
    current: () => boolean,
    providerId: "gemini" | "nvidia" | "openrouter",
    models: string[],
    clear = true,
  ) => {
    checksStopped.current = false;
    scanActive.current = true;
    if (clear) clearChecks(providerId);
    let completed = 0;
    let note =
      "Checks complete. Stars indicate a successful sample, not guaranteed availability.";
    setModelScan({
      providerId,
      running: true,
      completed,
      total: models.length,
      model: null,
      note: "",
    });
    try {
      for (const model of models) {
        if (!current() || checksStopped.current) break;
        setModelScan({
          providerId,
          running: true,
          completed,
          total: models.length,
          model,
          note: "",
        });
        const result = await client.checkRemoteModel({ providerId, model });
        if (!current() || checksStopped.current) break;
        completed++;
        setModelChecks((checks) => ({
          ...checks,
          [providerId + "/" + model]: result,
        }));
        if (
          ["RATE_LIMITED", "AUTH_INVALID", "AUTH_REQUIRED"].includes(
            result.code ?? "",
          )
        ) {
          note = "Checks paused: " + result.message;
          break;
        }
        if (completed < models.length)
          await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    } catch (error) {
      note = "Checks interrupted. Remaining models are untested.";
      throw error;
    } finally {
      scanActive.current = false;
      if (checksStopped.current)
        note = "Checks stopped. Remaining models are untested.";
      setModelScan({
        providerId,
        running: false,
        completed,
        total: models.length,
        model: null,
        note,
      });
    }
  };
  const stopModelChecks = () => {
    checksStopped.current = true;
    registry?.providers.forEach((provider) =>
      checkedLoadedKeys.current.add(provider.id),
    );
    void bridge.current?.stopModelChecks().catch(fail);
  };
  const recheckModels = (providerId: "gemini" | "nvidia" | "openrouter") =>
    operate(async (client, current) => {
      checkedLoadedKeys.current.add(providerId);
      const value = await client.models();
      if (!current()) return;
      setRegistry(value);
      await scanModels(
        client,
        current,
        providerId,
        value.models
          .filter((m) => m.providerId === providerId)
          .map((m) => m.modelId),
      );
    });
  const checkModel = (
    providerId: "gemini" | "nvidia" | "openrouter",
    model: string,
  ) =>
    operate((client, current) =>
      scanModels(client, current, providerId, [model], false),
    );
  const saveCredential = (
    apiKey: string,
    providerId: "gemini" | "nvidia" | "openrouter" = "gemini",
    onSaved?: () => void,
  ) =>
    operate(async (client, current) => {
      await client.saveCredential({ providerId, apiKey });
      checkedLoadedKeys.current.add(providerId);
      if (!current()) return;
      onSaved?.();
      clearChecks(providerId);
      // Saving is a local, committed action. Model discovery is a separate
      // network operation and must not make a saved credential look unsaved.
      setRegistry(
        (previous) =>
          previous && {
            ...previous,
            online:
              previous.settings.providerId === providerId
                ? false
                : previous.online,
            providers: previous.providers.map((provider) =>
              provider.id === providerId
                ? {
                    ...provider,
                    configured: true,
                    secureStorageAvailable: true,
                    online: false,
                    error: null,
                  }
                : provider,
            ),
            models: previous.models.filter(
              (model) => model.providerId !== providerId,
            ),
          },
      );
      let value: RegistryState;
      try {
        value = await client.models();
      } catch (error) {
        if (current()) fail(error);
        return;
      }
      if (!current()) return;
      setRegistry(value);
      dispatch({ type: "reset", state: "READY" });
    });
  const removeCredential = (
    providerId: "gemini" | "nvidia" | "openrouter" = "gemini",
  ) =>
    operate(async (client, current) => {
      await client.removeCredential({ providerId });
      checkedLoadedKeys.current.delete(providerId);
      if (!current()) return;
      clearChecks(providerId);
      setModelScan(null);
      const value = await client.models();
      if (current()) {
        setRegistry(value);
        dispatch({ type: "reset", state: "READY" });
      }
    });
  // Inference checks are explicit actions: startup and key saving must not
  // consume provider quota just to determine whether a catalog is reachable.
  const connectCredential = async (
    input: Parameters<AiBridge["connectCredential"]>[0],
  ) => {
    let result: ProviderConnection | null = null;
    await operate(async (client, current) => {
      const connection = await client.connectCredential(input);
      result = connection;
      if (!connection.saved || !connection.providerId || !current()) return;
      clearChecks(connection.providerId);
      checkedLoadedKeys.current.add(connection.providerId);
      try {
        const value = await client.models();
        if (current()) setRegistry(value);
      } catch {
        // The key is already committed. A later catalog failure must not make
        // the connection look unsaved or leave the secret in the input.
        result = {
          ...connection,
          message: `${connection.message} Refresh models to retry catalog discovery.`,
        };
      }
    }, false);
    return result as ProviderConnection | null;
  };

  const effectiveSettings = registry
    ? {
        ...registry.settings,
        ...(agent?.runtimeModel?.providerId && agent.runtimeModel.modelId
          ? {
              providerId: agent.runtimeModel.providerId,
              modelId: agent.runtimeModel.modelId,
            }
          : {}),
      }
    : null;
  const effectiveOnline =
    registry?.providers.find(
      (provider) => provider.id === effectiveSettings?.providerId,
    )?.online ?? registry?.online;
  const selectedModelAvailable = registry?.models.some(
    (model) =>
      model.providerId === effectiveSettings?.providerId &&
      model.modelId === effectiveSettings?.modelId,
  );
  const status =
    runtime.state === "READY" && !effectiveOnline
      ? "MODEL_OFFLINE"
      : runtime.state === "READY" && !selectedModelAvailable
        ? "MODEL_MISSING"
        : runtime.state;

  return {
    /** Archives a definition through trusted IPC while retaining its historical files and refreshing visible agent state. */
    deleteAgent: (id: string) =>
      operate(async (client, current) => {
        if (!client.deleteAgent)
          throw new Error("Restart Orbistry to enable agent deletion.");
        await client.deleteAgent({ id });
        if (!current()) return;
        const profiles = await client.listAgents!();
        if (!current()) return;
        setAgents(profiles);
        if (agentRef.current === id) {
          setAgent(null);
          setActiveAgentId("");
          agentRef.current = "";
          setConversation(null);
          setDraft("");
          setCreatingChat(false);
          dispatch({ type: "reset", state: "READY" });
        }
      }, false),
    createAgent: (name: string, creationId: string) =>
      operate(async (client, current) => {
        if (!client.createAgent)
          throw new Error("Restart Orbistry to add agents.");
        const profile = await client.createAgent({ name, creationId });
        if (!current()) return;
        agentDrafts.current.set(agentRef.current, draft);
        setAgents((profiles) => [
          ...profiles.filter((item) => item.id !== profile.id),
          profile,
        ]);
        setAgent(profile);
        agentRef.current = profile.id;
        setActiveAgentId(profile.id);
        setConversation(null);
        setCreatingChat(false);
        setDraft("");
        dispatch({ type: "reset", state: "READY" });
      }, false),
    effectiveSettings,
    saveConstruction: async (
      action: "draft" | "apply",
      config: AgentConstructionConfig,
      expectedRevision: number,
      avatarDataUrl?: string | null,
      presentation?: {
        appearance: AgentAppearanceOptions;
        bannerDataUrl?: string | null;
        wallpaperDataUrl?: string | null;
      },
    ) => {
      if (!bridge.current?.saveAgentConstruction)
        throw new Error("Restart Orbistry to load Agent Construction.");
      const owner = agentRef.current;
      const version = session.current;
      await interruptChecks();
      if (agentRef.current !== owner)
        throw new Error(
          "Agent changed before saving. Reopen its construction settings.",
        );
      const value = await bridge.current.saveAgentConstruction({
        id: owner,
        action,
        config,
        expectedRevision,
        ...(avatarDataUrl !== undefined ? { avatarDataUrl } : {}),
        ...presentation,
      });
      if (agentRef.current === owner) setAgent(value);
      setAgents((profiles) =>
        profiles.map((profile) => (profile.id === value.id ? value : profile)),
      );
      return value;
    },
    startup,
    proposeKnowledge: async (runId: string, extraction: unknown) => {
      if (!bridge.current?.proposeKnowledge)
        throw new Error("Restart Orbistry to load knowledge proposal support.");
      return bridge.current.proposeKnowledge({ runId, extraction });
    },
    retrieveKnowledge: async (query: {
      entity: string;
      topic: string;
      period: string;
      maxTokens: number;
    }) => {
      if (!bridge.current?.retrieveKnowledge || !selected.current)
        throw new Error(
          "Select a bound Orbistry chat and restart Orbistry if it was updated.",
        );
      return bridge.current.retrieveKnowledge({
        conversationId: selected.current.id,
        query,
      });
    },
    pulls,
    downloadModel: async (model: string) => {
      try {
        await interruptChecks();
        if (bridge.current) await bridge.current.pullModel(model);
      } catch (error) {
        fail(error);
      }
    },
    cancelPull: (model: string) =>
      void bridge.current?.cancelPull(model).catch(fail),
    runtime: { ...runtime, state: status as ChatState },
    draft,
    setDraft,
    conversation,
    conversations,
    registry,
    agent,
    agents,
    activeAgentId,
    selectAgent,
    chooseAgentAvatar: async () => {
      if (!bridge.current)
        throw new Error("Desktop connection is unavailable.");
      return bridge.current.chooseAgentAvatar();
    },
    /** Updates the selected reusable profile's icon through the existing image picker and validated avatar store, preserving its latest instructions. */
    changeAgentAvatar: (id: string) =>
      operate(async (client, current) => {
        const image = await client.chooseAgentAvatar();
        if (!image || !current()) return;
        const latest = await client.getAgent!(id);
        const profile = await client.saveAgent({
          id,
          customInstructions: latest.customInstructions,
          avatarDataUrl: image,
        });
        if (!current()) return;
        setAgents((profiles) =>
          profiles.map((item) => (item.id === id ? profile : item)),
        );
        if (agentRef.current === id) setAgent(profile);
      }, false),
    chooseAgentBackdrop: async (kind: "banner" | "wallpaper") => {
      if (!bridge.current?.chooseAgentBackdrop)
        throw new Error(
          "Restart Orbistry to load banner and wallpaper settings.",
        );
      return bridge.current.chooseAgentBackdrop(kind);
    },
    saveAgent: async (
      customInstructions: string,
      avatarDataUrl?: string | null,
    ) => {
      if (!bridge.current)
        throw new Error("Desktop connection is unavailable.");
      const value = await bridge.current.saveAgent({
        id: agentRef.current,
        customInstructions,
        ...(avatarDataUrl !== undefined ? { avatarDataUrl } : {}),
      });
      if (agentRef.current === value.id) setAgent(value);
      setAgents((profiles) =>
        profiles.map((p) => (p.id === value.id ? value : p)),
      );
      return value;
    },
    busy:
      !connected ||
      switchingAgent ||
      Boolean(runtime.requestId) ||
      (working && !modelScan?.running),
    creatingChat,
    createChat,
    cancelCreation: () => setCreatingChat(false),
    canSend:
      !!agent &&
      !!conversation &&
      !!selectedModelAvailable &&
      !!effectiveOnline,
    submit: () => (retryOnSubmit ? retry() : void run(draft)),
    retryOnSubmit,
    retry,
    stop,
    newChat,
    selectChat,
    refreshConversations: () =>
      operate(async (client, current) => {
        const list = await client.listConversations();
        if (current()) setConversations(list);
      }),
    resume,
    rename,
    remove,
    deleteMessage,
    refreshModels,
    saveSettings,
    saveCredential,
    connectCredential,
    modelChecks,
    modelScan,
    checkModel,
    recheckModels,
    stopModelChecks,
    prepareBasicChat,
    removeCredential,
  };
}

export type ChatController = ReturnType<typeof useChatRuntime>;
