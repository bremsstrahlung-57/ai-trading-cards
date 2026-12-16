"use client";

import Image from "next/image";
import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Clock,
  Moon,
  Sun,
  Info,
  LayoutGrid,
  RotateCcw,
  Search,
  ArrowDown,
} from "lucide-react";
import type { AiModelCard, CardTier, ProviderId } from "@/types/model";
import { PROVIDER_THEMES, TIER_META, TIER_ORDER } from "@/lib/model-utils";
import { ModelCardGrid } from "./ModelCardGrid";
import { ModelInspectorModal } from "./ModelInspectorModal";
import { CompareDeckDrawer } from "./CompareDeckDrawer";
import { TimelineView } from "./TimelineView";

interface ModelVaultClientProps {
  models: AiModelCard[];
}

type SortKey =
  | "collection"
  | "power"
  | "aa"
  | "chronological"
  | "newest"
  | "context"
  | "price";

type ModalityFilter =
  | "all"
  | "image"
  | "audio"
  | "video"
  | "file"
  | "imggen"
  | "reasoning";

function fadeOnSwitch(element: HTMLElement | null) {
  if (element && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    element.animate([{ opacity: 0.85 }, { opacity: 1 }], { duration: 130, easing: "ease-out" });
  }
}

function SelectionGroup({ className, label, selection, children }: {
  className: string;
  label: string;
  selection: string;
  children: ReactNode;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    const highlight = highlightRef.current;
    const selected = group?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (!group || !highlight || !selected) return;

    const alignHighlight = () => {
      highlight.style.translate = `${selected.offsetLeft}px ${selected.offsetTop}px`;
      highlight.style.width = `${selected.offsetWidth}px`;
      highlight.style.height = `${selected.offsetHeight}px`;
      highlight.hidden = false;
    };

    alignHighlight();
    const observer = new ResizeObserver(alignHighlight);
    observer.observe(group);
    group.querySelectorAll("button").forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [selection]);

  return (
    <div ref={groupRef} className={`selection-group ${className}`} role="group" aria-label={label}>
      <span ref={highlightRef} className="selection-highlight" aria-hidden="true" hidden />
      {children}
    </div>
  );
}

export function ModelVaultClient({ models }: ModelVaultClientProps) {
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<CardTier | "all">("all");
  const [providerFilter, setProviderFilter] = useState<ProviderId | "all">("all");
  const [modalityFilter, setModalityFilter] = useState<ModalityFilter>("all");
  const [weightsFilter, setWeightsFilter] = useState<"all" | "open" | "closed">("all");
  const [sortBy, setSortBy] = useState<SortKey>("collection");
  const [timelineOrder, setTimelineOrder] = useState<"chronological" | "newest">("chronological");
  const [viewMode, setViewMode] = useState<"grid" | "timeline">("grid");
  const resultsRef = useRef<HTMLDivElement>(null);
  const activeSort = viewMode === "timeline" ? timelineOrder : sortBy;
  const [showTierGuide, setShowTierGuide] = useState(false);

  const [inspectedModel, setInspectedModel] = useState<AiModelCard | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const providersInDeck = useMemo(() => {
    const set = new Set(models.map((m) => m.provider));
    return [...set].sort((a, b) =>
      PROVIDER_THEMES[a].label.localeCompare(PROVIDER_THEMES[b].label)
    );
  }, [models]);

  const tierCounts = useMemo(() => {
    const counts: Record<CardTier, number> = {
      mythic: 0,
      legendary: 0,
      epic: 0,
      rare: 0,
      common: 0,
      uncommon: 0,
      origin: 0,
    };
    for (const m of models) counts[m.tier] += 1;
    return counts;
  }, [models]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = models.filter((m) => {
      if (tierFilter !== "all" && m.tier !== tierFilter) return false;
      if (providerFilter !== "all" && m.provider !== providerFilter) return false;
      if (weightsFilter === "open" && !m.isOpenWeight) return false;
      if (weightsFilter === "closed" && m.isOpenWeight) return false;

      if (modalityFilter !== "all") {
        if (modalityFilter === "reasoning" && !m.isReasoning) return false;
        if (modalityFilter === "imggen" && !m.outputModalities.includes("image"))
          return false;
        if (
          modalityFilter !== "reasoning" &&
          modalityFilter !== "imggen" &&
          !m.inputModalities.includes(modalityFilter)
        )
          return false;
      }

      if (q) {
        const hay = [
          m.name,
          m.id,
          m.providerLabel,
          m.parameters,
          m.description,
          m.tierReason,
          m.originTitle,
          ...m.highlights,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      switch (activeSort) {
        case "aa": {
          const av = a.abilityScore ?? -1;
          const bv = b.abilityScore ?? -1;
          if (bv !== av) return bv - av;
          return b.powerRating - a.powerRating;
        }
        case "chronological":
          return a.releaseDate.localeCompare(b.releaseDate);
        case "newest":
          return b.releaseDate.localeCompare(a.releaseDate);
        case "context":
          return b.contextLength - a.contextLength;
        case "price": {
          const ap = a.pricingPerMillion?.input ?? 999999;
          const bp = b.pricingPerMillion?.input ?? 999999;
          return ap - bp;
        }
        case "collection":
          if (a.tier !== b.tier)
            return TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier);
          return b.powerRating - a.powerRating || a.releaseDate.localeCompare(b.releaseDate);
        case "power":
          return b.powerRating - a.powerRating || b.releaseDate.localeCompare(a.releaseDate);
      }
    });

    return list;
  }, [
    models,
    search,
    tierFilter,
    providerFilter,
    modalityFilter,
    weightsFilter,
    activeSort,
  ]);

  const comparedModels = useMemo(
    () =>
      compareIds
        .map((id) => models.find((m) => m.id === id))
        .filter((m): m is AiModelCard => Boolean(m)),
    [compareIds, models]
  );

  const comparedSet = useMemo(() => new Set(compareIds), [compareIds]);

  function toggleCompare(model: AiModelCard) {
    setCompareIds((prev) => {
      if (prev.includes(model.id)) {
        return prev.filter((id) => id !== model.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), model.id];
      }
      return [...prev, model.id];
    });
  }

  function switchView(mode: typeof viewMode) {
    if (mode === viewMode) return;
    setViewMode(mode);
    fadeOnSwitch(resultsRef.current);
  }

  function resetFilters() {
    setSearch("");
    setTierFilter("all");
    setProviderFilter("all");
    setModalityFilter("all");
    setWeightsFilter("all");
    setSortBy("collection");
  }

  const hasActiveFilters = Boolean(
    search || tierFilter !== "all" || providerFilter !== "all" ||
    modalityFilter !== "all" || weightsFilter !== "all"
  );

  return (
    <div className="vault">
      <header className="vault-header vault-wrap">
        <div className="brand-bar">
          <Image src="/modeldex.png" alt="ModelDex" width={54} height={54} priority />
          <button type="button" onClick={(event) => {
            const root = document.documentElement;
            const theme = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = theme;
            fadeOnSwitch(event.currentTarget);
            try {
              localStorage.setItem("modeldex-theme", theme);
            } catch {
              // Private browsing may disable storage.
            }
          }}>
            <span className="to-dark"><Moon size={16} /> Dark mode</span>
            <span className="to-light"><Sun size={16} /> Light mode</span>
          </button>
        </div>
        <div className="vault-title">
          <div className="vault-intro">
            <h1>ModelDex</h1>
            <p>Explore AI history in trading cards. Open a card for the story behind the model, or compare up to three side by side.</p>
            <a href="#collection">Browse {models.length} cards <ArrowDown size={18} /></a>
          </div>
          <svg className="vault-orbit" viewBox="-240 -166 480 332" aria-hidden="true">
            <g transform="rotate(-21)">
              <g fill="none" stroke="currentColor" strokeWidth="1.25">
                {Array.from({ length: 72 }, (_, i) => {
                  const angle = i * Math.PI / 36;
                  // fixed: server and browser trig results can differ in the last decimal places.
                  const cx = Number((124 * Math.cos(angle)).toFixed(3));
                  const cy = Number((68 * Math.sin(angle)).toFixed(3));
                  return (
                    <ellipse key={i} cx={cx} cy={cy} rx="65" ry="58"
                      transform={`rotate(${i * 5} ${cx} ${cy})`} />
                  );
                })}
              </g>
              <ellipse rx="228" ry="48" fill="none" stroke="#fa3485" strokeWidth="3" />
              <circle cx="228" r="10" fill="var(--acid)" stroke="currentColor" strokeWidth="3" />
            </g>
            <path id="flare" d="M0 -42 Q3 -4 34 0 Q3 4 0 42 Q-3 4 -34 0 Q-3 -4 0 -42Z"
              fill="var(--acid)" stroke="currentColor" strokeWidth="3" />
            <use href="#flare" transform="translate(-172 -89) scale(.75)" />
            <use href="#flare" transform="translate(165 96) scale(.5)" />
          </svg>
        </div>
      </header>

      <main id="collection" className="vault-wrap vault-main">
        <div className="collection-header">
          <h2>{viewMode === "grid" ? "The collection" : "Release timeline"}</h2>
          <SelectionGroup className="view-switch" label="Collection view" selection={viewMode}>
            <button type="button" aria-pressed={viewMode === "grid"} onClick={() => switchView("grid")}>
              <LayoutGrid size={16} aria-hidden="true" /> Cards
            </button>
            <button type="button" aria-pressed={viewMode === "timeline"} onClick={() => switchView("timeline")}>
              <Clock size={16} aria-hidden="true" /> Timeline
            </button>
          </SelectionGroup>
        </div>

        <div className="tier-strip">
          <SelectionGroup className="tier-filters" label="Filter by card tier" selection={tierFilter}>
            <button type="button" aria-pressed={tierFilter === "all"} onClick={() => setTierFilter("all")}>
              All cards
            </button>
            {TIER_ORDER.map((tier) => (
              <button
                key={tier}
                type="button"
                aria-pressed={tierFilter === tier}
                onClick={() => setTierFilter(tierFilter === tier ? "all" : tier)}
              >
                <span className="tier-dot" data-tier={tier} aria-hidden="true" />
                {TIER_META[tier].label}
                <span className="tier-count">{tierCounts[tier]}</span>
              </button>
            ))}
          </SelectionGroup>
          <button className="tier-guide-toggle" type="button" aria-expanded={showTierGuide} onClick={() => setShowTierGuide(!showTierGuide)}>
            <Info size={16} aria-hidden="true" /> Tier guide
          </button>
        </div>

        {showTierGuide && (
          <dl className="tier-guide">
            <div className="tier-intro">
              <dt>How we choose tiers</dt>
              <dd>Power sets each model’s tier. Collection puts Origins first for their historical impact. Choose Power ranking to sort all cards by score, including Origins.</dd>
            </div>
            {TIER_ORDER.map((tier) => (
              <div key={tier}>
                <dt>{TIER_META[tier].label}</dt>
                <dd>{TIER_META[tier].ruleSummary}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="collection-controls">
          <label className="collection-search">
            <span className="sr-only">Search models</span>
            <Search size={17} aria-hidden="true" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search cards" />
          </label>

          <select aria-label="Filter by provider" value={providerFilter} onChange={(event) => setProviderFilter(event.target.value as ProviderId | "all")}>
            <option value="all">All providers</option>
            {providersInDeck.map((provider) => (
              <option key={provider} value={provider}>{PROVIDER_THEMES[provider].label}</option>
            ))}
          </select>

          <select aria-label="Filter by modality" value={modalityFilter} onChange={(event) => setModalityFilter(event.target.value as ModalityFilter)}>
            <option value="all">All modalities</option>
            <option value="image">Vision (image input)</option>
            <option value="audio">Audio input</option>
            <option value="video">Video input</option>
            <option value="file">PDF / file input</option>
            <option value="imggen">Image generation</option>
            <option value="reasoning">Reasoning</option>
          </select>

          <select aria-label="Filter by model weights" value={weightsFilter} onChange={(event) => setWeightsFilter(event.target.value as "all" | "open" | "closed")}>
            <option value="all">All weight types</option>
            <option value="open">Open weight</option>
            <option value="closed">Proprietary</option>
          </select>

          <select
            aria-label={viewMode === "timeline" ? "Timeline order" : "Sort models"}
            value={activeSort}
            onChange={(event) => {
              const order = event.target.value;
              if (viewMode === "timeline") {
                setTimelineOrder(order === "newest" ? "newest" : "chronological");
              } else {
                setSortBy(order as SortKey);
              }
            }}
          >
            {viewMode === "grid" && <option value="collection">Collection</option>}
            {viewMode === "grid" && <option value="power">Power ranking</option>}
            {viewMode === "grid" && <option value="aa">AA Index</option>}
            <option value="chronological">Oldest first</option>
            <option value="newest">Newest first</option>
            {viewMode === "grid" && <option value="context">Context window</option>}
            {viewMode === "grid" && <option value="price">Lowest API price</option>}
          </select>
        </div>

        <div className="collection-results">
          <p role="status">{filtered.length} of {models.length} cards</p>
          {hasActiveFilters && (
            <button className="reset-filters" type="button" onClick={resetFilters}>
              <RotateCcw size={14} aria-hidden="true" /> Reset filters
            </button>
          )}
        </div>

        <div ref={resultsRef}>
          {filtered.length === 0 ? (
            <div className="collection-empty">
              <p>No cards match those filters.</p>
              <button type="button" onClick={resetFilters}>Clear filters</button>
            </div>
          ) : viewMode === "grid" ? (
            <ModelCardGrid
              featureOrigins={activeSort === "collection"}
              models={filtered}
              comparedIds={comparedSet}
              onToggleCompare={toggleCompare}
              onInspect={setInspectedModel}
            />
          ) : (
            <TimelineView
              models={filtered}
              comparedIds={comparedSet}
              onToggleCompare={toggleCompare}
              onInspect={setInspectedModel}
            />
          )}
        </div>
      </main>

      <footer className="vault-wrap vault-footer">
        ModelDex assigns tiers. Benchmark scores come from Artificial Analysis via OpenRouter. · Logos from providers, <a href="https://icons.lobehub.com/">LobeHub Icons</a> and <a href="https://huggingface.co/">Hugging Face profiles</a>
        {" · "}<a href="https://github.com/bremsstrahlung-57/ai-trading-cards">View on GitHub</a>
      </footer>

      <ModelInspectorModal
        model={inspectedModel}
        isCompared={inspectedModel ? comparedSet.has(inspectedModel.id) : false}
        onToggleCompare={toggleCompare}
        onClose={() => setInspectedModel(null)}
      />

      <CompareDeckDrawer
        models={comparedModels}
        onRemove={(id) => setCompareIds((previous) => previous.filter((item) => item !== id))}
        onClear={() => setCompareIds([])}
        onInspect={setInspectedModel}
      />
    </div>
  );
}
