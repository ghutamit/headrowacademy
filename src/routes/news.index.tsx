import { PhotoStrip } from "@/components/site/Gallery";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { news, newsCategories } from "@/data/news";
import { Arrow } from "@/components/site/bits";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/news/")({
  head: () =>
    seo({
      title: "News & Events | HEADROW Academy",
      description: "Courses, lectures, events, clinical education and Academy news from HEADROW Academy.",
      path: "/news",
    }),
  component: NewsPage,
});

function NewsPage() {
  const [cat, setCat] = useState<string>("");
  const list = news.filter((n) => !cat || n.category === cat);
  const [lead, ...rest] = list;
  return (
    <>
      <section className="surface-ink">
        <div className="container-x pb-12 pt-36">
          <p className="eyebrow text-muted-foreground">Journal</p>
          <h1 className="display-xl mt-6 !text-[clamp(3rem,9vw,9rem)]">News &<br />Events</h1>
          <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-8" role="group" aria-label="Filter by category">
            {["", ...newsCategories].map((c) => (
              <button key={c || "all"} aria-pressed={cat === c} onClick={() => setCat(c)} className={`chip transition-colors ${cat === c ? "bg-foreground text-background !border-foreground" : "hover:!border-foreground"}`}>
                {c || "All"}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-background">
        <div className="container-x py-20">
          {lead ? (
            <Link to="/news/$slug" params={{ slug: lead.slug }} className="group grid gap-10 border-b border-border pb-16 lg:grid-cols-12">
              <div className="aspect-[16/10] overflow-hidden lg:col-span-7">
                <img src={lead.image} alt="" className="h-full w-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <div className="flex flex-col justify-end lg:col-span-5">
                <p className="eyebrow">{lead.category} · <span className="text-muted-foreground">{lead.dateLabel}</span></p>
                <h2 className="display-md mt-6">{lead.title}</h2>
                <p className="mt-4 text-muted-foreground">{lead.intro}</p>
                <span className="link-arrow mt-8 self-start">Read <Arrow /></span>
              </div>
            </Link>
          ) : (
            <p className="py-20 text-muted-foreground">Nothing in this category yet.</p>
          )}
          <ul>
            {rest.map((n) => (
              <li key={n.slug}>
                <Link to="/news/$slug" params={{ slug: n.slug }} className="group grid items-baseline gap-4 border-b border-border py-8 md:grid-cols-12">
                  <span className="eyebrow md:col-span-2">{n.category}</span>
                  <span className="text-xl font-semibold transition-transform duration-500 group-hover:translate-x-2 md:col-span-7">{n.title}</span>
                  <span className="eyebrow text-muted-foreground md:col-span-3 md:text-right">{n.dateLabel}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PhotoStrip eyebrow="Lectures & events" title="Recent Academy events." ids={[1, 26, 16, 14]} />
    </>
  );
}
