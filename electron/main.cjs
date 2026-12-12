const {
  app,
  BrowserWindow,
  dialog,
  shell,
  ipcMain,
  safeStorage,
  nativeImage,
  clipboard,
} = require("electron");
const path = require("path");
const { installChatWindowHandler } = require("./chat-window.cjs");
const { pathToFileURL } = require("node:url");
const {
  initializeVault,
  saveVault,
} = require("./domains/universe/vault-settings.cjs");
const {
  guardedIpc,
  developmentUrl,
  sameDocument,
} = require("./core/security/desktop-security.cjs");
const {
  readPdfFile,
  readVaultFile,
  saveMarkdownFile,
  scanVault,
  searchPdfText,
} = require("./domains/universe/vault-service.cjs");
const { registerWorldViewIpc } = require("./core/ipc/worldview-ipc.cjs");
const { ChatService } = require("./ai/chat/chat-service.cjs");
const { ModelRegistry } = require("./ai/model-registry.cjs");
const { ProviderRegistry } = require("./ai/provider-registry.cjs");
const { CredentialStore } = require("./ai/credential-store.cjs");
const { AgentStore } = require("./ai/agents/agent-store.cjs");
const { NvidiaProvider } = require("./ai/providers/nvidia-provider.cjs");
const { registerAiIpc } = require("./ai/ipc.cjs");
const { ModelRuntimeError } = require("./ai/model-errors.cjs");

const devUrl = developmentUrl(process.env.ELECTRON_START_URL, app.isPackaged);
const isDevelopment = Boolean(devUrl);
const entryUrl =
  devUrl ?? pathToFileURL(path.join(__dirname, "..", "out", "index.html")).href;
let mainWindow;
const trustedIpc = guardedIpc(ipcMain, () => mainWindow?.webContents, entryUrl);
let activeVaultPath;
let chatService;

function getVaultSnapshot() {
  return scanVault(activeVaultPath);
}

function changeVaultKnowledge(operation) {
  const vaultPath = activeVaultPath;
  return chatService.changeKnowledge(() => {
    if (vaultPath !== activeVaultPath)
      throw new ModelRuntimeError(
        "MODEL_CONTEXT_INVALID",
        "The active vault changed before this operation started. Retry in the current vault.",
      );
    return operation(vaultPath);
  });
}

async function selectVaultFolder() {
  const result = await dialog.showOpenDialog(BrowserWindow.getFocusedWindow(), {
    title: "Select Orbistry Universe",
    defaultPath: activeVaultPath,
    properties: ["openDirectory"],
  });
  if (result.canceled || result.filePaths.length === 0) return null;
  return chatService.changeKnowledge(() => {
    activeVaultPath = result.filePaths[0];
    return saveVault(app.getPath("userData"), activeVaultPath).then(
      getVaultSnapshot,
    );
  });
}

function createWindow() {
  const windowIcon = nativeImage.createFromPath(
    path.join(
      __dirname,
      "..",
      "public",
      "icons",
      process.platform === "win32"
        ? "orbistry-window-icon.png"
        : "app-icon.png",
    ),
  );
  const window = new BrowserWindow({
    show: !app.commandLine.hasSwitch("hidden"),
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: "#0a0d0e",
    title: "ORB Terminal",
    icon: windowIcon,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  // Explicitly update both native title-bar and taskbar icons on Windows.
  if (process.platform === "win32" && !windowIcon.isEmpty())
    window.setIcon(windowIcon);
  mainWindow = window;
  window.webContents.on("will-prevent-unload", (event) => {
    const response = dialog.showMessageBoxSync(window, {
      type: "question",
      buttons: ["Keep editing", "Discard changes"],
      defaultId: 0,
      cancelId: 0,
      message: "Leave without saving Markdown changes?",
      detail:
        "Unsaved edits will be lost. Wait for any save to finish before leaving.",
    });
    // Electron uses preventDefault here to allow the requested close/reload.
    if (response === 1) event.preventDefault();
  });
  window.webContents.session.setPermissionRequestHandler((_, __, callback) =>
    callback(false),
  );
  window.webContents.session.setPermissionCheckHandler(() => false);
  window.webContents.on("will-navigate", (event, url) => {
    if (!sameDocument(url, entryUrl)) event.preventDefault();
  });
  window.webContents.on("will-attach-webview", (event) =>
    event.preventDefault(),
  );

  window.webContents.on("destroyed", () => {
    void chatService?.cancelAll();
  });

  installChatWindowHandler(window, {
    icon: windowIcon,
    openExternal: (url) => shell.openExternal(url),
  });

  if (isDevelopment) {
    window.loadURL(devUrl);
  } else {
    window.loadFile(path.join(__dirname, "..", "out", "index.html"));
  }
}

app.setName("ORB Terminal");

app.whenReady().then(async () => {
  activeVaultPath = await initializeVault(
    app.getPath("userData"),
    app.getPath("documents"),
    process.env.ORBISTRY_VAULT_PATH ?? process.env.WONNYY_VAULT_PATH,
  );
  app.setAppUserModelId("com.orbistry.desktop");
  trustedIpc.handle("vault:getSnapshot", getVaultSnapshot);
  trustedIpc.handle("vault:rescan", () => changeVaultKnowledge(scanVault));
  trustedIpc.handle("vault:selectFolder", selectVaultFolder);
  trustedIpc.handle("vault:read", (_, relativePath) =>
    readVaultFile(activeVaultPath, relativePath),
  );
  trustedIpc.handle("vault:saveMarkdown", async (_, input) => {
    try {
      return {
        ok: true,
        value: await changeVaultKnowledge((vaultPath) =>
          saveMarkdownFile(vaultPath, input),
        ),
      };
    } catch (error) {
      return { ok: false, error: error.message || "Could not save Markdown." };
    }
  });
  trustedIpc.handle("vault:readPdf", (_, relativePath) =>
    readPdfFile(activeVaultPath, relativePath),
  );
  trustedIpc.handle("vault:search", (_, query) =>
    searchPdfText(activeVaultPath, query),
  );
  const credentials = new CredentialStore(app.getPath("userData"), safeStorage);
  const provider = new NvidiaProvider({ credentials });
  const providers = new ProviderRegistry({ nvidia: provider });
  const registry = new ModelRegistry(providers, app.getPath("userData"));
  const agents = new AgentStore(app.getPath("userData"), (bytes) =>
    nativeImage.createFromBuffer(bytes),
  );
  chatService = new ChatService({ provider, registry, agents });
  const chooseAgentPicture = async (kind) => {
    const result = await dialog.showOpenDialog({
      title:
        kind === "avatar"
          ? "Choose agent profile picture"
          : kind === "banner"
            ? "Choose profile banner"
            : "Choose chat wallpaper",
      properties: ["openFile"],
      filters: [
        {
          name: "Images",
          extensions: ["png", "jpg", "jpeg", "webp"],
        },
      ],
    });
    if (result.canceled || !result.filePaths[0]) return null;
    const file = result.filePaths[0],
      fs = require("node:fs/promises");
    const stat = await fs.stat(file);
    if (!stat.isFile() || stat.size > 5 * 1024 * 1024)
      throw new ModelRuntimeError(
        "MODEL_INVALID_REQUEST",
        "Choose an image up to 5 MB.",
      );
    const bytes = await fs.readFile(file),
      extension = path.extname(file).toLowerCase();
    return kind === "avatar"
      ? agents.prepareAvatar(bytes, extension)
      : agents.prepareBackdrop(bytes, extension, kind);
  };
  const entityAgents = registerAiIpc({
    researchKnowledge:
      new (require("./ai/research-knowledge.cjs").ResearchKnowledge)(
        app.getPath("userData"),
      ),
    agents,
    chooseAvatar: () => chooseAgentPicture("avatar"),
    chooseBackdrop: (kind) => chooseAgentPicture(kind),
    credentials,
    ipcMain: trustedIpc,
    getVault: () => activeVaultPath,
    service: chatService,
    registry,
    provider,
  });
  registerWorldViewIpc(
    trustedIpc,
    /** Resolves the current Universe root for guarded WorldView operations. */ function currentWorldRoot() {
      return activeVaultPath;
    },
    shell,
    clipboard,
    entityAgents,
  );
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
