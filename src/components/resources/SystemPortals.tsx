import { Link } from "@tanstack/react-router";
import { systems } from "@/data/resources";
import { Arrow } from "@/components/site/bits";

/** IL / FIVE / MITO portals. Titan accents appear here only. */
export function SystemPortals() {
  return (
    <div className="grid border-t border-border md:grid-cols-3">
      {systems.map((s, i) => (
        <Link
          key={s.id}
          to="/resources/$system"
          params={{ system: s.id }}
          className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden border-b border-border p-8 transition-colors duration-500 hover:bg-card md:border-b-0 md:border-r md:last:border-r-0 md:p-10"
        >
          <span className="absolute left-0 top-0 h-[2px] w-0 bg-titan-gold transition-all duration-700 group-hover:w-full" aria-hidden />
          <div className="flex justify-between">
            <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
            <span className="eyebrow text-muted-foreground">{s.strap}</span>
          </div>
          <p className="display-xl !text-[clamp(4rem,9vw,8rem)] transition-transform duration-700 group-hover:-translate-y-2">{s.name}</p>
          <span className="link-arrow self-start">Enter {s.name} <Arrow /></span>
        </Link>
      ))}
    </div>
  );
}
