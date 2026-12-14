import { Button } from "@/components/ui/button";
import { Arrow, ExternalLink } from "@/components/site/bits";
import { titanUrl } from "@/data/site";
import { sourceDocuments, boptInstrumentGroups, instrumentSourceNotice, catalogues } from "@/data/documents";
import { track } from "@/lib/analytics";

/** Manufacturer partner site, offered wherever catalogues are presented as the source. */
function TitanLink() {
  return <div className="mt-8"><ExternalLink href={titanUrl} className="link-arrow">Explore Titan Implants <Arrow /></ExternalLink></div>;
}

export function BoptInstrumentResources() {
  const document = sourceDocuments.bopt;
  return <section id="instruments" className="surface-bone scroll-mt-24"><div className="container-x py-24 md:py-32">
    <p className="eyebrow text-muted-foreground">Leader Medica · Manufacturer reference</p><h2 className="display-lg mt-6">BOPT instruments.</h2>
    <p className="mt-6 max-w-2xl text-muted-foreground">{document.description}</p>
    <div className="mt-12 grid gap-x-10 md:grid-cols-3">{boptInstrumentGroups.map(group=><div key={group.title} className="py-6"><p className="eyebrow text-course-highlight">{group.pages}</p><h3 className="mt-4 text-xl font-semibold">{group.title}</h3><p className="mt-4 text-muted-foreground">{group.detail}</p></div>)}</div>
    <p className="mt-6 max-w-3xl text-sm text-muted-foreground">{instrumentSourceNotice}</p>
    <Button asChild variant="course" className="mt-8 h-auto min-h-12 whitespace-normal text-left"><a href={document.url} target="_blank" rel="noopener noreferrer" onClick={()=>track("download_click",{file:"bopt-instruments"})}>Open instruments guide <Arrow /></a></Button><p className="eyebrow mt-4 text-muted-foreground">PDF · {document.pages} pages · {document.language}</p>
    <TitanLink />
  </div></section>;
}

export function CatalogueIndex({ system }: { system: keyof typeof catalogues }) {
  const c = catalogues[system];
  return <section className="bg-background"><div className="container-x py-24 md:py-32"><p className="eyebrow text-muted-foreground">Leader Medica · {c.label}</p><h2 className="display-lg mt-6">Inside the catalogue.</h2><p className="mt-6 max-w-2xl text-muted-foreground">Manufacturer reference for trained clinicians. Consult the complete document and current instructions for use; catalogue material does not replace specialist training or case-specific clinical judgement.</p><ul className="mt-12">{c.sections.map(section=><li key={section.title} className="grid gap-4 border-t border-border py-6 md:grid-cols-[1fr_2fr]"><div><p className="eyebrow text-course-highlight">{/^\d+$/.test(section.pages) ? "Page" : "Pages"} {section.pages}</p><h3 className="mt-3 text-xl font-semibold">{section.title}</h3></div><p className="text-muted-foreground">{section.detail}</p></li>)}</ul><Button asChild variant="course" className="mt-8 h-auto min-h-12 whitespace-normal"><a href={c.document.url} target="_blank" rel="noopener noreferrer" onClick={()=>track("download_click",{file:`${system}-catalogue`})}>Open complete catalogue <Arrow /></a></Button><p className="eyebrow mt-4 text-muted-foreground">PDF · {c.document.pages} pages · {c.document.language}</p><TitanLink /></div></section>;
}
