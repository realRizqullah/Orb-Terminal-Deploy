"use client";

import { useState, useSyncExternalStore } from "react";
import {
  getServerEntities,
  getSessionEntities,
  subscribeEntities,
} from "./entity-session";

/** Searches names and user-authored tags already loaded in WorldView. */
export function WorldSearch({
  disabled,
  onSelect,
}: Readonly<{
  vaultPath: string | null;
  disabled: boolean;
  onSelect: (id: string) => void;
}>) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const chips = useSyncExternalStore(
    subscribeEntities,
    getSessionEntities,
    getServerEntities,
  );
  const normalized = query.trim().toLocaleLowerCase();
  const results = normalized
    ? chips.filter(
        (chip) =>
          chip.name.toLocaleLowerCase().includes(normalized) ||
          chip.tags.some((tag) => tag.toLocaleLowerCase().includes(normalized)),
      )
    : [];

  return (
    <div className="worldview-search" aria-label="WorldView search">
      <div className="worldview-search-bar">
        <span className="worldview-search-icon" aria-hidden="true" />
        <input
          role="combobox"
          aria-label="Search WorldView"
          placeholder="Search tags or entities"
          value={query}
          maxLength={500}
          disabled={disabled}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(Boolean(query.trim()))}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
            if (event.key === "Enter" && results.length === 1) {
              onSelect(results[0].id);
              setOpen(false);
            }
          }}
          aria-expanded={open && Boolean(normalized)}
          autoComplete="off"
          spellCheck={false}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            aria-label="Clear WorldView search"
          >
            ×
          </button>
        )}
      </div>
      {open && normalized && (
        <div className="worldview-search-dropdown">
          {results.length === 0 ? (
            <p role="status">No entities match “{query}”.</p>
          ) : (
            <ul className="worldview-search-results" role="listbox">
              {results.map((chip) => (
                <li key={chip.id}>
                  <button
                    type="button"
                    role="option"
                    onClick={() => {
                      onSelect(chip.id);
                      setOpen(false);
                    }}
                  >
                    <strong>{chip.name}</strong>
                    <span>
                      {chip.tags
                        .filter((tag) =>
                          tag.toLocaleLowerCase().includes(normalized),
                        )
                        .map((tag) => `#${tag}`)
                        .join(" ")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
