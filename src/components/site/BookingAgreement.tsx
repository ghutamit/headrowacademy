import { Link } from "@tanstack/react-router";
import { bookingAgreement as b } from "@/data/booking-terms";

/** Renders the Academy's booking agreement, linking the two named policies. */
export function BookingAgreement({ heading, className = "" }: { heading: string; className?: string }) {
  const [before, rest = ""] = b.agree.split(b.termsLabel);
  const [middle, after] = rest.split(b.cancellationLabel);
  return (
    <section aria-label={heading} className={`border-l-2 border-course-highlight pl-5 ${className}`}>
      <p className="eyebrow text-course-highlight">{heading}</p>
      <p className="mt-4 text-sm leading-relaxed">
        {before}
        <Link to="/legal/$slug" params={{ slug: "terms" }} className="underline underline-offset-4">{b.termsLabel}</Link>
        {middle}
        <Link to="/legal/$slug" params={{ slug: "cancellation" }} className="underline underline-offset-4">{b.cancellationLabel}</Link>
        {after}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.refund}</p>
    </section>
  );
}
