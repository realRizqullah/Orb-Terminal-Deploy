import type { IdentityChunk } from "./backend-identity";

/** Saved association between one reusable Agent definition and one Entity. */
export type AgentAssignment = {
  id: string;
  entityId: string;
  agentId: string;
  createdAt: string;
};
/** Context used to open an assigned Agent from WorldView. */
export type AssignmentContext = {
  id: string;
  name: string;
  assignmentId: string;
  vaultPath: string;
};
export type AssignmentScope = { vaultPath: string; assignmentId: string };
/** Source citation metadata returned with an assigned Agent response. */
export type AgentEvidenceReference = Pick<
  IdentityChunk,
  | "chunkId"
  | "sourceId"
  | "sourceVersion"
  | "contentHash"
  | "headingPath"
  | "startLine"
  | "endLine"
  | "trust"
>;

/** Entity scoped chat state; it contains no Engine configuration or execution controls. */
export type EntityAgentState = {
  assignment: AgentAssignment;
  session: {
    assignmentId: string;
    entityId: string;
    agentId: string;
    messages: {
      id: string;
      role: "user" | "assistant";
      content: string;
      at: string;
      references?: AgentEvidenceReference[];
    }[];
    error: string | null;
  };
  context: {
    entity: {
      id: string;
      name: string;
      category: string | null;
      tags: string[];
    };
    identityStatus: "missing" | "stale" | "fresh";
    identityVersion: string | null;
    knowledge: { chunkCount: number; tokenEstimate: number } | null;
    knowledgeAccess: { connected: boolean; reason: string };
    referenceOnlyCount: number;
  };
  providerConfigured: boolean;
  providerId: string | null;
  modelId: string | null;
};

export interface EntityAgentBridge {
  clearEntityAgentChat(input: AssignmentScope): Promise<EntityAgentState>;
  listEntityAgents(input: {
    vaultPath: string;
    entityId?: string;
  }): Promise<AgentAssignment[]>;
  assignEntityAgent(input: {
    vaultPath: string;
    entityId: string;
    agentId: string;
  }): Promise<AgentAssignment>;
  removeEntityAgent(input: AssignmentScope): Promise<boolean>;
  openEntityAgent(input: AssignmentScope): Promise<EntityAgentState>;
  sendEntityAgent(
    input: AssignmentScope & {
      message: string;
      requestId?: string;
      retry?: boolean;
    },
  ): Promise<EntityAgentState>;
  retrieveEntityAgentKnowledge(
    input: AssignmentScope & { query: string; offset?: number; limit?: number },
  ): Promise<unknown>;
}
