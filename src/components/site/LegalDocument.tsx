import { Fragment, type ReactNode } from "react";

/** Inline markdown: **bold**, [text](url), bare emails and www addresses. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^)]+)\)|([\w.+-]+@[\w-]+\.[\w.]+[a-z])|(www\.[\w.-]+[a-z])/gi;
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1]) out.push(<strong key={k} className="font-semibold text-foreground">{inline(m[1], k)}</strong>);
    else if (m[2]) out.push(<a key={k} href={m[3]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{m[2]}</a>);
    else if (m[4]) out.push(<a key={k} href={`mailto:${m[4]}`} className="underline underline-offset-4">{m[4]}</a>);
    else if (m[5]) out.push(<a key={k} href={`https://${m[5]}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{m[5]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Renders a supplied policy document (headings, paragraphs, bullet lists, line breaks). The leading # title is shown by the page hero instead. */
export function LegalDocument({ source }: { source: string }) {
  const blocks = source.replace(/\r/g, "").trim().split(/\n{2,}/);
  return (
    <div className="legal-doc space-y-5 text-[0.98rem] leading-relaxed text-muted-foreground">
      {blocks.map((block, b) => {
        const k = `b${b}`;
        if (block.startsWith("# ")) return null;
        if (block.startsWith("## ")) return <h2 key={k} className="!mt-12 text-xl font-semibold text-foreground">{block.slice(3)}</h2>;
        const lines = block.split("\n");
        if (lines.every((l) => l.startsWith("- "))) {
          return <ul key={k} className="list-disc space-y-2 pl-6 marker:text-course-highlight">{lines.map((l, i) => <li key={i}>{inline(l.slice(2), `${k}-${i}`)}</li>)}</ul>;
        }
        return (
          <p key={k}>
            {lines.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{inline(l.replace(/\s{2,}$/, ""), `${k}-${i}`)}</Fragment>)}
          </p>
        );
      })}
    </div>
  );
}
