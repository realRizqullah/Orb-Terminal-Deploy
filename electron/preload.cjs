const { contextBridge, ipcRenderer } = require("electron");

async function invokeModel(channel, input) {
  const result = await ipcRenderer.invoke(channel, input);
  if (result?.ok) return result.value;
  const error = new Error(result?.error?.message || "Model operation failed.");
  error.name = "ModelRuntimeError";
  error.code = result?.error?.code || "MODEL_INTERNAL_ERROR";
  error.details = result?.error?.details || {};
  throw error;
}

// Future desktop capabilities must be exposed here deliberately, not by giving
// renderer components unrestricted Node.js or filesystem access.
contextBridge.exposeInMainWorld("orbistryDesktop", {
  apiVersion: 24,
  platform: process.platform,
  vault: {
    getSnapshot: () => ipcRenderer.invoke("vault:getSnapshot"),
    rescan: () => ipcRenderer.invoke("vault:rescan"),
    selectFolder: () => ipcRenderer.invoke("vault:selectFolder"),
    read: (relativePath) => ipcRenderer.invoke("vault:read", relativePath),
    saveMarkdown: async (input) => {
      const result = await ipcRenderer.invoke("vault:saveMarkdown", input);
      if (!result?.ok)
        throw new Error(result?.error || "Could not save Markdown.");
      return result.value;
    },
    readPdf: (relativePath) =>
      ipcRenderer.invoke("vault:readPdf", relativePath),
    search: (query) => ipcRenderer.invoke("vault:search", query),
  },
  worldview: {
    /** Invokes guarded WorldView metadata or read-only preview operations and surfaces storage/validation failures. */
    request: async (operation, input) => {
      if (
        ![
          "load",
          "knowledge-note",
          "connector-create",
          "connector-update",
          "connector-delete",
          "save",
          "delete-preview",
          "delete",
          "list",
          "assign",
          "unassign",
          "reveal",
          "knowledge-load",
          "identity-status",
          "identity-generate",
          "identity-chunks",
          "identity-capabilities",
          "identity-copy",
          "knowledge-draft",
          "knowledge-validate",
          "knowledge-apply",
          "knowledge-preview",
          "knowledge-reveal",
        ].includes(operation)
      )
        throw new Error("Unsupported WorldView operation.");
      const result = await ipcRenderer.invoke(`worldview:${operation}`, input);
      if (!result?.ok)
        throw new Error(result?.error || "WorldView operation failed.");
      return result.value;
    },
  },
  ai: {
    deleteAgent: (input) => invokeModel("ai:deleteAgent", input),
    clearEntityAgentChat: (input) =>
      invokeModel("ai:clearEntityAgentChat", input),
    listEntityAgents: (input) => invokeModel("ai:listEntityAgents", input),
    assignEntityAgent: (input) => invokeModel("ai:assignEntityAgent", input),
    removeEntityAgent: (input) => invokeModel("ai:removeEntityAgent", input),
    openEntityAgent: (input) => invokeModel("ai:openEntityAgent", input),
    retrieveEntityAgentKnowledge: (input) =>
      invokeModel("ai:retrieveEntityAgentKnowledge", input),
    sendEntityAgent: (input) => invokeModel("ai:sendEntityAgent", input),
    connectCredential: (input) => invokeModel("ai:connectCredential", input),
    providerUsage: (input) => invokeModel("ai:providerUsage", input),
    openRouterUsage: (input) => invokeModel("ai:openRouterUsage", input),
    onUsageChanged: (callback) => {
      const listener = () => callback();
      ipcRenderer.on("ai:usageChanged", listener);
      return () => ipcRenderer.removeListener("ai:usageChanged", listener);
    },
    getAgent: (id) => invokeModel("ai:getAgent", id),
    listAgents: () => invokeModel("ai:listAgents"),
    createAgent: (input) => invokeModel("ai:createAgent", input),
    getVaultIdentity: () => invokeModel("ai:getVaultIdentity"),
    saveAgentConstruction: (input) =>
      invokeModel("ai:saveAgentConstruction", input),
    proposeKnowledge: (input) => invokeModel("ai:proposeKnowledge", input),
    retrieveKnowledge: (input) => invokeModel("ai:retrieveKnowledge", input),
    saveAgent: (input) => invokeModel("ai:saveAgent", input),
    chooseAgentAvatar: () => invokeModel("ai:chooseAgentAvatar"),
    chooseAgentBackdrop: (kind) => invokeModel("ai:chooseAgentBackdrop", kind),
    pullModel: (model) => invokeModel("ai:pullModel", model),
    pullStatus: () => invokeModel("ai:pullStatus"),
    cancelPull: (model) => invokeModel("ai:cancelPull", model),
    onPull: (callback) => {
      const listener = (_, value) => callback(value);
      ipcRenderer.on("ai:pull", listener);
      return () => ipcRenderer.removeListener("ai:pull", listener);
    },
    handshake: (version) => ipcRenderer.invoke("ai:handshake", version),
    models: () => invokeModel("ai:models"),
    checkRemoteModel: (input) => invokeModel("ai:checkRemoteModel", input),
    stopModelChecks: () => invokeModel("ai:stopModelChecks"),
    checkNvidiaModel: (model) => invokeModel("ai:checkNvidiaModel", model),
    settings: (input) => invokeModel("ai:settings", input),
    saveCredential: (input) => invokeModel("ai:saveCredential", input),
    removeCredential: (input) => invokeModel("ai:removeCredential", input),
    listConversations: () => invokeModel("ai:listConversations"),
    createConversation: (input) => invokeModel("ai:createConversation", input),
    renameConversation: (input) => invokeModel("ai:renameConversation", input),
    deleteConversation: (id) => invokeModel("ai:deleteConversation", id),
    deleteMessage: (input) => invokeModel("ai:deleteMessage", input),
    clearConversations: () => invokeModel("ai:clearConversations"),
    resumeConversation: (id) => invokeModel("ai:resumeConversation", id),
    gatewayActivity: (id) => invokeModel("ai:gatewayActivity", id),
    onEvent: (callback) => {
      const listener = (_, value) => callback(value);
      ipcRenderer.on("ai:event", listener);
      return () => ipcRenderer.removeListener("ai:event", listener);
    },
    getStatus: () => invokeModel("ai:getStatus"),
    listModels: () => invokeModel("ai:listModels"),
    testModel: (model) => invokeModel("ai:testModel", model),
    chat: (input) => invokeModel("ai:chat", input),
    cancel: (requestId) => invokeModel("ai:cancel", requestId),
  },
});
