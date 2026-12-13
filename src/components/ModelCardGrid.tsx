import { useEffect, useRef, useState } from "react";
import type { AiModelCard } from "@/types/model";
import { ModelTradingCard } from "./ModelTradingCard";

const BUFFER_ROWS = 2;

interface ModelCardGridProps {
  models: AiModelCard[];
  comparedIds: ReadonlySet<string>;
  onToggleCompare: (model: AiModelCard) => void;
  onInspect: (model: AiModelCard, source: DOMRect) => void;
}

export function ModelCardGrid({ models, comparedIds, onToggleCompare, onInspect }: ModelCardGridProps) {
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
