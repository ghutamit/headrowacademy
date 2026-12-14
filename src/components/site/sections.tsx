import { photo } from "@/data/gallery";
import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Arrow, Text } from "./bits";
import { Reveal } from "./Reveal";
import { faculty, faqs, testimonials, type FaqTopic, type Module } from "@/data/academy";
import { handsOnStory } from "@/data/courses";
import { news } from "@/data/news";
import { site } from "@/data/site";
import { renders, clinical } from "@/data/media";
import { CourseCta } from "./CourseCta";
import { programme } from "@/data/programme";
import { Button } from "@/components/ui/button";
import { boptCopy } from "@/data/course-copy";

/* ---------- Page hero (inner pages) ---------- */
export function PageHero({
  eyebrow,
  title,
  thin,
  copy,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  thin?: ReactNode;
  copy?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="surface-ink grain relative flex min-h-[88svh] items-end overflow-hidden">
      {image && (
        <img src={image} alt="" fetchPriority="high" className="img-clinical absolute inset-0 h-full w-full object-cover opacity-40" />
      )}
      <div className="absolute inset-0" style={{ background: "var(--gradient-fade-ink)" }} />
      <div className="container-x relative pb-16 pt-36">
        <p className="eyebrow course-eyebrow rise text-muted-foreground">{eyebrow}</p>
        <h1 className="mt-6">
          <span className="display-xl rise block !text-[clamp(2rem,8vw,8.5rem)]" style={{ animationDelay: "120ms" }}>{title}</span>
          {thin && <span className="display-xl display-thin rise block !text-[clamp(2rem,8vw,8.5rem)]" style={{ animationDelay: "240ms" }}>{thin}</span>}
        </h1>
        <div className="mt-10 grid gap-8 pt-8 md:grid-cols-12">
          {copy && <p className="lead rise text-muted-foreground md:col-span-6" style={{ animationDelay: "380ms" }}>{copy}</p>}
          <div className="rise flex flex-wrap gap-3 md:col-span-6 md:justify-end" style={{ animationDelay: "480ms" }}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Statement ---------- */
export function Statement({ lines, copy, tone = "light" }: { lines: string[]; copy?: string; tone?: "light" | "ink" }) {
  return (
    <section className={tone === "ink" ? "surface-ink" : "bg-background"}>
      <div className="container-x py-28 md:py-40">
        <h2 className="display-lg">
          {lines.map((l, i) => (
            <Reveal key={l} as="span" delay={i * 120} className="block">{l}</Reveal>
          ))}
        </h2>
        {copy && (
          <Reveal delay={400}>
            <p className="lead mt-10 max-w-xl text-muted-foreground md:ml-[40%]">{copy}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- Hands-on story ---------- */
export function HandsOnStory() {
  return (
    <section id="course" className="bg-background scroll-mt-24">
      <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-muted-foreground">BOPT MASTERCLASS</p>
          <h2 className="display-lg mt-6">{boptCopy.learningTitle}</h2>
          <p className="mt-6 text-lg text-muted-foreground">{boptCopy.learningIntro}</p>
          <Reveal mask className="mt-12 aspect-[4/3] overflow-hidden">
            <img src={clinical.preparation} alt="Natural teeth prepared using the BOPT vertical preparation technique" loading="lazy" className="h-full w-full object-contain bg-ink" />
          </Reveal>
        </div>
        <ol className="lg:col-span-6 lg:col-start-7">
          {handsOnStory.map((s, i) => (
            <Reveal as="li" key={s.k} delay={i * 80} className="group grid grid-cols-[4rem_1fr] items-baseline border-t border-border py-8 last:border-b">
              <span className="eyebrow text-course-highlight">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display-md transition-transform duration-500 group-hover:translate-x-2">{s.k}</h3>
                <p className="mt-2 text-muted-foreground">{s.t}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
      <div className="container-x pb-16"><CourseCta location="hands-on-story" /></div>
    </section>
  );
}

/* ---------- Module accordion ---------- */
export function ModuleList({ modules }: { modules: Module[] }) {
  return (
    <div className="border-t border-foreground">
      {modules.map((m) => (
        <details key={m.n} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center gap-6 py-7 [&::-webkit-details-marker]:hidden">
            <span className="eyebrow w-10 text-muted-foreground">M{m.n}</span>
            <span className="display-md flex-1 !text-[clamp(1.25rem,2.2vw,2rem)]">{m.name}</span>
            <span className="text-2xl font-light transition-transform duration-500 group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <div className="grid gap-8 pb-10 md:grid-cols-12 md:pl-16">
            <p className="text-muted-foreground md:col-span-5">{m.overview}</p>
            <dl className="grid grid-cols-2 gap-6 text-sm md:col-span-7">
              {[
                ["Learning outcomes", m.outcomes.join(", ")],
                ["Clinical skills", m.skills.join(", ")],
                ["Teaching format", m.format],
                ["Assessment", m.assessment],
                ["Faculty", m.faculty],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow text-muted-foreground">{k}</dt>
                  <dd className="mt-2"><Text value={v ?? ""} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      ))}
    </div>
  );
}

/* ---------- FAQ ---------- */
export function Faq({ topic, id = "faqs" }: { topic?: FaqTopic; id?: string }) {
  const items = faqs.filter((f) => !topic || f.topic === topic || f.topic === "general");
  return (
    <section id={id} className="bg-background scroll-mt-24">
      <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-muted-foreground">Questions</p>
          <h2 className="display-lg mt-6">FAQs</h2>
        </div>
        <div className="border-t border-foreground lg:col-span-7 lg:col-start-6">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl font-light transition-transform duration-500 group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="pb-6 text-muted-foreground"><Text value={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function faqSchema(topic?: FaqTopic) {
  const items = faqs.filter((f) => (!topic || f.topic === topic || f.topic === "general") && !f.a.startsWith("["));
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/* ---------- Testimonials (only renders confirmed quotes) ---------- */
export function Testimonials() {
  return (
    <section className="surface-charcoal">
      <div className="container-x py-24 md:py-32">
        <p className="eyebrow text-muted-foreground">Delegate voices</p>
        {testimonials.length ? (
          testimonials.map((t) => (
            <figure key={t.name} className="mt-10">
              <blockquote className="display-md max-w-5xl normal-case">“{t.quote}”</blockquote>
              <figcaption className="eyebrow mt-6 text-muted-foreground">{t.name} · {t.role}</figcaption>
            </figure>
          ))
        ) : (
          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="display-md text-foreground/25 md:col-span-8">“Delegate testimonials will appear here once confirmed.”</p>
            <div className="md:col-span-3 md:col-start-10">
              <div className="flex aspect-video items-center justify-center border border-border">
                <span className="eyebrow text-muted-foreground">Video testimonial · coming soon</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Founder ---------- */
export function Founder() {
  const f = faculty.find((x) => x.founder);
  if (!f) return null;
  return (
    <section className="surface-ink" aria-labelledby="founder-h">
      <div className="container-x grid grid-cols-1 gap-12 py-24 md:py-32 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
            {f.portrait ? (
              <img src={f.portrait} alt={`Portrait of ${f.name}`} className="h-full w-full object-cover object-top" loading="lazy" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <span className="display-xl !text-[10rem] text-foreground/10">AB</span>
                <span className="placeholder-note">[Insert portrait of Dr Aman Bharti]</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-between lg:col-span-6 lg:col-start-7">
          <div>
            <p className="eyebrow text-muted-foreground">Founder</p>
            <h2 id="founder-h" className="display-lg mt-6">Education built from clinical experience.</h2>
          </div>
          <div className="mt-12">
            <p className="display-md !text-3xl">{f.name}</p>
            <p className="eyebrow mt-3 text-muted-foreground">{f.qualifications}</p>
            <div className="mt-8 space-y-4 text-muted-foreground">
              {f.bio.map((b) => <p key={b}>{b}</p>)}
            </div>
            <Link to="/about" className="link-arrow mt-10">About the Academy <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Faculty grid ---------- */
export function FacultyList({ course, id = "faculty", hideFounder = false }: { course?: string; id?: string; hideFounder?: boolean }) {
  const list = faculty.filter((f) => (!course || f.courses.includes(course)) && !(hideFounder && f.founder));
  return (
    <section id={id} className="bg-background scroll-mt-24">
      <div className="container-x py-24 md:py-32">
        <p className="eyebrow text-muted-foreground">Faculty</p>
        <h2 className="display-lg mt-6">Taught by clinicians.</h2>
        <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((f, i) => (
            <li key={f.id} className="min-w-0 pt-5">
              <div className="mb-4 flex items-center justify-between gap-3"><span className="eyebrow text-course-highlight">{String(i + 1).padStart(2, "0")}</span><p className="eyebrow text-muted-foreground">{f.role}</p></div>
              {f.portrait && <img src={f.portrait} alt={f.name} loading="lazy" className="aspect-square w-full object-cover object-top" />}
              <h3 className="mt-6 text-2xl font-semibold">{f.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground"><Text value={f.qualifications} /></p>
              <details className="group mt-5 border-y border-border"><summary className="flex cursor-pointer list-none justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">Biography<span className="group-open:rotate-45" aria-hidden>+</span></summary><div className="space-y-4 pb-5 text-sm leading-relaxed text-muted-foreground">{f.bio.map(b=><p key={b}>{b}</p>)}</div></details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Events ---------- */
export function UpcomingEvents() {
  return (
    <section className="bg-background">
      <div className="container-x py-24 md:py-32">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow text-muted-foreground">News & Events</p>
            <h2 className="display-lg mt-6">From the Academy.</h2>
          </div>
          <Link to="/news" className="link-arrow hidden md:inline-flex">All News & Events <Arrow /></Link>
        </div>
        <div className="mt-16 grid gap-px bg-border md:grid-cols-3">
          {news.map((n, i) => (
            <Reveal key={n.slug} delay={i * 100} className="bg-background">
              <Link to="/news/$slug" params={{ slug: n.slug }} className="group block">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={n.image} alt="" loading="lazy" className="img-clinical h-full w-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex justify-between">
                    <span className="eyebrow">{n.category}</span>
                    <span className="eyebrow text-muted-foreground">{n.dateLabel}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-snug">{n.title}</h3>
                  <span className="link-arrow mt-6 !border-transparent group-hover:!border-current">Read <Arrow /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2027 campaign + priority list ---------- */
function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return <div className="h-[5.5rem]" aria-hidden />;
  const ms = Math.max(0, new Date(target).getTime() - now);
  const parts = [
    ["Days", Math.floor(ms / 864e5)],
    ["Hours", Math.floor(ms / 36e5) % 24],
    ["Mins", Math.floor(ms / 6e4) % 60],
    ["Secs", Math.floor(ms / 1e3) % 60],
  ] as const;
  return (
    <div className="flex gap-8" role="timer" aria-label="Time until IMPLANT IGNITE starts on 27 January 2027">
      {parts.map(([k, v]) => (
        <div key={k}>
          <p className="display-md tabular-nums">{String(v).padStart(2, "0")}</p>
          <p className="eyebrow mt-2 text-muted-foreground">{k}</p>
        </div>
      ))}
    </div>
  );
}

export function PriorityList() {
  return (
    <section id="priority" className="surface-ink scroll-mt-20" aria-labelledby="priority-h">
      {site.campaign.enabled && (
        <div className="border-b border-border">
          <div className="container-x flex flex-col gap-10 py-16 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-course-highlight">IMPLANT IGNITE starts 27 January 2027</p>
              <p className="display-md mt-4">Your implant journey starts here.</p>
              <p className="mt-3 text-muted-foreground">First teaching block: Wednesday 27 and Thursday 28 January 2027.</p>
            </div>
            {site.campaign.showCountdown && <Countdown target={site.campaign.launchDate} />}
          </div>
        </div>
      )}
      <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="priority-h" className="display-lg">Book your<br />next course.</h2>
          <p className="lead mt-8 max-w-md text-muted-foreground">
            IMPLANT IGNITE, BOPT MASTERCLASS or GUIDED UNLOCKED. Choose your next step with HEADROW Academy.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Button asChild variant="course" className="min-h-12"><Link to="/book">BOOK NOW <Arrow /></Link></Button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Final statement ---------- */
export function FinalStatement() {
  return (
    <section className="surface-ink grain relative overflow-hidden border-t border-border">
      <img src={photo(13).src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale" />
      <div className="container-x relative flex min-h-[100svh] flex-col justify-center py-28">
        <h2 className="display-lg max-w-[18ch]">
          <Reveal as="span" className="block">The next level</Reveal>
          <Reveal as="span" delay={120} className="block text-muted-foreground">of your clinical practice</Reveal>
          <Reveal as="span" delay={240} className="block">starts here.</Reveal>
        </h2>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/bopt" className="btn btn-course">Explore BOPT MASTERCLASS <Arrow /></Link>
          <Button asChild variant="outline"><Link to="/implant-ignite">{programme.exploreCta}</Link></Button>
          <Button asChild variant="outline"><Link to="/guided-unlocked">Explore GUIDED UNLOCKED <Arrow /></Link></Button>
        </div>
        <div className="mt-24 border-t border-border pt-8">
          <p className="display-md">Headrow Academy</p>
          <p className="display-md display-thin text-muted-foreground">The Home of BOPT in the UK</p>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
