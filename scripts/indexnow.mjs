// IndexNow: after each production build, tell Bing (and the other IndexNow engines) which pages are new or changed.
// It compares the fresh build with the page fingerprints of the live site (/indexnow-manifest.json) and only sends what changed.
// Runs only in Cloudflare's build of the main branch (WORKERS_CI_BRANCH=main); it never fails the build.
// Key file: public/3cadb338b1248eba123563f914db2c97.txt (IndexNow checks it on the live site).
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://studio-ode.fr";
const KEY = "3cadb338b1248eba123563f914db2c97";
const DIST = "dist";

// every HTML page in the build → clean URL (/concept, /figures/air-walk), skipping the 404 page
const pages = {};
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html") && f !== "404.html") {
      const path = "/" + p.slice(DIST.length + 1).replace(/\\/g, "/").replace(/(index)?\.html$/, "").replace(/\/$/, "");
      // fingerprint the page without things that change on every build (asset hashes)
      const html = readFileSync(p, "utf8").replace(/\/_astro\/[^"'\s)]+/g, "");
      pages[SITE + (path || "/")] = createHash("sha1").update(html).digest("hex").slice(0, 12);
    }
  }
};
walk(DIST);
// the manifest that goes live: what search engines now know about. If sending fails, keep the old one so the changes are sent next time.
const saveManifest = (m) => writeFileSync(join(DIST, "indexnow-manifest.json"), JSON.stringify(m));
saveManifest(pages);

let before = {};
const run = async () => {
  if (process.env.WORKERS_CI_BRANCH !== "main") return console.log("IndexNow: not a production build, skipped.");
  try {
    const r = await fetch(SITE + "/indexnow-manifest.json", { signal: AbortSignal.timeout(8000) });
    if (r.ok) before = await r.json();
  } catch {}
  const changed = Object.keys(pages).filter((u) => before[u] !== pages[u]);
  if (!changed.length) return console.log("IndexNow: no page changed.");
  // the key file must already be live (IndexNow checks it); on the very first deploy it isn't yet, so wait for the next one
  const keyLive = await fetch(SITE + "/" + KEY + ".txt", { signal: AbortSignal.timeout(8000) }).then((k) => k.ok).catch(() => false);
  if (!keyLive) { saveManifest(before); return console.log("IndexNow: key file not live yet, will send on the next deploy."); }
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: "studio-ode.fr", key: KEY, keyLocation: SITE + "/" + KEY + ".txt", urlList: changed }),
    signal: AbortSignal.timeout(10000),
  });
  console.log("IndexNow: sent " + changed.length + " page(s), answer " + r.status);
  if (!r.ok) saveManifest(before);
};
run().catch((e) => { saveManifest(before); console.log("IndexNow: skipped (" + e.message + ")"); });
