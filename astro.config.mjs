// @ts-check
import { defineConfig } from "astro/config";
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { toEn } from "./src/i18n-paths.mjs";

// After the build, links on English pages that point to a French page get the English address instead
// (href="/figures/ayesha" -> "/en/moves/ayesha"). Links that carry hreflang (the FR / EN switch) are left alone.
const englishLinks = {
  name: "english-links",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const root = dir.pathname;
      const files = [join(root, "en.html")];
      const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : f.endsWith(".html") && files.push(p); } };
      try { walk(join(root, "en")); } catch {}
      for (const f of files) {
        let html;
        try { html = readFileSync(f, "utf8"); } catch { continue; }
        const out = html.replace(/<a\b[^>]*>/g, (tag) => {
          if (/\shreflang=/.test(tag)) return tag;
          return tag.replace(/\shref="(\/[^"]*)"/, (m, href) => { const en = toEn(href); return en ? ` href="${en}"` : m; });
        });
        if (out !== html) writeFileSync(f, out);
      }
    },
  },
};

export default defineConfig({
  // the live domain: used for canonical URLs, share previews, structured data and the sitemap
  site: "https://studio-ode.fr",
  build: {
    // Output /concept.html instead of /concept/index.html, matching the old Webflow URLs.
    format: "file",
    // small page-specific stylesheets go straight into the page (one less file to wait for); the big shared one stays cached
    inlineStylesheets: "auto",
  },
  vite: { build: { assetsInlineLimit: 16384 } },
  integrations: [englishLinks],
});
