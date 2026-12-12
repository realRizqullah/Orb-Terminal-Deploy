"use client";

import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useChatPopout } from "../features/chat/use-chat-popout";
import { useChatRuntime } from "../features/chat/use-chat-runtime";
import { useConfirmation } from "../features/dialogs/use-confirmation";

import { ChatPanel, type ChatPanelProps } from "../components/chat-panel";
import { StartupProgress } from "../components/shared/startup-progress";
import { StatusBar } from "../components/shared/status-bar";
import { TopBar } from "../components/shared/top-bar";
import { DocumentWorkspace } from "../features/workspace/document-workspace";
import { AgentSettings } from "../features/agents/agent-settings";
import { AgentWorkspace } from "../features/agents/agent-workspace";
import { KnowledgeSidebar } from "../features/workspace/knowledge-sidebar";
import { ModelSettings } from "../features/model-settings/model-settings";
import { WorldView } from "../features/worldview/worldview";

import type {
  VaultEntry,
  VaultFile,
  VaultPdfFile,
  VaultSnapshot,
  VaultSearchResult,
} from "../types/electron";
import type { AssignmentContext } from "../types/entity-agents";

// #region PARADIGM 01 - APPLICATION NAVIGATION
//
// Defines the available top-level views for application navigation.
type View = "workspace" | "worldview" | "agent";
// #endregion PARADIGM 01








// #region PARADIGM 03 - VAULT LIFECYCLE
//
// Validates desktop bridge operations used by Vault actions.
function requireVaultBridge() {
  // Reads the preload API exposed to the renderer.
  const vault = window.orbistryDesktop?.vault;

  if (
    !vault?.getSnapshot ||
    !vault.rescan ||
    !vault.selectFolder ||
    !vault.readPdf ||
    !vault.search
  ) {
    throw new Error(
      "The Orbistry desktop bridge is outdated. Stop the running app and restart npm run dev.",
    );
  }
  return vault;
}
// #endregion PARADIGM 03








/** Coordinates application navigation, Vault/document actions, startup, chat and shared settings. */
export function AppShell() {
  // #region PARADIGM 02 - STARTUP STATUS
  //
  // Tracks whether the startup overlay has been dismissed.
  const [startupDismissed, setStartupDismissed] = useState(false);
  // #endregion PARADIGM 02








  // #region PARADIGM 06 - MARKDOWN SAVING
  //
  // Confirms before discarding a draft or leaving during a save.
  const { confirm, confirmation } = useConfirmation();
  // #endregion PARADIGM 06








  // #region PARADIGM 03 - VAULT STATE
  //
  // Holds the active Vault snapshot and its scan status.
  const [snapshot, setSnapshot] = useState<VaultSnapshot | null>(null);

  const [isScanning, setIsScanning] = useState(true);

  // Stores the latest Vault scan or selection error.
  const [vaultError, setVaultError] = useState<string | null>(null);
  // Invalidates Vault requests that finish after a newer request.
  const vaultLoadVersion = useRef(0);
  // #endregion PARADIGM 03








  // #region PARADIGM 04 - FILE SELECTION
  //
  // Tracks selected Vault entries for the file sidebar.
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  // #endregion PARADIGM 04








  // #region PARADIGM 05 - DOCUMENTS
  //
  // Holds the opened document and any read or workspace error.
  const [openedFile, setOpenedFile] = useState<VaultFile | VaultPdfFile | null>(
    null,
  );

  // Stores document read or workspace-level errors.
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);
  // #endregion PARADIGM 05








  // #region PARADIGM 06 - MARKDOWN SAVING
  //
  // Tracks draft edits, save progress and protection from accidental loss.
  // Holds the unsaved Markdown editor contents.
  const [markdownDraft, setMarkdownDraft] = useState<string | null>(null);

  // Indicates whether the Markdown draft is currently being saved.
  const [markdownSaving, setMarkdownSaving] = useState(false);

  // Stores any error returned while saving Markdown.
  const [markdownError, setMarkdownError] = useState<string | null>(null);

  // Detects edits that differ from the opened file's normalized contents.
  const markdownDirty =
    markdownDraft !== null &&
    openedFile !== null &&
    "content" in openedFile &&
    markdownDraft !== openedFile.content.replace(/\r\n/g, "\n");

  // Keeps unload guards current without rebinding browser event listeners.
  const editorGuard = useRef({ dirty: false, saving: false });
  editorGuard.current = { dirty: markdownDirty, saving: markdownSaving };

  // Prevents navigation while saving and asks before discarding a dirty draft.
  const canLeaveDocument = useCallback(async () => {
    if (editorGuard.current.saving) return false;

    return (
      !editorGuard.current.dirty ||
      (await confirm(
        "Your Markdown changes have not been saved. Discard them?",
        "Discard changes",
      ))
    );
  }, [confirm]);

  // Warns the browser if a page unload would discard or interrupt an edit.
  useEffect(() => {
    // Blocks unload while Markdown changes are unsaved or still saving.
    const warn = (event: BeforeUnloadEvent) => {
      if (editorGuard.current.dirty || editorGuard.current.saving) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  // #endregion PARADIGM 06








  // #region PARADIGM 01 - APPLICATION NAVIGATION
  //
  // Selects the active surface and whether Model Settings is open.
  const [view, setView] = useState<View>("worldview");
  // Tracks whether shared model settings are open.
  const [settingsOpen, setSettingsOpen] = useState(false);
  // #endregion PARADIGM 01








  // #region PARADIGM 09 - CHAT AND AGENTS
  //
  // Retains assigned-Agent context while opening its Workbench.
  // Controls the assigned Agent settings dialog.
  const [agentSettingsOpen, setAgentSettingsOpen] = useState(false);

  // Retains Entity context when opening an assigned Agent's Workbench.
  const [assignmentContext, setAssignmentContext] =
    useState<AssignmentContext>();
  const [agentAssignmentHandoff, setAgentAssignmentHandoff] = useState<
    string | null
  >(null);
  // #endregion PARADIGM 09








  // #region PARADIGM 08 - VAULT SIDEBAR
  //
  // Stores the Vault query and sidebar layout state.
  const [vaultQuery, setVaultQuery] = useState("");

  // Controls the expanded Vault sidebar width.
  const [sidebarWidth, setSidebarWidth] = useState(240);

  // Controls whether the Vault sidebar is collapsed.
  const [vaultMinimized, setVaultMinimized] = useState(false);
  // Remembers the initial pointer and sidebar width during a resize.
  const sidebarResizeStart = useRef<{ x: number; width: number } | null>(null);
  // #endregion PARADIGM 08








  // #region PARADIGM 07 - PDF SEARCH
  //
  // Tracks PDF search results and request progress.
  const [pdfSearchResults, setPdfSearchResults] = useState<VaultSearchResult[]>(
    [],
  );

  // Indicates whether PDF text search is in progress.
  const [isSearchingPdf, setIsSearchingPdf] = useState(false);
  // #endregion PARADIGM 07








  // #region PARADIGM 04 - FILE SELECTION
  //
  // Derives the selected-ID lookup used by the sidebar.
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  // #endregion PARADIGM 04








  // #region PARADIGM 03 - VAULT LIFECYCLE ACTIONS
  //
  // Applies, rescans and switches the active Vault snapshot.
  // Applies a fresh Vault snapshot and clears state tied to the previous one.
  const applySnapshot = useCallback((next: VaultSnapshot) => {
    setSnapshot(next);
    setSelectedIds([]);
    setOpenedFile(null);
    setMarkdownDraft(null);
    setMarkdownError(null);
    setWorkspaceError(null);
    setPdfSearchResults([]);
    setVaultError(null);
  }, []);

  // Rescans the active Vault after confirming the current document can close.
  const rescanVault = useCallback(async () => {
    // Stops if the open document cannot safely be left.
    if (!(await canLeaveDocument())) return;

    // Tags this request so older scans cannot replace its result.
    const version = ++vaultLoadVersion.current;
    setIsScanning(true);
    setVaultError(null);
    try {
      // Requests a fresh file listing from the guarded desktop bridge.
      const next = await requireVaultBridge().rescan();

      if (version !== vaultLoadVersion.current) return;
      applySnapshot(next);
    } catch (error) {
      if (version !== vaultLoadVersion.current) return;
      setVaultError(
        error instanceof Error
          ? error.message
          : "Orbistry could not scan the active vault.",
      );
    } finally {
      if (version === vaultLoadVersion.current) setIsScanning(false);
    }
  }, [applySnapshot, canLeaveDocument]);

  // Loads the initial Vault snapshot and keeps the effect tied to the scan action.
  useEffect(() => {
    void rescanVault();
  }, [rescanVault]);

  // Switches Vaults, preserving the old snapshot if selection is cancelled.
  const changeVault = useCallback(async () => {
    if (!(await canLeaveDocument())) return;

    // Tags the folder selection so stale results cannot replace the active Vault.
    const version = ++vaultLoadVersion.current;
    setIsScanning(true);
    try {
      // Opens the desktop folder picker and reads the selected Vault snapshot.
      const bridge = requireVaultBridge();

      // Waits for either a selected folder snapshot or cancellation.
      const selected = await bridge.selectFolder();

      if (version !== vaultLoadVersion.current) return;
      // Cancelling the picker still needs a snapshot if it superseded startup.
      const next = selected ?? (await bridge.getSnapshot());

      if (version !== vaultLoadVersion.current) return;
      applySnapshot(next);
    } catch (error) {
      if (version !== vaultLoadVersion.current) return;
      setVaultError(
        error instanceof Error
          ? error.message
          : "Orbistry could not change the active vault.",
      );
    } finally {
      if (version === vaultLoadVersion.current) setIsScanning(false);
    }
  }, [applySnapshot, canLeaveDocument]);
  // #endregion PARADIGM 03








  // #region PARADIGM 04 - FILE SELECTION ACTIONS
  //
  // Selects files from the Vault sidebar, including additive selection.
  // Selects one Vault entry, optionally toggling it in a multi-selection.
  const selectEntry = useCallback((id: string | null, additive = false) => {
    if (!id) {
      setSelectedIds([]);
      return;
    }
    setSelectedIds((current) => {
      if (!additive) return [id];
      return current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
    });
  }, []);

  // Adapts a sidebar entry to the shared selection action.
  const selectExplorerEntry = useCallback(
    (entry: VaultEntry, additive: boolean) => {
      selectEntry(entry.relativePath, additive);
    },
    [selectEntry],
  );
  // #endregion PARADIGM 04








  // #region PARADIGM 05 - DOCUMENT ACTIONS
  //
  // Opens Vault files and selects the appropriate document viewer.
  // Opens a Vault file or PDF after guarding against unsaved document edits.
  const openVaultFile = useCallback(
    async (relativePath: string) => {
      if (!(await canLeaveDocument())) return;

      // Prevents a slow file read from replacing data after the Vault changes.
      const version = vaultLoadVersion.current;
      setMarkdownDraft(null);
      setMarkdownError(null);
      setWorkspaceError(null);
      try {
        // Chooses the PDF or general file reader by the requested extension.
        const vault = requireVaultBridge();

        // Loads the selected document through the appropriate bridge method.
        const file = relativePath.toLocaleLowerCase().endsWith(".pdf")
          ? await vault.readPdf(relativePath)
          : await vault.read(relativePath);

        if (version !== vaultLoadVersion.current) return;
        setOpenedFile(file);
        setView("workspace");
      } catch (error) {
        if (version !== vaultLoadVersion.current) return;
        setOpenedFile(null);
        setWorkspaceError(
          error instanceof Error
            ? error.message
            : "Orbistry could not open this file.",
        );
        setView("workspace");
      }
    },
    [canLeaveDocument],
  );

  // #endregion PARADIGM 05








  // #region PARADIGM 06 - MARKDOWN SAVING
  //
  // Saves the current draft and refreshes Vault metadata.
  const saveMarkdown = async () => {
    if (
      !openedFile ||
      !("content" in openedFile) ||
      markdownDraft === null ||
      markdownSaving
    )
      return;

    // Requires an active Vault root before issuing a write.
    const vaultPath = snapshot?.rootPath;
    if (!vaultPath) return;

    setMarkdownSaving(true);
    setMarkdownError(null);
    try {
      // Revalidates that saving is supported by the current desktop bridge.
      const bridge = requireVaultBridge();
      if (!bridge.saveMarkdown)
        throw new Error("Restart Orbistry to enable Markdown saving.");

      // Preserves the line ending convention of the original file.
      const content = openedFile.content.includes("\r\n")
        ? markdownDraft.replace(/\n/g, "\r\n")
        : markdownDraft;

      // Saves against the original contents to detect external file changes.
      const saved = await bridge.saveMarkdown({
        vaultPath,
        relativePath: openedFile.relativePath,
        originalContent: openedFile.content,
        content,
      });

      setOpenedFile(saved);
      setMarkdownDraft(null);
      // Refresh the file listing without closing the document.
      try {
        setSnapshot(await bridge.rescan());
      } catch {
        setVaultError(
          "Markdown saved. Rescan the vault to refresh source status.",
        );
      }
    } catch (error) {
      setMarkdownError(
        error instanceof Error ? error.message : "Could not save Markdown.",
      );
    } finally {
      setMarkdownSaving(false);
    }
  };
  // #endregion PARADIGM 06








  // #region PARADIGM 07 - PDF SEARCH ACTIONS
  //
  // Searches indexed PDF text and updates its loading/result state.
  // Searches indexed PDF text and tracks the pending search state.
  const searchPdfText = useCallback(async (query: string) => {
    if (!query.trim()) {
      setPdfSearchResults([]);
      setIsSearchingPdf(false);
      return;
    }
    setIsSearchingPdf(true);
    try {
      // Uses the guarded Vault search operation from the desktop bridge.
      setPdfSearchResults(await requireVaultBridge().search(query));
    } catch {
      setPdfSearchResults([]);
    } finally {
      setIsSearchingPdf(false);
    }
  }, []);
  // #endregion PARADIGM 07








  // #region PARADIGM 09 - CHAT RUNTIME
  //
  // Connects chat state to the active Vault.
  // Provides the chat runtime with the ready active Vault path.
  const chat = useChatRuntime({
    vaultPath: snapshot?.status === "ready" ? snapshot.rootPath : null,
  });
  // #endregion PARADIGM 09








  // #region PARADIGM 09 - AGENT AND WORKBENCH ACTIONS
  //
  // Opens the selected Agent Workbench with Entity assignment context.
  // Keeps Agent callbacks current without recreating workbench handlers.
  const agentActions = useRef(chat);
  agentActions.current = chat;

  /**
   * Selects an Agent and opens its Workbench with Entity context.
   * Throws if another Agent operation blocks the selection.
   */
  const openEntityWorkbench = async (
    agentId: string,
    context: AssignmentContext,
  ) => {
    // Selects the requested Agent unless it is already active.
    const current = agentActions.current;

    if (
      current.activeAgentId !== agentId &&
      !(await current.selectAgent(agentId))
    )
      throw new Error(
        "Wait for the active agent operation before opening this Workbench.",
      );
    setAssignmentContext(context);
    setAgentSettingsOpen(true);
  };

  const openEntityAgentChat = useCallback((assignmentId: string) => {
    setSettingsOpen(false);
    setAgentAssignmentHandoff(assignmentId);
    setView("agent");
  }, []);

  const finishEntityAgentHandoff = useCallback((assignmentId: string) => {
    setAgentAssignmentHandoff((current) =>
      current === assignmentId ? null : current,
    );
  }, []);
  // #endregion PARADIGM 09








  // #region PARADIGM 02 - STARTUP STATUS CALCULATION
  //
  // Combines Vault readiness with chat-runtime startup state.
  // Identifies the active Vault used to scope startup status.
  const startupVaultPath =
    snapshot?.status === "ready" ? snapshot.rootPath : null;

  // Ensures startup progress belongs to the currently selected Vault.
  const startupMatchesVault = chat.startup.vaultPath === startupVaultPath;

  // Holds the startup overlay until the Vault and chat runtime are ready.
  const startupReady =
    !isScanning &&
    !vaultError &&
    startupMatchesVault &&
    chat.startup.progress === 100;

  // Dismisses the startup overlay after successful initialization.
  useEffect(() => {
    if (startupReady) setStartupDismissed(true);
  }, [startupReady]);

  // Shows the Vault error first, then the active runtime's startup error.
  const startupError =
    vaultError ?? (startupMatchesVault ? chat.startup.error : null);

  // Combines Vault scanning and chat initialization into one progress value.
  const startupProgress = isScanning
    ? snapshot
      ? 25
      : 10
    : startupMatchesVault
      ? 30 + Math.round(chat.startup.progress * 0.7)
      : 30;
  // #endregion PARADIGM 02








  // #region PARADIGM 09 - CHAT POPOUT AND PROPS
  //
  // Configures the detached chat window and shared panel callbacks.
  // Opens the detached chat window for the current Agent.
  const chatPopout = useChatPopout(
    `${chat.agent?.displayName ?? "Orbistry Agent"} - ORB Terminal Chat`,
  );

  // Connects the chat panel to window, settings and Agent actions.
  const chatProps: Omit<ChatPanelProps, "variant"> = {
    onPopOutWindow: chatPopout.open,
    onOpenAgentSettings: () => setAgentSettingsOpen(true),
    onOpenAgentWorkspace: () => {
      setSettingsOpen(false);
      setView("agent");
    },
    controller: chat,
  };
  // #endregion PARADIGM 09








  // #region PARADIGM 08 - VAULT SIDEBAR ACTIONS AND VIEW
  //
  // Resizes, minimizes and renders the Vault file sidebar.
  // Begins pointer-based resizing of the Vault sidebar.
  const startSidebarResize = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.focus();

      // Captures the initial pointer and sidebar dimensions for the drag.
      sidebarResizeStart.current = { x: event.clientX, width: sidebarWidth };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    [sidebarWidth],
  );

  // Updates sidebar width while enforcing the viewport-based maximum.
  const resizeSidebar = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      // Reads the captured starting geometry for the active drag.
      const start = sidebarResizeStart.current;
      if (!start) return;

      // Caps the maximum width to a fraction of the current window.
      const maxWidth = Math.min(460, Math.max(260, window.innerWidth * 0.38));
      setSidebarWidth(
        Math.round(
          Math.min(
            maxWidth,
            Math.max(160, start.width + event.clientX - start.x),
          ),
        ),
      );
    },
    [],
  );

  // Ends pointer-based resizing and releases pointer capture.
  const stopSidebarResize = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      sidebarResizeStart.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId))
        event.currentTarget.releasePointerCapture(event.pointerId);
    },
    [],
  );

  // Renders Vault contents and controls for resizing or minimizing its sidebar.
  const vaultSidebar = (
    <div
      className={`sidebar-slot${vaultMinimized ? " sidebar-minimized" : ""}`}
    >
      <button
        className="vault-window-toggle"
        aria-label={vaultMinimized ? "Restore Universe" : "Minimize Universe"}
        aria-expanded={!vaultMinimized}
        aria-controls="knowledge-vault-content"
        title={vaultMinimized ? "Restore Universe" : "Minimize Universe"}
        onClick={() => setVaultMinimized((value) => !value)}
      >
        {vaultMinimized ? "›" : "−"}
      </button>
      {vaultMinimized && (
        <span className="vault-minimized-label" aria-hidden="true">
          KNOWLEDGE VAULT
        </span>
      )}
      <div
        id="knowledge-vault-content"
        className="vault-sidebar-content"
        hidden={vaultMinimized}
      >
        {/* Shows the Vault file list and connects its user actions. */}
        <KnowledgeSidebar
          snapshot={snapshot}
          isScanning={isScanning}
          error={vaultError}
          selectedIds={selectedSet}
          pdfSearchResults={pdfSearchResults}
          isSearchingPdf={isSearchingPdf}
          onSearchPdf={searchPdfText}
          onQueryChange={setVaultQuery}
          query={vaultQuery}
          onRescan={() => void rescanVault()}
          onChangeVault={() => void changeVault()}
          onSelect={selectExplorerEntry}
          onOpen={(entry) => void openVaultFile(entry.relativePath)}
          onOpenSearchResult={(relativePath) =>
            void openVaultFile(relativePath)
          }
        />
      </div>
      {!vaultMinimized && (
        <div
          className="sidebar-resize-handle"
          role="separator"
          aria-label="Resize Universe"
          aria-orientation="vertical"
          tabIndex={0}
          aria-valuemin={160}
          aria-valuemax={460}
          aria-valuenow={sidebarWidth}
          title="Drag to resize vault. Arrow keys adjust width; double-click to reset."
          onPointerDown={startSidebarResize}
          onPointerMove={resizeSidebar}
          onPointerUp={stopSidebarResize}
          onPointerCancel={stopSidebarResize}
          onLostPointerCapture={() => {
            sidebarResizeStart.current = null;
          }}
          onDoubleClick={() => setSidebarWidth(240)}
          onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
              return;
            event.preventDefault();

            // Uses the same width limits for keyboard and pointer resizing.
            const maxWidth = Math.min(
              460,
              Math.max(260, window.innerWidth * 0.38),
            );
            setSidebarWidth((width) =>
              event.key === "Home"
                ? 193
                : event.key === "End"
                  ? maxWidth
                  : Math.min(
                      maxWidth,
                      Math.max(
                        160,
                        width + (event.key === "ArrowRight" ? 20 : -20),
                      ),
                    ),
            );
          }}
        />
      )}
    </div>
  );
  // #endregion PARADIGM 08








  // #region PARADIGM 10 - SHARED STATUS
  //
  // Chooses truthful provider metadata for the shared footer.
  // Chooses Gateway settings on the Agent view so worker overrides do not relabel it.
  const footerModel =
    view === "agent" ? chat.registry?.settings : chat.effectiveSettings;
  // #endregion PARADIGM 10








  // Renders each paradigm in the application shell.
  return (
    <>
      {/* PARADIGM 02 - STARTUP STATUS */}
      {!startupDismissed && (
        <StartupProgress
          progress={startupProgress}
          label={
            startupError
              ? "Startup needs attention"
              : isScanning
                ? snapshot
                  ? "Loading workspace"
                  : "Scanning Universe"
                : startupMatchesVault
                  ? chat.startup.label
                  : "Connecting desktop services"
          }
          error={startupError}
          onContinue={() => setStartupDismissed(true)}
        />
      )}
      <main
        inert={!startupDismissed}
        className="app-shell"
        style={
          {
            "--sidebar-width": `${vaultMinimized ? 36 : sidebarWidth}px`,
          } as CSSProperties
        }
      >








        {/* PARADIGM 01 - APPLICATION NAVIGATION */}
        <TopBar
          settingsOpen={settingsOpen}
          onOpenSettings={() => {
            setSettingsOpen(true);
            if (!chat.modelScan?.running) chat.refreshModels();
          }}
          view={view}
          onChangeView={(next) => {
            setSettingsOpen(false);
            setView(next);
          }}
        />








        {/* PARADIGM 10 - CROSS-FEATURE STATUS AND NOTIFICATIONS */}
        <div className="vault-runtime-notices">
          {chat.pulls
            .filter((pull) => ["model-pulling", "error"].includes(pull.phase))
            .map((pull) => (
              <div className="chat-notice" role="status" key={pull.model}>
                {pull.phase === "model-pulling"
                  ? "DOWNLOADING MODEL"
                  : "MODEL DOWNLOAD FAILED"}{" "}
                · {pull.model} · {pull.message}
                {pull.phase === "model-pulling" ? (
                  <button onClick={() => chat.cancelPull(pull.model)}>
                    CANCEL
                  </button>
                ) : (
                  <button
                    disabled={chat.busy}
                    onClick={() => void chat.downloadModel(pull.model)}
                  >
                    RETRY DOWNLOAD
                  </button>
                )}
              </div>
            ))}
          {isScanning && (
            <div className="chat-notice" role="status">
              SCANNING VAULT · Discovering files and indexing PDF text…
            </div>
          )}
          {vaultError && (
            <div className="chat-notice chat-error" role="alert">
              VAULT SCAN FAILED · {vaultError}
            </div>
          )}
        </div>








        {/* PARADIGM 01 - ACTIVE FEATURE NAVIGATION */}
        {settingsOpen ? (
          <ModelSettings
            chat={chat}
            vaultPath={snapshot?.rootPath ?? null}
            changingVault={isScanning}
            onChangeVault={() => void changeVault()}
            onClose={() => {
              setSettingsOpen(false);
              setView("workspace");
            }}
          />
        ) : view === "agent" ? (
          <AgentWorkspace
            vaultPath={snapshot?.status === "ready" ? snapshot.rootPath : null}
            onWorkbench={openEntityWorkbench}
            initialAssignmentId={agentAssignmentHandoff}
            onInitialAssignmentHandled={finishEntityAgentHandoff}
            chat={chat}
            onSettings={() => setAgentSettingsOpen(true)}
          />
        ) : view === "worldview" ? (
          <WorldView
            key={snapshot?.rootPath ?? "loading"}
            vaultPath={snapshot?.status === "ready" ? snapshot.rootPath : null}
            onAgentWorkbench={openEntityWorkbench}
            onChatAgent={openEntityAgentChat}
            onCreateAgent={async (name, creationId) =>
              Boolean(await agentActions.current.createAgent(name, creationId))
            }
          />
        ) : (
          <div className="workspace-grid workspace-main">
            {vaultSidebar}








            {/* PARADIGM 05 - DOCUMENTS AND VIEWER */}
            <DocumentWorkspace
              file={openedFile}
              markdownDraft={markdownDraft}
              markdownSaving={markdownSaving}
              markdownError={markdownError}
              onEditMarkdown={() => {
                // PARADIGM 06 - Start a protected Markdown draft.
                if (openedFile && "content" in openedFile) {
                  setMarkdownDraft(openedFile.content.replace(/\r\n/g, "\n"));
                  setMarkdownError(null);
                }
              }}
              onMarkdownChange={setMarkdownDraft}
              onSaveMarkdown={() => {
                // PARADIGM 06 - Save the Markdown draft.
                void saveMarkdown();
              }}
              onCancelMarkdown={async () => {
                // PARADIGM 06 - Discard the draft after confirmation.
                if (await canLeaveDocument()) {
                  setMarkdownDraft(null);
                  setMarkdownError(null);
                }
              }}
              error={workspaceError}
              onClose={async () => {
                if (!(await canLeaveDocument())) return;
                setOpenedFile(null);
                setMarkdownDraft(null);
                setMarkdownError(null);
                setWorkspaceError(null);
              }}
            />
          </div>
        )}








        {/* PARADIGM 10 - SHARED STATUS */}
        <StatusBar
          agentName={
            view === "agent"
              ? "Orbistry Universe Gateway"
              : chat.agent?.displayName
          }
          agentModel={
            footerModel?.modelId
              ? `${footerModel.providerId} / ${footerModel.modelId}`
              : undefined
          }
          view={view}
          snapshot={snapshot}
          isScanning={isScanning}
          error={vaultError}
        />








        {/* PARADIGM 09 - CHAT AND POPOUT */}
        {chatPopout.error && (
          <div className="chat-popout-error" role="alert">
            {chatPopout.error}
          </div>
        )}
        {chatPopout.container &&
          createPortal(
            <div className="app-shell worldview-chat-window">
              <ChatPanel
                {...chatProps}
                variant="window"
                onAttachWindow={chatPopout.attach}
                onOpenAgentSettings={() => {
                  chatPopout.attach();
                  chatProps.onOpenAgentSettings?.();
                }}
                onOpenAgentWorkspace={() => {
                  chatPopout.attach();
                  chatProps.onOpenAgentWorkspace?.();
                }}
              />
            </div>,
            chatPopout.container,
          )}








        {/* PARADIGM 10 - SHARED CONFIRMATION */}
        {confirmation}








        {/* PARADIGM 09 - AGENT SETTINGS */}
        {agentSettingsOpen && (
          <AgentSettings
            key={chat.activeAgentId}
            chat={chat}
            assignmentContext={
              assignmentContext?.vaultPath === snapshot?.rootPath &&
              assignmentContext &&
              agentSettingsOpen
                ? assignmentContext
                : undefined
            }
            onClose={() => {
              setAgentSettingsOpen(false);
              setAssignmentContext(undefined);
            }}
          />
        )}
      </main>
    </>
  );
}
