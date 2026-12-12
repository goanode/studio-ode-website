// French address <-> English address for every page. Plain JS so astro.config.mjs can use it too.
// French is the main site; the English site lives under /en with English page names.
export const PAGE_EN = {
  "/": "/en",
  "/concept": "/en/concept",
  "/communaute": "/en/community",
  "/studio": "/en/studio",
  "/figures": "/en/moves",
  "/confidentialite": "/en/privacy",
  "/pole-dance-debutante": "/en/pole-dance-beginners",
};
const PAGE_FR = Object.fromEntries(Object.entries(PAGE_EN).map(([fr, en]) => [en, fr]));

const split = (href) => {
  const m = href.match(/^([^?#]*)(.*)$/);
  return [m[1].replace(/\.html$/, "").replace(/\/$/, "") || "/", m[2]];
};
/** English address of a French page ("/figures/ayesha" -> "/en/moves/ayesha"); null if it has none */
export function toEn(href) {
  const [p, rest] = split(href);
  if (PAGE_EN[p]) return PAGE_EN[p] + rest;
  const fig = p.match(/^\/figures\/([a-z0-9-]+)$/);
  return fig ? `/en/moves/${fig[1]}${rest}` : null;
}
/** French address of an English page ("/en/moves/ayesha" -> "/figures/ayesha"); null if it has none */
export function toFr(href) {
  const [p, rest] = split(href);
  if (PAGE_FR[p]) return PAGE_FR[p] + rest;
  const fig = p.match(/^\/en\/moves\/([a-z0-9-]+)$/);
  return fig ? `/figures/${fig[1]}${rest}` : null;
}
export const isEnPath = (p) => /^\/en(\/|\.html|$|#|\?)/.test(p);
