import type { AiModelCard, CardTier, EraId, ProviderId } from "@/types/model";

export interface TierMeta {
  id: CardTier;
  label: string;
  rankCode: string;
  rankOrder: number;
  ruleSummary: string;
  badgeClass: string;
  borderGradient: string;
  glowColor: string;
  accentHex: string;
  holo: boolean;
}

export const TIER_META: Record<CardTier, TierMeta> = {
  mythic: {
    id: "mythic",
    label: "Mythic",
    rankCode: "S-TIER",
    rankOrder: 7,
    ruleSummary: "A turning point that changed how people use AI across many fields.",
    badgeClass:
      "bg-gradient-to-r from-amber-300 via-fuchsia-300 to-cyan-300 text-slate-950 font-black shadow-[0_0_14px_rgba(251,191,36,0.45)]",
    borderGradient:
      "from-amber-300/90 via-fuchsia-400/85 to-cyan-300/90",
    glowColor: "rgba(251, 191, 36, 0.28)",
    accentHex: "#fbbf24",
    holo: true,
  },
  legendary: {
    id: "legendary",
    label: "Legendary",
    rankCode: "A-TIER",
    rankOrder: 6,
    ruleSummary: "Landmark releases that set a standard for a whole category.",
    badgeClass:
      "bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-extrabold shadow-[0_0_12px_rgba(245,158,11,0.35)]",
    borderGradient: "from-amber-400/85 via-orange-400/80 to-yellow-300/80",
    glowColor: "rgba(245, 158, 11, 0.22)",
    accentHex: "#f59e0b",
    holo: true,
  },
  epic: {
    id: "epic",
    label: "Epic",
    rankCode: "B-TIER",
    rankOrder: 5,
    ruleSummary: "Standouts for a major advance in capability, access or cost.",
    badgeClass:
      "bg-gradient-to-r from-cyan-400 to-indigo-400 text-slate-950 font-extrabold",
    borderGradient: "from-cyan-400/75 via-sky-400/70 to-indigo-500/75",
    glowColor: "rgba(56, 189, 248, 0.20)",
    accentHex: "#38bdf8",
    holo: false,
  },
  rare: {
    id: "rare",
    label: "Rare",
    rankCode: "C-TIER",
    rankOrder: 4,
    ruleSummary: "Notable releases with a distinctive contribution to their model family.",
    badgeClass:
      "bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-bold",
    borderGradient: "from-emerald-400/65 via-teal-400/55 to-slate-500/60",
    glowColor: "rgba(52, 211, 153, 0.16)",
    accentHex: "#34d399",
    holo: false,
  },
  uncommon: {
    id: "uncommon", label: "Uncommon", rankCode: "D-TIER", rankOrder: 3,
    ruleSummary: "Focused improvements for a particular task or audience.",
    badgeClass: "", borderGradient: "", glowColor: "transparent", accentHex: "#8be4be", holo: false,
  },
  common: {
    id: "common", label: "Common", rankCode: "E-TIER", rankOrder: 2,
    ruleSummary: "Everyday options and smaller steps within an established line.",
    badgeClass: "", borderGradient: "", glowColor: "transparent", accentHex: "#d0d4df", holo: false,
  },
  origin: {
    id: "origin",
    label: "Origin",
    rankCode: "GENESIS",
    rankOrder: 1,
    ruleSummary: "Early milestones in model families and techniques, outside the rarity scale.",
    badgeClass:
      "bg-gradient-to-r from-stone-200 via-amber-200 to-amber-400 text-stone-950 font-extrabold",
    borderGradient: "from-amber-200/70 via-stone-400/65 to-amber-700/75",
    glowColor: "rgba(214, 179, 120, 0.20)",
    accentHex: "#d6b378",
    holo: false,
  },
};

export interface ProviderTheme {
  id: ProviderId;
  label: string;
  short: string;
  accent: string;
  bgTint: string;
}

export const PROVIDER_THEMES: Record<ProviderId, ProviderTheme> = {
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
