import type { EntityAgentBridge } from "./entity-agents";

export type ModelMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};
export type ModelRequest = {
  id: string;
  model: string;
  messages: ModelMessage[];
  format?: Record<string, unknown>;
  contextWindow?: number;
  settings?: ModelSettings;
  signal?: AbortSignal;
  onContent?: (content: string) => void;
};
export type ModelErrorCode =
  | "CONTEXT_INSUFFICIENT"
  | "MODEL_PULL_FAILED"
  | "AUTH_REQUIRED"
  | "AUTH_INVALID"
  | "AUTH_STORAGE_UNAVAILABLE"
  | "RATE_LIMITED"
  | "PROVIDER_OFFLINE"
  | "REMOTE_TIMEOUT"
  | "REMOTE_SERVER_ERROR"
  | "REMOTE_REQUEST_INVALID"
  | "REMOTE_CONTENT_BLOCKED"
  | "MODEL_UNAVAILABLE"
  | "MODEL_INVALID_REQUEST"
  | "MODEL_CONTEXT_INVALID"
  | "MODEL_CONTEXT_TOO_LARGE"
  | "MODEL_RUN_RECORD_INVALID"
  | "MODEL_RUN_RECORD_EXISTS"
  | "MODEL_RUN_RECORD_NOT_FOUND"
  | "MODEL_RUN_RECORD_FAILED"
  | "MODEL_OFFLINE"
  | "MODEL_NOT_INSTALLED"
  | "MODEL_NOT_FOUND"
  | "MODEL_TIMEOUT"
  | "MODEL_CANCELLED"
  | "MODEL_INVALID_RESPONSE"
  | "PROVIDER_ERROR"
  | "MODEL_INTERNAL_ERROR"
  | "MODEL_BUSY"
  | "MODEL_RESTART_REQUIRED"
  | "MODEL_STORAGE_INVALID"
  | "MODEL_STORAGE_FAILED"
  | "MODEL_INTERRUPTED";
export type ModelRuntimeErrorValue = {
  code: ModelErrorCode;
  message: string;
  details: Record<string, unknown>;
};
export type LocalModel = {
  name: string;
  model: string;
  size: number;
  digest: string;
  modifiedAt: string | null;
  family: string | null;
  parameterSize: string | null;
  quantization: string | null;
  contextLength: number | null;
  outputLimit?: number | null;
  capabilities: string[];
};
export type ModelStatus = {
  provider: "ollama";
  endpoint: string;
  online: boolean;
  checkedAt: string;
  models: LocalModel[];
  error: ModelRuntimeErrorValue | null;
};
export type ModelSourceReference = {
  sourceId: string;
  relativePath: string;
  contentHash: string;
};
export type ModelAvailableSourceReference = {
  sourceId: string;
  relativePath: string;
  contentHash: string | null;
};
export type ModelResponse = {
  id: string;
  provider: string;
  model: string;
  content: string;
  sources: ModelSourceReference[];
  finishReason: string;
  createdAt: string;
  usage: {
    promptTokens: number | null;
    completionTokens: number | null;
    totalDurationNs: number | null;
  };
};
export type ContextModelResult = ModelResponse & {
  scopeId: string;
  scopeMode: "active-context";
  scopeManifestVersion: string;
  promptVersion: string;
};
export type ModelRunStatus = "succeeded" | "failed";
export type ModelRunErrorValue = {
  code: ModelErrorCode;
  message: string;
  details: Record<string, unknown>;
};
export type ModelRunRecord = {
  schemaVersion: 1;
  runId: string;
  status: ModelRunStatus;
  startedAt: string;
  completedAt: string;
  durationMs: number;
  scope: { id: string; mode: string; manifestVersion: string } | null;
  provider: string;
  model: string;
  promptVersion: string | null;
  userMessage: string;
  sourcesAvailable: ModelAvailableSourceReference[];
  sourcesActuallyRead: ModelSourceReference[];
  response: string | null;
  finishReason: string | null;
  usage: ModelResponse["usage"] | null;
  error: ModelRunErrorValue | null;
};
export type ModelConnectivityTest = ModelResponse & {
  passed: boolean;
  expected: "ORBISTRY ONLINE";
};
export interface ModelProvider {
  complete(request: ModelRequest): Promise<ModelResponse>;
}

export type ContextIdentity = {
  id: string;
  mode: "active-context";
  sources: ModelSourceReference[];
};
export type ChatMessage = {
  standalone?: boolean;
  provider?: string;
  id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  runId?: string;
  userMessageId?: string;
  sources?: ModelSourceReference[];
  model?: string;
};
export type ChatAttempt = {
  requestId: string;
  runId: string;
  userMessageId: string;
  status: "pending" | "succeeded" | "failed" | "cancelled" | "interrupted";
  error: ModelRuntimeErrorValue | null;
};
export type Conversation = {
  agentId?: string;
  schemaVersion: 1 | 2 | 3 | 4 | 6 | 7;
  standalone?: boolean;
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  contextIdentity: ContextIdentity;
  messages: ChatMessage[];
  attempts: ChatAttempt[];
};
export type AgentNodeKind =
  | "Context"
  | "Personality"
  | "Skill"
  | "LLM"
  | "Workflow"
  | "Knowledge"
  | "Output";
export type AgentConstructionConfig = {
  displayName: string;
  description: string;
  personality: string;
  instructions: string;
  nodes: {
    id: string;
    kind: AgentNodeKind;
    x: number;
    y: number;
    config: {
      maxTokens?: number;
      instructions?: string;
      providerId?: ModelSettings["providerId"];
      modelId?: string;
      skillId?: "knowledge-consolidation";
      mode?: "bound-only" | "single-pass" | "preview-only" | "text";
    };
  }[];
  edges: { from: string; to: string }[];
};
export type AgentConstructionInput = {
  id: string;
  action: "draft" | "apply";
  expectedRevision: number;
  config: AgentConstructionConfig;
  avatarDataUrl?: string | null;
  bannerDataUrl?: string | null;
  wallpaperDataUrl?: string | null;
  appearance?: AgentAppearanceOptions;
};
export type AgentAppearanceOptions = {
  wallpaperMode: "none" | "dots" | "image";
  dim: number;
  fontSize: 14 | 15 | 16 | 18;
};
export type AgentAppearance = AgentAppearanceOptions & {
  banner: { type: "local-asset"; assetId: string } | null;
  wallpaper: { type: "local-asset"; assetId: string } | null;
  bannerUrl: string | null;
  wallpaperUrl: string | null;
};
export type AgentConfig = {
  id: string;
  displayName: string;
  avatar:
    | { type: "letter"; letter: string }
    | { type: "local-asset"; assetId: string };
  avatarUrl: string | null;
  appearance: AgentAppearance;
  customInstructions: string;
  description: string;
  personality: string;
  runtimeInstructions: string;
  runtimeModel: { providerId?: ModelSettings["providerId"]; modelId?: string };
  construction: {
    revision: number;
    draftRevision: number;
    activeRevision: number;
    draft: AgentConstructionConfig;
    active: AgentConstructionConfig | null;
    draftAvatar: AgentConfig["avatar"];
    draftAvatarUrl: string | null;
    draftAppearance: AgentAppearance;
    log: {
      revision: number;
      action: "draft" | "apply" | "profile";
      at: string;
    }[];
  };
  skills: string[];
  availableSkills: string[];
  protectedInstructions: string;
  policyVersion: string;
  mode: "strict-context-analysis";
  createdAt: string;
  updatedAt: string;
};
export type RuntimeStatus = {
  message?: string;
  startedAt?: number;
  progress?: { current: number; total?: number; unit: string };
  context?: { sourceCount: number; estimatedTokens?: number };
};
export type ModelPullStatus = RuntimeStatus & {
  model: string;
  phase: "model-pulling" | "model-installed" | "cancelled" | "error";
  error?: string;
};
export type ChatState =
  | "CONTEXT_TOO_LARGE"
  | "CONTEXT_READING"
  | "CONTEXT_READY"
  | "CONTEXT_INSUFFICIENT"
  | "LIMITED_CONTEXT"
  | "MODEL_CHECKING"
  | "MODEL_READY"
  | "CANCELLED"
  | "REMOTE_CONNECTING"
  | "IDLE"
  | "CONTEXT_NEEDED"
  | "MODEL_OFFLINE"
  | "MODEL_MISSING"
  | "MODEL_LOADING"
  | "READY"
  | "PREPARING_CONTEXT"
  | "GENERATING"
  | "VALIDATING"
  | "RECORDING"
  | "CANCELLING"
  | "ERROR"
  | "RESTART_REQUIRED";
export type ModelSettings = {
  schemaVersion: 1;
  providerId: "ollama" | "gemini" | "nvidia" | "openrouter" | "huggingface";
  modelId: string | null;
  contextWindow: number;
  outputLimit: number;
  temperature: number;
  streaming: boolean;
  keepAliveSeconds: number;
  loadTimeoutMs: number;
  inactivityTimeoutMs: number;
  absoluteTimeoutMs: number;
};
export type ModelDescriptor = {
  providerId: ModelSettings["providerId"];
  modelId: string;
  displayName: string;
  location: "local" | "remote";
  installed: boolean;
  available: boolean;
  active: boolean;
  profile: string;
  recommended: boolean;
  capabilities: string[];
  contextLength: number | null;
  outputLimit?: number | null;
  warnings: string[];
  inputUsdPerMillion?: number | null;
  outputUsdPerMillion?: number | null;
};
export type ProviderStatus = {
  id: ModelSettings["providerId"];
  displayName: string;
  location: "local" | "remote";
  online: boolean;
  error: ModelRuntimeErrorValue | null;
  configured: boolean;
  secureStorageAvailable?: boolean;
};
export type RegistryState = {
  providers: ProviderStatus[];
  online: boolean;
  error: ModelRuntimeErrorValue | null;
  settings: ModelSettings;
  models: ModelDescriptor[];
};
export type ChatRequest = {
  conversationId: string;
  requestId: string;
  userMessage: string;
  retryOf?: string;
};
export type ChatRun = Omit<ModelRunRecord, "schemaVersion" | "status"> & {
  schemaVersion: 2;
  status: "succeeded" | "failed" | "cancelled";
  conversationId: string;
  requestId: string;
  contextIdentity: ContextIdentity;
  settings: ModelSettings;
  diagnostics: Record<string, unknown>;
};
export type ChatResult = { conversation: Conversation; run: ChatRun | null };
export type ChatEvent = {
  requestId: string;
  conversationId: string;
  runId: string;
  state: ChatState;
  status?: RuntimeStatus;
  content?: string;
  conversation?: Conversation;
  error?: ModelRuntimeErrorValue;
  diagnostics?: Record<string, unknown>;
};
export interface ProviderUsageSnapshot {
  status:
    | "unconfigured"
    | "loading"
    | "ready"
    | "stale"
    | "offline"
    | "unauthorized"
    | "rate_limited"
    | "unsupported"
    | "error";
  provider: ModelSettings["providerId"];
  safeKeyAlias: string | null;
  limitUsd: number | null;
  remainingUsd: number | null;
  usedUsdThisPeriod: number | null;
  resetCadence: "daily" | "weekly" | "monthly" | "none" | "unknown";
  resetAt?: string | null;
  accountCreditsRemainingUsd: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  tokenMeasurementScope: string | null;
  dataSource: "current_key" | "management_key" | "local_meter" | "none";
  fetchedAt: string | null;
  errorMessage?: string;
}
export type OpenRouterUsageSnapshot = ProviderUsageSnapshot & {
  provider: "openrouter";
};

export interface AiBridge extends EntityAgentBridge {
  connectCredential(input: { apiKey: string }): Promise<ProviderConnection>;
  getVaultIdentity?(): Promise<{ vaultPath: string }>;
  listAgents?(): Promise<AgentConfig[]>;
  deleteAgent?(input: { id: string }): Promise<boolean>;
  createAgent?(input: {
    name: string;
    creationId: string;
  }): Promise<AgentConfig>;
  saveAgentConstruction?(input: AgentConstructionInput): Promise<AgentConfig>;
  proposeKnowledge?(input: {
    runId: string;
    extraction: unknown;
  }): Promise<unknown>;
  retrieveKnowledge?(input: {
    conversationId: string;
    query: { entity: string; topic: string; period: string; maxTokens: number };
  }): Promise<unknown>;
  providerUsage(input?: {
    refresh?: boolean;
    agentId?: string;
  }): Promise<ProviderUsageSnapshot>;
  openRouterUsage(input?: {
    refresh?: boolean;
  }): Promise<OpenRouterUsageSnapshot>;
  onUsageChanged(callback: () => void): () => void;
  getAgent(id?: string): Promise<AgentConfig>;
  saveAgent(input: {
    id: string;
    customInstructions: string;
    avatarDataUrl?: string | null;
  }): Promise<AgentConfig>;
  chooseAgentAvatar(): Promise<string | null>;
  chooseAgentBackdrop?(kind: "banner" | "wallpaper"): Promise<string | null>;
  pullModel(model: string): Promise<ModelPullStatus>;
  pullStatus(): Promise<ModelPullStatus[]>;
  cancelPull(model: string): Promise<void>;
  onPull(callback: (status: ModelPullStatus) => void): () => void;
  checkRemoteModel(input: {
    providerId: "gemini" | "nvidia" | "openrouter";
    model: string;
  }): Promise<ModelCheckResult>;
  stopModelChecks(): Promise<void>;
  checkNvidiaModel(model: string): Promise<{
    model: string;
    passed: boolean;
    latencyMs: number;
    checkedAt: string;
    message: string;
    code?: string;
  }>;
  handshake(version: number): Promise<{ apiVersion: number }>;
  getStatus(): Promise<ModelStatus>;
  listModels(): Promise<LocalModel[]>;
  testModel(model: string): Promise<ModelConnectivityTest>;
  models(): Promise<RegistryState>;
  settings(input: Partial<ModelSettings>): Promise<ModelSettings>;
  saveCredential(input: {
    providerId: "gemini" | "nvidia" | "openrouter";
    apiKey: string;
  }): Promise<{ configured: boolean; secureStorageAvailable: boolean }>;
  removeCredential(input: {
    providerId: "gemini" | "nvidia" | "openrouter";
  }): Promise<{ configured: boolean; secureStorageAvailable: boolean }>;
  listConversations(): Promise<Conversation[]>;
  createConversation(input: {
    agentId?: string;
    creationId: string;
  }): Promise<Conversation>;
  renameConversation(input: {
    conversationId: string;
    title: string;
  }): Promise<Conversation>;
  deleteConversation(id: string): Promise<void>;
  deleteMessage?(input: {
    conversationId: string;
    messageId: string;
  }): Promise<Conversation>;
  clearConversations(): Promise<void>;
  resumeConversation(id: string): Promise<Conversation>;
  gatewayActivity(id: string): Promise<Record<string, unknown>[]>;
  chat(input: ChatRequest): Promise<ChatResult>;
  cancel(requestId?: string): Promise<boolean>;
  onEvent(callback: (event: ChatEvent) => void): () => void;
}
export type ProviderVerification =
  | "unrecognized"
  | "ambiguous"
  | "identified_unverified"
  | "verified"
  | "invalid"
  | "unreachable";
export type CredentialScope =
  "user_byok" | "developer_local" | "managed_server";
export type ProviderConnection = {
  providerId: "gemini" | "nvidia" | "openrouter" | null;
  state: ProviderVerification;
  saved: boolean;
  credentialScope: "user_byok";
  message: string;
};
export type ModelCheckResult = {
  providerId: "gemini" | "nvidia" | "openrouter";
  model: string;
  passed: boolean;
  latencyMs: number;
  checkedAt: string;
  message: string;
  code?: string;
};
