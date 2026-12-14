import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { news } from "@/data/news";
import { Arrow, Text } from "@/components/site/bits";
import { JsonLd } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { site } from "@/data/site";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    const item = news.find((n) => n.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    return seo({ title: `${loaderData.item.title} | HEADROW Academy`, description: loaderData.item.intro, path: `/news/${params.slug}`, type: "article" });
  },
  notFoundComponent: () => <div className="surface-ink flex min-h-[70vh] items-center justify-center"><p className="display-md">Article not found</p></div>,
  component: Article,
});

function Article() {
  const { item } = Route.useLoaderData();
  const related = news.filter((n) => n.slug !== item.slug).slice(0, 2);
  const schema = item.isEvent
    ? { "@context": "https://schema.org", "@type": "Event", name: item.title, description: item.intro, organizer: { "@type": "Organization", name: site.name }, eventStatus: "https://schema.org/EventScheduled", ...(item.date ? { startDate: item.date } : {}) }
    : { "@context": "https://schema.org", "@type": "Article", headline: item.title, description: item.intro, publisher: { "@type": "Organization", name: site.name }, ...(item.date ? { datePublished: item.date } : {}) };
  return (
    <article>
      <JsonLd data={schema} />
      <header className="surface-ink">
        <div className="container-x pb-16 pt-36">
          <Link to="/news" className="eyebrow text-muted-foreground hover:text-foreground">← News & Events</Link>
          <p className="eyebrow mt-10">{item.category} · <span className="text-muted-foreground">{item.dateLabel}</span></p>
          <h1 className="display-lg mt-6 max-w-[20ch]">{item.title}</h1>
          <p className="lead mt-8 max-w-2xl text-muted-foreground">{item.intro}</p>
          {item.speaker && <p className="eyebrow mt-6 text-muted-foreground">Faculty: {item.speaker}</p>}
        </div>
        <img src={item.image} alt="" className="max-h-[70vh] w-full object-cover" />
      </header>
      <div className="container-x grid gap-12 py-20 lg:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed lg:col-span-7 lg:col-start-3">
          {item.body.map((p) => <p key={p}><Text value={p} /></p>)}
          {item.cta && <Link to={item.cta.to} className="btn btn-primary mt-6">{item.cta.label} <Arrow /></Link>}
        </div>
      </div>
      <aside className="border-t border-border">
        <div className="container-x py-16">
          <p className="eyebrow text-muted-foreground">Related</p>
          <ul className="mt-6">
            {related.map((r) => (
              <li key={r.slug}><Link to="/news/$slug" params={{ slug: r.slug }} className="flex justify-between border-b border-border py-6 text-lg font-semibold hover:text-muted-foreground">{r.title}<span>→</span></Link></li>
            ))}
          </ul>
        </div>
      </aside>
    </article>
  );
}
