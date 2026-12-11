// sitemap.xml for search engines: every page of the site, figure pages included (built at deploy time)
import type { APIRoute } from "astro";
import { tricks } from "../data/tricks";
import { ALTERNATES } from "../i18n";

const PAGES = ["/", ...Object.values(ALTERNATES), "/concept", "/communaute", "/studio", "/figures", "/pole-dance-debutante", "/confidentialite"];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://studio-ode.fr");
  const urls = [...PAGES, ...tricks.map((t) => `/figures/${t.slug}`)].map((p) => new URL(p, base).href);
  // pages in both languages list each other (French is the default)
  const pairs = Object.entries(ALTERNATES).map(([fr, en]) => [new URL(fr, base).href, new URL(en, base).href]);
  const langLinks = (u: string) => {
    const pair = pairs.find((pr) => pr.includes(u));
    return pair ? `<xhtml:link rel="alternate" hreflang="fr" href="${pair[0]}"/><xhtml:link rel="alternate" hreflang="en" href="${pair[1]}"/><xhtml:link rel="alternate" hreflang="x-default" href="${pair[0]}"/>` : "";
  };
  const today = new Date().toISOString().slice(0, 10);
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod>${langLinks(u)}</url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
