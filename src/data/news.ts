import { photo } from "./gallery";

export type NewsCategory = "Courses" | "Lectures" | "Events" | "Academy News" | "Clinical Education" | "New Resources";

export interface NewsItem {
  slug: string;
  title: string;
  category: NewsCategory;
  date: string | null; // null = to be announced
  dateLabel: string;
  intro: string;
  body: string[];
  image: string;
  speaker?: string;
  isEvent?: boolean;
  cta?: { label: string; to: "/bopt" | "/implant-ignite" | "/resources" | "/contact" };
}

export const news: NewsItem[] = [
  {
    slug: "headrow-academy-2027",
    title: "HEADROW Academy 2027: a new era of postgraduate dental education",
    category: "Academy News",
    date: "2026-10-07",
    dateLabel: "October 2026",
    intro: "HEADROW Academy's 2027 programme brings together IMPLANT IGNITE, BOPT MASTERCLASS, GUIDED UNLOCKED and a clinical knowledge hub.",
    body: [
      "Course dates, faculty and resources are now published: IMPLANT IGNITE begins Wednesday 27 January 2027 and BOPT MASTERCLASS runs Thursday 4 February 2027.",
      "Bookings are open now, or join the priority list to hear about future course dates first.",
    ],
    image: photo(22).src,
    cta: { label: "Explore BOPT MASTERCLASS", to: "/bopt" },
  },
  {
    slug: "what-is-bopt",
    title: "Seven fundamentals of BOPT",
    category: "Clinical Education",
    date: null,
    dateLabel: "Article",
    intro: "Why BOPT is a staged prosthetic concept, not simply a vertical preparation.",
    body: [
      "BOPT combines a vertical preparation, controlled gingitage and provisional restorations shaped to the desired gingival contours.",
      "The aims include control of zenith position, a biotype conversion and long-term stability of the aesthetic result.",
    ],
    image: photo(0).src,
    cta: { label: "Explore BOPT MASTERCLASS", to: "/bopt" },
  },
  {
    slug: "bopt-2027-dates",
    title: "BOPT MASTERCLASS, 2027 dates",
    category: "Courses",
    date: "2027-02-04",
    dateLabel: "Thursday 4 February 2027",
    intro: "The first 2027 BOPT MASTERCLASS takes place on Thursday 4 February 2027 at Headrow Academy, Leeds.",
    body: ["The masterclass runs at Headrow Academy, Unit 6, Cross York Street Studios, Cross York Street, Leeds LS2 7BL, and carries 7 hours of verified CPD."],
    image: photo(2).src,
    isEvent: true,
    speaker: "Dr Aman Bharti",
    cta: { label: "Explore BOPT MASTERCLASS", to: "/bopt" },
  },
];

export const newsCategories: NewsCategory[] = ["Courses", "Lectures", "Events", "Academy News", "Clinical Education", "New Resources"];
