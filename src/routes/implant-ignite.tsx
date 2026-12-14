import { ImplantTrainingImage } from "@/components/level7/ImplantTrainingImage";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Faq, JsonLd, faqSchema } from "@/components/site/sections";
import { IncludedKit } from "@/components/site/IncludedKit";
import { ProgrammeSyllabus } from "@/components/level7/ProgrammeSyllabus";
import { programme } from "@/data/programme";
import { courseFacts } from "@/data/academy";
import { implantMedia } from "@/data/implant-media";
import { site, titanUrl } from "@/data/site";
import { Arrow, ExternalLink, Text } from "@/components/site/bits";
import { Button } from "@/components/ui/button";
import { courseSchema, seo } from "@/lib/seo";
import { track } from "@/lib/analytics";
import { guidedMedia } from "@/data/guided";

export const Route = createFileRoute("/implant-ignite")({
  head: () => seo({ title: `${programme.title}: Implant Course in Leeds | HEADROW Academy`, description: `${programme.title}: hands-on implant course in Leeds for general dentists. Eight teaching days, mentorship, a ${programme.kitName} and ${programme.implantName}. ${programme.feeNotice}.`, path: "/implant-ignite" }),
  component: ImplantStartup,
});

function Register({ location }: { location: string }) {
  return <Button asChild variant="outline"><Link to="/apply" search={{ course: "implant-ignite" }} onClick={() => track("course_interest_start", { course: "implant-ignite", location })}>{programme.cta} <Arrow /></Link></Button>;
}

function BookNow({ location }: { location: string }) {
  return <Button asChild variant="course" className="min-h-12 w-full sm:w-auto"><Link to="/book" onClick={() => track("booking_cta_click", { course: "implant-ignite", location })}>BOOK NOW <Arrow /></Link></Button>;
}

function CourseActions({ location }: { location: string }) {
  return <div className="flex flex-wrap items-center gap-4"><BookNow location={location} /><Register location={location} /></div>;
}

function ImplantStartup() {
  useEffect(() => track("course_page_view", { course: "implant-ignite" }), []);
  return <>
    <JsonLd data={courseSchema({ name: programme.title, description: programme.overview, path: "/implant-ignite", fee: programme.fee, startDate: programme.startDate, bookable: true })} />
    <JsonLd data={faqSchema("implant-ignite")} />
    <section className="surface-ink relative overflow-hidden">
      <img src={implantMedia.mentor.src} alt={implantMedia.mentor.alt} width={1536} height={1024} fetchPriority="high" className="absolute inset-0 hidden h-full w-full object-cover object-right opacity-30 md:block" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-fade-ink)" }} />
      <div className="container-x relative pb-14 pt-36 md:pb-20">
        <p className="course-eyebrow eyebrow text-muted-foreground">Hands-on implant training</p>
        <h1 className="display-lg mt-6">{programme.title}</h1>
        <img src={implantMedia.mentor.src} alt={implantMedia.mentor.alt} width={1536} height={1024} fetchPriority="high" className="mt-6 h-auto w-full object-contain md:hidden" />
        <p className="mt-8 max-w-2xl text-xl md:text-2xl">{programme.headline}</p>
        <p className="mt-4 max-w-2xl text-lg font-semibold text-course-highlight">{programme.strapline}</p>
        <div className="mt-8 max-w-3xl border-l-4 border-course-highlight pl-6">
          <p className="text-2xl font-semibold leading-snug md:text-4xl">{programme.valueHeadline}</p>
          <IncludedKit size="lg" className="mt-6" />
          <p className="mt-4 text-lg font-semibold text-course-highlight">{programme.valueBenefit}</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-12 gap-y-6">
          <div><p className="eyebrow text-course-highlight">Course fee</p><p className="mt-2 text-3xl font-semibold">{programme.feeNotice}</p></div>
          <CourseActions location="hero" />
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">{programme.enquiryCopy}</p>
      </div>
    </section>
    <section id="programme" className="bg-background scroll-mt-24">
      <div className="container-x py-20 md:py-28">
        <p className="eyebrow text-course-highlight">Course overview</p>
        <h2 className="display-md mt-6">{programme.introduction}</h2>
        <p className="lead mt-8 max-w-3xl text-muted-foreground">{programme.overview}</p>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">{programme.teachingApproach}</p>
        <ul className="mt-12 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">{programme.keyPoints.map(p => <li key={p.k} className="min-w-0 border-t-2 border-course-highlight py-6"><p className="text-xl font-semibold">{p.k}</p><p className="mt-2 text-muted-foreground">{p.v}</p></li>)}</ul>
        <div className="mt-10 flex flex-wrap items-center gap-6"><p className="text-3xl font-semibold text-course-highlight">{programme.feeNotice}</p><p className="text-lg font-semibold">{programme.packageCopy}</p></div>
        <div className="mt-6"><CourseActions location="overview" /></div>
        <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">{courseFacts.map(f => <div key={f.k} className="min-w-0 border-t border-border py-6"><dt className="eyebrow text-course-highlight">{f.k}</dt><dd className="mt-3 text-lg"><Text value={f.v} /></dd></div>)}</dl>
      </div>
    </section>
    <ImplantTrainingImage image="practice" />
    <section className="bg-background"><div className="container-x py-20 md:py-28">
      <p className="eyebrow text-course-highlight">Kit Included</p>
      <h2 className="display-md mt-6">Leave equipped.</h2>
      <p className="lead mt-6 max-w-3xl text-muted-foreground">Your own {programme.kitName} and {programme.implantName} are included in IMPLANT IGNITE, alongside hands-on training and mentorship.</p>
      <IncludedKit size="lg" className="mt-8 max-w-3xl" />
      <img src={guidedMedia.conventionalKit.src} alt={guidedMedia.conventionalKit.alt} loading="lazy" className="mx-auto mt-10 h-auto w-full max-w-3xl object-contain" />
      <div className="mt-6"><ExternalLink href={titanUrl} className="link-arrow">Explore Titan Implants <Arrow /></ExternalLink></div>
      <div className="mt-8"><CourseActions location="kit-included" /></div>
    </div></section>
    <section className="bg-background"><div className="container-x py-20 md:py-28">
      <p className="eyebrow text-course-highlight">{programme.blueprintIntro}</p>
      <h2 className="display-lg mt-6">{programme.blueprintTitle}</h2>
      <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">{programme.blueprint.map((item, i) => <li key={item} className="flex gap-5 border-t border-border py-6 text-lg"><span className="eyebrow pt-1 text-course-highlight">{String(i + 1).padStart(2, "0")}</span><span>{item}</span></li>)}</ul>
      <p className="lead mt-8 max-w-3xl text-muted-foreground">{programme.blueprintOutcome}</p>
      <div className="mt-8"><CourseActions location="blueprint" /></div>
      <div className="mt-12 grid gap-6 md:grid-cols-2"><img src={guidedMedia.planning.src} alt="CBCT implant planning" loading="lazy" className="aspect-video w-full object-cover" /><img src={guidedMedia.guide.src} alt="Printed surgical guide" loading="lazy" className="aspect-video w-full object-cover" /></div>
    </div></section>
    <section id="modules" className="surface-ink scroll-mt-24">
      <div className="container-x py-20 md:py-28">
        <p className="eyebrow text-course-highlight">Course programme</p>
        <h2 className="display-lg mt-6">Four blocks.<br /><span className="display-thin">Eight days.</span></h2>
        <ProgrammeSyllabus />
        <div className="mt-12"><CourseActions location="programme" /></div>
      </div>
    </section>
    <ImplantTrainingImage image="workshop" />
    <section className="bg-background"><div className="container-x py-20 md:py-28">
      <p className="eyebrow text-course-highlight">Mentorship included</p>
      <h2 className="display-md mt-6">Support as you start.</h2>
      <p className="lead mt-8 max-w-3xl text-muted-foreground">{programme.mentorship}</p>
      <p className="mt-6 text-muted-foreground">{programme.enquiryCopy}</p>
      <div className="mt-8"><CourseActions location="mentorship" /></div>
    </div></section>
    <section className="surface-ink"><div className="container-x py-20 md:py-28">
      <h2 className="display-md">{programme.closingTitle}</h2>
      <p className="lead mt-6 max-w-2xl text-muted-foreground">{programme.closing}</p>
      <div className="mt-8 flex flex-wrap gap-4"><CourseActions location="closing" /><Button asChild variant="outline"><Link to="/contact">Ask about the course <Arrow /></Link></Button></div>
      <p className="mt-10 max-w-3xl text-sm text-muted-foreground">{programme.clinicalNote}</p>
    </div></section>
      <Faq topic="implant-ignite" />
  </>;
}
