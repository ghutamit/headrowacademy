import { Link } from "@tanstack/react-router";
import { implantMedia } from "@/data/implant-media";
import { guidedCourse, guidedMedia } from "@/data/guided";
import { Arrow } from "@/components/site/bits";
import { IncludedKit } from "@/components/site/IncludedKit";
import { programme } from "@/data/programme";
import { boptCourse } from "@/data/courses";
import { boptCopy } from "@/data/course-copy";
import { clinical } from "@/data/media";

const pathways = [
  { n: "01", tag: programme.title, title: programme.title, line: programme.valueHeadline, preview: programme.packageCopy, cta: programme.exploreCta, to: "/implant-ignite" as const, image: implantMedia.mentor.src, price: programme.feeNotice, features: programme.valueBenefit, inclusions: programme.inclusions },
  { n: "02", tag: boptCourse.title, title: boptCourse.title, line: boptCopy.strapline, preview: boptCourse.description, cta: "Explore BOPT MASTERCLASS", to: "/bopt" as const, image: clinical.crown, price: `£${boptCourse.fee.toLocaleString("en-GB")}`, features: boptCourse.features.join(" · "), inclusions: [] as string[] },
  { n: "03", tag: guidedCourse.title, title: guidedCourse.title, line: guidedCourse.strapline, preview: guidedCourse.audience, cta: "Explore GUIDED UNLOCKED", to: "/guided-unlocked" as const, image: guidedMedia.planning.src, price: `£${guidedCourse.fee.toLocaleString("en-GB")}`, features: guidedCourse.kitHeadline, inclusions: [] as string[] },
];

/** Three immersive panels — expand on hover (desktop), stack on mobile. */
export function Pathways() {
  return (
    <section className="surface-ink" aria-labelledby="pathways-h">
      <div className="container-x flex items-end justify-between pb-10 pt-24">
        <h2 id="pathways-h" className="display-md">THREE PROGRAMMES.<br /><span className="text-muted-foreground">ONE STANDARD.</span></h2>
        <p className="eyebrow hidden text-muted-foreground md:block">Three courses · Three distinct audiences</p>
      </div>
      <div className="flex flex-col lg:min-h-[82vh] lg:flex-row">
        {pathways.map((p) => (
          <Link
            key={p.n}
            to={p.to}
            className="group relative flex min-h-[70svh] flex-1 overflow-hidden border-b border-border transition-[flex-grow] duration-700 ease-[var(--ease-premium)] lg:min-h-0 lg:border-b-0 lg:border-r lg:hover:flex-[1.9] lg:last:border-r-0"
          >
            <img
              src={p.image}
              alt=""
              loading="lazy"
              className={"absolute inset-0 h-full w-full scale-110 object-cover opacity-45 grayscale transition-all duration-[1200ms] ease-[var(--ease-premium)] group-hover:scale-100 group-hover:opacity-70 group-hover:grayscale-0 lg:opacity-25"}
            />
            <div className="absolute inset-0" style={{ background: "var(--gradient-fade-ink)" }} />
            <div className="relative flex w-full flex-col justify-between p-8 md:p-10">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-course-highlight">{p.n}</span>
                <span className="eyebrow text-muted-foreground">{p.tag}</span>
              </div>
              <div className="lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:justify-end">
                <div className="lg:min-h-0">
                <span className="display-xl block !text-3xl md:!text-4xl text-foreground/10 transition-colors duration-700 group-hover:text-foreground/25">{p.tag}</span>
                <h3 className="display-md mt-2 !text-2xl xl:!text-3xl">{p.title}</h3>
                <p className={p.to === "/implant-ignite" ? "mt-4 max-w-md border-l-4 border-course-highlight pl-4 text-2xl font-semibold leading-snug text-foreground" : "mt-4 max-w-md text-muted-foreground"}>{p.line}</p>
                {p.inclusions.length > 0 && <IncludedKit items={p.inclusions} size="sm" columns={false} className="mt-5 max-w-md" />}
                {p.price && <p className="mt-5 text-3xl font-semibold text-course-highlight">{p.to === "/implant-ignite" && <span className="eyebrow mb-2 block">Course fee</span>}{p.price}</p>}
                {p.features && <p className={p.to === "/implant-ignite" ? "mt-3 max-w-md text-lg font-semibold leading-relaxed text-course-highlight" : "mt-3 max-w-md text-sm leading-relaxed text-foreground"}>{p.features}</p>}
                {p.to !== "/implant-ignite" && <p className="mt-3 max-w-md text-sm text-muted-foreground">
                  {p.preview}
                </p>}
                <span className="link-arrow mt-8 !border-b-2 !border-course-highlight">{p.cta} <Arrow /></span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
