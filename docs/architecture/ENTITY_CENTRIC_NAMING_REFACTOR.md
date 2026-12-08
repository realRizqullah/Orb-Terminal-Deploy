# Entity-Centric Naming Refactor

Date: 2026-12-08

## Summary

Refactored the Entity and WorldView implementation so canonical types, session state, persistence helpers, and lifecycle operations communicate Entity-oriented responsibilities.

The visual representation may still use presentation terms such as chip, platform, and chip renderer. These terms describe geometry or presentation and do not represent a separate domain identity.

## Naming Changes

| Current or former name | Canonical name                | Responsibility                                           |
| ---------------------- | ----------------------------- | -------------------------------------------------------- |
| `WorldViewChip`        | `WorldViewEntity`             | WorldView entity snapshot type                           |
| `ChipDraft`            | `EntityDraft`                 | Editable Entity draft                                    |
| `ChipDialog`           | `EntityDialog`                | Entity create/edit interface                             |
| `chip-session.ts`      | `entity-session.ts`           | Entity and relationship session state                    |
| `chips.ts`             | `entities.ts`                 | Entity layout, overlap, tag, and draft helpers           |
| `getSessionChips`      | `getSessionEntities`          | Read the session Entity snapshot                         |
| `getServerChips`       | `getServerEntities`           | Read the server-safe Entity snapshot                     |
| `subscribeChips`       | `subscribeEntities`           | Subscribe to Entity snapshot changes                     |
| `addSessionChip`       | `addSessionEntity`            | Add an Entity to session state                           |
| `moveSessionChip`      | `moveSessionEntity`           | Move an Entity                                           |
| `updateSessionChip`    | `updateSessionEntity`         | Update Entity metadata                                   |
| `removeSessionChip`    | `removeSessionEntity`         | Delete an Entity only after backend confirmation         |
| `replaceChipSources`   | `replaceEntitySources`        | Refresh resolved Entity source metadata                  |
| `persistChip`          | `persistEntity`               | Queue an Entity metadata save                            |
| `saveWorldViewChip`    | `entitySaveWorldViewRecord`   | Save one Entity WorldView record                         |
| `readWorldViewChip`    | `entityReadWorldViewRecord`   | Read one Entity WorldView record                         |
| `deleteWorldViewChip`  | `entityDeleteWorldViewRecord` | Delete one Entity WorldView record                       |
| `validateChip`         | `validateEntityRecord`        | Validate persisted Entity presentation and placement     |
| `saveChip`             | `entitySaveWorldView`         | Save an Entity through the WorldView service             |
| `deleteChip`           | `entityDeleteRecord`          | Delete the Entity record during Entity lifecycle cleanup |
| `removeEntity`         | `entityDelete`                | Coordinate backend Entity deletion                       |

## Entity Deletion Lifecycle

The lifecycle now uses domain-oriented responsibility names:

1. `entityValidateForDelete`
2. `entityConnectionFilterForDelete`
3. `entityDeleteConnection`
4. `entityDeleteKnowledge`
5. `entityDeleteRecord`

Independent Connection operations remain distinct and retain independent-domain responsibility:

- `connectionCreate`
- `connectionUpdate`
- `connectionDelete`

The existing `disconnect` service operation remains the independent backend entry for deleting one named relationship.

## Persistence and IPC Compatibility

No persisted schema migration was performed.

Existing Markdown frontmatter remains `entity_id` and existing Entity index and Connector JSON locations remain unchanged.

Compatibility aliases remain only where existing code or IPC consumers may still use legacy names:

- `WorldViewState.chips` remains alongside canonical `WorldViewState.entities`.
- `WorldViewRequest.chip` remains alongside canonical `WorldViewRequest.entity`.
- `worldview-store.cjs` exports legacy `readWorldViewChip`, `saveWorldViewChip`, and `deleteWorldViewChip` aliases.
- The legacy Connector finder remains as an alias while the canonical name is `entityConnectionFilterForDelete`.
- The persisted IPC operation names `save`, `delete`, and `load` remain unchanged.

The save IPC accepts canonical `input.entity` and legacy `input.chip`. The load IPC returns canonical `entities` and the compatibility `chips` snapshot.

## Files Affected

- [WorldViewService.cjs](../../electron/domains/worldview/services/WorldViewService.cjs)
- [WorldViewRepository.cjs](../../electron/domains/worldview/repositories/WorldViewRepository.cjs)
- [legacy-connection-store.cjs](../../electron/domains/worldview/repositories/legacy-connection-store.cjs)
- [worldview-store.cjs](../../electron/domains/entity/worldview-store.cjs)
- [worldview-ipc.cjs](../../electron/core/ipc/worldview-ipc.cjs)
- [entity-session.ts](../../features/worldview/entity-session.ts)
- [entities.ts](../../features/worldview/entities.ts)
- [worldview.tsx](../../features/worldview/worldview.tsx)
- [entity-dialog.tsx](../../features/entities/entity-dialog.tsx)
- Related Entity, WorldView, and session tests

Visual modules and names that continue to describe rendering are intentionally retained:

- `chip-renderer.ts`
- `chip-labels.ts`
- `chip-images.ts`
- `chip-colors.ts`
- `chip-icon.ts`
- `ChipPreview`
- `CHIP_THICKNESS`
- `CHIP_HALF_SIZE`

These references describe visual platform/presentation geometry, not the Entity domain identity.

## Validation

Validation completed:

- TypeScript `tsc --noEmit`: passed
- 25 focused Entity, Connector, WorldView, and session tests: passed
- Full test suite: 353 passed, 0 failed
- Repository formatting check: reports existing formatting issues in 20 files, including files touched by this refactor
- Touched refactor files were formatted with Prettier

## Compatibility Risks

- Third-party desktop bridge consumers using `WorldViewRequest.chip` or `WorldViewState.chips` are supported through compatibility aliases.
- Persisted filenames, YAML fields, Connector JSON, and IPC operation names were not migrated.
- Legacy visual terminology remains in renderer and CSS names because it describes UI presentation rather than domain identity.
