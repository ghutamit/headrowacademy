import { clinical } from "@/data/media";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { bookingCourses, type BookingCourseId } from "@/data/booking";
import { CourseCheckout } from "@/components/site/CourseCheckout";
import { PaymentTestModeBanner } from "@/components/site/PaymentTestModeBanner";
import { Arrow } from "@/components/site/bits";
import { IncludedKit } from "@/components/site/IncludedKit";
import { BookingAgreement } from "@/components/site/BookingAgreement";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { track } from "@/lib/analytics";
import { programme } from "@/data/programme";
import { implantMedia } from "@/data/implant-media";
import { guidedMedia } from "@/data/guided";

export const Route = createFileRoute("/book")({
  validateSearch: z.object({ plan: z.enum(["essential", "advanced", "complete"]).optional() }),
  head: () => seo({ title: "Book IMPLANT IGNITE, BOPT MASTERCLASS or GUIDED UNLOCKED | HEADROW Academy", description: `Explore booking options for IMPLANT IGNITE, BOPT MASTERCLASS and GUIDED UNLOCKED. ${programme.packageCopy}`, path: "/book" }),
  component: Book,
});

function Book() {
  const [selected, setSelected] = useState<BookingCourseId | null>(null);
  const course = bookingCourses.find(c => c.id === selected);
  const checkoutRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (selected) checkoutRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [selected]);
  return <section className="surface-ink min-h-screen pt-28"><PaymentTestModeBanner /><div className="container-x pb-24 pt-8">
    <p className="eyebrow text-course-highlight">HEADROW Academy courses</p>
    <h1 className="display-lg mt-6">Book your place.</h1>
    <p className="mt-6 max-w-xl text-muted-foreground">Choose your course, press BOOK NOW and pay securely straight away.</p>
    <div className="mt-12 grid gap-8 lg:grid-cols-3">
      {bookingCourses.map(c => <article key={c.id} className="relative min-w-0 overflow-hidden border border-border p-6 md:p-8">
        <img src={c.id === "implant-ignite" ? implantMedia.mentor.src : c.id === "guided-unlocked" ? guidedMedia.planning.src : clinical.crown} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-fade-ink)" }} />
        <div className="relative">
        <h2 className="display-md !text-[1.7rem] sm:!text-3xl">{c.title}</h2>
        <p className="mt-6 text-4xl font-semibold text-course-highlight">£{c.fee.toLocaleString("en-GB")}</p><p className="mt-2 text-sm text-muted-foreground">Full payment · VAT exempt</p>
        <dl className="mt-6 grid gap-1 text-sm"><dt className="eyebrow text-course-highlight">When</dt><dd className="font-semibold">{c.when}</dd><dt className="eyebrow mt-3 text-course-highlight">Venue</dt><dd className="text-muted-foreground">{c.venue}</dd></dl>
        <ul className="mt-6 space-y-3 text-muted-foreground">{c.features.map(f => <li key={f}>{f}</li>)}</ul>
        <IncludedKit items={c.inclusions} size="sm" columns={false} className="mt-6" />
        <div className="mt-8 flex flex-wrap items-center gap-5">{c.bookable ? <Button variant="course" aria-pressed={selected === c.id} onClick={() => { setSelected(c.id as BookingCourseId); track("booking_cta_click", { course: c.id, location: "booking-course-select" }); }}>BOOK NOW <Arrow /></Button> : <span className="eyebrow border border-border px-4 py-3">COMING SOON</span>}<Link to={c.to} className="link-arrow">Course details <Arrow /></Link></div>
        </div>
      </article>)}
    </div>
    <p className="mt-8 text-muted-foreground">Every course runs at Headrow Academy. Your booking is confirmed as soon as payment succeeds.</p>
    {course && <div ref={checkoutRef} className="mt-12 max-w-3xl scroll-mt-28 border-t border-border pt-10" aria-live="polite">
      <div className="mb-8"><h2 className="text-2xl font-semibold">{course.title}</h2><p className="mt-2 text-sm text-muted-foreground">{course.when} · {course.venue}</p><IncludedKit items={course.inclusions} size="sm" columns={false} className="mt-5" /></div>
      <BookingAgreement heading="By completing payment, you confirm" className="mb-8" />
      {selected && <CourseCheckout key={selected} courseId={selected} />}
    </div>}
  </div></section>;
}
