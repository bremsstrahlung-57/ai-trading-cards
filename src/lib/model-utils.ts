import type { AiModelCard, CardTier, EraId, ProviderId } from "@/types/model";

import { powerBands } from "./tiers.mjs";

export const TIER_ORDER: CardTier[] = ["origin", ...powerBands.map(band => band.id)];

export const TIER_META = Object.fromEntries([
  ["origin", { label: "Origin", ruleSummary: "A lasting honor for models that changed how people build or use AI." }],
  ...powerBands.map(({ id, label, min }, index) => {
    const max = index === 0 ? 100 : powerBands[index - 1].min - 1;
    return [id, { label, ruleSummary: `Power ${min}–${max}` }];
  }),
]) as Record<CardTier, { label: string; ruleSummary: string }>;

export interface ProviderTheme {
  id: ProviderId;
  label: string;
  short: string;
  accent: string;
  bgTint: string;
}

export const PROVIDER_THEMES: Record<ProviderId, ProviderTheme> = {
  tencent: { id: "tencent", label: "Tencent", short: "HY", accent: "#3274f6", bgTint: "" },
  xiaomi: { id: "xiaomi", label: "Xiaomi", short: "Mi", accent: "#ff6900", bgTint: "" },
  thinkingmachines: { id: "thinkingmachines", label: "Thinking Machines", short: "TM", accent: "#686868", bgTint: "" },
  inclusionai: { id: "inclusionai", label: "InclusionAI", short: "IN", accent: "#42a6fa", bgTint: "" },
  ifm: { id: "ifm", label: "Institute of Foundation Models", short: "K2", accent: "#3044c8", bgTint: "" },
  reflection: { id: "reflection", label: "Reflection", short: "R", accent: "#278747", bgTint: "" },
  openai: {
    id: "openai",
    label: "OpenAI",
    short: "OAI",
    accent: "#10b981",
    bgTint: "from-emerald-500/20 via-teal-500/10 to-slate-900/90",
  },
  anthropic: {
    id: "anthropic",
    label: "Anthropic",
    short: "ANT",
    accent: "#f97316",
    bgTint: "from-orange-500/20 via-amber-500/10 to-slate-900/90",
  },
  google: {
    id: "google",
    label: "Google DeepMind",
    short: "GDM",
    accent: "#3b82f6",
    bgTint: "from-blue-500/20 via-indigo-500/10 to-slate-900/90",
  },
  meta: {
    id: "meta",
    label: "Meta AI",
    short: "META",
    accent: "#06b6d4",
    bgTint: "from-cyan-500/20 via-blue-500/10 to-slate-900/90",
  },
  deepseek: {
    id: "deepseek",
    label: "DeepSeek",
    short: "DS",
    accent: "#6366f1",
    bgTint: "from-indigo-500/20 via-violet-500/10 to-slate-900/90",
  },
  qwen: {
    id: "qwen",
    label: "Alibaba Qwen",
    short: "QWEN",
    accent: "#a855f7",
    bgTint: "from-purple-500/20 via-fuchsia-500/10 to-slate-900/90",
  },
  "x-ai": {
    id: "x-ai",
    label: "xAI",
    short: "xAI",
    accent: "#e2e8f0",
    bgTint: "from-slate-400/20 via-zinc-500/10 to-slate-900/90",
  },
  mistral: {
    id: "mistral",
    label: "Mistral AI",
    short: "MST",
    accent: "#f59e0b",
    bgTint: "from-amber-500/20 via-red-500/10 to-slate-900/90",
  },
  moonshot: {
    id: "moonshot",
    label: "Moonshot AI",
    short: "KIMI",
    accent: "#ec4899",
    bgTint: "from-pink-500/20 via-rose-500/10 to-slate-900/90",
  },
  "z-ai": {
    id: "z-ai",
    label: "Z.ai (Zhipu)",
    short: "Z.AI",
    accent: "#14b8a6",
    bgTint: "from-teal-500/20 via-cyan-500/10 to-slate-900/90",
  },
  minimax: {
    id: "minimax",
    label: "MiniMax",
    short: "MM",
    accent: "#f43f5e",
    bgTint: "from-rose-500/20 via-orange-500/10 to-slate-900/90",
  },
  nvidia: {
    id: "nvidia",
    label: "NVIDIA",
    short: "NVDA",
    accent: "#84cc16",
    bgTint: "from-lime-500/20 via-emerald-500/10 to-slate-900/90",
  },
  cohere: {
    id: "cohere",
    label: "Cohere",
    short: "COH",
    accent: "#38bdf8",
    bgTint: "from-sky-500/20 via-teal-500/10 to-slate-900/90",
  },
  liquid: { id: "liquid", label: "Liquid AI", short: "LQ", accent: "#bb66ef", bgTint: "" },
  upstage: { id: "upstage", label: "Upstage", short: "UP", accent: "#5985ff", bgTint: "" },
  stepfun: { id: "stepfun", label: "StepFun", short: "SF", accent: "#eb6581", bgTint: "" },
  amazon: {
    id: "amazon",
    label: "Amazon",
    short: "AWS",
    accent: "#eab308",
    bgTint: "from-yellow-500/20 via-amber-500/10 to-slate-900/90",
  },
};

export const ERA_META: Record<EraId, { label: string; years: string }> = {
  genesis: { label: "Genesis Era", years: "2018–2023" },
  multimodal: { label: "Multimodal Boom", years: "2024" },
  reasoning: { label: "Reasoning & MoE", years: "2024–2025" },
  frontier: { label: "Agentic Frontier", years: "2026" },
};

export function formatContextWindow(tokens: number): string {
  if (tokens >= 1_000_000) {
    const m = tokens / 1_000_000;
    return Number.isInteger(m) ? `${m}M` : `${m.toFixed(2).replace(/\.?0+$/, "")}M`;
  }
  if (tokens >= 1000) {
    const k = Math.round(tokens / 1000);
    return `${k}K`;
  }
  return `${tokens}`;
}

export function formatPriceCompact(
  pricing: AiModelCard["pricingPerMillion"]
): string {
  if (!pricing || (pricing.input == null && pricing.output == null)) {
    return "Open / N/A";
  }
  if (pricing.input === 0 && pricing.output === 0) {
    return "Free";
  }
  const fmt = (v: number | null) => {
    if (v == null) return "—";
    if (v < 0.1) return `$${v.toFixed(2)}`;
    if (v < 10) return `$${Number(v.toFixed(2))}`;
    return `$${Math.round(v)}`;
  };
  return `${fmt(pricing.input)} / ${fmt(pricing.output)}`;
}

export function formatParametersShort(params: string): string {
  return params
    .replace(" active MoE)", " act.)")
    .replace(" (Rumored)", " (Est.)");
}

export function getModalityBadges(model: AiModelCard): string[] {
  const badges: string[] = [];
  if (model.inputModalities.includes("image")) badges.push("Vision");
  if (model.inputModalities.includes("audio")) badges.push("Audio");
  if (model.inputModalities.includes("video")) badges.push("Video");
  if (model.inputModalities.includes("file")) badges.push("PDF/Files");
  if (model.outputModalities.includes("image")) badges.push("Image Gen");
  if (badges.length === 0) badges.push("Text Only");
  return badges;
}
