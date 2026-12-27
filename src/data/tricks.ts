// The pole tricks catalogue. One entry per trick; the catalogue page (and later each trick page) is generated from this list.
// Each figure has its own studio photo (named by the studio).

export type Level = "Débutante" | "Intermédiaire" | "Avancée";
export type Category = "Rotation" | "Montée" | "Assise" | "Inversion" | "Figure tenue" | "Sol";

export interface Trick {
  slug: string;
  name: string;
  level: Level;
  category: Category;
  alias?: string;
  image: string;
  imagePosition: string;
  mirrored: boolean;
  /** photo size (px) and widths of the -p-500 / -p-800 copies, for srcset */
  w: number;
  h: number;
  w500: number;
  w800: number;
}

import dims from "./figureDims.json";

const RAW: [string, Level, Category, string?][] = [
  ["Air walk", "Débutante", "Rotation", "Fairy walk"],
  ["Apprentice", "Débutante", "Figure tenue", "Jamilla"],
  ["Baby angel", "Débutante", "Rotation", "Angel spin"],
  ["Back support tuck", "Débutante", "Assise", "Teddy tuck"],
  ["Backbend", "Débutante", "Figure tenue", "Cambré"],
  ["Boomerang", "Débutante", "Rotation", "Straddle spin"],
  ["Chair spin", "Débutante", "Rotation", "Tour chaise"],
  ["Cross knee release", "Débutante", "Assise", "Figure 4 layback"],
  ["Figurehead", "Débutante", "Figure tenue", "Anjo"],
  ["Hood ornament", "Débutante", "Figure tenue", "Figure skater"],
  ["Martini sit", "Débutante", "Assise", "Tea party"],
  ["Mermaid sit", "Débutante", "Assise"],
  ["One hand flying", "Débutante", "Rotation"],
  ["Stag spin", "Débutante", "Rotation"],
  ["Stargazer", "Débutante", "Figure tenue"],
  ["Aerial invert", "Intermédiaire", "Inversion"],
  ["Albatros", "Intermédiaire", "Figure tenue"],
  ["Anastasia", "Intermédiaire", "Figure tenue"],
  ["Arabesque", "Intermédiaire", "Figure tenue"],
  ["Baby jade", "Intermédiaire", "Inversion"],
  ["Baby valentine", "Intermédiaire", "Inversion"],
  ["Ballerina", "Intermédiaire", "Figure tenue", "Twisted ballerina"],
  ["Bow and arrow", "Intermédiaire", "Figure tenue", "Arc et flèche, Archer"],
  ["Crescent moon", "Intermédiaire", "Assise", "Full moon, Layback bridge"],
  ["Cross ankle release", "Intermédiaire", "Assise", "Full layback"],
  ["Crucifix", "Intermédiaire", "Assise"],
  ["Cupid", "Intermédiaire", "Figure tenue"],
  ["Dove", "Intermédiaire", "Figure tenue", "Colombe"],
  ["Dragonfly", "Intermédiaire", "Figure tenue", "Dolphin, Thigh hold"],
  ["Fairy sit", "Intermédiaire", "Assise"],
  ["Flatline", "Intermédiaire", "Inversion"],
  ["Gemini", "Intermédiaire", "Inversion", "Outside leg hang"],
  ["Genie", "Intermédiaire", "Figure tenue", "Wombat"],
  ["Iguana", "Intermédiaire", "Inversion", "Inverted pencil"],
  ["Inverted crucifix", "Intermédiaire", "Inversion", "Crucifix inversé, Fallen angel"],
  ["Layback", "Intermédiaire", "Assise", "Leanback"],
  ["Butterfly", "Intermédiaire", "Inversion"],
  ["Meathook", "Intermédiaire", "Inversion"],
  ["Rainbow", "Intermédiaire", "Inversion"],
  ["Reversed superman", "Intermédiaire", "Figure tenue", "Superman inversé"],
  ["Scorpio", "Intermédiaire", "Inversion", "Inside leg hang"],
  ["Superman", "Intermédiaire", "Figure tenue"],
  ["Aerial shoulder mount", "Avancée", "Montée"],
  ["Aline K", "Avancée", "Figure tenue"],
  ["Allegra", "Avancée", "Figure tenue", "Closed allegra"],
  ["Archer", "Avancée", "Inversion"],
  ["Archer split", "Avancée", "Inversion"],
  ["Ayesha", "Avancée", "Inversion", "Inverted V, Static V"],
  ["Batwing", "Avancée", "Inversion"],
  ["Bird of paradise", "Avancée", "Inversion", "Oiseau de paradis"],
  ["Broken doll", "Avancée", "Inversion"],
  ["Closed rainbow", "Avancée", "Inversion"],
  ["Dragontail drop", "Avancée", "Inversion"],
  ["Extended butterfly", "Avancée", "Figure tenue"],
  ["Flatline scorpio", "Avancée", "Inversion", "Gemini plank"],
  ["Inverted eagle", "Avancée", "Inversion", "Scorpio cocoon"],
  ["Iron X", "Avancée", "Figure tenue", "Flag"],
  ["Jade", "Avancée", "Figure tenue", "Jade split"],
  ["Jallegra", "Avancée", "Inversion", "Doris"],
  ["Janeiro", "Avancée", "Figure tenue"],
  ["Machine gun", "Avancée", "Figure tenue"],
  ["Pegasus", "Avancée", "Figure tenue"],
  ["Reiko", "Avancée", "Figure tenue"],
  ["Russian split", "Avancée", "Figure tenue"],
  ["Seahorse", "Avancée", "Figure tenue"],
  ["Spatchy", "Avancée", "Figure tenue"],
  ["Yogini", "Avancée", "Figure tenue"],
];

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// pages whose name changed but whose address (and photo files) stay the same
const SLUGS: Record<string, string> = { Jade: "jade-split" };

// figures hidden for now (no new studio photo yet; the old photos are deleted): no card, no page, not in the sitemap. To show one again: add its photos + figureDims.json entry, run scripts/og-images.mjs, remove the slug here.
export const HIDDEN = new Set(["boomerang", "crescent-moon", "cross-ankle-release", "crucifix", "inverted-crucifix", "extended-butterfly", "russian-split", "yogini", "spatchy", "janeiro"]);

// photos cropped off-centre so that hands and feet stay in the frame (default: 50% 40%)
const POSITIONS: Record<string, string> = { "broken-doll": "85% 40%", "closed-rainbow": "75% 40%", "fairy-sit": "75% 40%", reiko: "10% 40%" };

// one photo per figure, in public/images/figures/<slug>(-p-500|-p-800).webp, plus its share image public/og/figures/<slug>.jpg (scripts/og-images.mjs)
export const allTricks: Trick[] = RAW.map(([name, level, category, alias]) => {
  const slug = SLUGS[name] ?? slugify(name);
  const d = (dims as Record<string, { w: number; h: number; w500: number; w800: number }>)[slug];
  return { slug, name, level, category, alias, image: `/images/figures/${slug}`, imagePosition: POSITIONS[slug] ?? "50% 40%", mirrored: false, ...d };
});
export const tricks: Trick[] = allTricks.filter((t) => !HIDDEN.has(t.slug));

export const LEVELS: Level[] = ["Débutante", "Intermédiaire", "Avancée"];
export const CATEGORIES: Category[] = (["Rotation", "Montée", "Assise", "Inversion", "Figure tenue", "Sol"] as Category[]).filter((c) => tricks.some((t) => t.category === c));

/** "À la une": hand-picked each month. */
export const FEATURED: { slug: string; tag: string }[] = [
  { slug: "ayesha", tag: "Figure du mois" },
  { slug: "superman", tag: "Populaire" },
  { slug: "chair-spin", tag: "Pour commencer" },
  { slug: "jade-split", tag: "Nouveau" },
];

/** srcset with the real widths (the small copies are scaled by the short side, so landscape photos stay sharp when cropped) */
export const figSrcset = (t: Trick) => `${t.image}-p-500.webp ${t.w500}w, ${t.image}-p-800.webp ${t.w800}w, ${t.image}.webp ${t.w}w`;
/** a photo cropped with object-fit: cover into a box of ratio boxW/boxH needs (photo ratio / box ratio) × the box width */
export const coverFactor = (t: Trick, boxRatio: number) => Math.max(1, t.w / t.h / boxRatio);

// ---- English names (the English site under /en) ----
const LEVEL_EN: Record<Level, string> = { "Débutante": "Beginner", "Intermédiaire": "Intermediate", "Avancée": "Advanced" };
const CATEGORY_EN: Record<Category, string> = { Rotation: "Spin", Montée: "Climb", Assise: "Sit", Inversion: "Invert", "Figure tenue": "Hold", Sol: "Floor" };
/** level / type as shown on the page, in its language */
export const levelName = (l: Level, lang: "fr" | "en") => (lang === "en" ? LEVEL_EN[l] : l);
export const categoryName = (c: Category, lang: "fr" | "en") => (lang === "en" ? CATEGORY_EN[c] : c);
// other names that are French: dropped (or replaced) on the English pages
const ALIAS_EN: Record<string, string | undefined> = {
  backbend: undefined,
  "chair-spin": undefined,
  "bow-and-arrow": "Archer",
  dove: undefined,
  "inverted-crucifix": "Fallen angel",
  "reversed-superman": undefined,
  "bird-of-paradise": undefined,
};
// other spellings people search for (shown once in the page text, not as an alias): "pole dance aysha" has more searches than "ayesha pole dance"
export const SPELLINGS: Record<string, string> = { ayesha: "aysha" };
export const aliasFor = (t: Trick, lang: "fr" | "en") => (lang === "en" && t.slug in ALIAS_EN ? ALIAS_EN[t.slug] : t.alias);

/** the figure pages, in catalogue order (by level, then A–Z), each with the next one; used by both languages' routes */
export function figurePaths() {
  const ordered = [...tricks].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.name.localeCompare(b.name));
  return ordered.map((trick, i) => ({ params: { slug: trick.slug }, props: { trick, index: i + 1, next: ordered[(i + 1) % ordered.length], total: ordered.length } }));
}
