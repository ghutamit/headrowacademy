import { implantMedia } from "@/data/implant-media";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Field, useSubmit } from "@/components/site/forms";
import { programme } from "@/data/programme";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/bits";
import { seo } from "@/lib/seo";
import { z } from "zod";
import { boptCourse } from "@/data/courses";
import { boptCopy } from "@/data/course-copy";
import { clinical } from "@/data/media";
import { guidedCourse, guidedMedia } from "@/data/guided";

export const Route = createFileRoute("/apply")({
  validateSearch: z.object({ course: z.enum(["bopt", "implant-ignite", "guided-unlocked"]).optional() }),
  head: () => seo({ title: "Course interest | Three programmes | HEADROW Academy", description: "Register your interest in IMPLANT IGNITE, BOPT MASTERCLASS or GUIDED UNLOCKED at HEADROW Academy.", path: "/apply" }),
  component: CourseEnquiry,
});
function CourseEnquiry() {
  const { course } = Route.useSearch();
  const isBopt = course === "bopt";
  const isGuided = course === "guided-unlocked";
  const courseTo = isBopt ? "/bopt" : isGuided ? "/guided-unlocked" : "/implant-ignite";
  const title = isBopt ? boptCourse.title : isGuided ? guidedCourse.title : programme.title;
  const headline = isBopt ? boptCopy.strapline : isGuided ? guidedCourse.tagline : programme.packageCopy;
  const enquiry = isBopt ? boptCopy.closing : isGuided ? `${guidedCourse.audience}. ${guidedCourse.kit}. Ask the Academy about course dates.` : programme.enquiryCopy;
  const { done, onSubmit, error, busy } = useSubmit("course_interest_submit");
  return <section className="surface-ink min-h-screen"><div className="container-x grid gap-12 pb-24 pt-36 lg:grid-cols-12">
    <div className="min-w-0 lg:col-span-5"><p className="eyebrow text-course-highlight">{title}</p><h1 className="display-md mt-6">{programme.cta}</h1><p className="mt-8 text-muted-foreground">{enquiry}</p><p className="mt-6 text-muted-foreground">{headline}</p>{isBopt ? <img src={clinical.crown} alt="Natural-tooth BOPT restorations" className="mt-10 aspect-[4/3] w-full object-contain bg-ink" /> : isGuided ? <img src={guidedMedia.planning.src} alt={guidedMedia.planning.alt} className="mt-10 aspect-video w-full object-contain" /> : <img src={implantMedia.practice.src} alt={implantMedia.practice.alt} width={1536} height={1024} loading="lazy" className="mt-10 h-auto w-full object-contain" />}</div>
    <div className="min-w-0 lg:col-span-6 lg:col-start-7">
      {done ? <div role="status"><h2 className="text-2xl font-semibold">Thank you for your interest.</h2><p className="mt-4 text-muted-foreground">Your details have been sent to the Academy, and a confirmation is on its way to your inbox.</p><Link to={courseTo} className="link-arrow mt-8">Back to the course <Arrow /></Link></div> :
      <form className="grid gap-8" onSubmit={onSubmit}>
        <input type="hidden" name="interest" value={title} />
        <div className="grid gap-8 sm:grid-cols-2"><Field label="First name"><input required name="firstName" autoComplete="given-name" className="field" /></Field><Field label="Last name"><input required name="lastName" autoComplete="family-name" className="field" /></Field><Field label="Email"><input required type="email" name="email" autoComplete="email" className="field" /></Field><Field label="GDC number" optional><input name="gdc" className="field" /></Field></div>
        <Field label="Message" optional><textarea name="message" rows={4} className="field resize-none" /></Field>
        {error && <p role="alert" className="text-sm text-course-highlight">{error}</p>}
        <div className="flex flex-wrap items-center gap-4"><Button asChild variant="course" className="min-h-12"><Link to="/book">BOOK NOW <Arrow /></Link></Button><Button variant="outline" type="submit" disabled={busy}>{programme.cta} <Arrow /></Button></div>
      </form>}
    </div>
  </div></section>;
}
