import { renders } from "./media";
import { tutors } from "./tutors";
import { programme } from "./programme";

export interface Faculty {
  id: string;
  name: string;
  qualifications: string;
  role: string;
  bio: string[];
  interests: string[];
  teaching: string[];
  courses: string[];
  portrait: string | null;
  founder?: boolean;
}

export const faculty: Faculty[] = tutors;

export interface Module {
  n: string;
  name: string;
  overview: string;
  outcomes: string[];
  skills: string[];
  format: string;
  assessment: string;
  faculty: string;
}

export const courseFacts = [
  { k: "Teaching", v: "8 days, all in person" },
  { k: "Programme", v: "4 two-day teaching blocks" },
  { k: "Mentorship", v: "Assigned mentor included" },
  { k: "Surgical kit", v: "Included" },
  { k: "Implants", v: `${programme.implantsIncluded} included` },
  { k: "Dates", v: programme.dates },
  { k: "Venue", v: programme.venue },
  { k: "Fee", v: programme.feeNotice },
];

export type FaqTopic = "bopt" | "implant-ignite" | "resources" | "general";
export const faqs: { topic: FaqTopic; q: string; a: string }[] = [
  {
    topic: "bopt",
    q: "Is BOPT just a vertical preparation?",
    a: "No. A vertical preparation is one key element, but BOPT is a specific concept: vertical preparation, controlled gingitage and provisional restorations shaped to the desired gingival contours.",
  },
  {
    topic: "bopt",
    q: "What is a vertical preparation?",
    a: "A preparation without a margin. The tooth is prepared into a marginless cone over which the final prosthesis sits, rather than to a horizontal finish line.",
  },
  { topic: "bopt", q: "When are the 2027 course dates?", a: "BOPT MASTERCLASS takes place on Thursday 4 February 2027 at Headrow Academy, Leeds. Further dates will be announced." },
  { topic: "bopt", q: "How many CPD hours does the course carry?", a: "BOPT MASTERCLASS carries 7 hours of verified CPD." },
  { topic: "implant-ignite", q: "Who is the course for?", a: programme.learners },
  { topic: "implant-ignite", q: "How is the course delivered?", a: "Eight in-person teaching days across four two-day teaching blocks." },
  { topic: "implant-ignite", q: "What is included?", a: programme.packageCopy },
  { topic: "implant-ignite", q: "What support do I need before placing implants independently?", a: programme.clinicalNote },
  { topic: "implant-ignite", q: "When are the course dates?", a: programme.enquiryCopy },
  { topic: "general", q: "Can I speak to the Academy before booking?", a: "Yes, use the contact page and select the relevant enquiry type." },
];

export const testimonials: { quote: string; name: string; role: string; video?: string }[] = [];

export const academyImages = renders;
