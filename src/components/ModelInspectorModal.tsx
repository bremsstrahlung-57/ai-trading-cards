"use client";

import { useLayoutEffect, useRef } from "react";
import {
  Check,
  Cpu,
  ExternalLink,
  Layers,
  Plus,
  ChartNoAxesColumn,
  X,
} from "lucide-react";
import type { AiModelCard } from "@/types/model";
import { artificialAnalysisLink } from "@/lib/artificial-analysis";
import {
  TIER_META,
  formatPriceCompact,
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
  const analysis = artificialAnalysisLink(model.id);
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
      className="model-inspector console-ui"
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
      <div className="model-inspector-body">
        {/* Header */}
        <div className="file-header">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-bold text-slate-400">
                CARD #{model.cardNumber}
              </span>
              <span className="console-tier">
                {tierMeta.label}
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <ProviderCrest provider={model.provider} size={26} />
              <h2 id="inspector-title" className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {model.name}
              </h2>
            </div>

            <p className="text-sm text-slate-400">
              {model.providerLabel} · <time className="whitespace-nowrap font-mono text-slate-200">{model.releaseDate}</time>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCompare(model)}
              className="console-action" aria-pressed={isCompared}
            >
              {isCompared ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {isCompared ? "Remove from deck" : "Add to deck"}
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close inspector"
              className="file-close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Two-column body */}
        <div className="file-layout">
          {/* Left column: Artwork + Core Specs */}
          <div className="file-specs">
            <ModelArtwork model={model} />
            <dl className="file-scores">
              <div><dt>Power / 100</dt><dd>{model.powerRating}</dd></div>
              <div><dt>AA Index</dt><dd>{model.abilityScore?.toFixed(1) ?? "—"}</dd></div>
            </dl>

            <div className="file-section space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-300">
                <Cpu className="h-4 w-4 text-cyan-300" />
                <span>Specifications</span>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-sm text-slate-400">Parameters</dt>
                  <dd className="mt-0.5 font-mono font-bold text-white">{model.parameters}</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">Architecture</dt>
                  <dd className="mt-0.5 font-mono font-bold text-slate-200">{model.architectureType}</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">Context Window</dt>
                  <dd className="mt-0.5 font-mono font-bold text-cyan-200">
                    {model.contextLength.toLocaleString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">Max Output</dt>
                  <dd className="mt-0.5 font-mono font-bold text-slate-200">
                    {model.maxOutputTokens
                      ? model.maxOutputTokens.toLocaleString()
                      : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">API / 1M in · out</dt>
                  <dd className="mt-0.5 font-mono font-bold text-emerald-300">
                    {formatPriceCompact(model.pricingPerMillion)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-400">Weights</dt>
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
                  className="inline-flex items-center gap-1.5 border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-sm text-emerald-200 hover:bg-emerald-400/20"
                >
                  <span>View on Hugging Face</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Modalities */}
            <div className="file-section">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-300">
                <Layers className="h-4 w-4 text-violet-300" />
                <span>Capabilities</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {model.isReasoning && (
                  <span className="border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 text-sm font-medium text-violet-200">
                    Reasoning
                  </span>
                )}
              </div>
              <p className="mt-2.5 font-mono text-sm text-slate-400">
                Input: {model.inputModalities.join(" + ")} → Output: {model.outputModalities.join(" + ")}
              </p>
            </div>
          </div>

          {/* Description and benchmarks */}
          <div className="file-analysis">
            <div className="file-section">
              <p className="text-base leading-relaxed text-slate-200">{model.description}</p>
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer font-bold">Why {tierMeta.label}?</summary>
                <p className="mt-1 text-slate-300">{model.tierReason}</p>
              </details>
              <div className="flex flex-wrap gap-x-5">
                {model.source === "openrouter" && (
                  <a className="model-source" href={`https://openrouter.ai/${model.id}`} target="_blank" rel="noreferrer">
                    View on OpenRouter <ExternalLink size={14} />
                  </a>
                )}
                <a className="model-source" href={analysis.href} target="_blank" rel="noreferrer">
                  {analysis.label} <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Artificial Analysis Sub-Benchmarks */}
            <div className="file-section">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-300">
                  <ChartNoAxesColumn className="h-4 w-4 text-amber-300" />
                  <span>Artificial Analysis Benchmarks</span>
                </div>
              </div>

              {aaEntries.length > 0 ? (
                <div className="mt-3.5 space-y-2.5">
                  {aaEntries.map((item) => {
                    const pct = Math.min(100, Math.round((item.value / 75) * 100));
                    return (
                      <div key={item.key}>
                        <div className="benchmark-row">
                          <span className="text-slate-300">{item.label}</span>
                          <span className="font-mono font-bold text-white">{item.value.toFixed(1)}</span>
                        </div>
                        <div className="score-track">
                          <div
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-400">
                  {model.source === "historical"
                    ? "Historical milestone released prior to Artificial Analysis Intelligence Index v4."
                    : "No additional benchmark scores in this snapshot."}
                </p>
              )}
            </div>

            {/* Design Arena Rankings */}
            {model.designArenaTop.length > 0 && (
              <div className="file-section">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                  Top Design Arena Rankings
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {model.designArenaTop.map((d) => (
                    <div
                      key={d.category}
                      className="border border-white/10 bg-slate-950/60 px-3 py-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          {d.category}
                        </span>
                        <span className="bg-amber-400/20 px-1.5 py-0.5 font-mono text-base font-bold text-amber-200">
                          #{d.rank}
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-lg font-bold text-white">
                        {d.elo} ELO
                      </div>
                      <div className="font-mono text-xs text-slate-400">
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
