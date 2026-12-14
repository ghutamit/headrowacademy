import { Link } from "@tanstack/react-router";
import { renders } from "@/data/media";
import { site } from "@/data/site";
import { Arrow } from "@/components/site/bits";
import { track } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export function HeroTooth() {
  return (
    <section data-course-highlight={site.campaign.highlight} className="surface-white relative overflow-hidden">
      <svg width="0" height="0" aria-hidden="true" className="absolute"><defs><filter id="hero-edge-smoothing" x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB"><feMorphology in="SourceAlpha" operator="erode" radius="0.6" result="trimmed" /><feGaussianBlur in="trimmed" stdDeviation="0.55" result="softEdge" /><feComposite in="SourceGraphic" in2="softEdge" operator="in" /></filter></defs></svg>
      <div className="container-x relative z-10 flex flex-col pb-8 pt-24 lg:min-h-[min(52rem,calc(100svh-8rem))] lg:pb-12 lg:pt-28">
        <div className="grid min-w-0 items-center gap-2 lg:flex-1 lg:grid-cols-2 lg:gap-8">
          <div className="min-w-0">
            <p className="course-eyebrow eyebrow rise text-xs font-medium leading-relaxed text-muted-foreground md:text-[0.7rem]">
              Postgraduate Dental Education
            </p>
            <h1 className="hero-wordmark mt-4 md:mt-6 lg:!text-7xl xl:!text-8xl 2xl:!text-[7rem]">
              <span className="block rise" style={{ animationDelay: "100ms" }}>Headrow</span>
              <span className="hero-wordmark-light block rise" style={{ animationDelay: "200ms" }}>Academy</span>
            </h1>
          </div>
          <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <img
              src={renders.heroImplant}
              alt="From natural tooth to implant: the Leader Medica IL implant, shown inside a translucent root and under a translucent crown"
              width={3072}
              height={2048}
              fetchPriority="high"
              className="aspect-[3/2] h-auto max-h-[22rem] w-full object-contain lg:max-h-[32rem]"
            />
          </div>
        </div>
      </div>
      <div className="surface-charcoal">
        <div className="container-x grid min-w-0 items-center gap-6 py-8 md:grid-cols-12 md:gap-8 lg:py-10">
          <p className="display-md rise !text-2xl !leading-tight md:col-span-5 md:!text-4xl">
            The Home of BOPT<br />in the UK
          </p>
          <div className="min-w-0 md:col-span-7 md:justify-self-end">
            <p className="max-w-lg text-muted-foreground">
              {site.description}
            </p>
            <div className="mt-4 grid gap-3 sm:flex sm:flex-wrap md:mt-6">
              <Button asChild variant="course" className="min-h-12 w-full sm:w-auto">
                <Link to="/book" onClick={() => track("booking_cta_click", { location: "hero" })}>
                  BOOK NOW <Arrow />
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn btn-outline min-h-12 w-full whitespace-normal text-center sm:w-auto">
                <Link to="/bopt">Explore BOPT MASTERCLASS <Arrow /></Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}