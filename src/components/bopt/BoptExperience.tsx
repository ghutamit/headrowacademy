import { useState, useRef, type PointerEvent } from "react";
import { boptJourney } from "@/data/courses";
import { clinical } from "@/data/media";
import { BeforeAfter } from "./BeforeAfter";
import { CourseCta } from "@/components/site/CourseCta";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Flagship clinical storytelling: one case, nine steps. */
export function BoptExperience() {
  const [i, setI] = useState(0);
  const step = boptJourney[i] ?? boptJourney[0];
  const lens = useRef<HTMLDivElement>(null);
  if (!step) return null;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !lens.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const l = lens.current;
    l.style.opacity = "1";
    l.style.transform = `translate(${x - 70}px, ${y - 70}px)`;
    l.style.backgroundPosition = `${(x / r.width) * 100}% ${(y / r.height) * 100}%`;
  };

  return (
    <section className="surface-ink overflow-hidden" aria-labelledby="exp-h">
      <div className="container-x grid gap-8 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-7">
          <p className="eyebrow text-muted-foreground">Clinical journey</p>
          <h2 id="exp-h" className="display-lg mt-6">The BOPT<br />Experience</h2>
        </div>
        <p className="lead self-end text-muted-foreground md:col-span-4 md:col-start-9">
          Follow one case from initial condition to long-term tissue stability. Clinical photography from the HEADROW Academy BOPT archive.
        </p>
      </div>

      <div className="container-x grid gap-5 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-8">
          <div
            className="relative aspect-[16/10] cursor-none overflow-hidden bg-ink-soft max-md:cursor-auto"
            onPointerMove={onMove}
            onPointerLeave={() => lens.current && (lens.current.style.opacity = "0")}
          >
            {boptJourney.map((s, idx) => (
              <img
                key={s.step}
                src={s.image}
                alt={`${s.step}: ${s.note}`}
                loading="lazy"
                className={`img-clinical absolute inset-0 h-full w-full object-contain transition-all duration-[900ms] ease-[var(--ease-premium)] ${s.image === clinical.crown ? "lg:object-contain" : "lg:object-cover"} motion-reduce:transition-none ${
                  idx === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                }`}
              />
            ))}
            <div
              ref={lens}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 hidden size-[140px] rounded-full border border-paper/70 opacity-0 transition-opacity duration-300 md:block"
              style={{ backgroundImage: `url(${step.image})`, backgroundSize: "320%" }}
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5" style={{ background: "var(--gradient-fade-ink)" }}>
              <span className="chip !border-paper/40 text-paper">{step.tag}</span>
              <span className="eyebrow text-paper">{String(i + 1).padStart(2, "0")} / {String(boptJourney.length).padStart(2, "0")}</span>
            </div>
          </div>
          <p className="mt-4 hidden eyebrow text-muted-foreground md:block">Hover to inspect</p>
        </div>

        <div className="flex min-w-0 flex-col lg:col-span-4">
          <div aria-live="polite" aria-atomic="true">
            <h3 className="display-md !text-2xl lg:!text-3xl">{step.step}</h3>
            <p className="mt-3 min-h-[4.5rem] text-muted-foreground lg:mt-4">{step.note}</p>
          </div>
          <ol aria-label="Clinical journey stages" className="order-3 mt-4 grid grid-cols-5 gap-2 lg:order-2 lg:mt-8 lg:block lg:border-t lg:border-border">
            {boptJourney.map((s, idx) => (
              <li key={s.step}>
                <Button
                  variant="ghost"
                  onClick={() => setI(idx)}
                  aria-label={`Stage ${idx + 1}: ${s.step}`}
                  aria-current={idx === i ? "step" : undefined}
                  title={s.step}
                  className={`group h-11 w-full gap-4 rounded-none border p-0 text-sm transition-colors lg:h-auto lg:justify-start lg:border-x-0 lg:border-t-0 lg:border-b lg:border-border lg:py-3 lg:text-left ${
                    idx === i ? "border-course-highlight bg-course-highlight/10 text-course-highlight lg:bg-transparent lg:text-foreground" : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="eyebrow w-6">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="hidden flex-1 lg:block">{s.step}</span>
                </Button>
              </li>
            ))}
          </ol>
          <div className="order-2 mt-4 grid grid-cols-2 gap-3 lg:order-3 lg:mt-6">
            <Button variant="outline" className="min-h-12" aria-label="Previous journey stage" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0}><ChevronLeft /> Previous</Button>
            <Button variant="course" className="min-h-12" aria-label="Next journey stage" onClick={() => setI((v) => Math.min(boptJourney.length - 1, v + 1))} disabled={i === boptJourney.length - 1}>Next <ChevronRight /></Button>
          </div>
        </div>
      </div>

      <div className="container-x py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-muted-foreground">Provisional phase → Final</p>
            <h3 className="display-md mt-4">Seating to stability.</h3>
            <p className="mt-4 text-muted-foreground">Relined provisionals on seating, compared with the final restorations at four years. Drag to compare.</p>
          </div>
          <div className="lg:col-span-8">
            <BeforeAfter before={clinical.relined} after={clinical.final4y} beforeLabel="Provisional · seating" afterLabel="Final · 4 years" alt="BOPT case" />
          </div>
        </div>
        <CourseCta location="clinical-experience" />
      </div>
    </section>
  );
}
