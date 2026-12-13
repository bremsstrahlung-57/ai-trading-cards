"use client";

import { useLayoutEffect, useRef } from "react";
import {
  Award,
  Check,
  Cpu,
  ExternalLink,
  Layers,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import type { AiModelCard } from "@/types/model";
import {
  ERA_META,
  TIER_META,
  formatContextWindow,
  formatPriceCompact,
  getModalityBadges,
} from "@/lib/model-utils";
import { ProviderCrest } from "./ProviderCrest";
import { ModelArtwork } from "./ModelArtwork";

interface ModelInspectorModalProps {
  model: AiModelCard | null;
  source?: DOMRect;
  isCompared: boolean;
  onToggleCompare: (model: AiModelCard) => void;
  onClose: () => void;
}

const AA_LABELS: Array<{ key: keyof NonNullable<AiModelCard["aaBenchmarks"]>; label: string }> = [
  { key: "intelligence", label: "Intelligence Index" },
  { key: "engineering", label: "Engineering" },
  { key: "strategy", label: "Strategy & Ops" },
  { key: "finance", label: "Finance & Accounting" },
  { key: "legal", label: "Legal" },
  { key: "economics", label: "Economics" },
  { key: "healthcare", label: "Healthcare & Medical" },
  { key: "cyber", label: "Cybersecurity" },
  { key: "openness", label: "Openness" },
  { key: "coding", label: "Coding Index" },
  { key: "agentic", label: "Agentic Index" },
];

export function ModelInspectorModal({
  model,
  source,
  isCompared,
  onToggleCompare,
  onClose,
}: ModelInspectorModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!model || !dialog) return;

    const trigger = document.activeElement;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    let opening: Animation | undefined;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const target = dialog.getBoundingClientRect();
      const x = source ? source.x + source.width / 2 - (target.x + target.width / 2) : 0;
      const y = source ? source.y + source.height / 2 - (target.y + target.height / 2) : 12;
      const scale = source ? Math.min(source.width / target.width, source.height / target.height, 1) : 0.96;
      opening = dialog.animate(
        [{ transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0.72 }, { transform: "none", opacity: 1 }],
        { duration: source ? 440 : 280, easing: "cubic-bezier(.2, .75, .25, 1)" },
      );
    }

    return () => {
      opening?.cancel();
      dialog.close();
      // fixed: removing the dialog can clear the browser's stored return focus.
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [model, source]);

  if (!model) return null;

  const tierMeta = TIER_META[model.tier];
  const eraMeta = ERA_META[model.era];
  const modalities = getModalityBadges(model);
  const aaEntries = model.aaBenchmarks
    ? AA_LABELS.filter(({ key }) => model.aaBenchmarks?.[key] != null).map(({ key, label }) => ({
        key,
        label,
        value: model.aaBenchmarks![key] as number,
      }))
    : [];

  return (
    <dialog
      ref={dialogRef}
      className="model-inspector"
      data-tier={model.tier}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      aria-labelledby="inspector-title"
    >
      <div className="model-inspector-body p-5 sm:p-7">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-slate-400">
                CARD #{model.cardNumber}
              </span>
              <span className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${tierMeta.badgeClass}`}>
                {tierMeta.rankCode} · {tierMeta.label.toUpperCase()}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                {eraMeta.label} ({eraMeta.years})
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <ProviderCrest provider={model.provider} size={26} />
              <h2 id="inspector-title" className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {model.name}
              </h2>
            </div>

            <p className="text-sm text-slate-400">
              {model.providerLabel} · Released <span className="font-mono text-slate-200">{model.releaseDate}</span> ·{" "}
              <span className="font-mono text-slate-300">{model.id}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCompare(model)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isCompared
                  ? "border-cyan-400/60 bg-cyan-400/20 text-cyan-100"
                  : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              {isCompared ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {isCompared ? "In Compare Deck" : "Add to Compare"}
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close inspector"
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Two-column body */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left column: Artwork + Core Specs */}
          <div className="space-y-4 lg:col-span-5">
            <ModelArtwork model={model} />

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Cpu className="h-4 w-4 text-cyan-300" />
                <span>Card Specifications</span>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500">Parameters</dt>
                  <dd className="mt-0.5 font-mono font-bold text-white">{model.parameters}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500">Architecture</dt>
                  <dd className="mt-0.5 font-mono font-bold text-slate-200">{model.architectureType}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500">Context Window</dt>
                  <dd className="mt-0.5 font-mono font-bold text-cyan-200">
                    {model.contextLength.toLocaleString()} ({formatContextWindow(model.contextLength)})
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500">Max Output</dt>
                  <dd className="mt-0.5 font-mono font-bold text-slate-200">
                    {model.maxOutputTokens
                      ? `${model.maxOutputTokens.toLocaleString()} (${formatContextWindow(model.maxOutputTokens)})`
                      : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500">API Pricing (/1M)</dt>
                  <dd className="mt-0.5 font-mono font-bold text-emerald-300">
                    {formatPriceCompact(model.pricingPerMillion)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500">Weights</dt>
                  <dd className="mt-0.5 font-semibold text-slate-200">
                    {model.isOpenWeight ? "Open-Weight" : "Proprietary"}
                  </dd>
                </div>
              </dl>

              {model.huggingFaceId && (
                <a
                  href={`https://huggingface.co/${model.huggingFaceId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs text-emerald-200 hover:bg-emerald-400/20"
                >
                  <span>HF: {model.huggingFaceId}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Modalities */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Layers className="h-4 w-4 text-violet-300" />
                <span>Multimodal Capabilities</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {modalities.map((m) => (
                  <span
                    key={m}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {m}
                  </span>
                ))}
                {model.isReasoning && (
                  <span className="rounded-lg border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 text-xs font-medium text-violet-200">
                    Chain-of-Thought Reasoning
                  </span>
                )}
              </div>
              <p className="mt-2.5 font-mono text-[11px] text-slate-400">
                Input: {model.inputModalities.join(" + ")} → Output: {model.outputModalities.join(" + ")}
              </p>
            </div>
          </div>

          {/* Right column: Lore, Tier Reason, Benchmarks */}
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-sm leading-relaxed text-slate-200">{model.description}</p>
              {model.highlights.length > 0 && (
                <ul aria-label="Model highlights" className="mt-3 flex flex-wrap gap-2">
                  {model.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-md bg-white/10 px-2 py-1 text-xs text-slate-200">
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs text-amber-200">
                <Award className="h-4 w-4 shrink-0 text-amber-300" />
                <span>{model.tierReason}</span>
              </div>
            </div>

            {/* Artificial Analysis Sub-Benchmarks */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <span>Artificial Analysis Benchmarks</span>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Power Rating: <strong className="text-white">{model.powerRating}/100</strong>
                </span>
              </div>

              {aaEntries.length > 0 ? (
                <div className="mt-3.5 space-y-2.5">
                  {aaEntries.map((item) => {
                    const pct = Math.min(100, Math.round((item.value / 75) * 100));
                    return (
                      <div key={item.key}>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-300">{item.label}</span>
                          <span className="font-mono font-bold text-white">{item.value.toFixed(1)}</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full ${
                              item.key === "intelligence"
                                ? "bg-gradient-to-r from-amber-300 via-fuchsia-400 to-cyan-300"
                                : "bg-cyan-400/80"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-3 text-xs text-slate-400">
                  {model.source === "historical"
                    ? "Historical milestone released prior to Artificial Analysis Intelligence Index v4."
                    : "No Artificial Analysis Intelligence Index recorded in this OpenRouter snapshot."}
                </p>
              )}
            </div>

            {/* Design Arena Rankings */}
            {model.designArenaTop.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Top Design Arena Rankings
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {model.designArenaTop.map((d) => (
                    <div
                      key={d.category}
                      className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                          {d.category}
                        </span>
                        <span className="rounded bg-amber-400/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-200">
                          #{d.rank}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-sm font-bold text-white">
                        {d.elo} ELO
                      </div>
                      <div className="font-mono text-[10px] text-slate-400">
                        {d.winRate}% win rate
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
