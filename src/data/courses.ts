import { venueAddress } from "./site";
import { clinical } from "./media";
import { boptCopy } from "./course-copy";

export type AvailabilityStatus =
  | "coming-soon"
  | "registration-soon"
  | "waitlist"
  | "applications-open"
  | "booking-open"
  | "limited"
  | "sold-out"
  | "next-intake";

export const statusLabel: Record<AvailabilityStatus, string> = {
  "coming-soon": "Coming Soon",
  "registration-soon": "Registration Opening Soon",
  waitlist: "Join Waitlist",
  "applications-open": "Applications Open",
  "booking-open": "Booking Open",
  limited: "Limited Availability",
  "sold-out": "Sold Out",
  "next-intake": "Next Intake",
};

export interface CourseDate {
  id: string;
  courseId: string;
  label: string; // e.g. "2027 Course Dates: Coming Soon"
  date: string | null; // ISO date once confirmed
  venue: string;
  capacity: number | null;
  status: AvailabilityStatus;
}

export interface CoursePlan {
  id: "essential" | "advanced" | "complete";
  name: string;
  summary: string;
  badge?: string;
  price: string | null;
  inclusions: string[]; // empty = placeholder
  cta: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  type: "short-course" | "diploma";
  description: string;
  audience: string[];
  outcomes: string[];
  venue: string;
  cpd: string | null;
  fee: number;
  features: string[];
  status: AvailabilityStatus;
  waitlist: boolean;
}

export const boptCourse: Course = {
  id: "bopt-hands-on",
  slug: "bopt",
  title: "BOPT MASTERCLASS",
  type: "short-course",
  description:
    "A returning hands-on masterclass in vertical natural-tooth preparation for general and cosmetic dentists. Explore BOPT principles, soft-tissue management, provisional restorations and aesthetic restorative design.",
  audience: [
    "General dentists preparing natural teeth for indirect restorations",
    "Cosmetic dentists expanding their restorative skill set",
    "Dentists exploring preparation design and soft-tissue management",
  ],
  outcomes: [
    ...boptCopy.workshops.map(item => item.t),
  ],
  venue: venueAddress,
  cpd: "7 hours of verified CPD",
  fee: 1495,
  features: ["Theory and demonstration", "Hands-on practice", "Vertical preparation, gingitage and provisionalisation"],
  status: "booking-open",
  waitlist: false,
};

export const boptDates: CourseDate[] = [
  {
    id: "bopt-2027-a",
    courseId: "bopt-hands-on",
    label: "Thursday 4 February 2027",
    date: "2027-02-04",
    venue: venueAddress,
    capacity: null,
    status: "booking-open",
  },
];

export const boptPlans: CoursePlan[] = [
  {
    id: "essential",
    name: "Essential",
    summary: "Core BOPT learning experience.",
    price: null,
    inclusions: [],
    cta: "Choose Essential",
  },
  {
    id: "advanced",
    name: "Advanced",
    summary: "Enhanced learning experience.",
    badge: "Most Popular",
    price: null,
    inclusions: [],
    cta: "Choose Advanced",
  },
  {
    id: "complete",
    name: "Complete",
    summary: "The most comprehensive HEADROW Academy BOPT experience.",
    price: null,
    inclusions: [],
    cta: "Choose Complete",
  },
];

/** Comparison rows. `null` renders an editable placeholder. */
export const planCompareRows: { label: string; values: Record<CoursePlan["id"], string | boolean | null> }[] = [
  "Course access",
  "Hands-on training",
  "Materials",
  "Additional sessions",
  "Mentoring",
  "Resources",
  "Follow-up access",
  "Certificate",
  "Extras",
].map((label) => ({ label, values: { essential: null, advanced: null, complete: null } }));

/** BOPT concept stages — wording grounded in the HEADROW Academy BOPT e-book. */
export const boptStages = [
  {
    n: "01",
    key: "Prepare",
    label: "Vertical Preparation",
    copy: "A marginless, vertical preparation with no horizontal finish line. The natural CEJ, and any previous finish line, is removed.",
    image: clinical.preparation,
  },
  {
    n: "02",
    key: "Gingitage",
    label: "Gingitage",
    copy: "A controlled invasion of the sulcus during preparation, performed with specific vertical burs.",
    image: clinical.burs,
  },
  {
    n: "03",
    key: "Provisionalise",
    label: "Provisional Contour",
    copy: "Provisionals are shaped to the desired gingival contours, planned to the ideal zenith, not to the current gingival position.",
    image: clinical.labProvisionals,
  },
  {
    n: "04",
    key: "Heal",
    label: "Healing",
    copy: "The tissue matures against the provisional. The provisional contour sculpts zeniths and emergence profiles.",
    image: clinical.relined,
  },
  {
    n: "05",
    key: "Record",
    label: "Recording",
    copy: "Once the tissue has adapted, the new architecture is recorded for the final prosthesis.",
    image: clinical.zenith40,
  },
  {
    n: "06",
    key: "Restore",
    label: "Final Restoration",
    copy: "The final restoration replicates the emergence profile established by the provisional phase.",
    image: clinical.crown,
  },
  {
    n: "07",
    key: "Stabilise",
    label: "Stability",
    copy: "The aims: control of zenith position, a biotype conversion towards thicker tissue, and more stable aesthetic results over time.",
    image: clinical.final4y,
  },
];

/** One clinical journey, using the e-book case sequence (Figs 3–7). */
export const boptJourney = [
  { step: "Initial condition", tag: "Pre-op", image: clinical.planning, note: "Existing zeniths and midline cant assessed against the desired final position." },
  { step: "Planning", tag: "Zenith planning", image: clinical.planning, note: "#11 and #12 planned to move apically; #21 and #22 planned to drop coronally." },
  { step: "Vertical preparation", tag: "Vertical preparation", image: clinical.preparation, note: "Marginless preparation, no horizontal finish line." },
  { step: "Gingitage", tag: "Gingitage", image: clinical.tissue1, note: "Controlled sulcular invasion during preparation." },
  { step: "Provisional", tag: "Provisional contour", image: clinical.labProvisionals, note: "Lab-fabricated provisionals planned with zeniths in the ideal position." },
  { step: "Healing", tag: "Healing", image: clinical.relined, note: "Relined provisionals on seating." },
  { step: "Recording", tag: "Emergence profile", image: clinical.zenith40, note: "Desired zenith position achieved after 40 days." },
  { step: "Final restoration", tag: "Final restoration", image: clinical.crown, note: "Definitive restoration follows the established profile." },
  { step: "Long-term stability", tag: "Stability · 4 years", image: clinical.final4y, note: "Final restorations at 4 years, note the thickening of the gingiva around the restoration margins." },
];

export const handsOnStory = boptCopy.workshops;
