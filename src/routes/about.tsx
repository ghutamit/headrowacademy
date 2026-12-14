import { PhotoStrip } from "@/components/site/Gallery";
import { createFileRoute } from "@tanstack/react-router";
import { FacultyList, Founder, JsonLd, PageHero, Statement } from "@/components/site/sections";
import { faculty } from "@/data/academy";
import { titanUrl } from "@/data/site";
import { ExternalLink } from "@/components/site/bits";
import { renders } from "@/data/media";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About HEADROW Academy | Postgraduate Dental Education",
      description: "HEADROW Academy is a UK postgraduate dental education platform founded by Dr Aman Bharti, the home of BOPT in the UK.",
      path: "/about",
    }),
  component: About,
});

function About() {
  const f = faculty.find((x) => x.founder);
  if (!f) return null;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: f.name, jobTitle: f.role, alumniOf: "Guy's, King's and St Thomas'" }} />
      <PageHero eyebrow="About the Academy" title="Education built" thin="around the clinician." image={renders.lecture} copy="An independent postgraduate dental education platform, alongside HEADROW Dental and Titan Implants, with an identity of its own." />
      <section className="bg-background">
        <div className="container-x grid gap-px bg-border py-0 md:grid-cols-3">
          {[
            ["HEADROW Academy", "Education, clinical knowledge and postgraduate training.", ""],
            ["HEADROW Dental", "Clinical dentistry.", ""],
            ["Titan Implants", "Implant systems and product technology.", titanUrl],
          ].map(([k, v, h], i) => (
            <div key={k} className={`bg-background px-2 py-16 md:px-10 ${i === 0 ? "" : "text-muted-foreground"}`}>
              <p className={`display-md ${i === 0 ? "" : "!text-2xl"}`}>
                {h ? <ExternalLink href={h} className="hover:underline">{k}</ExternalLink> : k}
              </p>
              <p className="mt-4">{v}</p>
            </div>
          ))}
        </div>
      </section>
      <Founder />
      <Statement lines={["Don't just watch.", "Understand.", "Practice.", "Apply."]} copy="Education should give clinicians the confidence to apply what they have learned in everyday clinical dentistry." />
      <PhotoStrip eyebrow="Teaching and recognition" title="The Academy in pictures." ids={[1, 29, 3, 26]} />
      <FacultyList hideFounder />
      <section className="surface-charcoal">
        <div className="container-x py-24">
          <p className="eyebrow text-muted-foreground">Trust & recognition</p>
          <p className="mt-6 placeholder-note">Accreditation, partners, press features and speaking engagements will be published once confirmed.</p>
        </div>
      </section>
    </>
  );
}
