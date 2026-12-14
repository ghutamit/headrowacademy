import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { systems, type SystemId } from "@/data/resources";
import { ResourceLibrary } from "@/components/resources/ResourceLibrary";
import { Arrow, Text } from "@/components/site/bits";
import { seo } from "@/lib/seo";
import { CatalogueIndex } from "@/components/resources/DocumentResources";

export const Route = createFileRoute("/resources/$system")({
  loader: ({ params }) => {
    const system = systems.find((s) => s.id === params.system);
    if (!system) throw notFound();
    return { system };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Resource centre not found" }, { name: "robots", content: "noindex" }] };
    const n = loaderData.system.name;
    return seo({
      title: `${n} Implant System Resources | HEADROW Academy`,
      description: `${n} resource centre: implant design, surgical protocol, prosthetic components, workflows, videos and downloads.`,
      path: `/resources/${params.system}`,
    });
  },
  notFoundComponent: () => (
    <div className="surface-ink flex min-h-[70vh] items-center justify-center"><p className="display-md">Resource centre not found</p></div>
  ),
  component: SystemPage,
});

function SystemPage() {
  const { system } = Route.useLoaderData();
  return (
    <>
      <section className="surface-ink grain relative overflow-hidden">
        <div className="container-x pb-16 pt-36">
          <Link to="/resources" className="eyebrow text-muted-foreground hover:text-foreground">← Resources</Link>
          <div className="mt-10 flex items-end justify-between gap-8">
            <h1 className="display-xl !text-[clamp(6rem,22vw,20rem)]">{system.name}</h1>
            <span className="mb-6 hidden h-24 w-[3px] bg-titan-gold md:block" aria-hidden />
          </div>
          <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-2">
            <p className="text-muted-foreground"><Text value={system.summary} /></p>
            <p className="eyebrow text-muted-foreground md:text-right">Titan / Leader Medica · Resource centre</p>
          </div>
        </div>
        <nav aria-label={`${system.name} categories`} className="border-t border-border">
          <ul className="container-x flex gap-6 overflow-x-auto py-5">
            {system.categories.map((c) => (
              <li key={c}><a href="#library" className="eyebrow whitespace-nowrap text-muted-foreground hover:text-foreground">{c}</a></li>
            ))}
          </ul>
        </nav>
      </section>

      {/* Surgical workflow */}
      <CatalogueIndex system={system.id} />

      <section className="surface-bone">
        <div className="container-x py-24 md:py-32">
          <h2 className="display-lg mb-16">{system.name} library.</h2>
          <ResourceLibrary lockSystem={system.id as SystemId} />
          <Link to="/contact" className="link-arrow mt-16">Request a resource <Arrow /></Link>
        </div>
      </section>
    </>
  );
}
