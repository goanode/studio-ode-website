// Languages: French is the main site; every page also exists in English under /en (addresses in src/i18n-paths.mjs).
// Components read the language from the page address, so nothing has to be passed down.
// On English pages, links to French pages are switched to their English address when the site is built (astro.config.mjs).
import { toEn, toFr, isEnPath } from "./i18n-paths.mjs";
export { toEn, toFr };
export type Lang = "fr" | "en";
export const langOf = (url: URL): Lang => (isEnPath(url.pathname) ? "en" : "fr");
/** pick the text for the page's language: t("Bonjour", "Hello") */
export const tr = (lang: Lang) => (fr: string, en: string) => (lang === "en" ? en : fr);
/** a link in the page's language: link("en", "/figures/ayesha") -> "/en/moves/ayesha" */
export const link = (lang: Lang, href: string) => (lang === "en" ? toEn(href) ?? href : href);
/** the same page in both languages, from either address (null if the page isn't translated) */
export const pair = (path: string): { fr: string; en: string } | null => {
  const fr = isEnPath(path) ? toFr(path) : path;
  const en = fr ? toEn(fr) : null;
  return fr && en ? { fr, en } : null;
};
