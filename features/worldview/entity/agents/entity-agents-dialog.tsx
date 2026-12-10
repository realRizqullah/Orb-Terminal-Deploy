"use client";
import { useEffect, useRef, useState } from "react";
import type { AgentConfig } from "../../../../types/ai";
import type {
  AgentAssignment,
  AssignmentContext,
  EntityAgentState,
} from "../../../../types/entity-agents";
import type { WorldViewEntity } from "../entities";
import "./entity-agents.css";

/** Manages assignment references and direct per-assignment chat. The existing Workbench is opened by the application shell. */
export function EntityAgentsDialog({
  entity,
  vaultPath,
  onClose,
  onChanged,
  onWorkbench,
  onCreateAgent,
}: {
  entity: WorldViewEntity;
  vaultPath: string;
  onClose: () => void;
  onChanged: (assignments: AgentAssignment[]) => void;
  onWorkbench: (agentId: string, context: AssignmentContext) => Promise<void>;
  onCreateAgent: (name: string, creationId: string) => Promise<boolean>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lock = useRef(false);
  const creationAttempt = useRef<{ name: string; id: string } | null>(null);
  const sendAttempt = useRef<{ message: string; id: string } | null>(null);
  const [agents, setAgents] = useState<AgentConfig[]>([]);
  const [assignments, setAssignments] = useState<AgentAssignment[]>([]);
  const [selectedAgent, setSelectedAgent] = useState("");
  const [newName, setNewName] = useState("");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [state, setState] = useState<EntityAgentState | null>(null);
  const [draft, setDraft] = useState("");
  const api = window.orbistryDesktop!.ai;
  useEffect(() => {
    const element = dialog.current!;
    const previous = document.activeElement;
    let alive = true;
    element.showModal();
    void Promise.all([
      api.listAgents!(),
      api.listEntityAgents({ vaultPath, entityId: entity.id }),
    ])
      .then(([profiles, records]) => {
        if (alive) {
          setAgents(profiles);
          setAssignments(records);
        }
      })
      .catch((error: Error) => {
        if (alive) setError(error.message);
      })
      .finally(() => {
        if (alive) setBusy(false);
      });
    return () => {
      alive = false;
      element.close();
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, [api, entity.id, vaultPath]);

  /** Serializes user actions and surfaces backend failures, preventing double assignment or overlapping chat requests. */
  async function perform(action: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Agent operation failed.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  /** Refreshes entity counts and the current manager after an association changes. Definitions and sessions remain referenced by ID. */
  async function refreshAssignments() {
    const records = await api.listEntityAgents({ vaultPath });
    setAssignments(records.filter((item) => item.entityId === entity.id));
    onChanged(records);
  }

  /** Passes the stable assignment into the existing editor, allowing the shell to retain entity context through save and close. */
  async function openWorkbench(assignment: AgentAssignment) {
    await onWorkbench(assignment.agentId, {
      id: entity.id,
      name: entity.name,
      assignmentId: assignment.id,
      vaultPath,
    });
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="entity-agents-dialog"
      aria-labelledby="entity-agents-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
    >
      <header>
        <div>
          <small>WORLDVIEW / ASSIGNED AGENTS</small>
          <h2 id="entity-agents-title">{entity.name}</h2>
        </div>
        <button
          disabled={busy}
          onClick={onClose}
          aria-label="Close assigned agents"
        >
          Close
        </button>
      </header>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Processing agent requestâ€¦</p>}
      {state ? (
        <section aria-label="Direct agent chat">
          <header>
            <h3>
              {agents.find((agent) => agent.id === state.assignment.agentId)
                ?.displayName ?? state.assignment.agentId}
            </h3>
            <button
              disabled={busy}
              onClick={() => {
                setState(null);
                setDraft("");
              }}
            >
              Manage Assigned Agents
            </button>
          </header>
          <p data-chat-entity={state.context.entity.id}>
            Assigned entity {state.context.entity.name} Â·{" "}
            {state.context.entity.id}
          </p>
          <p>
            Backend Identity {state.context.identityStatus} Â·{" "}
            {state.context.knowledge?.chunkCount ?? 0} indexed chunks Â·{" "}
            {state.context.referenceOnlyCount} reference-only sources
          </p>
          <p>
            The agent checks the full entity identity before answering and
            refreshes it when needed. Source documents remain unchanged.
          </p>
          {!state.context.knowledgeAccess.connected && (
            <p role="status">{state.context.knowledgeAccess.reason}</p>
          )}
          <button
            disabled={busy}
            onClick={() => void perform(() => openWorkbench(state.assignment))}
          >
            Open Workbench
          </button>
          {!state.providerConfigured && !state.session.error && (
            <p role="status">
              LLM provider is not configured. Select an available model in
              Settings.
            </p>
          )}
          {state.providerConfigured && (
            <p>
              Selected model {state.providerId} / {state.modelId}. Availability
              is checked when sending.
            </p>
          )}
          <button
            disabled={busy}
            onClick={() =>
              void perform(async () => {
                setState(
                  await api.openEntityAgent({
                    vaultPath,
                    assignmentId: state.assignment.id,
                  }),
                );
              })
            }
          >
            Refresh agent state
          </button>
          <div
            className="entity-agent-messages"
            role="log"
            aria-label="Agent conversation history"
            aria-busy={busy}
          >
            {state.session.messages.map((message) => (
              <article
                key={message.id}
                className={`entity-agent-message ${message.role}`}
              >
                <strong>{message.role === "user" ? "You" : "Agent"}</strong>
                <p>{message.content}</p>
                {!!message.references?.length && (
                  <details>
                    <summary>Retrieved evidence</summary>
                    {message.references.map((reference) => (
                      <p key={reference.chunkId}>
                        {reference.sourceId} Â· lines {reference.startLine}â€“
                        {reference.endLine} Â·{" "}
                        {reference.headingPath.join(" / ")}
                        <br />
                        <small>
                          Chunk {reference.chunkId} Â· source version{" "}
                          {reference.sourceVersion} Â· hash{" "}
                          {reference.contentHash} Â· {reference.trust}
                        </small>
                      </p>
                    ))}
                  </details>
                )}
              </article>
            ))}
          </div>
          {state.session.error && <p role="alert">{state.session.error}</p>}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const message = draft.trim();
              if (message)
                void perform(async () => {
                  if (sendAttempt.current?.message !== message)
                    sendAttempt.current = { message, id: crypto.randomUUID() };
                  const next = await api.sendEntityAgent({
                    vaultPath,
                    assignmentId: state.assignment.id,
                    message,
                    requestId: sendAttempt.current.id,
                  });
                  setState(next);
                  setDraft("");
                  sendAttempt.current = null;
                });
            }}
          >
            <label>
              Message
              <textarea
                aria-label="Message assigned agent"
                maxLength={8000}
                value={draft}
                disabled={busy}
                onChange={(event) => setDraft(event.target.value)}
              />
            </label>
            <button disabled={busy || !draft.trim()}>Send message</button>
          </form>
        </section>
      ) : (
        <>
          <section aria-label="Assign Existing Agent">
            <h3>Assign Existing Agent</h3>
            <label>
              Agent
              <select
                aria-label="Existing agent"
                disabled={busy}
                value={selectedAgent}
                onChange={(event) => setSelectedAgent(event.target.value)}
              >
                <option value="">Select agent</option>
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.displayName}
                  </option>
                ))}
              </select>
            </label>
            <button
              disabled={busy || !selectedAgent}
              onClick={() =>
                void perform(async () => {
                  await api.assignEntityAgent({
                    vaultPath,
                    entityId: entity.id,
                    agentId: selectedAgent,
                  });
                  await refreshAssignments();
                })
              }
            >
              Assign agent
            </button>
          </section>
          <section aria-label="Create New Agent">
            <h3>Create New Agent</h3>
            <label>
              Name
              <input
                aria-label="New entity agent name"
                maxLength={120}
                disabled={busy}
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
              />
            </label>
            <button
              disabled={busy || !newName.trim()}
              onClick={() =>
                void perform(async () => {
                  // Reuse the creation token across partial failures so retrying assignment cannot duplicate the definition.
                  const name = newName.trim();
                  if (creationAttempt.current?.name !== name)
                    creationAttempt.current = { name, id: crypto.randomUUID() };
                  const creationId = creationAttempt.current.id;
                  if (!(await onCreateAgent(name, creationId)))
                    throw new Error(
                      "Agent creation failed. Check the agent runtime status.",
                    );
                  const assignment = await api.assignEntityAgent({
                    vaultPath,
                    entityId: entity.id,
                    agentId: `agent-${creationId}`,
                  });
                  await refreshAssignments();
                  setAgents(await api.listAgents!());
                  await openWorkbench(assignment);
                })
              }
            >
              Create New Agent
            </button>
          </section>
          {!!assignments.length && (
            <section aria-label="Manage Assigned Agents">
              <h3>Manage Assigned Agents</h3>
              {assignments.map((assignment) => (
                <article
                  className="entity-agent-assignment"
                  key={assignment.id}
                >
                  <strong>
                    {agents.find((agent) => agent.id === assignment.agentId)
                      ?.displayName ?? assignment.agentId}
                  </strong>
                  <div>
                    <button
                      disabled={busy}
                      onClick={() =>
                        void perform(async () => {
                          setState(
                            await api.openEntityAgent({
                              vaultPath,
                              assignmentId: assignment.id,
                            }),
                          );
                        })
                      }
                    >
                      Chat Agent
                    </button>
                    <button
                      disabled={busy}
                      onClick={() =>
                        void perform(() => openWorkbench(assignment))
                      }
                    >
                      Open Workbench
                    </button>
                    <button
                      disabled={busy}
                      onClick={() =>
                        void perform(async () => {
                          await api.removeEntityAgent({
                            vaultPath,
                            assignmentId: assignment.id,
                          });
                          await refreshAssignments();
                        })
                      }
                    >
                      Unassign
                    </button>
                  </div>
                </article>
              ))}
            </section>
          )}
        </>
      )}
    </dialog>
  );
}
