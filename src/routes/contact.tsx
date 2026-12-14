import { PhotoBreak } from "@/components/site/Gallery";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Field, FormDone, useSubmit } from "@/components/site/forms";
import { Arrow } from "@/components/site/bits";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo({ title: "Contact HEADROW Academy", description: "Enquiries about IMPLANT IGNITE, BOPT MASTERCLASS, GUIDED UNLOCKED, resources, faculty, speaking and partnerships.", path: "/contact" }),
  component: Contact,
});

const types = ["IMPLANT IGNITE", "BOPT MASTERCLASS", "GUIDED UNLOCKED", "Resources", "Faculty", "Speaking", "Partnerships", "General enquiry"];

function Contact() {
  const [type, setType] = useState(types[0]);
  const { done, onSubmit, error, busy } = useSubmit("contact_submit");
  return (
    <section className="surface-ink min-h-screen">
      <div className="container-x grid gap-16 pb-24 pt-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-muted-foreground">Contact</p>
          <h1 className="display-lg mt-6">Speak to<br />the Academy.</h1>
          <p className="mt-8 max-w-sm text-muted-foreground">Choose an enquiry type and we'll route your message to the right person.</p>
          <address className="mt-10 not-italic text-sm leading-relaxed">
            {site.address.map((line) => <span key={line} className="block">{line}</span>)}
          </address>
          <p className="mt-4 text-sm"><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{site.phone}</a></p>
          <p className="mt-4 text-sm"><a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a></p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {done ? (
            <FormDone title="Message received." body="Thank you. The Academy will be in touch." />
          ) : (
            <form onSubmit={onSubmit} className="grid gap-8">
              <fieldset>
                <legend className="eyebrow mb-4 text-muted-foreground">Enquiry type</legend>
                <div className="flex flex-wrap gap-2">
                  {types.map((t) => (
                    <label key={t} className={`chip cursor-pointer !px-4 !py-2.5 ${type === t ? "bg-foreground text-background !border-foreground" : "hover:!border-foreground"}`}>
                      <input type="radio" name="enquiry" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />{t}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-8 sm:grid-cols-2">
                <Field label="Name"><input required name="name" autoComplete="name" className="field" /></Field>
                <Field label="Email"><input required type="email" name="email" autoComplete="email" className="field" /></Field>
                <Field label="Phone"><input required type="tel" name="phone" autoComplete="tel" minLength={7} maxLength={30} className="field" /></Field>
              </div>
              {(type === "BOPT MASTERCLASS" || type === "IMPLANT IGNITE" || type === "GUIDED UNLOCKED") && (
                <Field label="GDC number" optional><input name="gdc" className="field" /></Field>
              )}
              {(type === "Speaking" || type === "Partnerships") && (
                <Field label="Organisation"><input name="organisation" className="field" /></Field>
              )}
              <Field label="Message"><textarea required name="message" rows={4} className="field resize-none" /></Field>
              {error && <p role="alert" className="text-sm text-course-highlight">{error}</p>}
              <div><button disabled={busy} className="btn btn-primary">{busy ? "Sending…" : "Send Enquiry"} <Arrow /></button></div>
            </form>
          )}
        </div>
      </div>
      <PhotoBreak ids={[27, 7, 9]} />
    </section>
  );
}
