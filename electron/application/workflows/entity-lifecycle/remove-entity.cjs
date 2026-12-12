/** Coordinates safe Entity removal across relationship, Knowledge and Entity persistence ports. */
async function removeEntityWorkflow(
  entityId,
  {
    validateEntity,
    findConnections,
    deleteConnection,
    deleteKnowledge,
    deleteIdentity,
    detachAgentAssignments,
    deleteEntityRecord,
  },
) {
  await validateEntity(entityId);
  const connections = await findConnections(entityId);

  let deletedConnections = 0;
  for (const connection of connections) {
    try {
      await deleteConnection(connection);
      deletedConnections += 1;
    } catch (error) {
      const detail =
        error instanceof Error ? error.message : "Unknown storage error.";
      throw new Error(
        `Entity "${entityId}" deletion stopped after removing ${deletedConnections} of ${connections.length} related connections. The remaining connections, Knowledge index, Backend Identity data, Agent assignments, and Entity index were left intact. Connection "${connection.id}" could not be deleted: ${detail}`,
      );
    }
  }

  try {
    await deleteKnowledge(entityId);
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown storage error.";
    throw new Error(
      `Removed ${deletedConnections} related connection(s), but could not delete the Knowledge index for Entity "${entityId}"; its Backend Identity data, Agent assignments, and Entity index were left intact: ${detail}`,
    );
  }

  try {
    await deleteIdentity(entityId);
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown storage error.";
    throw new Error(
      `Removed ${deletedConnections} related connection(s) and the Knowledge index for Entity "${entityId}", but Backend Identity cleanup did not complete; some Identity files may already have been removed. Its Agent assignments and Entity index were left intact. Review a fresh preview before retrying: ${detail}`,
    );
  }

  let detachedAssignments;
  try {
    detachedAssignments = await detachAgentAssignments(entityId);
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown storage error.";
    throw new Error(
      `Removed ${deletedConnections} related connection(s), the Knowledge index, and Backend Identity data for Entity "${entityId}", but could not detach its Agent assignments; its Entity index was left intact: ${detail}`,
    );
  }

  try {
    return await deleteEntityRecord(entityId);
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown storage error.";
    throw new Error(
      `Removed ${deletedConnections} related connection(s), the Knowledge index, Backend Identity data, and ${detachedAssignments} Agent assignment(s) for Entity "${entityId}", but could not delete its Entity index: ${detail}`,
    );
  }
}

module.exports = { removeEntityWorkflow };
