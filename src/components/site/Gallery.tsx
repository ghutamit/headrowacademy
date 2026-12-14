import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, galleryCategories, photo, type GalleryPhoto } from "@/data/gallery";

const shapeClass = { landscape: "aspect-[4/3]", portrait: "aspect-[3/4]", square: "aspect-square" };

function Lightbox({ items, index, onClose, onMove }: { items: GalleryPhoto[]; index: number; onClose: () => void; onMove: (i: number) => void }) {
  const p = items[index]!;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove((index + 1) % items.length);
      if (e.key === "ArrowLeft") onMove((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [index, items.length, onClose, onMove]);
  return (
    <div role="dialog" aria-modal="true" aria-label={p.alt} className="surface-ink fixed inset-0 z-[60] flex flex-col bg-background/95 p-4" onClick={onClose}>
      <div className="flex items-center justify-between text-sm">
        <span className="eyebrow text-muted-foreground">{index + 1} / {items.length}</span>
        <button aria-label="Close" className="grid h-11 w-11 place-items-center" onClick={onClose}><X /></button>
      </div>
      <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
        <img src={p.src} alt={p.alt} className="gallery-photo max-h-[78vh] max-w-full object-contain" />
      </figure>
      <div className="flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Previous photo" className="grid h-12 w-12 place-items-center border border-border" onClick={() => onMove((index - 1 + items.length) % items.length)}><ChevronLeft /></button>
        <button aria-label="Next photo" className="grid h-12 w-12 place-items-center border border-border" onClick={() => onMove((index + 1) % items.length)}><ChevronRight /></button>
      </div>
    </div>
  );
}

export function GalleryGrid() {
  const [cat, setCat] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const items = cat === "all" ? gallery : gallery.filter((p) => p.category === cat);
  return (
    <section className="bg-background">
      <div className="container-x py-14 md:py-20">
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {galleryCategories.map((c) => {
            const n = c.id === "all" ? gallery.length : gallery.filter((p) => p.category === c.id).length;
            return (
              <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}
                className={`min-h-11 border px-4 text-sm transition-colors ${cat === c.id ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}>
                {c.label} <span className="ml-1 opacity-60">{n}</span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">Showing {items.length} photos</p>
        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((p, i) => (
            <button key={p.id} onClick={() => setOpen(i)} className="group mb-4 block w-full break-inside-avoid overflow-hidden text-left" aria-label={`Open photo: ${p.alt}`}>
              <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className={`gallery-photo w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${shapeClass[p.shape]}`} />
            </button>
          ))}
        </div>
      </div>
      {open !== null && items[open] && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </section>
  );
}

export function PhotoStrip({ ids, eyebrow = "From the Academy", title }: { ids: number[]; eyebrow?: string; title: string }) {
  return (
    <section className="bg-background">
      <div className="container-x py-14 md:py-20">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <p className="course-eyebrow eyebrow text-muted-foreground">{eyebrow}</p>
            <h2 className="display-md mt-4">{title}</h2>
          </div>
          <Link to="/gallery" className="shrink-0 underline underline-offset-4">View gallery</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {ids.map((id) => { const p = photo(id); return (
            <figure key={id} className="overflow-hidden"><img src={p.src} alt={p.alt} loading="lazy" className="gallery-photo aspect-[4/5] w-full object-cover" /></figure>
          ); })}
        </div>
      </div>
    </section>
  );
}

export function PhotoBreak({ ids }: { ids: [number, number, number] }) {
  return (
    <section className="surface-ink">
      <div className="container-x grid grid-cols-3 gap-2 py-10 md:gap-4 md:py-16">
        {ids.map((id) => { const p = photo(id); return (
          <img key={id} src={p.src} alt={p.alt} loading="lazy" decoding="async" className="gallery-photo aspect-[4/5] w-full object-cover" />
        ); })}
      </div>
    </section>
  );
}

export function PhotoPair({ ids, className = "" }: { ids: [number, number]; className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${className}`}>
      {ids.map((id) => { const p = photo(id); return <img key={id} src={p.src} alt={p.alt} loading="lazy" className="gallery-photo aspect-[4/3] w-full object-cover" />; })}
    </div>
  );
}
