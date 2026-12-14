import privacy from "@/content/legal/privacy.md?raw";
import cookies from "@/content/legal/cookies.md?raw";
import terms from "@/content/legal/terms.md?raw";
import cancellation from "@/content/legal/cancellation.md?raw";
import websiteTerms from "@/content/legal/website-terms.md?raw";
import clinical from "@/content/legal/clinical-disclaimer.md?raw";

/** Legal pages; wording lives in src/content/legal/*.md so it can be updated without code changes. */
export const legalPages = [
  { slug: "privacy", label: "Privacy Policy", source: privacy },
  { slug: "cookies", label: "Cookie Policy", source: cookies },
  { slug: "terms", label: "Course Booking Terms & Conditions", source: terms },
  { slug: "cancellation", label: "Course Cancellation & Transfer Policy", source: cancellation },
  { slug: "website-terms", label: "Website Terms of Use", source: websiteTerms },
  { slug: "clinical-disclaimer", label: "Clinical Education Disclaimer", source: clinical },
] as const;

export function lastUpdated(source: string) {
  return source.match(/\*\*Last updated: ([^*]+)\*\*/)?.[1] ?? null;
}
