import planning from "@/assets/cbct-implant-planning.png.asset.json";
import guide from "@/assets/printed-surgical-guide.png.asset.json";
import conventionalKit from "@/assets/conventional-five-kit.png.asset.json";
import { venueAddress } from "./site";
import type { AvailabilityStatus } from "./courses";

/** Owner-approved brief; the conventional kit is not the guided kit. */
export const guidedCourse = {
  id: "guided-unlocked" as const,
  title: "GUIDED UNLOCKED",
  tagline: "Unlock the Power of Digitally Guided Implant Surgery",
  strapline: "Plan with Confidence. Place with Precision.",
  description: "Take your implant dentistry to the next level with GUIDED UNLOCKED, an intensive one-day hands-on course designed for implant clinicians looking to introduce digital planning and guided implant placement into their clinical practice. Explore CBCT interpretation, intraoral scan integration, prosthetically driven digital planning, surgical guide design, guided drilling protocols and hands-on guided implant placement. Learn the applications and limitations of the workflow, with practical instruction to help you integrate it into appropriate cases.",
  audience: "Dentists with previous implant training",
  durationDays: 1,
  fee: 1495,
  format: "Lectures, digital demonstrations and hands-on practical training",
  venue: venueAddress,
  dates: "TBC",
  /** The only course whose date is unconfirmed, so the only one that hedges. */
  status: "coming-soon" as AvailabilityStatus,
  kitIncluded: true,
  kit: "Leader Medica FIVE guided surgery kit included for each delegate",
  kitHeadline: "Your Own Guided Surgery Kit Included",
  kitStrapline: "Train, Equip, Implement.",
  guidedKitImage: null,
  features: ["One-day hands-on course", "Digital planning and guided implant placement", "Your own Leader Medica FIVE guided surgery kit"],
  outcomes: [
    "CBCT interpretation and intraoral scan integration",
    "Prosthetically driven digital implant planning",
    "Surgical guide design, fabrication, fit and accuracy",
    "Guided surgical drilling and implant placement protocols",
    "Hands-on guided implant placement on models",
    "Patient selection, limitations and clinical integration",
  ],
};

export const guidedMedia = {
  planning: { src: planning.url, alt: "CBCT digital implant planning workflow" },
  guide: { src: guide.url, alt: "Printed surgical guide with guide sleeves" },
  conventionalKit: { src: conventionalKit.url, alt: "Conventional Leader Medica FIVE / TiSmart surgical kit" },
};