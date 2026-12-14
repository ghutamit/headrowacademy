/**
 * Site-wide configuration. Switch launch mode and campaign modules here —
 * no layout changes required.
 */
/** Manufacturer partner site (Titan Implants & Lab). Linked from resource, about and footer contexts. */
export const titanUrl = "https://www.titanimplants.co.uk/";

export const site = {
  name: "HEADROW Academy",
  tagline: "The Home of BOPT in the UK",
  description:
    "Three signature courses: IMPLANT IGNITE for implant dentistry, BOPT MASTERCLASS for natural-tooth preparation, and GUIDED UNLOCKED for digital implant workflows. Choose the programme that fits where you are now.",
  url: "https://headrowacademy.uk",
  email: "info@headrowacademy.uk",
  phone: "+44 7548 315529",
  address: ["Headrow Academy", "Unit 6, Cross York Street Studios", "Cross York Street", "Leeds", "LS2 7BL"],
  /** "prelaunch" shows waitlist-led CTAs; "launch" shows booking-led CTAs. */
  mode: "launch" as "prelaunch" | "launch",
  campaign: {
    enabled: true,
    /** Change this for each course campaign; the logo and brand remain monochrome. */
    highlight: "vermilion" as "vermilion" | "teal" | "citron",
    /** Set to false once the first course has run. */
    showCountdown: true,
    /** Target date for the countdown: the confirmed IMPLANT IGNITE start. */
    launchDate: "2027-01-27T09:00:00Z",
  },
  courseCta: {
    eyebrow: "BOPT MASTERCLASS",
    title: "Rethink tooth preparation. Rediscover aesthetic dentistry.",
    explore: "Explore BOPT MASTERCLASS",
    waitlist: "Join the BOPT MASTERCLASS waitlist",
    book: "Book Now",
  },
  related: [
    { label: "Titan Implants", href: titanUrl },
  ],
};

export const nav = [
  {
    label: "IMPLANT IGNITE",
    to: "/implant-ignite",
    children: [
      { label: "Programme", to: "/implant-ignite", hash: "programme" },
      { label: "Course programme", to: "/implant-ignite", hash: "modules" },
      { label: "Register your interest", to: "/apply" },
    ],
  },
  {
    label: "BOPT MASTERCLASS",
    to: "/bopt",
    children: [
      { label: "Overview", to: "/bopt", hash: "overview" },
      { label: "The Course", to: "/bopt", hash: "course" },
      { label: "Faculty", to: "/bopt", hash: "faculty" },
      { label: "Dates", to: "/bopt", hash: "dates" },
      { label: "FAQs", to: "/bopt", hash: "faqs" },
    ],
  },
  { label: "GUIDED UNLOCKED", to: "/guided-unlocked" },
  {
    label: "Resources",
    to: "/resources",
    children: [
      { label: "IL", to: "/resources/il" },
      { label: "FIVE", to: "/resources/five" },
      { label: "MITO", to: "/resources/mito" },
      { label: "Videos", to: "/resources", hash: "library" },
      { label: "Downloads", to: "/resources", hash: "library" },
    ],
  },
  { label: "About", to: "/about" },
  { label: "Our Team", to: "/team" },
  { label: "News & Events", to: "/news" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export const interests = ["IMPLANT IGNITE", "BOPT MASTERCLASS", "GUIDED UNLOCKED", "Implant Resources", "All Academy Updates"];

export const venueAddress = "Headrow Academy, Unit 6, Cross York Street Studios, Cross York Street, Leeds LS2 7BL";
