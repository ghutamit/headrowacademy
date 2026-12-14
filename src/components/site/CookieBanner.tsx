import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics"];
const OPEN_EVENT = "open-cookie-settings";

/** Opens the cookie settings panel from anywhere (e.g. the footer link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/**
 * Cookie and privacy notice. Answers are stored for 7 days, after which the
 * notice appears again so visitors review their choice and the Privacy Policy.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    void needsAnswer(PURPOSES).then((show) => { if (active && show) setOpen(true); });
    const showSettings = () => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); setOpen(true); };
    window.addEventListener(OPEN_EVENT, showSettings);
    const off = onConsentChange(() => setAnalytics(readChoice("analytics") === "granted"));
    return () => { active = false; window.removeEventListener(OPEN_EVENT, showSettings); off(); };
  }, []);

  useEffect(() => { if (open) panel.current?.focus(); }, [open, settings]);

  if (!open) return null;
  const finish = (choice: "granted" | "denied") => { saveChoices({ analytics: choice }); setOpen(false); setSettings(false); };

  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="region"
      aria-labelledby="cookie-notice-title"
      className="surface-ink fixed inset-x-3 bottom-3 z-50 max-h-[85svh] overflow-y-auto border border-border p-6 shadow-2xl outline-none sm:inset-x-auto sm:left-5 sm:bottom-5 sm:max-w-md"
    >
      <span className="absolute inset-x-0 top-0 h-[2px] bg-course-highlight" aria-hidden />
      <p id="cookie-notice-title" className="eyebrow text-course-highlight">{settings ? "Cookie settings" : "Cookies & privacy"}</p>
      <p className="mt-4 text-sm leading-relaxed">We count visits without cookies. If you accept, we also measure clicks.</p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Read our <Link to="/legal/$slug" params={{ slug: "privacy" }} className="underline underline-offset-4">Privacy Policy</Link> and{" "}
        <Link to="/legal/$slug" params={{ slug: "cookies" }} className="underline underline-offset-4">Cookie Policy</Link>. We ask again every 7 days.
      </p>

      {settings && (
        <div className="mt-6 grid gap-4 border-t border-border pt-5 text-sm">
          {gpc && <p className="text-muted-foreground">Your browser's privacy signal is on, so optional analytics stays off.</p>}
          <div className="flex items-start justify-between gap-4">
            <div><p className="font-semibold">Necessary</p><p className="mt-1 text-muted-foreground">Keeps the site and secure payments working, and remembers your choice.</p></div>
            <span className="eyebrow shrink-0 pt-1 text-muted-foreground">Always on</span>
          </div>
          <div className="flex items-start justify-between gap-4">
            <label htmlFor="consent-analytics"><span className="block font-semibold">Analytics, provided by Headrow Academy</span><span className="mt-1 block text-muted-foreground">Measures which buttons and links are clicked.</span></label>
            <Switch id="consent-analytics" checked={!gpc && analytics} disabled={gpc} onCheckedChange={setAnalytics} />
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button variant="course" className="min-h-11" onClick={() => finish("granted")}>Accept all</Button>
        <Button variant="course" className="min-h-11" onClick={() => finish("denied")}>Reject all</Button>
      </div>
      {settings ? (
        <Button variant="outline" className="mt-3 min-h-11 w-full" onClick={() => finish(analytics && !gpc ? "granted" : "denied")}>Save my choices</Button>
      ) : (
        <button type="button" className="mt-4 text-sm underline underline-offset-4" onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); }}>Cookie settings</button>
      )}
    </div>
  );
}
