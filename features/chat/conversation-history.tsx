"use client";
import { useEffect, useRef, useState } from "react";
import type { ChatController } from "./use-chat-runtime";
import { useConfirmation } from "../dialogs/use-confirmation";

export function ConversationHistory({
  chat,
  onCompose,
  workspace = false,
}: {
  chat: ChatController;
  onCompose: () => void;
  workspace?: boolean;
}) {
  const agentName = chat.agent?.displayName ?? "Orbistry Agent";
  const ownedConversations = chat.conversations.filter(
    (c) => (c.agentId ?? "wonnyy-agent") === chat.activeAgentId,
  );
  const [history, setHistory] = useState(false);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [edit, setEdit] = useState(false);
  const [editId, setEditId] = useState("");
  const creationId = useRef("");
  const dialog = useRef<HTMLDialogElement>(null);
  const { confirm, confirmation } = useConfirmation();
  useEffect(() => {
    if (chat.creatingChat) {
      creationId.current = crypto.randomUUID();
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [chat.creatingChat]);
  const startRename = (id: string, value: string) => {
    setEditId(id);
    setName(value);
    setEdit(true);
  };
  return (
    <section className="agent-session-controls" aria-label="Chat sessions">
      <div className="agent-session-heading">
        <strong title={chat.conversation?.title}>
          {chat.conversation?.title ?? "No active chat"}
        </strong>
        {chat.conversation && (
          <button
            disabled={chat.busy}
            onClick={() =>
              startRename(
                chat.conversation!.id,
                chat.conversation!.title,
              )
            }
          >
            Rename chat
          </button>
        )}
      </div>
      {!workspace && (
        <div className="chat-primary-actions">
          <button disabled={chat.busy} onClick={chat.newChat}>
            + New Chat
          </button>
          <button aria-expanded={history} onClick={() => setHistory(!history)}>
            History
          </button>
        </div>
      )}
      {edit && (
        <form
          className="agent-name-form"
          onSubmit={async (e) => {
            e.preventDefault();
            const saved = await chat.rename(name, editId);
            if (saved) setEdit(false);
          }}
        >
          <label>
            Chat title
            <input
              autoFocus
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  setEdit(false);
                }
              }}
            />
          </label>
          <button disabled={chat.busy || !name.trim()}>Save</button>
          <button type="button" onClick={() => setEdit(false)}>
            Cancel
          </button>
        </form>
      )}
      {history && (
        <div className="agent-history-drawer" aria-label="Conversation history">
          <input
            aria-label="Search chat titles"
            placeholder="Search chats"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {!ownedConversations.length && <p>No conversations yet</p>}
          {!!ownedConversations.length && (
            <button
              disabled={chat.busy}
              onClick={async () => {
                if (
                  await confirm(
                    `Clear all ${agentName} conversations? Separate audit records retain their questions and answers.`,
                    "Clear history",
                  )
                )
                  chat.remove(true);
              }}
            >
              Clear history
            </button>
          )}
          {ownedConversations
            .filter((c) => c.title.toLowerCase().includes(query.toLowerCase()))
            .map((c) => (
              <div
                key={c.id}
                data-conversation-id={c.id}
                className={
                  c.id === chat.conversation?.id
                    ? "agent-history-row active"
                    : "agent-history-row"
                }
              >
                <button
                  disabled={chat.busy}
                  aria-current={
                    c.id === chat.conversation?.id ? "true" : undefined
                  }
                  onClick={() => {
                    chat.selectChat(c.id);
                    setHistory(false);
                    onCompose();
                  }}
                >
                  <strong>{c.title}</strong>
                  <small>
                    {new Date(c.updatedAt).toLocaleString()}
                  </small>
                </button>
                <button
                  disabled={chat.busy}
                  aria-label={`Rename ${c.title}`}
                  onClick={() => startRename(c.id, c.title)}
                >
                  Rename
                </button>
                <button
                  disabled={chat.busy}
                  aria-label={`Delete ${c.title}`}
                  onClick={async () => {
                    if (
                      await confirm(
                        "Delete this conversation? Separate model audit records retain its questions and answers.",
                        "Delete conversation",
                      )
                    )
                      chat.remove(false, c.id);
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
        </div>
      )}
      <dialog
        ref={dialog}
        className="agent-create-dialog"
        aria-labelledby="agent-create-title"
        onCancel={(e) => {
          e.preventDefault();
          chat.cancelCreation();
        }}
      >
        <h2 id="agent-create-title">New {agentName} chat</h2>
        <p>
          Create a chat without attaching Vault documents.
        </p>
        <div className="agent-actions">
          <button
            disabled={chat.busy}
            onClick={() =>
              void chat.createChat(creationId.current).then(onCompose)
            }
          >
            Start Chat
          </button>
          <button onClick={chat.cancelCreation}>Cancel</button>
        </div>
      </dialog>
      {confirmation}
    </section>
  );
}
