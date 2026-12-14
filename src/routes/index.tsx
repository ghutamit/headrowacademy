import { PhotoBreak, PhotoStrip } from "@/components/site/Gallery";
import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroTooth } from "@/components/home/HeroTooth";
import { Pathways } from "@/components/home/Pathways";
import { BoptStages } from "@/components/bopt/BoptStages";
import { BoptExperience } from "@/components/bopt/BoptExperience";
import { programme } from "@/data/programme";
import { ProgrammeSyllabus } from "@/components/level7/ProgrammeSyllabus";
import { Button } from "@/components/ui/button";
import { SystemPortals } from "@/components/resources/SystemPortals";
import {
  FinalStatement,
  Founder,
  HandsOnStory,
  PriorityList,
  Statement,
  UpcomingEvents,
} from "@/components/site/sections";
import { Arrow } from "@/components/site/bits";
import { Reveal } from "@/components/site/Reveal";
import { clinical, renders } from "@/data/media";
import { seo } from "@/lib/seo";
import { track } from "@/lib/analytics";
import { CourseCta } from "@/components/site/CourseCta";
import { IncludedKit } from "@/components/site/IncludedKit";
import { boptCopy } from "@/data/course-copy";
import { ImplantTrainingImage } from "@/components/level7/ImplantTrainingImage";
import { guidedCourse, guidedMedia } from "@/data/guided";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "HEADROW Academy | The Home of BOPT in the UK",
      description:
        "Postgraduate dental education: IMPLANT IGNITE, BOPT MASTERCLASS and GUIDED UNLOCKED, alongside a clinical implant knowledge hub.",
      path: "/",
      image: renders.heroImplant,
    }),
  component: Home,
});

function Home() {
  return (
    <>
      <HeroTooth />
      <Pathways />

      {/* 02 — Positioning */}
      <section className="bg-background">
        <div className="container-x grid gap-12 py-28 md:py-40 lg:grid-cols-12">
          <h2 className="display-lg lg:col-span-8">
            <Reveal as="span" className="block">BOPT MASTERCLASS</Reveal>
            <Reveal as="span" delay={120} className="block text-muted-foreground">{boptCopy.headline}</Reveal>
          </h2>
          <Reveal delay={360} className="self-end lg:col-span-4">
            <p className="lead text-muted-foreground">
              {boptCopy.introduction[1]}
            </p>
            <p className="mt-6 text-muted-foreground">{boptCopy.learningIntro}</p>
            <CourseCta location="positioning-home" />
          </Reveal>
        </div>
        <div className="overflow-hidden border-y border-border py-6" aria-hidden>
          <div className="marquee flex w-max gap-16 whitespace-nowrap">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="display-md flex gap-16 text-foreground/15">
                <span>The Home of BOPT in the UK</span><span>·</span>
                <span>IMPLANT IGNITE</span><span>·</span>
                <span>GUIDED UNLOCKED</span><span>·</span>
                <span>Clinical Knowledge Hub</span><span>·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — What is BOPT */}
      <BoptStages />

      {/* 05 — BOPT Experience */}
      <BoptExperience />

      {/* 06 — Hands-on course */}
      <HandsOnStory />
      <PhotoBreak ids={[11, 12, 8]} />

      {/* 08 — Clinical case storytelling */}
      <section className="surface-charcoal">
        <div className="container-x grid gap-8 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-muted-foreground">Clinical case</p>
            <h2 className="display-md mt-6">Master the biology.<br />Control the outcome.</h2>
            <p className="mt-6 text-muted-foreground">The final restorations follow the emergence profile established during provisionalisation.</p>
            <Link to="/bopt" className="link-arrow mt-10">Explore BOPT MASTERCLASS <Arrow /></Link>
          </div>
          <figure className="min-w-0 lg:col-span-8">
            <img src={clinical.crown} alt="BOPT final restorations shown from the internal and external views" loading="lazy" className="aspect-[4/3] w-full object-contain bg-ink" />
          </figure>
        </div>
        <div className="container-x pb-16"><CourseCta location="clinical-case-home" /></div>
      </section>

      {/* 09/10 — IMPLANT IGNITE */}
      <section className="bg-background" aria-labelledby="l7-h">
        <div className="container-x py-24 md:py-32">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-muted-foreground">IMPLANT IGNITE</p>
              <h2 id="l7-h" className="display-lg mt-6">{programme.headline}</h2>
              <div className="mt-10 border-l-4 border-course-highlight pl-6">
                <p className="text-2xl font-semibold leading-snug md:text-3xl">{programme.valueHeadline}</p>
                <IncludedKit size="md" className="mt-6" />
                <p className="mt-4 text-lg font-semibold text-course-highlight">{programme.valueBenefit}</p>
              </div>
            </div>
            <div className="self-end lg:col-span-4 lg:col-start-9">
              <p className="text-lg font-semibold">{programme.strapline}</p>
              <p className="mt-4 text-muted-foreground">{programme.learners}</p>
              <ul className="mt-6 space-y-3">{programme.keyPoints.map(p => <li key={p.k} className="border-l-2 border-course-highlight pl-4"><span className="font-semibold">{p.k}.</span> <span className="text-muted-foreground">{p.v}</span></li>)}</ul>
              <p className="mt-8 text-3xl font-semibold text-course-highlight">{programme.feeNotice}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="course" className="min-h-12"><Link to="/book">BOOK NOW <Arrow /></Link></Button>
                <Button asChild variant="outline"><Link to="/apply" search={{ course: "implant-ignite" }} onClick={() => track("course_interest_start", { course: "implant-ignite", location: "implant-ignite-home" })}>Register your interest <Arrow /></Link></Button>
                <Button asChild variant="outline"><Link to="/implant-ignite">{programme.exploreCta} <Arrow /></Link></Button>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <ProgrammeSyllabus />
          </div>
        </div>
      </section>

      <ImplantTrainingImage image="workshop" />

      <section className="bg-background" aria-labelledby="guided-h"><div className="container-x py-24 md:py-32">
        <p className="eyebrow text-course-highlight">GUIDED UNLOCKED</p>
        <h2 id="guided-h" className="display-md mt-6">{guidedCourse.tagline}</h2>
        <p className="mt-6 text-2xl font-semibold">{guidedCourse.strapline}</p>
        <img src={guidedMedia.guide.src} alt={guidedMedia.guide.alt} loading="lazy" className="mt-10 aspect-video w-full object-contain" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2"><div><p className="eyebrow text-course-highlight">Kit Included</p><p className="mt-4 text-2xl font-semibold">{guidedCourse.kitHeadline}</p><p className="mt-4 text-muted-foreground">{guidedCourse.kitStrapline} One day of lectures, digital demonstrations and hands-on guided placement on models, for dentists with previous implant training.</p></div><div><p className="text-3xl font-semibold text-course-highlight">£{guidedCourse.fee.toLocaleString("en-GB")}</p><div className="mt-6 flex flex-wrap gap-4"><span className="eyebrow inline-flex min-h-12 items-center border border-border px-5">COMING SOON</span><Button asChild variant="outline"><Link to="/guided-unlocked">Explore GUIDED UNLOCKED <Arrow /></Link></Button></div><Link to="/apply" search={{ course: "guided-unlocked" }} className="link-arrow mt-5 text-sm">Register your interest <Arrow /></Link></div></div>
      </div></section>

      {/* 11/12 — Resources */}
      <section className="surface-ink" aria-labelledby="res-h">
        <div className="container-x grid gap-10 py-24 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-course-highlight">Clinical Knowledge Hub · Resources</p>
            <h2 id="res-h" className="display-lg mt-6">Clinical knowledge.<br /><span className="text-muted-foreground">When you need it.</span></h2>
          </div>
          <div className="self-end lg:col-span-4 lg:col-start-9">
            <p className="text-muted-foreground">Protocols, workflows, videos and clinical resources supporting the Titan / Leader Medica implant ecosystem.</p>
            <Link to="/resources" className="btn btn-primary mt-6">Explore Resources <Arrow /></Link>
          </div>
        </div>
        <SystemPortals />
        <div className="container-x pb-16"><CourseCta location="resources-home" /></div>
      </section>

      {/* 13 — Founder + philosophy */}
      <Founder />
      <PhotoBreak ids={[26, 23, 14]} />
      <Statement
        lines={["Don't just watch.", "Understand.", "Practice.", "Apply."]}
        copy="HEADROW Academy education connects biological principles, clinical decision-making and practical execution, giving clinicians the confidence to apply what they have learned in everyday dentistry."
      />
      <div className="container-x pb-16"><CourseCta location="philosophy-home" /></div>

      {/* 14 — Events */}
      <PhotoStrip eyebrow="Gallery" title="Training with HEADROW." ids={[4, 10, 19, 1]} />
      <UpcomingEvents />

      {/* 15 — Priority list */}
      <PriorityList />

      {/* 16 — Close */}
      <FinalStatement />
    </>
  );
}
