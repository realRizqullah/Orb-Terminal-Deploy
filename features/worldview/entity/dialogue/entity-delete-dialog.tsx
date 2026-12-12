"use client";

import { useEffect, useRef } from "react";
import type { EntityDeletionPreview } from "../../../../types/worldview";

export function EntityDeleteDialog({
  preview,
  typedName,
  pending,
  onNameChange,
  onCancel,
  onConfirm,
}: Readonly<{
  preview: EntityDeletionPreview;
  typedName: string;
  pending: boolean;
  onNameChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}>) {
  const dialog = useRef<HTMLDialogElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    nameInput.current?.focus();
    return () => {
      if (element.open) element.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="worldview-delete-dialog"
      aria-labelledby="worldview-delete-title"
      aria-describedby="worldview-delete-description"
      onCancel={(event) => {
        event.preventDefault();
        if (!pending) onCancel();
      }}
    >
      <h2 id="worldview-delete-title">Delete {preview.entityName}?</h2>
      <p id="worldview-delete-description">
        This permanently removes the Entity and its linked Orbistry records. The
        operation cannot be undone.
      </p>
      <ul className="worldview-delete-impact">
        <li>{preview.connections.length} related connection(s)</li>
        <li>
          {preview.sources.length} assigned Vault file(s); original files remain
        </li>
        <li>
          Knowledge Index:{" "}
          {preview.knowledgeIndex.exists
            ? `${preview.knowledgeIndex.menuCount} menu(s)`
            : "none"}
        </li>
        <li>
          Backend Identity:{" "}
          {preview.identity.hasIdentityRecords
            ? `${preview.identity.snapshotCount} snapshot(s), ${preview.identity.chunkCount} chunk(s)${preview.identity.lastAttemptExists ? ", and last attempt metadata" : ""}`
            : "none"}
        </li>
        <li>
          {preview.agentAssignmentCount} Agent assignment(s) will be detached
        </li>
      </ul>
      <p>Agent definitions and assignment chat histories will be kept.</p>
      {preview.connections.length > 0 && (
        <details>
          <summary>Connections being removed</summary>
          <ul>
            {preview.connections.map((connection) => (
              <li key={connection.id}>{connection.name}</li>
            ))}
          </ul>
        </details>
      )}
      {preview.sources.length > 0 && (
        <details>
          <summary>Vault files that remain in place</summary>
          <ul>
            {preview.sources.map((source) => (
              <li key={source.sourceId}>{source.filename}</li>
            ))}
          </ul>
        </details>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onConfirm();
        }}
      >
        <label htmlFor="worldview-delete-name">
          Type <strong>{preview.entityName}</strong> to confirm
        </label>
        <input
          ref={nameInput}
          id="worldview-delete-name"
          autoComplete="off"
          value={typedName}
          onChange={(event) => onNameChange(event.currentTarget.value)}
          disabled={pending}
        />
        <div className="worldview-delete-actions">
          <button type="button" onClick={onCancel} disabled={pending}>
            Cancel
          </button>
          <button
            type="submit"
            className="danger"
            disabled={pending || typedName !== preview.entityName}
          >
            {pending ? "Deleting…" : "Delete Entity"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
