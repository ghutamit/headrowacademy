import { Link } from "@tanstack/react-router";
import { brand } from "@/data/media";
import { site } from "@/data/site";
import { ExternalLink } from "@/components/site/bits";
import { NewsletterForm } from "./forms";
import { Button } from "@/components/ui/button";
import { legalPages as legal } from "@/data/legal";
import { openCookieSettings } from "@/components/site/CookieBanner";


export function SiteFooter() {
  return (
    <footer className="surface-ink border-t border-border">
      <div className="container-x grid gap-16 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-md">Stay close to the Academy.</h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Receive new course dates, clinical education, events and Academy updates.
          </p>
          <div className="mt-8 max-w-md">
            <NewsletterForm />
          </div>
          <address className="mt-10 not-italic text-sm leading-relaxed text-muted-foreground">
            {site.address.map((line) => <span key={line} className="block">{line}</span>)}
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-2 block hover:text-foreground">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="block hover:text-foreground">{site.email}</a>
          </address>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          <FooterCol title="Courses">
            <Link to="/implant-ignite">IMPLANT IGNITE</Link>
            <Link to="/bopt">BOPT MASTERCLASS</Link>
            <Link to="/guided-unlocked">GUIDED UNLOCKED</Link>
            <Button asChild variant="course" className="min-h-12 w-fit"><Link to="/book">BOOK NOW</Link></Button>
            <Link to="/apply">Register your interest</Link>
          </FooterCol>
          <FooterCol title="Resources">
            <Link to="/resources/$system" params={{ system: "il" }}>IL</Link>
            <Link to="/resources/$system" params={{ system: "five" }}>FIVE</Link>
            <Link to="/resources/$system" params={{ system: "mito" }}>MITO</Link>
            <Link to="/resources">Knowledge Hub</Link>
          </FooterCol>
          <FooterCol title="Academy">
            <Link to="/about">About</Link>
            <Link to="/team">Our Team</Link>
            <Link to="/news">News & Events</Link>
            <Link to="/contact">Contact</Link>
          </FooterCol>
        </div>
      </div>
      <div className="container-x">
        <img src={brand.logoWhite} alt="HEADROW Academy" className="w-full opacity-90" loading="lazy" width={1920} height={340} />
      </div>
      <div className="container-x flex flex-col gap-6 border-t border-border py-8 mt-12 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
        <p>© {new Date().getFullYear()} HEADROW Academy · The Home of BOPT in the UK</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legal.map((l) => (
            <li key={l.slug}>
              <Link to="/legal/$slug" params={{ slug: l.slug }} className="hover:text-foreground">{l.label}</Link>
            </li>
          ))}
          <li><button type="button" onClick={openCookieSettings} className="hover:text-foreground">Cookie settings</button></li>
        </ul>
        <ul className="flex gap-6 lg:pr-16">
          {site.related.map((r) => (
            <li key={r.label} className="whitespace-nowrap"><ExternalLink href={r.href} className="hover:text-foreground">{r.label}</ExternalLink></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-5 text-muted-foreground">{title}</p>
      <div className="flex flex-col gap-3 text-sm [&_a:hover]:text-muted-foreground [&_a]:transition-colors">{children}</div>
    </div>
  );
}

