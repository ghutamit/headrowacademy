import { sourceDocuments } from "./documents";

export type SystemId = "il" | "five" | "mito";
export type Topic = "Surgical" | "Prosthetic" | "Planning" | "Immediate Loading" | "Workflow" | "Components";
export type ResourceType = "Video" | "Article" | "Protocol" | "PDF" | "Clinical Case" | "FAQ";
export type Level = "Foundation" | "Intermediate" | "Advanced";

export interface ImplantSystem {
  id: SystemId;
  name: string;
  strap: string;
  summary: string;
  categories: string[];
  workflow: { k: string; detail: string }[];
}

const categories = [
  "Overview",
  "Implant Design",
  "Clinical Indications",
  "Surgical Kit",
  "Surgical Protocol",
  "Prosthetic Components",
  "Immediate Loading",
  "Clinical Workflows",
  "Videos",
  "Downloads",
  "FAQs",
];

const workflow = ["Plan", "Drill", "Prepare Site", "Place Implant", "Heal / Load", "Restore"].map((k) => ({
  k,
  detail: "[Official Titan / Leader Medica workflow content to be supplied]",
}));

export const systems: ImplantSystem[] = [
  {
    id: "il",
    name: "IL",
    strap: "Resource centre",
    summary: "Leader Medica’s IL and IL WIDE convergent-neck implant systems. The supplied manufacturer catalogue covers implant features and connections, surgical and guided kits, digital workflows and prosthetic components.",
    categories,
    workflow,
  },
  {
    id: "five",
    name: "FIVE",
    strap: "Resource centre",
    summary: "Leader Medica’s FIVE and TiSmart implants with a 22° conical connection and internal hex, designed for subcrestal placement. The supplied catalogue covers implant design, codes, surgical kit and insertion sequence, and prosthetic components.",
    categories,
    workflow,
  },
  {
    id: "mito",
    name: "MITO",
    strap: "Resource centre",
    summary: "Leader Medica’s MITO conical implant with internal hex connection and variable-geometry double-start threads, placed at crestal bone level. The supplied catalogue covers the DAS surface, implant design, insertion sequence and prosthetic components.",
    categories,
    workflow,
  },
];

export interface Resource {
  id: string;
  title: string;
  system: SystemId;
  topic: Topic;
  type: ResourceType;
  level: Level;
  summary: string;
  duration?: string;
  downloadable?: boolean;
  url?: string;
  publishedAt: string | null;
  author: string | null;
  related?: string[];
  status: "published" | "coming-soon";
}

/** Preview entries — titles indicate structure only; content to be supplied. */
export const resources: Resource[] = [
  { id: "il-catalogue", title: sourceDocuments.il.title, system: "il", topic: "Components", type: "PDF", level: "Intermediate", summary: `${sourceDocuments.il.description} PDF · 100 pages · Italian / English.`, downloadable: true, url: sourceDocuments.il.url, publishedAt: null, author: "Leader Medica", status: "published" },
  { id: "bopt-instruments", title: sourceDocuments.bopt.title, system: "il", topic: "Prosthetic", type: "PDF", level: "Intermediate", summary: `${sourceDocuments.bopt.description} PDF · 8 pages · English.`, downloadable: true, url: sourceDocuments.bopt.url, publishedAt: null, author: "Leader Medica", status: "published" },
  { id: "five-catalogue", title: sourceDocuments.five.title, system: "five", topic: "Components", type: "PDF", level: "Intermediate", summary: `${sourceDocuments.five.description} PDF · 24 pages · Italian / English.`, downloadable: true, url: sourceDocuments.five.url, publishedAt: null, author: "Leader Medica", status: "published" },
  { id: "mito-catalogue", title: sourceDocuments.mito.title, system: "mito", topic: "Components", type: "PDF", level: "Intermediate", summary: `${sourceDocuments.mito.description} PDF · 44 pages · Italian / English.`, downloadable: true, url: sourceDocuments.mito.url, publishedAt: null, author: "Leader Medica", status: "published" },
  { id: "il-overview", title: "IL System Overview", system: "il", topic: "Components", type: "Article", level: "Foundation", summary: "Introduction to the IL resource centre.", publishedAt: null, author: null, status: "coming-soon" },
  { id: "il-surgical", title: "IL Surgical Protocol", system: "il", topic: "Surgical", type: "Protocol", level: "Intermediate", summary: "Official surgical sequence, to be supplied.", downloadable: true, publishedAt: null, author: null, status: "coming-soon" },
  { id: "il-video", title: "IL Placement Walkthrough", system: "il", topic: "Workflow", type: "Video", level: "Intermediate", summary: "Video walkthrough, coming soon.", publishedAt: null, author: null, status: "coming-soon" },
  { id: "five-overview", title: "FIVE System Overview", system: "five", topic: "Components", type: "Article", level: "Foundation", summary: "Introduction to the FIVE resource centre.", publishedAt: null, author: null, status: "coming-soon" },
  { id: "five-prosthetic", title: "FIVE Prosthetic Components Guide", system: "five", topic: "Prosthetic", type: "PDF", level: "Intermediate", summary: "Component guide, to be supplied.", downloadable: true, publishedAt: null, author: null, status: "coming-soon" },
  { id: "five-immediate", title: "Immediate Loading with FIVE", system: "five", topic: "Immediate Loading", type: "Clinical Case", level: "Advanced", summary: "Clinical case, to be supplied.", publishedAt: null, author: null, status: "coming-soon" },
  { id: "mito-overview", title: "MITO System Overview", system: "mito", topic: "Components", type: "Article", level: "Foundation", summary: "Introduction to the MITO resource centre.", publishedAt: null, author: null, status: "coming-soon" },
  { id: "mito-planning", title: "MITO Case Planning", system: "mito", topic: "Planning", type: "Video", level: "Intermediate", summary: "Planning video, coming soon.", publishedAt: null, author: null, status: "coming-soon" },
  { id: "mito-faq", title: "MITO Frequently Asked Questions", system: "mito", topic: "Workflow", type: "FAQ", level: "Foundation", summary: "Common clinical questions, to be supplied.", publishedAt: null, author: null, status: "coming-soon" },
];

export const filterOptions = {
  system: ["il", "five", "mito"] as SystemId[],
  topic: ["Surgical", "Prosthetic", "Planning", "Immediate Loading", "Workflow", "Components"] as Topic[],
  type: ["Video", "Article", "Protocol", "PDF", "Clinical Case", "FAQ"] as ResourceType[],
  level: ["Foundation", "Intermediate", "Advanced"] as Level[],
};

export const systemName = (id: SystemId) => systems.find((s) => s.id === id)?.name ?? id;
