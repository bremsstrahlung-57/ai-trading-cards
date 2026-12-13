"use client";

import { useState } from "react";
import { ArrowLeftRight, ChevronDown, ChevronUp, Trash2, X } from "lucide-react";
import type { AiModelCard } from "@/types/model";
import {
  TIER_META,
  formatContextWindow,
  formatPriceCompact,
  getModalityBadges,
} from "@/lib/model-utils";
import { ProviderCrest } from "./ProviderCrest";

interface CompareDeckDrawerProps {
  models: AiModelCard[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onInspect: (model: AiModelCard) => void;
}

export function CompareDeckDrawer({
  models,
  onRemove,
  onClear,
  onInspect,
}: CompareDeckDrawerProps) {
  const [expanded, setExpanded] = useState(false);

  if (models.length === 0) return null;

  const bestAA = Math.max(...models.map((m) => m.abilityScore ?? -1));
  const bestCtx = Math.max(...models.map((m) => m.contextLength));
  const bestPwr = Math.max(...models.map((m) => m.powerRating));

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#090d18]/95 shadow-[0_-18px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        {/* Tray bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400/15 px-2.5 py-1 text-xs font-bold text-cyan-200 border border-cyan-400/30">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Compare Deck ({models.length}/3)
            </span>

            {models.map((m) => (
              <div
                key={m.id}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-100"
              >
                <ProviderCrest provider={m.provider} size={14} />
                <button
                  type="button"
                  onClick={() => onInspect(m)}
                  className="font-semibold hover:text-amber-200"
                >
                  {m.name}
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(m.id)}
                  aria-label={`Remove ${m.name}`}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-indigo-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-sm hover:brightness-110"
            >
              {expanded ? (
                <>
                  <span>Hide Matrix</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Compare Side-by-Side</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expanded Comparison Table */}
        {expanded && (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/75">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="p-3 font-semibold uppercase tracking-wider">Attribute</th>
                  {models.map((m) => (
                    <th key={m.id} className="p-3">
                      <div className="flex items-center gap-2">
                        <ProviderCrest provider={m.provider} size={16} />
                        <span className="text-sm font-bold text-white">{m.name}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="p-3 font-medium text-slate-400">Card Tier</td>
                  {models.map((m) => {
                    const t = TIER_META[m.tier];
                    return (
                      <td key={m.id} className="p-3">
                        <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${t.badgeClass}`}>
                          {t.rankCode} · {t.label.toUpperCase()}
                        </span>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-400">Ability Score (AA Index)</td>
                  {models.map((m) => (
                    <td
                      key={m.id}
                      className={`p-3 font-mono font-bold ${
                        m.abilityScore != null && m.abilityScore === bestAA
                          ? "text-amber-300"
                          : "text-white"
                      }`}
                    >
                      {m.abilityScore != null ? m.abilityScore.toFixed(1) : "—"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-400">Power Rating</td>
                  {models.map((m) => (
                    <td
                      key={m.id}
                      className={`p-3 font-mono font-bold ${
                        m.powerRating === bestPwr ? "text-amber-300" : "text-slate-200"
                      }`}
                    >
                      {m.powerRating} / 100
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-400">Context Window</td>
                  {models.map((m) => (
                    <td
                      key={m.id}
                      className={`p-3 font-mono font-bold ${
                        m.contextLength === bestCtx ? "text-cyan-300" : "text-slate-200"
                      }`}
                    >
                      {formatContextWindow(m.contextLength)} ({m.contextLength.toLocaleString()})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-400">Parameters</td>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 font-mono text-slate-200">
                      {m.parameters}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-400">Modalities</td>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 text-slate-200">
                      {getModalityBadges(m).join(" · ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-400">Reasoning / Weights</td>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 text-slate-300">
                      {m.isReasoning ? "Reasoning" : "Standard"} ·{" "}
                      {m.isOpenWeight ? "Open-Weight" : "Proprietary"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-400">API Price (/1M In·Out)</td>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 font-mono text-emerald-300">
                      {formatPriceCompact(m.pricingPerMillion)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
