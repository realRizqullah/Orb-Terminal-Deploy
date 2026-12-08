"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type SyntheticEvent,
  type MouseEvent,
} from "react";
import {
  DEFAULT_CHIP_COLOR,
  parseEntityTags,
  suggestEntityTags,
  type EntityDraft,
  type WorldViewEntity,
} from "../worldview/entities";
import { normalizeChipColor } from "../worldview/chip-colors";
import { readChipIcon } from "./chip-icon";
import { ColorWheel } from "./color-wheel";

/** Stages a stable entity key, editable local tag suggestions, icon and color before confirmed creation/editing. */
export function EntityDialog({
  entity,
  onSave,
  onClose,
}: Readonly<{
  /** Existing Entity when editing; absent when the parent opens the create flow. */
  entity?: WorldViewEntity;
  /** Parent callback: WorldView routes this draft to its create or update action. */
  onSave: (draft: EntityDraft) => void;
  /** Parent callback that closes the dialog without itself changing Entity data. */
  onClose: () => void;
}>) {
  /** Ref attached to <dialog>; the effect opens it modally and cleanup closes it. */
  const dialogRef = useRef<HTMLDialogElement>(null);

  /** Ref attached to the file input so Remove can clear the browser's selected-file value. */
  const fileInputRef = useRef<HTMLInputElement>(null);

  /** Prevents a second submit while this dialog remains open after the first callback. */
  const submitted = useRef(false);

  /** Token for icon reads; changing it invalidates stale async reads and reads after close. */
  const uploadVersion = useRef(0);

  /** Validation/image error rendered in the form's role=alert message. */
  const [error, setError] = useState("");

  /** Staged PNG data URL used by the preview and included in the draft passed to onSave. */
  const [iconImage, setIconImage] = useState(entity?.iconImage);

  /** Staged color controlled by ColorWheel and read again from the form on submit. */
  const [color, setColor] = useState(entity?.color ?? DEFAULT_CHIP_COLOR);

  /** Disables image selection and submission while readChipIcon decodes the chosen file. */
  const [readingImage, setReadingImage] = useState(false);

  /** Stable Entity ID shown read-only in the form; generated once for a new dialog. */
  const [entityKey, setEntityKey] = useState(entity?.id ?? "");

  /** Controlled Tags input; suggestions and manual edits both update this value. */
  const [tags, setTags] = useState(entity?.tags.join(", ") ?? "");

  /** Status text below Generate tags, explaining whether suggestions were added. */
  const [generationStatus, setGenerationStatus] = useState("");

  /** Opens the dialog, creates a key for a new Entity, and restores focus on unmount. */
  useEffect(function openDialog() {
    const dialog = dialogRef.current!;
    const previous = document.activeElement;
    if (!entity) setEntityKey(crypto.randomUUID());
    dialog.showModal();
    return function closeDialog() {
      uploadVersion.current += 1;
      dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, []);

  /** Button action shared by Cancel and native dialog cancellation. */
  function closeDialog(): void {
    onClose();
  }

  /** Submit action for Create Entity / Save Changes; passes the validated draft to the parent. */
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (submitted.current || readingImage || !entityKey) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) {
      setError("Enter a entity name.");
      return;
    }

    try {
      // The parent creates or updates the Entity and queues persistence; this handler does not await disk.
      const validColor = normalizeChipColor(String(data.get("color") ?? ""));
      submitted.current = true;
      onSave({
        id: entityKey,
        name,
        icon: "",
        iconImage,
        color: validColor,
        category: String(data.get("category") ?? "").trim() || undefined,
        tags: parseEntityTags(tags),
      });
      closeDialog();
    } catch (cause) {
      submitted.current = false;
      setError(
        cause instanceof Error ? cause.message : "Could not save this entity.",
      );
    }
  }

  /** Handles native dialog cancellation so the parent owns closing it. */
  function handleDialogCancel(event: SyntheticEvent<HTMLDialogElement>): void {
    event.preventDefault();
    closeDialog();
  }

  /** Clears a displayed validation error when the user edits the form. */
  function clearError(): void {
    if (error) setError("");
  }

  /** Generate tags button: updates the editable Tags field from form values and assigned filenames. */
  function handleGenerateTags(event: MouseEvent<HTMLButtonElement>): void {
    const data = new FormData(event.currentTarget.form!);
    const current = parseEntityTags(tags);
    const next = suggestEntityTags(
      String(data.get("name") ?? ""),
      String(data.get("category") ?? ""),
      entity?.sources?.map(
        /** Uses assigned filename metadata without loading source contents. */ (
          source,
        ) => source.filename,
      ) ?? [],
      current,
    );
    setTags(next.join(", "));
    const added = next.length - current.length;
    setGenerationStatus(
      added
        ? `Added ${added} suggested tag${added === 1 ? "" : "s"}. Review and edit before saving.`
        : "No new suggestions. Add a name, category or assigned files, or edit tags directly.",
    );
  }

  /** Tags input: stores manual edits and clears the previous suggestion status. */
  function handleTagsChange(event: ChangeEvent<HTMLInputElement>): void {
    setTags(event.target.value);
    setGenerationStatus("");
  }

  /** Upload icon input: decodes locally and ignores results from stale or canceled reads. */
  async function handleIconUpload(
    event: ChangeEvent<HTMLInputElement>,
  ): Promise<void> {
    const file = event.target.files?.[0];
    if (!file) return;

    const version = ++uploadVersion.current;
    setReadingImage(true);
    setError("");
    try {
      const image = await readChipIcon(file);
      if (version === uploadVersion.current) setIconImage(image);
    } catch (cause) {
      if (version === uploadVersion.current)
        setError(
          cause instanceof Error ? cause.message : "Could not read this image.",
        );
    } finally {
      if (version === uploadVersion.current) setReadingImage(false);
    }
  }

  /** Remove image button: clears preview and input so the same file can be selected again. */
  function handleRemoveIcon(): void {
    uploadVersion.current += 1;
    setReadingImage(false);
    setIconImage(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <dialog
      ref={dialogRef}
      className="worldview-entity-dialog"
      aria-labelledby="entity-dialog-title"
      aria-describedby="entity-session-notice"
      onCancel={handleDialogCancel}
    >
      <form onSubmit={handleSubmit} onInput={clearError}>
        <h2 id="entity-dialog-title">
          {entity ? "Edit Entity" : "Add Entity"}
        </h2>
        <p id="entity-session-notice">
          Entitys and file assignments are saved in Universe.
        </p>
        <label>
          Entity name
          <input
            name="name"
            autoFocus
            required
            maxLength={80}
            defaultValue={entity?.name ?? ""}
            placeholder="Name your entity"
          />
        </label>
        <label>
          Entity key
          <input
            name="entityKey"
            value={entityKey}
            readOnly
            spellCheck={false}
          />
        </label>
        <fieldset>
          <div className="worldview-icon-upload">
            <label>
              Upload icon
              <input
                ref={fileInputRef}
                type="file"
                aria-label="Upload icon"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleIconUpload}
                disabled={readingImage}
              />
              <small>PNG, JPEG, WebP · up to 5 MB</small>
            </label>
          </div>
          {iconImage && (
            <div className="worldview-upload-preview">
              <img
                src={iconImage}
                alt="Custom entity icon preview"
                width={40}
                height={40}
              />
              <button type="button" onClick={handleRemoveIcon}>
                Remove image
              </button>
            </div>
          )}
          {readingImage && <span role="status">Reading icon…</span>}
        </fieldset>
        {/* ColorWheel emits selected hex values into the state consumed by handleSubmit. */}
        <ColorWheel value={color} onChange={setColor} />
        <div className="worldview-entity-metadata">
          <label>
            Category (optional)
            <input
              name="category"
              maxLength={80}
              defaultValue={entity?.category ?? ""}
              placeholder="e.g. Research"
            />
          </label>
          <label>
            Tags (optional)
            <input
              name="tags"
              maxLength={500}
              value={tags}
              onChange={handleTagsChange}
              placeholder="Separate tags with commas"
            />
          </label>
        </div>
        <div className="worldview-tag-generation">
          <button type="button" onClick={handleGenerateTags}>
            Generate tags
          </button>
          <small>Uses the name, category and assigned filenames.</small>
        </div>
        {generationStatus && <p role="status">{generationStatus}</p>}
        {error && (
          <p className="worldview-form-error" role="alert">
            {error}
          </p>
        )}
        <div className="worldview-dialog-actions">
          <button type="button" onClick={closeDialog}>
            Cancel
          </button>
          <button type="submit" disabled={readingImage || !entityKey}>
            {entity ? "Save Changes" : "Create Entity"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
