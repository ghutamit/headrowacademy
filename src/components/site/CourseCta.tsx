import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/bits";
import { site } from "@/data/site";
import { track } from "@/lib/analytics";

export function CourseCta({ location }: { location: string }) {
  return (
    <div className="mt-12 flex flex-col gap-6 pt-8 xl:flex-row xl:items-center xl:justify-between">
      <div className="min-w-0">
        <p className="eyebrow course-eyebrow text-muted-foreground">{site.courseCta.eyebrow}</p>
        <p className="mt-3 text-xl font-semibold">{site.courseCta.title}</p>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <Button asChild variant="link">
          <Link to="/bopt" hash="course" onClick={() => track("booking_cta_click", { location, course: "bopt" })}>
            {site.courseCta.explore} <Arrow />
          </Link>
        </Button>
        <Button asChild variant="course" className="min-h-12"><Link to="/book" onClick={() => track("booking_cta_click", { location, course: "bopt" })}>BOOK NOW <Arrow /></Link></Button>
        <Button asChild variant="outline"><Link to="/apply" search={{ course: "bopt" }} onClick={() => track("course_interest_start", { location, course: "bopt" })}>Register your interest <Arrow /></Link></Button>
      </div>
    </div>
  );
}