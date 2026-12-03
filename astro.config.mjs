// @ts-check
import { defineConfig } from "astro/config";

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
});
