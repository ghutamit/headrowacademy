import { photo } from "@/data/gallery";
import { PhotoBreak, PhotoStrip } from "@/components/site/Gallery";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { BoptStages } from "@/components/bopt/BoptStages";
import { BoptExperience } from "@/components/bopt/BoptExperience";
import { Faq, FacultyList, HandsOnStory, JsonLd, PageHero, PriorityList, Testimonials, faqSchema } from "@/components/site/sections";
import { Arrow, StatusBadge, Text } from "@/components/site/bits";
import { Reveal } from "@/components/site/Reveal";
import { boptCourse, boptDates } from "@/data/courses";
import { clinical } from "@/data/media";
import { courseSchema, seo } from "@/lib/seo";
import { track } from "@/lib/analytics";
import { site } from "@/data/site";
import { BoptInstrumentResources } from "@/components/resources/DocumentResources";
import { Button } from "@/components/ui/button";
import { boptCopy } from "@/data/course-copy";

export const Route = createFileRoute("/bopt")({
  head: () =>
    seo({
      title: "BOPT MASTERCLASS: BOPT Course in Leeds | HEADROW Academy",
      description:
        "BOPT MASTERCLASS in Leeds: a hands-on day in vertical natural-tooth preparation for general and cosmetic dentists. 7 hours of verified CPD. £1,495.",
      path: "/bopt",
      image: clinical.crown,
    }),
  component: BoptPage,
});

const boptSchema = courseSchema({ name: boptCourse.title, description: boptCourse.description, path: "/bopt", fee: boptCourse.fee, startDate: boptDates[0]?.date ?? null, bookable: true });

function BoptPage() {
  useEffect(() => track("course_page_view", { course: "bopt" }), []);
  return (
    <>
      <JsonLd data={boptSchema} />
      <JsonLd data={faqSchema("bopt")} />
      <PageHero
        eyebrow="The Home of BOPT in the UK"
        title="BOPT MASTERCLASS"
        copy={`${boptCopy.headline} ${boptCopy.strapline}`}
        image={clinical.crown}
      >
        <p className="w-full text-muted-foreground md:text-right">{boptCourse.features.join(" · ")}</p>
        <div className="flex w-full flex-wrap items-center gap-5 md:justify-end">
          <div><p className="eyebrow text-course-highlight">Course fee</p><p className="mt-2 text-3xl font-semibold">£{boptCourse.fee.toLocaleString("en-GB")}</p></div>
          <Button asChild variant="course" className="min-h-12"><Link to="/book" onClick={() => track("booking_cta_click", { course: "bopt", location: "hero" })}>BOOK NOW <Arrow /></Link></Button>
          <Button asChild variant="outline"><Link to="/apply" search={{ course: "bopt" }} onClick={() => track("course_interest_start", { course: "bopt", location: "hero" })}>Register your interest <Arrow /></Link></Button>
        </div>
      </PageHero>

      {/* Overview */}
      <section id="overview" className="bg-background scroll-mt-24">
        <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-muted-foreground">Course overview</p>
            <h2 className="display-lg mt-6">{boptCopy.headline}</h2>
          </div>
          <div className="space-y-6 text-lg text-muted-foreground lg:col-span-6 lg:col-start-7">
            {boptCopy.introduction.map(p => <p key={p}>{p}</p>)}
            <dl className="grid grid-cols-2 gap-6 border-t border-border pt-8 text-base">
              <div><dt className="eyebrow">Course fee</dt><dd className="mt-3 text-foreground">£{boptCourse.fee.toLocaleString("en-GB")}</dd></div>
              <div><dt className="eyebrow">Status</dt><dd className="mt-3"><StatusBadge status={boptCourse.status} /></dd></div>
              <div><dt className="eyebrow">CPD</dt><dd className="mt-3"><Text value={boptCourse.cpd ?? "[Insert confirmed CPD hours]"} /></dd></div>
              <div><dt className="eyebrow">Venue</dt><dd className="mt-3"><Text value={boptCourse.venue} /></dd></div>
              <div><dt className="eyebrow">Format</dt><dd className="mt-3 text-foreground">Lecture, demonstration & hands-on</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <BoptStages />
      <PhotoBreak ids={[4, 17, 18]} />

      {/* Why BOPT */}
      <section className="surface-charcoal">
        <div className="container-x py-24 md:py-32">
          <h2 className="display-md">{boptCopy.philosophyTitle}</h2>
          <div className="mt-8 max-w-3xl space-y-6 text-lg text-muted-foreground">{boptCopy.philosophy.map(p => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      {/* Who + outcomes */}
      <section className="bg-background">
        <div className="container-x grid gap-16 py-24 md:py-32 lg:grid-cols-2">
          <div>
            <h2 className="display-md">{boptCopy.audienceTitle}</h2>
            <p className="mt-6 text-lg text-muted-foreground">{boptCopy.audience}</p>
            <p className="mt-4 text-muted-foreground">{boptCopy.everyday}</p>
            <ul className="mt-8 border-t border-foreground">
              {boptCourse.audience.map((a) => <li key={a} className="border-b border-border py-5 text-lg">{a}</li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Learning outcomes</p>
            <ol className="mt-8 border-t border-foreground">
              {boptCourse.outcomes.map((o, i) => (
                <li key={o} className="grid grid-cols-[3rem_1fr] border-b border-border py-5 text-lg">
                  <span className="eyebrow pt-1.5 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>{o}
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-4"><Button asChild variant="course" className="min-h-12"><Link to="/book">BOOK NOW <Arrow /></Link></Button><Button asChild variant="outline"><Link to="/apply" search={{ course: "bopt" }}>Register your interest <Arrow /></Link></Button></div>
          </div>
        </div>
      </section>

      <HandsOnStory />

      {/* Programme */}
      <section className="surface-ink">
        <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-muted-foreground">Course programme</p>
            <h2 className="display-md mt-6">{boptCopy.legacyTitle}</h2>
          </div>
          <div className="space-y-6 text-lg text-muted-foreground lg:col-span-7 lg:col-start-6">{boptCopy.legacy.map(p => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <PhotoBreak ids={[0, 2, 16]} />
      <BoptExperience />
      <BoptInstrumentResources />

      {/* Dates */}
      <section id="dates" className="bg-background scroll-mt-24">
        <div className="container-x py-24 md:py-32">
          <p className="eyebrow text-muted-foreground">Course dates & venue</p>
          <h2 className="display-lg mt-6">2027 dates.</h2>
          <ul className="mt-14 border-t border-foreground">
            {boptDates.map((d) => (
              <li key={d.id} className="grid items-center gap-4 border-b border-border py-7 md:grid-cols-12">
                <p className="display-md !text-2xl md:col-span-5">{d.label}</p>
                <p className="text-muted-foreground md:col-span-3"><Text value={d.venue} /></p>
                <div className="md:col-span-2"><StatusBadge status={d.status} /></div>
                <div className="md:col-span-2 md:text-right">
                  <Button asChild variant="course" className="min-h-12"><Link to="/book">BOOK NOW <Arrow /></Link></Button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <p className="eyebrow text-muted-foreground">CPD information</p>
            <p className="mt-4"><Text value="7 hours of verified CPD." /></p>
          </div>
        </div>
      </section>

      <PhotoStrip eyebrow="BOPT in practice" title="Hands-on training days." ids={[19, 10, 12, 11]} />
      <FacultyList course="bopt" />
      <Testimonials />
      <Faq topic="bopt" />
      <section className="surface-ink"><div className="container-x py-20 md:py-28"><h2 className="display-md">{boptCopy.closingTitle}</h2><p className="lead mt-6 max-w-2xl text-muted-foreground">{boptCopy.closing}</p><div className="mt-8 flex flex-wrap items-center gap-4"><Button asChild variant="course" className="min-h-12"><Link to="/book">BOOK NOW <Arrow /></Link></Button><Button asChild variant="outline"><Link to="/apply" search={{ course: "bopt" }}>Register your interest <Arrow /></Link></Button></div></div></section>
      <PriorityList />
    </>
  );
}
