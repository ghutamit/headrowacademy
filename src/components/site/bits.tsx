import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { statusLabel, type AvailabilityStatus } from "@/data/courses";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow text-muted-foreground ${className}`}>{children}</p>;
}

export function SectionNumber({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="eyebrow">{n}</span>
      <span className="h-px w-10 bg-current opacity-40" />
      <span className="eyebrow text-muted-foreground">{label}</span>
    </div>
  );
}

export function StatusBadge({ status }: { status: AvailabilityStatus }) {
  return (
    <span className="chip">
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {statusLabel[status]}
    </span>
  );
}

export function Arrow() {
  return <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />;
}

/** Outbound link to a site outside HEADROW Academy: new tab, safe rel, and a spoken new-tab cue. */
export function ExternalLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (!/^https?:\/\//i.test(href)) return <a href={href} className={className}>{children}</a>;
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Visible, intentional placeholder for content awaiting confirmation. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="placeholder-note">{children}</span>;
}

export function isPlaceholder(text: string) {
  return text.trim().startsWith("[");
}

export function Text({ value }: { value: string }) {
  return isPlaceholder(value) ? <Placeholder>{value}</Placeholder> : <>{value}</>;
}
