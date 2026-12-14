import { boptStages } from "@/data/courses";
import { useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCta } from "@/components/site/CourseCta";

/** One clinical viewer keeps the selected photograph and explanation in sync. */
export function BoptStages() {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const stage = boptStages[active];
  if (!stage) return null;
  const last = boptStages.length - 1;
  const go = (i: number) => setActive(Math.max(0, Math.min(last, i)));
  const onTouchStart = (e: TouchEvent) => { touchX.current = e.touches[0]?.clientX ?? null; };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section className="clinical-chapters" aria-labelledby="whatis-h">
      <div className="container-x py-20 md:py-28">
        <p className="eyebrow text-muted-foreground">What is BOPT?</p>
        <h2 id="whatis-h" className="display-lg mt-6 max-w-[16ch]">What if the restoration could help shape the tissue?</h2>
        <p className="lead mt-8 max-w-2xl text-muted-foreground">
          BOPT, Biologically Oriented Preparation Technique, uses a staged restorative approach in which preparation,
          soft-tissue management and provisionalisation work together to influence gingival architecture.
        </p>
      </div>

      <div className="container-x pb-20 md:pb-28">
        <div className="mx-auto w-full max-w-6xl">
          {/* Progress rail: compact labelled steps, no duplicate thumbnails */}
          <div className="mb-6 grid grid-cols-7 gap-1 sm:gap-2" role="group" aria-label="BOPT clinical stages">
            {boptStages.map((item, index) => (
              <button key={item.n} type="button" aria-pressed={active === index} aria-controls="bopt-clinical-viewer"
                aria-label={`Stage ${item.n}: ${item.key}`} onClick={() => go(index)}
                className="group min-w-0 pt-2 text-left focus-visible:outline-2">
                <span className={`block h-1 w-full transition-colors ${index <= active ? "bg-course-highlight" : "bg-border group-hover:bg-muted-foreground"}`} />
                <span className={`mt-2 block font-mono text-[11px] ${active === index ? "text-course-highlight" : "text-muted-foreground"}`}>{item.n}</span>
                <span className={`hidden truncate text-xs md:block ${active === index ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{item.key}</span>
              </button>
            ))}
          </div>

          <div id="bopt-clinical-viewer" className="clinical-chapter grid overflow-hidden lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" aria-labelledby="bopt-stage-title">
            <div className="relative aspect-[4/3] bg-ink lg:aspect-auto lg:min-h-[480px]" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              <img key={stage.image} src={stage.image} alt={`${stage.label}, HEADROW Academy clinical image`}
                decoding="async" className="absolute inset-0 h-full w-full object-contain animate-in fade-in duration-500" />
              <span className="clinical-meta absolute left-3 top-3 bg-ink/80 px-2 py-1 text-paper" aria-live="polite" aria-atomic="true">{stage.n} / 07</span>
            </div>
            <div className="surface-ink clinical-caption flex min-w-0 flex-col p-5 sm:p-8">
              <p className="clinical-meta text-course-highlight">{stage.n} · {stage.label}</p>
              <h3 id="bopt-stage-title" className="clinical-title mt-3">{stage.key}</h3>
              <p className="mt-4 text-base leading-relaxed sm:text-lg lg:min-h-[7.5em]">{stage.copy}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5 lg:mt-auto">
                <Button variant="outline" className="min-h-11" aria-label="Previous clinical stage" disabled={active === 0} onClick={() => go(active - 1)}><ChevronLeft /> Previous</Button>
                <Button variant="course" className="min-h-11" aria-label="Next clinical stage" disabled={active === last} onClick={() => go(active + 1)}>Next <ChevronRight /></Button>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground lg:hidden">Swipe the photo to move between stages</p>
          <CourseCta location="clinical-stages" />
        </div>
      </div>
    </section>
  );
}
