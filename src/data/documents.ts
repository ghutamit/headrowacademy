import bopt from "@/assets/bopt-instruments.pdf.asset.json";
import il from "@/assets/il-catalogue.pdf.asset.json";
import five from "@/assets/five-catalogue.pdf.asset.json";
import mito from "@/assets/mito-catalogue.pdf.asset.json";

/** Complete manufacturer documents; supplied source pagination is retained. */
export const sourceDocuments = {
  bopt: {
    title: "BOPT Vertical Technique: Instruments Guide",
    url: bopt.url,
    pages: 8,
    language: "English",
    source: "Leader Medica",
    description: "Dedicated preparation drills, diamond grits, laser depth markings and instruments for finishing and polishing provisional restorations.",
  },
  il: {
    title: "IL & IL WIDE: Manufacturer Catalogue",
    url: il.url,
    pages: 100,
    language: "Italian / English",
    source: "Leader Medica",
    description: "Implant features, connections, implant codes, surgical and guided kits, digital workflow, Iconic and Unico abutments, prosthetic components and surgical recommendations.",
  },
  five: {
    title: "FIVE & TiSmart: Manufacturer Catalogue",
    url: five.url,
    pages: 24,
    language: "Italian / English",
    source: "Leader Medica",
    description: "Conical-connection implants: design features, implant codes, surgical kit, insertion sequence, healing screws, abutments, CAD/CAM, MUA, Locator and ball components, and essential procedures.",
  },
  mito: {
    title: "MITO: Manufacturer Catalogue",
    url: mito.url,
    pages: 44,
    language: "Italian / English",
    source: "Leader Medica",
    description: "Conical implant with internal hex connection: DAS surface and production process, implant design, insertion sequence, healing screws, abutments, CAD/CAM, MUA, Locator and ball components, drills and drivers.",
  },
};

export interface CatalogueSection { title: string; pages: string; detail: string }

export const boptInstrumentGroups = [
  { title: "Preparation drills", detail: "Flame and ogive drills in coarse, fine and super-fine grits, plus medium-grit preparation drills. The guide lists the complete preparation kit as LMS3510: one steel drill holder and 17 diamond drills.", pages: "Pages 2 to 4" },
  { title: "Depth markings", detail: "The manufacturer identifies laser depth markings on LM862.125.012, LM862.040.012, LM862.125.016 and LM862.040.016. Refer to the original diagram for each notch.", pages: "Page 4" },
  { title: "Provisional finishing and polishing", detail: "The guide covers carbide drills, abrasive and diamond discs, a polishing rubber and a soft boar-bristle brush. The complete finishing kit is LMB9127: one steel instrument holder and 10 instruments.", pages: "Pages 5 to 7" },
];

export const instrumentSourceNotice = "Manufacturer reference only; these kits are not confirmed course inclusions. The mandrel code differs between the guide’s introductory/sequence pages (LM40119RA) and assortment table (LM4019RA). Confirm the current code with Leader Medica before ordering.";

export const ilCatalogueSections: CatalogueSection[] = [
  { title: "Implant features and connections", pages: "20 to 31", detail: "Convergent neck design, FMC neck, Straight Head, DAS surface, ATC threads and Bodyblade. Page 23 identifies the IL 3.40 mm and IL WIDE 3.80 mm internal-hex connections." },
  { title: "Implant ranges and codes", pages: "32 to 37", detail: "IL and IL WIDE implant options, dimensions and manufacturer product identifiers." },
  { title: "Surgical protocols and kits", pages: "38 to 43", detail: "Manufacturer surgical sequence, BOPT preparation kit and IL/IL WIDE instrumentation." },
  { title: "Guided surgery and digital workflow", pages: "44 to 59", detail: "Prosthetically guided planning, digital workflow, 3P Guide software, guide design, guided kits and drill-sequence tables." },
  { title: "Iconic abutment", pages: "60 to 65", detail: "Iconic Box, Iconic abutment and the manufacturer’s prosthetic protocol." },
  { title: "Prosthetic components", pages: "66 to 94", detail: "IL and IL WIDE components, scan bodies, abutments, T-bases, MUA components and drivers, including Unico abutment on pages 80 to 83." },
  { title: "Recommendations and references", pages: "95 to 99", detail: "Surgical recommendations, bibliography, intellectual property and manufacturer certifications. Manufacturer certifications do not establish Academy course accreditation." },
];
export const fiveCatalogueSections: CatalogueSection[] = [
  { title: "Implant design", pages: "1 to 2", detail: "22° conical connection with internal hex, designed for subcrestal placement (the manufacturer recommends 0.5 to 0.8 mm). Platform switching of 0.3 to 1.1 mm depending on diameter, coronal morphology, D.S.A. connection, threads, apical notches and rounded apex. Thread design differs between the FIVE and TiSmart lines." },
  { title: "Implant ranges and codes", pages: "3 to 4", detail: "FIVE (TSK) and TiSmart (TTI) implant diameters, heights from 7.0 to 15.0 mm and manufacturer product codes." },
  { title: "Surgical kit and insertion sequence", pages: "5 to 8", detail: "Kit contents, drill sequence by implant diameter, subcrestal embedding and the summary table of implant height to drilling depth." },
  { title: "Healing, transfer and abutments", pages: "9 to 15", detail: "Healing screws, analogue transfers, temporary, straight and angled abutments, cobalt-chrome T-bases, CAD/CAM scanbodies and bases, and prosthetic screws." },
  { title: "MUA, Locator and ball abutments", pages: "16 to 20", detail: "Straight and angled MUA with scanbodies, analogues and screws, Locator abutments and ball abutments." },
  { title: "Drills, drivers and instruments", pages: "21 to 23", detail: "Initial and final drills, extension, implant drivers, instruments for prosthetic components and accessories." },
  { title: "Essential procedures", pages: "24", detail: "Manufacturer guidance on safety, effectiveness and preparation. Consult the current instructions for use." },
];

export const mitoCatalogueSections: CatalogueSection[] = [
  { title: "Surface and production", pages: "3 to 9", detail: "Scientific committee, DAS double acidified surface, cold plasma decontamination and a summary of the production process." },
  { title: "Implant design", pages: "10 to 12", detail: "Conical core with variable-geometry, double-start threads: sharper and deeper apically, square and less pronounced coronally. Diameters 3.40, 3.75, 4.20 and 5.00 mm, with hexagon and apex dimensions." },
  { title: "Insertion sequence", pages: "13 to 14", detail: "Drill sequence by diameter, crestal (bone level) placement and the drill diameter and tip length table." },
  { title: "Healing, transfer and abutments", pages: "15 to 23", detail: "Healing screws, transfers and analogues, temporary, straight and angled abutments, T-bases, CAD/CAM components and prosthetic screws. The 3.40 mm diameter uses IL-coded components." },
  { title: "MUA, Locator and ball abutments", pages: "24 to 29, 37 to 39", detail: "MUA healing screws, transfers, analogues and T-bases, angled MUA, Locator and ball abutments." },
  { title: "Drills, drivers and instruments", pages: "30 to 33", detail: "Initial drills and extension, MITO drills, implant drivers, instruments for prosthetic components and accessories." },
  { title: "Essential procedures", pages: "41", detail: "Manufacturer guidance on safety, effectiveness and preparation. Consult the current instructions for use." },
];

export const catalogues = {
  il: { label: "IL & IL WIDE", document: sourceDocuments.il, sections: ilCatalogueSections },
  five: { label: "FIVE & TiSmart", document: sourceDocuments.five, sections: fiveCatalogueSections },
  mito: { label: "MITO", document: sourceDocuments.mito, sections: mitoCatalogueSections },
};
