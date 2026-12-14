import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/site";
import { news } from "@/data/news";
import { systems } from "@/data/resources";
import { legalPages } from "@/data/legal";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          "/", "/bopt", "/implant-ignite", "/guided-unlocked", "/resources", "/about", "/team", "/gallery", "/news", "/contact", "/book", "/apply",
          ...systems.map((s) => `/resources/${s.id}`),
          ...news.map((n) => `/news/${n.slug}`),
          ...legalPages.map((l) => `/legal/${l.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths
          .map((p) => `<url><loc>${site.url}${p}</loc></url>`)
          .join("")}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
