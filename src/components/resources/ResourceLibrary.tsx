import { useMemo, useState } from "react";
import { Download, Play } from "lucide-react";
import { filterOptions, resources, systemName, type SystemId } from "@/data/resources";
import { track } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

type Filters = { system: string; topic: string; type: string; level: string };
const all: Filters = { system: "", topic: "", type: "", level: "" };

export function ResourceLibrary({ lockSystem }: { lockSystem?: SystemId }) {
  const [f, setF] = useState<Filters>({ ...all, system: lockSystem ?? "" });
  const [q, setQ] = useState("");

  const list = useMemo(
    () =>
      resources.filter(
        (r) =>
          (!f.system || r.system === f.system) &&
          (!f.topic || r.topic === f.topic) &&
          (!f.type || r.type === f.type) &&
          (!f.level || r.level === f.level) &&
          (!q || `${r.title} ${r.summary}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [f, q],
  );

  const groups: { key: keyof Filters; label: string; opts: string[] }[] = [
    ...(lockSystem ? [] : [{ key: "system" as const, label: "Implant system", opts: filterOptions.system }]),
    { key: "topic", label: "Topic", opts: filterOptions.topic },
    { key: "type", label: "Content type", opts: filterOptions.type },
    { key: "level", label: "Experience level", opts: filterOptions.level },
  ];

  return (
    <div id="library" className="grid gap-12 scroll-mt-24 lg:grid-cols-12">
      <aside className="lg:col-span-3" aria-label="Resource filters">
        <label className="block">
          <span className="eyebrow text-muted-foreground">Search</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Protocols, videos…" className="field" />
        </label>
        {groups.map((g) => (
          <fieldset key={g.key} className="mt-8">
            <legend className="eyebrow mb-3 text-muted-foreground">{g.label}</legend>
            <div className="flex flex-wrap gap-2">
              {g.opts.map((o) => {
                const on = f[g.key] === o;
                return (
                  <button
                    key={o}
                    aria-pressed={on}
                    onClick={() => setF((p) => ({ ...p, [g.key]: on ? "" : o }))}
                    className={`chip transition-colors ${on ? "bg-foreground text-background !border-foreground" : "hover:!border-foreground"}`}
                  >
                    {g.key === "system" ? systemName(o as SystemId) : o}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
        <button className="eyebrow mt-8 underline underline-offset-4" onClick={() => { setF({ ...all, system: lockSystem ?? "" }); setQ(""); }}>
          Clear filters
        </button>
      </aside>

      <div className="lg:col-span-9">
        <p className="eyebrow text-muted-foreground" aria-live="polite">{list.length} resources</p>
        <ul className="mt-4 border-t border-foreground">
          {list.map((r) => (
            <li key={r.id}>
              <div
                className="group grid w-full grid-cols-12 items-center gap-4 border-b border-border py-6 text-left transition-colors hover:bg-muted"
              >
                <span className="col-span-3 flex items-center gap-2 md:col-span-2">
                  <span className="chip">{r.type}</span>
                </span>
                <span className="col-span-9 md:col-span-6">
                  <span className="block text-lg font-semibold transition-transform duration-500 group-hover:translate-x-1">{r.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{r.summary}</span>
                  {r.author && <span className="mt-2 block text-sm text-muted-foreground">Source: {r.author}</span>}
                </span>
                <span className="col-span-6 eyebrow text-muted-foreground md:col-span-2">{systemName(r.system)} · {r.level}</span>
                <span className="col-span-6 flex items-center justify-end gap-3 text-muted-foreground md:col-span-2">
                  {r.duration && <span className="flex items-center gap-1 font-mono text-xs"><Play className="size-3" />{r.duration}</span>}
                  {r.url ? <Button asChild variant="link" className="h-auto whitespace-normal p-0"><a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${r.title}`} onClick={()=>{track("resource_engagement",{id:r.id});track("download_click",{file:r.id});}}><Download className="size-4" /> Open PDF</a></Button> : r.downloadable && <Download className="size-4" aria-label="Downloadable" />}
                  {r.status === "coming-soon" && <span className="eyebrow">Soon</span>}
                </span>
              </div>
            </li>
          ))}
          {!list.length && <li className="py-12 text-muted-foreground">No resources match these filters yet.</li>}
        </ul>
      </div>
    </div>
  );
}
