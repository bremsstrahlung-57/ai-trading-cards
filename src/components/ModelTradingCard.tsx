"use client";

import type { PointerEvent } from "react";
import { Brain, Check, Eye, FileText, Film, Image as ImageIcon, Mic, Plus } from "lucide-react";
import type { AiModelCard } from "@/types/model";
import { TIER_META, formatContextWindow, formatParametersShort, formatPriceCompact } from "@/lib/model-utils";
import { ModelArtwork } from "./ModelArtwork";

interface ModelTradingCardProps {
  model: AiModelCard;
  isCompared: boolean;
  onToggleCompare: (model: AiModelCard) => void;
  onInspect: (model: AiModelCard, source: DOMRect) => void;
}

function tiltCard(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
  const slot = event.currentTarget;
  const bounds = slot.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  slot.style.setProperty("--tilt-x", `${(0.5 - y) * 15}deg`);
  slot.style.setProperty("--tilt-y", `${(x - 0.5) * 17}deg`);
}

function resetTilt(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--tilt-x");
  event.currentTarget.style.removeProperty("--tilt-y");
}

export function ModelTradingCard({ model, isCompared, onToggleCompare, onInspect }: ModelTradingCardProps) {
  const tier = TIER_META[model.tier];
  const features = [
    { label: "Text", Icon: FileText, supported: true },
    { label: "Vision", Icon: Eye, supported: model.inputModalities.includes("image") },
    { label: "Audio", Icon: Mic, supported: model.inputModalities.includes("audio") },
    { label: "Video", Icon: Film, supported: model.inputModalities.includes("video") },
    { label: "Image generation", Icon: ImageIcon, supported: model.outputModalities.includes("image") },
    { label: "Reasoning", Icon: Brain, supported: model.isReasoning },
  ];

  return (
    <div className="trading-card-slot" onPointerMove={tiltCard} onPointerLeave={resetTilt}>
      <article className="trading-card" data-tier={model.tier}>
        <button
          className="card-open"
          type="button"
          aria-label={`Inspect ${model.name}`}
          aria-haspopup="dialog"
          onClick={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            onInspect(model, bounds);
          }}
        />
        <div className="card-topline">
          <span className="card-provider" title={model.providerLabel}>{model.providerLabel}</span>
          <span className="card-number">#{model.cardNumber}</span>
        </div>

        <div className="card-portrait-frame">
          <ModelArtwork model={model} />
        </div>

        <div className="card-title">
          <div>
            <h3 title={model.name}>{model.name}</h3>
            <p title={`${model.releaseDate} · ${model.architectureType}`}>
              {model.releaseDate} · {model.architectureType}
            </p>
          </div>
          <span className="card-tier" title={tier.ruleSummary}>{tier.label}</span>
        </div>

        <p className="card-description">{model.description}</p>

        <dl className="card-stats">
          <div>
            <dt>AA Index</dt>
            <dd>{model.abilityScore?.toFixed(1) ?? "—"}</dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd title={model.maxOutputTokens ? `${formatContextWindow(model.maxOutputTokens)} output tokens` : undefined}>
              {formatContextWindow(model.contextLength)}
            </dd>
          </div>
          <div>
            <dt>Parameters</dt>
            <dd title={model.parameters}>{formatParametersShort(model.parameters)}</dd>
          </div>
          <div>
            <dt>$/1M in · out</dt>
            <dd title={formatPriceCompact(model.pricingPerMillion)}>{formatPriceCompact(model.pricingPerMillion)}</dd>
          </div>
        </dl>

        <div className="card-footer">
          <ul aria-label="Model capabilities" className="card-features">
            {features.filter(({ supported }) => supported).map(({ label, Icon }) => (
              <li key={label} title={label}>
                <Icon size={14} aria-hidden="true" />
                <span className="sr-only">{label}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="card-compare"
            onClick={() => onToggleCompare(model)}
            aria-label={`Compare ${model.name}`}
            aria-pressed={isCompared}
          >
            {isCompared ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
            {isCompared ? "In deck" : "Compare"}
          </button>
        </div>
      </article>
    </div>
  );
}
