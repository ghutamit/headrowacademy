// Genuine HEADROW Academy event photography. Captions describe only what is visible.
const files = import.meta.glob("@/assets/gallery/*.asset.json", { eager: true, import: "default" }) as Record<string, { url: string }>;
const src = (n: number) => {
  const key = Object.keys(files).find((k) => k.includes(`headrow-gallery-${String(n).padStart(2, "0")}.jpg`));
  return key ? (files[key]?.url ?? "") : "";
};

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "hands-on", label: "Hands-on training" },
  { id: "lectures", label: "Lectures & conferences" },
  { id: "cohorts", label: "Delegates & faculty" },
  { id: "awards", label: "Awards" },
  { id: "events", label: "Past event posters" },
] as const;
export type GalleryCategory = Exclude<(typeof galleryCategories)[number]["id"], "all">;

export type GalleryPhoto = { id: number; src: string; alt: string; category: GalleryCategory; shape: "landscape" | "portrait" | "square" };

const raw: [number, GalleryCategory, GalleryPhoto["shape"], string][] = [
  [10, "hands-on", "portrait", "Delegates practicing on simulation heads with tutor guidance"],
  [11, "hands-on", "portrait", "Close-up of a delegate working on a simulation head"],
  [12, "hands-on", "landscape", "Live demonstration watched closely by delegates"],
  [8, "hands-on", "portrait", "Tutor demonstrating a hands-on technique"],
  [4, "hands-on", "square", "Full room of delegates during a hands-on training day"],
  [17, "hands-on", "portrait", "Tutor supporting delegates at their workstations"],
  [18, "hands-on", "portrait", "One-to-one guidance during a practical session"],
  [6, "hands-on", "portrait", "Clinical demonstration in a dental surgery"],
  [25, "hands-on", "portrait", "Clinicians in surgical gowns during a practical session"],
  [15, "hands-on", "square", "Surgical set-up ready for a procedure"],
  [1, "lectures", "landscape", "Dr Aman Bharti presenting vertical preparation and gingitage at the Next Generation Conference, Dentistry Show"],
  [0, "lectures", "square", "Lecture in a historic auditorium"],
  [2, "lectures", "square", "Seminar presentation to a small group"],
  [16, "lectures", "square", "Lecture theatre presentation on smile restoration"],
  [22, "lectures", "portrait", "Presentation at a training day with Estetica Dental Lab"],
  [23, "lectures", "landscape", "Delegates attending a lecture"],
  [26, "lectures", "landscape", "Packed seminar room under chandeliers"],
  [27, "lectures", "landscape", "Audience during a seminar"],
  [14, "lectures", "landscape", "Panel discussion on stage"],
  [5, "lectures", "landscape", "Podcast-style conversation on the Dentistry Unmasked set"],
  [19, "cohorts", "landscape", "Group photograph of delegates at a BOPT training day"],
  [3, "cohorts", "square", "Faculty members together at an Academy event"],
  [13, "cohorts", "landscape", "Delegates beside the HEADROW Academy banner"],
  [24, "cohorts", "landscape", "Group photograph at a study club evening"],
  [7, "cohorts", "landscape", "Round-table discussion with delegates"],
  [9, "cohorts", "portrait", "Small-group discussion"],
  [29, "awards", "portrait", "Dr Aman Bharti holding a winner's award"],
  [28, "awards", "portrait", "Dr Aman Bharti with a winner's award at the ceremony"],
  [20, "events", "square", "Poster for a past BOPT hands-on training day"],
  [21, "events", "square", "Poster for a past cosmetic dentistry course"],
];

export const gallery: GalleryPhoto[] = raw.map(([id, category, shape, alt]) => ({ id, src: src(id), alt, category, shape }));
export const photo = (id: number) => gallery.find((p) => p.id === id)!;
