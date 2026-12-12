# Assigned Agent Chat Migration

## What changed

Direct chat with an Entity-assigned Agent now opens in the top-level **AGENT**
workspace instead of rendering a transcript and message composer inside the
WorldView **Assigned Agents** dialog.

The dialog remains responsible for assigning, creating, configuring, and
unassigning agents. Its former **Chat Agent** action is now **Open in AGENT**.
Selecting it hands the existing assignment ID to the application shell, closes
the dialog as WorldView is left, and navigates to AGENT. AGENT opens that
assignment's existing transcript and displays its direct chat composer.

## Runtime flow

1. `EntityAgentsDialog` calls `onChatAgent(assignment.id)` for the selected
   assignment, then closes.
2. `AppShell.openEntityAgentChat` stores that assignment ID as a short-lived
   navigation handoff and changes the active view to `agent`.
3. `AgentWorkspace` receives `initialAssignmentId`, calls the existing
   `openEntityAgent` bridge operation, and places the returned state in its
   assigned-chat view. The handoff is cleared after the open succeeds or fails.
4. Sending from AGENT continues through the existing `sendEntityAgent` bridge
   operation. Existing messages, retry IDs, evidence references, identity
   refresh, Knowledge-node requirements, and entity authorization remain owned
   by the current backend.

No chat/session storage format or backend permission behavior is changed.
Workbench remains a separate action for editing the reusable Agent.

## Changed files and responsibilities

- `features/worldview/entity/agents/entity-agents-dialog.tsx`
  - Removes the dialog-local transcript, state refresh, and message-send form.
  - Keeps assignment management and routes **Open in AGENT** through the
    application shell.
- `features/worldview/worldview.tsx`
  - Adds and forwards the assignment-chat navigation callback to the dialog.
- `app/app-shell.tsx`
  - Carries the selected assignment ID across the WorldView-to-AGENT navigation
    and clears the handoff after AGENT handles it.
- `features/agents/agent-workspace.tsx`
  - Opens a handed-off assignment as the active direct chat.
  - Identifies the empty direct-chat state as an assigned-agent chat rather than
    showing the Gateway welcome copy.
  - Labels the inspector action **Open assigned chat**.

## How to verify in the app

1. Open WorldView and an Entity's **Assigned Agents** dialog.
2. Click **Open in AGENT** for an existing assignment.
3. Confirm AGENT opens that assignment, displays its existing transcript and
   evidence references, and sends new messages in that same conversation.
4. Return to WorldView and confirm assign/create/workbench/unassign controls
   remain available, with no chat composer or transcript in the dialog.

## Validation

- `npm.cmd run typecheck`
- `node --test electron/ai/agents/entity-agents.test.cjs`

The UI handoff should also be checked using the manual steps above in the
desktop application.
