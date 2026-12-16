"use client";

import { powerTier } from "@/lib/tiers.mjs";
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
    <div className="console-ui compare-dock">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        {/* Tray bar */}
        <div className="deck-toolbar">
          <div className="flex flex-wrap items-center gap-2">
            <span className="deck-count">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Deck {models.length}/3
            </span>

            {models.map((m) => (
              <div
                key={m.id}
                className="deck-model"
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
              className="inline-flex items-center gap-1 border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="console-action" aria-expanded={expanded}
            >
              {expanded ? (
                <>
                  <span>Collapse</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Compare</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expanded Comparison Table */}
        <div className="deck-panel" data-expanded={expanded} inert={!expanded}>
          <div className="deck-scroll">
            <table aria-label="Model comparison" className="text-left">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="p-3 font-semibold uppercase tracking-wider">Model</th>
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
                  <th scope="row">Card Tier</th>
                  {models.map((m) => {
                    const t = TIER_META[m.tier];
                    return (
                      <td key={m.id} className="p-3">
                        <span className="console-tier" data-tier={m.tier}>
                          {t.label}{m.originTitle && ` · ${powerTier(m.powerRating).label} power`}
                        </span>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <th scope="row">Ability (AA)</th>
                  {models.map((m) => (
                    <td
                      key={m.id}
                      className={`p-3 font-mono font-bold ${
                        m.abilityScore != null && m.abilityScore === bestAA
                          ? "deck-best"
                          : "text-white"
                      }`}
                    >
                      {m.abilityScore != null ? m.abilityScore.toFixed(1) : "—"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Power Rating</th>
                  {models.map((m) => (
                    <td
                      key={m.id}
                      className={`p-3 font-mono font-bold ${
                        m.powerRating === bestPwr ? "deck-best" : "text-slate-200"
                      }`}
                    >
                      {m.powerRating} / 100
                      <div className="score-track"><div style={{ width: `${m.powerRating}%` }} /></div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Context Window</th>
                  {models.map((m) => (
                    <td
                      key={m.id}
                      className={`p-3 font-mono font-bold ${
                        m.contextLength === bestCtx ? "deck-best" : "text-slate-200"
                      }`}
                    >
                      {formatContextWindow(m.contextLength)} ({m.contextLength.toLocaleString()})
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Parameters</th>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 font-mono text-slate-200">
                      {m.parameters}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Modalities</th>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 text-slate-200">
                      {getModalityBadges(m).join(" · ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Reasoning / Weights</th>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 text-slate-300">
                      {m.isReasoning ? "Reasoning" : "Standard"} ·{" "}
                      {m.isOpenWeight ? "Open-Weight" : "Proprietary"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">API / 1M (in · out)</th>
                  {models.map((m) => (
                    <td key={m.id} className="p-3 font-mono text-emerald-300">
                      {formatPriceCompact(m.pricingPerMillion)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
