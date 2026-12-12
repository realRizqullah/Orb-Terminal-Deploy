"use client";
import { useEffect, useRef, useState } from "react";
import type { AgentConfig } from "../../../../types/ai";
import type {
  AgentAssignment,
  AssignmentContext,
} from "../../../../types/entity-agents";
import type { WorldViewEntity } from "../entities";
import "./entity-agents.css";

/** Manages assignment references; assigned chat and Workbench are opened by the application shell. */
export function EntityAgentsDialog({
  entity,
  vaultPath,
  onClose,
  onChanged,
  onWorkbench,
  onChatAgent,
  onCreateAgent,
}: {
  entity: WorldViewEntity;
  vaultPath: string;
  onClose: () => void;
  onChanged: (assignments: AgentAssignment[]) => void;
  onWorkbench: (agentId: string, context: AssignmentContext) => Promise<void>;
  onChatAgent: (assignmentId: string) => void;
  onCreateAgent: (name: string, creationId: string) => Promise<boolean>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lock = useRef(false);
  const creationAttempt = useRef<{ name: string; id: string } | null>(null);
  const [agents, setAgents] = useState<AgentConfig[]>([]);
  const [assignments, setAssignments] = useState<AgentAssignment[]>([]);
  const [selectedAgent, setSelectedAgent] = useState("");
  const [newName, setNewName] = useState("");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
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
              <article className="entity-agent-assignment" key={assignment.id}>
                <strong>
                  {agents.find((agent) => agent.id === assignment.agentId)
                    ?.displayName ?? assignment.agentId}
                </strong>
                <div>
                  <button
                    disabled={busy}
                    onClick={() => {
                      onChatAgent(assignment.id);
                      onClose();
                    }}
                  >
                    Open in AGENT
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
    </dialog>
  );
}
