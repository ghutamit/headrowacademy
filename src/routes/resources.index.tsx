import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/sections";
import { SystemPortals } from "@/components/resources/SystemPortals";
import { ResourceLibrary } from "@/components/resources/ResourceLibrary";
import { ImplantExplorer } from "@/components/resources/ImplantExplorer";
import { Arrow, ExternalLink } from "@/components/site/bits";
import { titanUrl } from "@/data/site";
import { renders } from "@/data/media";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/resources/")({
  head: () =>
    seo({
      title: "Clinical Knowledge Hub | Implant Resources | HEADROW Academy",
      description: "Protocols, workflows, videos and downloads for the IL, FIVE and MITO implant systems from the Titan / Leader Medica ecosystem.",
      path: "/resources",
    }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources · Clinical Knowledge Hub"
        title="Clinical knowledge."
        thin="When you need it."
        copy="Protocols, workflows, videos and clinical resources supporting the Titan / Leader Medica implant ecosystem."
        image={renders.implant}
      >
        <a href="#library" className="btn btn-primary">Browse the Library <Arrow /></a>
      </PageHero>

      <section className="surface-ink">
        <div className="container-x pb-10 pt-24">
          <p className="eyebrow text-muted-foreground">System resource centres</p>
        </div>
        <SystemPortals />
      </section>

      <section className="bg-background">
        <div className="container-x py-24 md:py-32">
          <h2 className="display-lg mb-16">The library.</h2>
          <ResourceLibrary />
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x pb-24 md:pb-32">
          <h2 className="display-lg mb-12">Inside the implant.</h2>
          <ImplantExplorer />
        </div>
      </section>

      <section className="surface-charcoal">
        <div className="container-x flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="h-10 w-[3px] bg-titan-gold" aria-hidden />
            <p className="max-w-xl text-muted-foreground">Educational resources supporting the Titan / Leader Medica implant ecosystem.</p>
          </div>
          <ExternalLink href={titanUrl} className="link-arrow">Explore Titan Implants <Arrow /></ExternalLink>
        </div>
      </section>
    </>
  );
}
