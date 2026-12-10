"use client";

import { useState } from "react";
import type { WorldViewEntity } from "../entities";

/** Lists current WorldView entities without reading sources; selection delegates to the existing camera controls. */
export function EntitySidebar({
  entities,
  selectedId,
  disabled,
  onSelect,
}: Readonly<{
  entities: readonly WorldViewEntity[];
  selectedId?: string;
  disabled: boolean;
  onSelect: (id: string) => void;
}>) {
  const [minimized, setMinimized] = useState(false);
  return (
    <aside
      className={`worldview-entity-sidebar${minimized ? " is-minimized" : ""}`}
      aria-label="WorldView entities"
    >
      <header>
        <strong>
          Entities <span>{entities.length}</span>
        </strong>
        <button
          type="button"
          aria-expanded={!minimized}
          aria-controls="worldview-entity-list"
          aria-label={minimized ? "Expand entity list" : "Minimize entity list"}
          onClick={() => setMinimized(!minimized)}
        >
          {minimized ? "+" : "−"}
        </button>
      </header>
      <div
        id="worldview-entity-list"
        className="worldview-entity-list"
        hidden={minimized}
      >
        {entities.length === 0 && <p>No entities yet.</p>}
        {entities.map((entity) => (
          <button
            key={entity.id}
            type="button"
            disabled={disabled}
            aria-pressed={selectedId === entity.id}
            onClick={() => onSelect(entity.id)}
            title={`Center ${entity.name}`}
          >
            <span
              className="worldview-entity-list-icon"
              style={{ backgroundColor: entity.color }}
            >
              {entity.iconImage ? (
                <img src={entity.iconImage} alt="" />
              ) : (
                entity.icon || entity.name.slice(0, 1)
              )}
            </span>
            <span className="worldview-entity-list-name">{entity.name}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
