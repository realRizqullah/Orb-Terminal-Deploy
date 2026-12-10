# Entity-Centric Naming Refactor

Date: 2026-12-08

## Summary

Refactored the Entity and WorldView implementation so canonical types, session state, persistence helpers, and lifecycle operations communicate Entity-oriented responsibilities.

The visual representation may still use presentation terms such as chip, platform, and chip renderer. These terms describe geometry or presentation and do not represent a separate domain identity.

## Naming Changes

| Current or former name    | Canonical name                   | Responsibility                                           |
| ------------------------- | -------------------------------- | -------------------------------------------------------- |
| `WorldViewChip`           | `WorldViewEntity`                | WorldView entity snapshot type                           |
| `ChipDraft`               | `EntityDraft`                    | Editable Entity draft                                    |
| `ChipDialog`              | `EntityDialog`                   | Entity create/edit interface                             |
| `chip-session.ts`         | `worldview-session.ts`           | WorldView and relationship session state                 |
| `chips.ts`                | `entities.ts`                    | Entity layout, overlap, tag, and draft helpers           |
| `getSessionChips`         | `sessionGetEntities`             | Read the session Entity snapshot                         |
| `getServerChips`          | `serverGetEntities`              | Read the server-safe Entity snapshot                     |
| `subscribeChips`          | `sessionSubscribeEntities`       | Subscribe to Entity snapshot changes                     |
| `addSessionChip`          | `sessionAddEntity`               | Add an Entity to session state                           |
| `moveSessionChip`         | `sessionMoveEntity`              | Move an Entity                                           |
| `updateSessionChip`       | `sessionUpdateEntity`            | Update Entity metadata                                   |
| `removeSessionChip`       | `sessionRemoveEntity`            | Delete an Entity only after backend confirmation         |
| `replaceChipSources`      | `sessionReplaceEntitySources`    | Refresh resolved Entity source metadata                  |
| `getSessionConnectors`    | `sessionGetConnectors`           | Read session relationship snapshots                      |
| `getServerConnectors`     | `serverGetConnectors`            | Read the server-safe relationship snapshot               |
| `addSessionConnector`     | `sessionAddConnector`            | Add a relationship to session state                      |
| `updateSessionConnector`  | `sessionUpdateConnector`         | Persist a relationship edit                              |
| `removeSessionConnector`  | `sessionRemoveConnector`         | Remove a relationship from session state                 |
| `getWorldViewPersistence` | `sessionGetWorldViewPersistence` | Read session persistence status                          |
| `getServerPersistence`    | `serverGetWorldViewPersistence`  | Read server-safe persistence status                      |
| `loadWorldViewSession`    | `sessionLoadWorldView`           | Restore a Universe's session snapshot                    |
| `retryWorldViewWrites`    | `sessionRetryWorldViewWrites`    | Retry failed writes or reload                            |
| `requireWorldViewBridge`  | `worldViewRequireBridge`         | Require the desktop WorldView bridge                     |
| `flushWorldViewWrites`    | `sessionFlushWorldViewWrites`    | Wait for queued WorldView writes                         |
| `persistChip`             | `persistEntity`                  | Queue an Entity metadata save                            |
| `saveWorldViewChip`       | `entitySaveWorldViewRecord`      | Save one Entity WorldView record                         |
| `readWorldViewChip`       | `entityReadWorldViewRecord`      | Read one Entity WorldView record                         |
| `deleteWorldViewChip`     | `entityDeleteWorldViewRecord`    | Delete one Entity WorldView record                       |
| `validateChip`            | `validateEntityRecord`           | Validate persisted Entity presentation and placement     |
| `saveChip`                | `entitySaveWorldView`            | Save an Entity through the WorldView service             |
| `deleteChip`              | `entityDeleteRecord`             | Delete the Entity record during Entity lifecycle cleanup |
| `removeEntity`            | `entityDelete`                   | Coordinate backend Entity deletion                       |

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

The WorldView contract now uses Entity names exclusively:

- `WorldViewState` returns `entities`; the `chips` compatibility snapshot was removed.
- `WorldViewRequest` accepts `entity`; the `chip` compatibility field was removed.
- `worldview-store.cjs` exports only Entity-oriented record operations; legacy `WorldViewChip` aliases were removed.
- The legacy Connector finder remains as an alias while the canonical name is `entityConnectionFilterForDelete`.
- Persisted IPC operation names `save`, `delete`, and `load` remain unchanged.

The save IPC accepts `input.entity`, and the load IPC returns `entities`. UI-internal chip terminology remains for visual/rendering concepts and does not form part of this serialized contract.

## Files Affected

- [WorldViewService.cjs](../../../electron/domains/worldview/services/WorldViewService.cjs)
- [WorldViewRepository.cjs](../../../electron/domains/worldview/repositories/WorldViewRepository.cjs)
- [legacy-connection-store.cjs](../../../electron/domains/worldview/repositories/legacy-connection-store.cjs)
- [worldview-store.cjs](../../../electron/domains/entity/worldview-store.cjs)
- [worldview-ipc.cjs](../../../electron/core/ipc/worldview-ipc.cjs)
- [worldview-session.ts](../../../features/worldview/backend/worldview-session.ts)
- [entities.ts](../../../features/worldview/entity/entities.ts)
- [worldview.tsx](../../../features/worldview/worldview.tsx)
- [Entity UI](../../../features/worldview/entity/)
- [Entity interface](../../../features/worldview/entity/interface/)
- [Entity dialogs and controls](../../../features/worldview/entity/dialogue/)
- [Assigned Agent UI](../../../features/worldview/entity/agents/)
- [Knowledge Cards and readers](../../../features/worldview/entity/knowledge/)
- Related Entity, WorldView, and session tests

Visual modules and names that continue to describe rendering are intentionally retained:

- `interface/entity-renderer.ts`
- `interface/entity-labels.ts`
- `entity-images.ts`
- `entity-colors.ts`
- `dialogue/chip-icon.ts`
- `EntityPreview`
- `ENTITY_THICKNESS`
- `ENTITY_HALF_SIZE`

These references describe visual platform/presentation geometry, not the Entity domain identity.

## Validation

Validation completed:

- `npm run typecheck`: passed
- Full test suite: 356 passed, 0 failed
- Targeted Entity, WorldView, and retired-conversation tests: passed
- Prettier check for changed files: passed
- `git diff --check`: passed

## Compatibility Risks

- Consumers using `WorldViewRequest.chip`, `WorldViewState.chips`, or the removed `WorldViewChip` store aliases must migrate to the Entity contract.
- Persisted filenames, YAML fields, Connector JSON, and IPC operation names were not migrated.
- Legacy visual terminology remains in renderer and CSS names because it describes UI presentation rather than domain identity.
