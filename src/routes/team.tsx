import { PhotoBreak } from "@/components/site/Gallery";
import { createFileRoute } from "@tanstack/react-router";
import { FacultyList, PageHero } from "@/components/site/sections";
import { renders } from "@/data/media";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/team")({
  head: () =>
    seo({
      title: "Our Team | HEADROW Academy Faculty",
      description: "Meet the HEADROW Academy faculty: Dr Aman Bharti and the clinical tutors supporting BOPT and implant education.",
      path: "/team",
    }),
  component: Team,
});

function Team() {
  return (
    <>
      <PageHero eyebrow="Our Team" title="Meet the" thin="faculty." image={renders.lecture} copy="Experienced clinicians and educators supporting BOPT and implant education." />
      <PhotoBreak ids={[3, 13, 24]} />
      <FacultyList id="team" />
    </>
  );
}
