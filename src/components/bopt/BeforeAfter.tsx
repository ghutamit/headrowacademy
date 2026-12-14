import { useState } from "react";

export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  alt,
}: {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-[16/9] select-none overflow-hidden bg-ink">
      <img src={after} alt={`${alt}, ${afterLabel}`} loading="lazy" className="img-clinical absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`${alt}, ${beforeLabel}`} loading="lazy" className="img-clinical absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-paper" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper bg-ink/60 text-paper backdrop-blur">
          ↔
        </span>
      </div>
      <span className="eyebrow absolute left-4 top-4 bg-ink/70 px-2 py-1 text-paper">{beforeLabel}</span>
      <span className="eyebrow absolute right-4 top-4 bg-ink/70 px-2 py-1 text-paper">{afterLabel}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
