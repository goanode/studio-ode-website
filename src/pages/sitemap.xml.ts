// sitemap.xml for search engines: every page of the site in French and English, figure pages included (built at deploy time)
// No <lastmod>: the build date is not when a page changed, and Google ignores a lastmod that is wrong. Add one per page only if it is the real edit date.
import type { APIRoute } from "astro";
import { tricks } from "../data/tricks";
import { pair } from "../i18n";

const PAGES_FR = ["/", "/concept", "/communaute", "/studio", "/figures", "/pole-dance-debutante", "/confidentialite", ...tricks.map((t) => `/figures/${t.slug}`)];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://studio-ode.fr");
  const abs = (p: string) => new URL(p, base).href;
  // each page in both languages, each listing the other (French is the default)
  const entries = PAGES_FR.flatMap((fr) => {
    const both = pair(fr);
    const links = both ? `<xhtml:link rel="alternate" hreflang="fr" href="${abs(both.fr)}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(both.en)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs(both.fr)}"/>` : "";
    return [fr, ...(both ? [both.en] : [])].map((p) => `  <url><loc>${abs(p)}</loc>${links}</url>`);
  });
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    entries.join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
