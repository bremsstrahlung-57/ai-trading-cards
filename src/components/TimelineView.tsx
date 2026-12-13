"use client";

import Image from "next/image";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { AiModelCard } from "@/types/model";
import { TIER_META, formatContextWindow, formatParametersShort, getModalityBadges } from "@/lib/model-utils";

interface TimelineViewProps {
  models: AiModelCard[];
  comparedIds: ReadonlySet<string>;
  onToggleCompare: (model: AiModelCard) => void;
  onInspect: (model: AiModelCard) => void;
}

const releaseDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function TimelineView({ models, comparedIds, onToggleCompare, onInspect }: TimelineViewProps) {
  const chronological = [...models].sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
  const byYear = new Map<number, AiModelCard[]>();
  for (const model of chronological) {
    const entries = byYear.get(model.year) ?? [];
    entries.push(model);
    byYear.set(model.year, entries);
  }

  return (
    <div className="release-timeline" aria-label="Model release timeline">
      {[...byYear].map(([year, entries]) => (
        <section key={year} className="timeline-year" aria-labelledby={`timeline-${year}`}>
          <div className="timeline-year-label">
            <h3 id={`timeline-${year}`}>{year}</h3>
            <p>{entries.length} {entries.length === 1 ? "release" : "releases"}</p>
          </div>
          <ol className="timeline-releases">
            {entries.map((model) => {
              const isCompared = comparedIds.has(model.id);
              return (
                <li key={model.id} className="timeline-release" data-tier={model.tier}>
                  <div className="timeline-entry-meta">
                    <time dateTime={model.releaseDate}>{releaseDateFormat.format(new Date(model.releaseDate))}</time>
                    <span className="timeline-tier">{TIER_META[model.tier].label}</span>
                  </div>
                  <div className="timeline-entry">
                    <div className="timeline-entry-title">
                      <Image src={`/logos/${model.provider}.png`} alt="" width={36} height={36} unoptimized />
                      <div>
                        <p>#{model.cardNumber} · {model.providerLabel}</p>
                        <h4>
                          <button type="button" aria-haspopup="dialog" onClick={() => onInspect(model)}>
                            {model.name} <ArrowUpRight size={16} aria-hidden="true" />
                          </button>
                        </h4>
                      </div>
                    </div>
                    <p className="timeline-description">{model.description}</p>
                    <dl className="timeline-stats">
                      <div><dt>Context</dt><dd>{formatContextWindow(model.contextLength)}</dd></div>
                      <div><dt>Parameters</dt><dd title={model.parameters}>{formatParametersShort(model.parameters)}</dd></div>
                      <div><dt>AA Index</dt><dd>{model.abilityScore ?? "—"}</dd></div>
                    </dl>
                    <ul className="timeline-modalities" aria-label="Model capabilities">
                      {getModalityBadges(model).map((badge) => <li key={badge}>{badge}</li>)}
                    </ul>
                  </div>
                  <button
                    type="button"
                    className="card-compare timeline-compare"
                    aria-label={`Compare ${model.name}`}
                    aria-pressed={isCompared}
                    onClick={() => onToggleCompare(model)}
                  >
                    {isCompared ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
                    {isCompared ? "In deck" : "Compare"}
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
