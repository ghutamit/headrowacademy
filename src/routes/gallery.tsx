import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/sections";
import { GalleryGrid } from "@/components/site/Gallery";
import { photo } from "@/data/gallery";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () => seo({ title: "Gallery | HEADROW Academy Events and Training", description: "Photographs from HEADROW Academy hands-on training days, lectures, conferences and delegate cohorts.", path: "/gallery" }),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Inside the" thin="Academy." image={photo(19).src} copy="Hands-on training days, lectures and the clinicians who learn with us." />
      <GalleryGrid />
    </>
  );
}
