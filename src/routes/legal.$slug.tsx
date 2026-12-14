import { createFileRoute, notFound } from "@tanstack/react-router";
import { legalPages, lastUpdated } from "@/data/legal";
import { LegalDocument } from "@/components/site/LegalDocument";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/legal/$slug")({
  loader: ({ params }) => {
    const page = legalPages.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    return { slug: page.slug, label: page.label };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Not found" }, { name: "robots", content: "noindex" }] };
    return seo({ title: `${loaderData.label} | HEADROW Academy`, description: `HEADROW Academy ${loaderData.label}: how the Academy handles bookings, privacy and website use.`, path: `/legal/${params.slug}` });
  },
  component: Legal,
});

function Legal() {
  const { slug } = Route.useLoaderData();
  const page = legalPages.find((p) => p.slug === slug)!;
  const updated = lastUpdated(page.source);
  return (
    <section className="bg-background">
      <div className="surface-ink">
        <div className="container-x pb-16 pt-36">
          <p className="eyebrow text-muted-foreground">Legal</p>
          <h1 className="display-lg mt-6">{page.label}</h1>
          {updated && <p className="mt-6 text-sm text-muted-foreground">Last updated {updated}</p>}
        </div>
      </div>
      <div className="container-x max-w-3xl py-20">
        <LegalDocument source={page.source.replace(/^\*\*Last updated:[^\n]*\n/m, "")} />
      </div>
    </section>
  );
}
