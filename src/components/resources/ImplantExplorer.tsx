import { useRef, useState, type PointerEvent } from "react";
import { renders } from "@/data/media";

const parts = [
  { id: "restoration", label: "Restoration", y: 18 },
  { id: "screw", label: "Prosthetic screw", y: 35 },
  { id: "abutment", label: "Abutment", y: 50 },
  { id: "interface", label: "Implant-abutment interface", y: 61 },
  { id: "body", label: "Implant body & thread", y: 80 },
];

/** Component details taken from the Leader Medica FIVE & TiSmart catalogue. */
const specs: Record<string, string> = {
  restoration: "Screw-retained restorations can be made on Cobalt Chrome T-Bases with calcinable cannula (rotating and non-rotating), or digitally using the intraoral scanbody, digital analogue and CAD/CAM bases.",
  screw: "Each abutment is supplied with its prosthetic screw (TSKVPR) included. Healing screws are available in Ø3.6, Ø4.5 and Ø5.5 mm, each in heights of 2, 4 and 6 mm.",
  abutment: "Straight abutments in h1.5, h3 and h4, and angled abutments at 15° and 25° in h2, h3 and h4. Temporary titanium abutments are available rotating and non-rotating.",
  interface: "Double Seal Action (D.S.A.) connection: a 22° conical coronal portion guides prosthetic insertion and gives an optimal bacterial seal, with an internal hex for abutment stabilisation at 60° intervals. Constant connection size allows platform switching of 0.3 to 1.1 mm.",
  body: "Cylindrical coronal and central body with a tapered apex; machined first 0.5 mm and constant-pitch microthread. FIVE: single-start triangular thread, 0.9 mm pitch. TiSmart: double-start asymmetric trapezoidal thread. Three or four self-tapping apical grooves and a rounded apex. Subcrestal placement at 0.5 to 0.8 mm.",
};

/**
 * Implant explorer. Drag to rotate (tilt), toggle exploded view, inspect annotations.
 */
export function ImplantExplorer() {
  const [exploded, setExploded] = useState(true);
  const [activePart, setActivePart] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);

  const down = (e: PointerEvent) => { drag.current = { x: e.clientX, y: e.clientY }; (e.target as Element).setPointerCapture?.(e.pointerId); };
  const move = (e: PointerEvent) => {
    if (!drag.current) return;
    setRot((r) => ({ x: Math.max(-20, Math.min(20, r.x - (e.clientY - drag.current!.y) * 0.2)), y: Math.max(-35, Math.min(35, r.y + (e.clientX - drag.current!.x) * 0.3)) }));
    drag.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <div className="surface-ink grid gap-0 border border-border lg:grid-cols-12">
      <div
        className="relative min-w-0 aspect-[3/4] cursor-grab touch-none overflow-hidden [perspective:1000px] active:cursor-grabbing lg:col-span-7 lg:aspect-auto lg:min-h-[640px]"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={() => (drag.current = null)}
        style={{ background: "var(--gradient-vignette)" }}
      >
        <img
          src={renders.implant}
          alt="Implant, abutment, screw and restoration shown in exploded view"
          loading="lazy"
          draggable={false}
          className="absolute inset-0 m-auto h-full object-contain mix-blend-lighten transition-transform duration-500 ease-[var(--ease-premium)]"
          style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale(${zoom * (exploded ? 1 : 0.82)}, ${zoom * (exploded ? 1 : 0.7)})` }}
        />
        {exploded && parts.map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePart(p.id)}
            className="group absolute left-[58%] flex items-center gap-3"
            style={{ top: `${p.y}%` }}
            aria-label={p.label}
          >
            <span className={`size-2.5 rounded-full border border-paper ${activePart === p.id ? "bg-paper" : ""}`} />
            <span className={`h-px w-10 bg-paper/50 transition-all ${activePart === p.id ? "w-16 bg-paper" : ""}`} />
            <span className={`eyebrow transition-opacity ${activePart === p.id ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`}>{p.label}</span>
          </button>
        ))}
        <p className="eyebrow absolute bottom-4 left-4 text-muted-foreground">Drag to explore</p>
      </div>
      <div className="flex min-w-0 flex-col border-t border-border p-5 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0 md:p-10">
        <p className="eyebrow text-muted-foreground">3D Implant Explorer</p>
        <h3 className="display-md mt-4">{parts.find((p) => p.id === activePart)?.label ?? "Select a component"}</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {activePart ? specs[activePart] : "Choose an annotation to reveal component details."}
        </p>
        {activePart && <p className="eyebrow mt-4 text-muted-foreground">Source: Leader Medica FIVE & TiSmart catalogue</p>}
        <div className="mt-auto grid gap-3 pt-10">
          <button className="btn btn-outline" aria-pressed={exploded} onClick={() => setExploded((v) => !v)}>
            {exploded ? "Assemble" : "Explode components"}
          </button>
          <div className="grid grid-cols-3 gap-2">
            <button className="btn btn-outline min-w-0 !px-2" onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))} aria-label="Zoom in">Zoom +</button>
            <button className="btn btn-outline min-w-0 !px-2" onClick={() => setZoom((z) => Math.max(0.8, z - 0.15))} aria-label="Zoom out">Zoom −</button>
            <button className="btn btn-outline min-w-0 !px-2" onClick={() => { setRot({ x: 0, y: 0 }); setZoom(1); }}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}
