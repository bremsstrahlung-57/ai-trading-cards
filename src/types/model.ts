export type CardTier = "mythic" | "legendary" | "epic" | "rare" | "uncommon" | "common" | "origin";

export type ProviderId =
  | "tencent"
  | "xiaomi"
  | "thinkingmachines"
  | "inclusionai"
  | "ifm"
  | "reflection"
  | "openai"
  | "anthropic"
  | "google"
  | "meta"
  | "deepseek"
  | "qwen"
  | "x-ai"
  | "mistral"
  | "moonshot"
  | "z-ai"
  | "minimax"
  | "nvidia"
  | "cohere"
  | "liquid"
  | "stepfun"
  | "upstage"
  | "amazon";

export type EraId = "genesis" | "multimodal" | "reasoning" | "frontier";

export interface DesignArenaScore {
  category: string;
  elo: number;
  rank: number;
  winRate: number;
}

export interface AABenchmarks {
  intelligence: number | null;
  coding: number | null;
  agentic: number | null;
  engineering: number | null;
  finance: number | null;
  strategy: number | null;
  legal: number | null;
  healthcare: number | null;
  economics: number | null;
  cyber: number | null;
  openness: number | null;
}

export interface AiModelCard {
  cardNumber: string;
  id: string;
  name: string;
  provider: ProviderId;
  providerLabel: string;
  releaseDate: string;
  year: number;
  era: EraId;
  tier: CardTier;
  originTitle?: string;
  tierReason: string;
  description: string;
  abilityScore: number | null;
  powerRating: number;
  contextLength: number;
  maxOutputTokens: number | null;
  parameters: string;
  parametersBillions: number | null;
  architectureType: "Dense" | "MoE" | "Hybrid" | "Transformer" | "Proprietary" | "Unknown";
  inputModalities: string[];
  outputModalities: string[];
  isMultimodal: boolean;
  isReasoning: boolean;
  isOpenWeight: boolean;
  huggingFaceId: string | null;
  pricingPerMillion: {
    input: number | null;
    output: number | null;
  } | null;
  aaBenchmarks: AABenchmarks | null;
  designArenaTop: DesignArenaScore[];
  highlights: string[];
  source: "historical" | "openrouter" | "artificial-analysis";
}
