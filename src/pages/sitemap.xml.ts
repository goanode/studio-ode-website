// sitemap.xml for search engines: every page of the site, figure pages included (built at deploy time)
import type { APIRoute } from "astro";
import { tricks } from "../data/tricks";

const PAGES = ["/", "/concept", "/communaute", "/studio", "/figures", "/pole-dance-debutante", "/confidentialite"];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://studio-ode.fr");
  const urls = [...PAGES, ...tricks.map((t) => `/figures/${t.slug}`)].map((p) => new URL(p, base).href);
  const today = new Date().toISOString().slice(0, 10);
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
