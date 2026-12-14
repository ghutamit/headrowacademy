import { site } from "@/data/site";

export function seo({ title, description, path, type = "website", image, noindex = false }: { title: string; description: string; path: string; type?: string; image?: string; noindex?: boolean }) {
  const url = `${site.url}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(image?.startsWith("https://") ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

const [venueName, street1, street2, locality, postalCode] = site.address;

export const academyAddress = {
  "@type": "PostalAddress",
  streetAddress: `${street1}, ${street2}`,
  addressLocality: locality,
  postalCode,
  addressCountry: "GB",
};

export const orgSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/favicon.png`,
  email: site.email,
  telephone: site.phone,
  address: academyAddress,
};

/** Course structured data built only from confirmed course facts (fee, venue, confirmed start date). */
export function courseSchema({ name, description, path, fee, startDate, bookable }: { name: string; description: string; path: string; fee: number; startDate?: string | null; bookable: boolean }) {
  const url = `${site.url}${path}`;
  const provider = { "@type": "EducationalOrganization", name: site.name, sameAs: site.url };
  const offer = { "@type": "Offer", category: "Paid", price: fee, priceCurrency: "GBP", url: `${site.url}/book`, ...(bookable ? { availability: "https://schema.org/InStock" } : {}) };
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url,
    provider,
    inLanguage: "en-GB",
    offers: [offer],
    ...(startDate
      ? {
          hasCourseInstance: [{
            "@type": "CourseInstance",
            courseMode: "Onsite",
            startDate,
            location: { "@type": "Place", name: venueName, address: academyAddress },
          }],
        }
      : {}),
  };
}
