// Languages: French is the main site; only the homepage has an English version, at /en.
// Components read the language from the page address, so nothing has to be passed down.
export type Lang = "fr" | "en";
export const langOf = (url: URL): Lang => (/^\/en(\/|\.html|$)/.test(url.pathname) ? "en" : "fr");
/** pick the text for the page's language: t("Bonjour", "Hello") */
export const tr = (lang: Lang) => (fr: string, en: string) => (lang === "en" ? en : fr);
/** pages that exist in both languages: French address -> English address */
export const ALTERNATES: Record<string, string> = { "/": "/en" };
