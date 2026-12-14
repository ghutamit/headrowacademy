import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/site";
import { brand } from "@/data/media";
import { track } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const active = nav.find((n) => n.label === mega);
  const cta = "BOOK NOW";
  const lightHeader = pathname === "/" && !scrolled && !mega && !open;

  return (
    <>
    <header
      className={`${lightHeader ? "surface-white" : "surface-ink"} fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || mega ? "!bg-ink/85 border-b border-border backdrop-blur-xl" : "!bg-transparent border-b border-transparent"
      }`}
      onMouseLeave={() => setMega(null)}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="HEADROW Academy, home" className="shrink-0">
          <img src={lightHeader ? brand.logoBlack : brand.logoWhite} alt="HEADROW Academy" className="h-6 w-auto md:h-7" width={1920} height={340} />
        </Link>

        <nav aria-label="Primary" className="hidden 2xl:block">
          <ul className="flex items-center gap-4 22xl:gap-3">
            {nav.map((item) => (
              <li key={item.label} onMouseEnter={() => setMega("children" in item ? item.label : null)}>
                <Link
                  to={item.to}
                  className="whitespace-nowrap text-[0.7rem] 22xl:text-[0.65rem] font-medium tracking-[0.12em] uppercase text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "!text-foreground" }}
                  
                  aria-haspopup={"children" in item ? "true" : undefined}
                  onFocus={() => setMega("children" in item ? item.label : null)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="course"><Link
            to="/book"
            className="btn btn-course hidden shrink-0 whitespace-nowrap !min-h-10 !px-5 sm:inline-flex"
            onClick={() => track("booking_cta_click", { location: "header" })}
          >
            {cta}
          </Link></Button>
          <button
            className="inline-flex size-11 items-center justify-center 2xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <div
        className={`hidden overflow-hidden border-t border-border transition-[max-height,opacity] duration-500 2xl:block ${
          active && "children" in active ? "max-h-72 opacity-100" : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        {active && "children" in active && (
          <div className="container-x grid grid-cols-12 gap-8 py-10">
            <div className="col-span-4">
              <p className="eyebrow text-muted-foreground">{active.label}</p>
              <p className="display-md mt-3 !text-3xl">{active.label}</p>
            </div>
            <ul className="col-span-8 grid grid-cols-3 gap-x-8 gap-y-4">
              {active.children.map((c) => (
                <li key={c.label}>
                  <Link
                    to={c.to as "/bopt"}
                    {...("hash" in c ? { hash: c.hash } : {})}
                    onClick={() => setMega(null)}
                    className="group flex items-center justify-between border-b border-border py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {c.label}
                    <span className="translate-x-[-6px] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>

      {/* Mobile full-screen menu: rendered outside the header because the header's
          backdrop blur creates a containing block that collapses fixed children. */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`surface-ink fixed inset-0 top-20 z-[45] flex flex-col justify-between overflow-y-auto transition-[opacity,visibility] duration-500 2xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="container-x pt-6">
          {[{ label: "Home", to: "/" as const }, ...nav].map((item, i) => (
            <li key={item.label} className="border-b border-border">
              <Link
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 display-md !text-[2.1rem]"
              >
                {item.label}
                <span className="eyebrow text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="container-x space-y-3 py-8">
          <Button asChild variant="course" className="w-full"><Link to="/book" onClick={() => setOpen(false)}>BOOK NOW</Link></Button>
        </div>
      </div>
    </>
  );
}
