# Safe Entity deletion

WorldView Entity deletion uses a backend-generated impact preview followed by exact display-name confirmation. The renderer submits only the stable Entity ID, typed name, and preview fingerprint; the backend re-reads the current records, checks authorization again, and rejects a changed plan before mutation.

The plan builder lives in `electron/domains/entity/safety/`. Cross-domain cleanup remains in `electron/application/workflows/entity-lifecycle/remove-entity.cjs`, with assignment cleanup injected from the Agent service and Identity cleanup handled by the Backend Identity snapshot store. The Agent assignment queue stays held from final preview validation through Entity-record deletion, preventing an assignment queued concurrently from becoming orphaned.

Deletion order:

1. Remove relationships that reference the Entity.
2. Remove its Knowledge Index.
3. Remove its Identity snapshots, chunks, current pointer, and last-attempt metadata.
4. Detach Agent assignment associations.
5. Remove the Entity record last.

Original Vault files, reusable Agent definitions, assignment chat histories, and shared Identity engine metadata are preserved. Cleanup spans separate stores and is not transactional: errors report completed and failed stages, and Identity cleanup errors warn that scoped files may have been partially removed. A new preview can be requested while the Entity record remains; there is no undo/rollback.
