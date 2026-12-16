import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { AiModelCard } from "@/types/model";
import { ModelTradingCard } from "./ModelTradingCard";

const BUFFER_ROWS = 2;

interface ModelCardGridProps {
  models: AiModelCard[];
  featureOrigins: boolean;
  comparedIds: ReadonlySet<string>;
  onToggleCompare: (model: AiModelCard) => void;
  onInspect: (model: AiModelCard) => void;
}

export function ModelCardGrid({ models, featureOrigins, ...actions }: ModelCardGridProps) {
  const row = useRef<HTMLDivElement>(null);
  const split = featureOrigins ? models.findIndex(model => model.tier !== "origin") : 0;
  if (split <= 0) return <CardGrid models={models} {...actions} />;

  function scrollOrigins(direction: number) {
    const strip = row.current;
    if (strip) strip.scrollBy({ left: direction * strip.clientWidth });
  }

  return (
    <>
      <section className="origins" aria-label="Featured Origins">
        <div className="origins-header">
          <h3>✦ Origins</h3>
          {split > 1 && <>
            <button type="button" aria-label="Previous Origins" onClick={() => scrollOrigins(-1)}><ChevronLeft /></button>
            <button type="button" aria-label="Next Origins" onClick={() => scrollOrigins(1)}><ChevronRight /></button>
          </>}
        </div>
        <div className="card-grid origin-row" ref={row}>
          {models.slice(0, split).map(model => (
            <ModelTradingCard key={model.id} model={model} isCompared={actions.comparedIds.has(model.id)}
              onInspect={actions.onInspect} onToggleCompare={actions.onToggleCompare} />
          ))}
        </div>
      </section>
      <h3 className="power-heading">Power tiers</h3>
      <CardGrid models={models.slice(split)} {...actions} />
    </>
  );
}

function CardGrid({ models, comparedIds, onToggleCompare, onInspect }: Omit<ModelCardGridProps, "featureOrigins">) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [windowed, setWindowed] = useState({ start: 0, end: 4, before: 0, after: 0 });

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let frame = 0;
    let columns = 1;
    let pitch = 1;
    let gap = 0;

    function update() {
      if (!grid) return;
      const top = grid.getBoundingClientRect().top;
      const rows = Math.ceil(models.length / columns);
      const firstRow = Math.min(rows, Math.max(0, Math.floor(-top / pitch) - BUFFER_ROWS));
      const endRow = Math.max(firstRow, Math.min(rows, Math.ceil((window.innerHeight - top) / pitch) + BUFFER_ROWS));
      const start = firstRow * columns;
      const end = endRow * columns;
      // fixed: the last row has no trailing grid gap, including when no rows are mounted.
      const before = Math.min(firstRow * pitch, rows * pitch - gap);
      const after = Math.max(0, (rows - endRow) * pitch - (firstRow === endRow ? gap : 0));

      setWindowed((previous) =>
        previous.start === start && previous.end === end && previous.before === before && previous.after === after
          ? previous
          : { start, end, before, after }
      );
    }

    function measure() {
      if (!grid) return;
      const style = getComputedStyle(grid);
      columns = Number(style.getPropertyValue("--card-columns"));
      gap = parseFloat(style.rowGap);
      pitch = parseFloat(style.gridAutoRows) + gap;
      update();
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [models.length]);

  return (
    <div
      ref={gridRef}
      className="card-grid"
      style={{ paddingTop: windowed.before, paddingBottom: windowed.after }}
    >
      {models.slice(windowed.start, windowed.end).map((model) => (
        <ModelTradingCard
          key={model.id}
          model={model}
          isCompared={comparedIds.has(model.id)}
          onToggleCompare={onToggleCompare}
          onInspect={onInspect}
        />
      ))}
    </div>
  );
}
