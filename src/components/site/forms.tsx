import { useState, type FormEvent, type ReactNode } from "react";
import { interests } from "@/data/site";
import { track, type AnalyticsEvent } from "@/lib/analytics";
import { Arrow } from "./bits";
import { useServerFn } from "@tanstack/react-start";
import { submitEnquiry } from "@/lib/enquiries.functions";

type FormKind = "contact" | "course-interest" | "waitlist" | "newsletter";
const kindFor: Record<string, FormKind> = { contact_submit: "contact", course_interest_submit: "course-interest", waitlist_submit: "waitlist", newsletter_submit: "newsletter" };

/** Sends the form to the server, which stores it, emails the Academy and confirms to the sender. */
function useSubmit(event: AnalyticsEvent) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const send = useServerFn(submitEnquiry);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => fd.getAll(k).map(String).filter(Boolean).join(", ");
    const name = get("name") || [get("firstName"), get("lastName")].filter(Boolean).join(" ");
    const topic = get("enquiry") || get("interest") || undefined;
    const fields: Record<string, string> = {};
    for (const k of ["phone", "gdc", "organisation", "message", "interest"]) { const v = get(k); if (v) fields[k] = v; }
    setBusy(true); setError(null);
    try {
      await send({ data: { form: kindFor[event] ?? "contact", name, email: get("email"), topic, fields, website: get("website") } });
      track(event, { interest: topic });
      setDone(true);
    } catch {
      setError("Sorry, something went wrong. Please try again or call us.");
    } finally { setBusy(false); }
  };
  return { done, onSubmit, error, busy };
}

export function Field({ label, children, optional }: { label: string; children: ReactNode; optional?: boolean }) {
  return (
    <label className="block">
      <span className="eyebrow text-muted-foreground">
        {label} {optional && <span className="opacity-60">(optional)</span>}
      </span>
      {children}
    </label>
  );
}

function Done({ title, body }: { title: string; body: string }) {
  return (
    <div role="status" className="border-t border-foreground pt-6">
      <p className="display-md !text-2xl">{title}</p>
      <p className="mt-3 text-muted-foreground">{body}</p>
    </div>
  );
}

export function WaitlistForm() {
  const { done, onSubmit } = useSubmit("waitlist_submit");
  const [picked, setPicked] = useState<string[]>([]);
  if (done) return <Done title="You're on the list." body="We'll be in touch with course dates and programme releases first." />;
  return (
    <form onSubmit={onSubmit} className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="First name"><input required name="firstName" autoComplete="given-name" className="field" /></Field>
        <Field label="Last name"><input required name="lastName" autoComplete="family-name" className="field" /></Field>
        <Field label="Email"><input required type="email" name="email" autoComplete="email" className="field" /></Field>
        <Field label="GDC number" optional><input name="gdc" className="field" inputMode="numeric" /></Field>
      </div>
      <fieldset>
        <legend className="eyebrow mb-4 text-muted-foreground">Area of interest</legend>
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => {
            const on = picked.includes(i);
            return (
              <label key={i} className={`chip cursor-pointer !py-2.5 !px-4 transition-colors ${on ? "bg-foreground text-background !border-foreground" : "hover:!border-foreground"}`}>
                <input
                  type="checkbox"
                  name="interest"
                  value={i}
                  className="sr-only"
                  checked={on}
                  onChange={() => setPicked((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
                />
                {i}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div>
        <button className="btn btn-course">Join the Priority List <Arrow /></button>
      </div>
    </form>
  );
}

export function NewsletterForm() {
  const { done, onSubmit } = useSubmit("newsletter_submit");
  if (done) return <Done title="Subscribed." body="Thank you. Academy updates will follow." />;
  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name"><input required name="name" autoComplete="name" className="field" /></Field>
        <Field label="Email"><input required type="email" name="email" autoComplete="email" className="field" /></Field>
      </div>
      <Field label="Area of interest">
        <select name="interest" className="field bg-transparent [&>option]:text-ink">
          {interests.map((i) => <option key={i}>{i}</option>)}
        </select>
      </Field>
      <div><button className="btn btn-outline">Subscribe <Arrow /></button></div>
    </form>
  );
}

export function FormDone(props: { title: string; body: string }) {
  return <Done {...props} />;
}

export { useSubmit };
