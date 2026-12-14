import { createFileRoute, Link } from "@tanstack/react-router";
import { guidedCourse as course, guidedMedia } from "@/data/guided";
import { statusLabel } from "@/data/courses";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Arrow, Text } from "@/components/site/bits";
import { JsonLd } from "@/components/site/sections";
import { courseSchema, seo } from "@/lib/seo";
import { track } from "@/lib/analytics";

export const Route = createFileRoute("/guided-unlocked")({
  head: () => seo({ title: "GUIDED UNLOCKED: Guided Implant Surgery | HEADROW Academy", description: "GUIDED UNLOCKED: one-day hands-on guided implant surgery course in Leeds for dentists with previous implant training. £1,495, guided surgery kit included.", path: "/guided-unlocked" }),
  component: GuidedUnlocked,
});

function Actions({ location }: { location: string }) {
  return <div className="flex flex-wrap items-center gap-4">
    <span className="eyebrow inline-flex min-h-12 items-center border border-border px-5">COMING SOON</span>
    <Button asChild variant="outline"><Link to="/apply" search={{ course: "guided-unlocked" }} onClick={() => track("course_interest_start", { course: course.id, location })}>Register your interest <Arrow /></Link></Button>
  </div>;
}

function GuidedUnlocked() {
  return <>
    <JsonLd data={courseSchema({ name: course.title, description: course.description, path: "/guided-unlocked", fee: course.fee, startDate: null, bookable: false })} />
    <section className="surface-ink relative overflow-hidden">
      <img src={guidedMedia.planning.src} alt="" fetchPriority="high" className="absolute inset-0 hidden h-full w-full object-cover opacity-30 md:block" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-fade-ink)" }} />
      <div className="container-x relative pb-16 pt-36 md:pb-20">
        <p className="eyebrow text-course-highlight">Digitally guided implant surgery</p>
        <h1 className="display-lg mt-6">{course.title}</h1>
        <img src={guidedMedia.planning.src} alt={guidedMedia.planning.alt} fetchPriority="high" className="mt-6 aspect-video w-full object-contain md:hidden" />
        <p className="mt-8 max-w-2xl text-2xl font-semibold md:text-3xl">{course.tagline}</p>
        <p className="mt-4 text-lg text-course-highlight">{course.strapline}</p>
        <div className="mt-8 max-w-2xl border-l-4 border-course-highlight pl-6"><p className="text-2xl font-semibold">{course.kitHeadline}</p><p className="mt-3 text-muted-foreground">{course.kitStrapline}</p></div>
        <div className="mt-10 flex flex-wrap items-center gap-8"><div><p className="eyebrow text-course-highlight">Course fee</p><p className="mt-2 text-3xl font-semibold">£{course.fee.toLocaleString("en-GB")}</p></div><Actions location="guided-hero" /></div>
      </div>
    </section>
    <section className="bg-background"><div className="container-x py-20 md:py-28">
      <p className="eyebrow text-course-highlight">One day. A digital workflow.</p>
      <h2 className="display-md mt-6">{course.strapline}</h2>
      <p className="lead mt-8 max-w-4xl text-muted-foreground">{course.description}</p>
      <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
        {[{ k: "Audience", v: course.audience }, { k: "Duration", v: "One day" }, { k: "Format", v: course.format }, { k: "Date", v: course.dates }, { k: "Status", v: statusLabel[course.status] }, { k: "Venue", v: course.venue }, { k: "Fee", v: `£${course.fee.toLocaleString("en-GB")}` }].map(f => <div key={f.k} className="min-w-0 border-t-2 border-course-highlight py-6"><dt className="eyebrow text-course-highlight">{f.k}</dt><dd className="mt-3 text-lg"><Text value={f.v} /></dd></div>)}
      </dl>
    </div></section>
    <section className="surface-charcoal"><div className="container-x py-20 md:py-28">
      <p className="eyebrow text-course-highlight">What you will learn</p><h2 className="display-md mt-6">From digital planning<br />to guided placement.</h2>
      <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">{course.outcomes.map((outcome, i) => <li key={outcome} className="flex gap-5 border-t border-border py-6 text-lg"><span className="eyebrow pt-1 text-course-highlight">{String(i + 1).padStart(2, "0")}</span><span>{outcome}</span></li>)}</ul>
      <div className="mt-8"><Actions location="guided-learning" /></div>
    </div></section>
    <section className="bg-background"><div className="container-x py-20 md:py-28">
      <p className="eyebrow text-course-highlight">Guide design and manufacture</p>
      <h2 className="display-md mt-6">Design. Assess. Place.</h2>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Explore surgical guide design, fabrication, fit and accuracy, alongside patient selection and the limitations of guided workflows. Practice guided implant placement on models.</p>
      <img src={guidedMedia.guide.src} alt={guidedMedia.guide.alt} loading="lazy" className="mt-10 aspect-video h-auto w-full object-contain" />
    </div></section>
    <section className="surface-ink"><div className="container-x py-20 md:py-28">
      <p className="eyebrow text-course-highlight">Kit Included</p><h2 className="display-md mt-6">{course.kitHeadline}</h2>
      <p className="mt-6 text-2xl font-semibold text-course-highlight">{course.kitStrapline}</p>
      <p className="lead mt-6 max-w-3xl text-muted-foreground">{course.kit}. The guided kit is distinct from the conventional surgical kit included with IMPLANT IGNITE.</p>
      <div className="mt-10 flex flex-wrap items-center gap-8"><p className="text-3xl font-semibold">£{course.fee.toLocaleString("en-GB")}</p><Actions location="guided-kit" /></div>
    </div></section>
  </>;
}