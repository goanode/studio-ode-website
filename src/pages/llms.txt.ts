// llms.txt: a plain summary of the site for AI assistants and answer engines (see llmstxt.org), built from the site's own data
import type { APIRoute } from "astro";
import { tricks, LEVELS } from "../data/tricks";
import { content } from "../data/trickContent";
import { FAQ } from "../data/seo";

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site ?? "https://studio-ode.fr").href;
  const figures = LEVELS.map((lvl) => {
    const list = tricks
      .filter((t) => t.level === lvl)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((t) => `- [${t.name}](${u(`/figures/${t.slug}`)})${t.alias ? ` (aussi appelée ${t.alias})` : ""}: ${content[t.slug]?.intro ?? `${t.category.toLowerCase()}, niveau ${lvl.toLowerCase()}.`}`);
    return `### Niveau ${lvl.toLowerCase()}\n\n${list.join("\n")}`;
  }).join("\n\n");
  const body = `# Studio Ode

> Ode est un studio de pole dance proche de Lille (France), qui ouvre à l'été 2027. Cours en petit groupe de la débutante à l'avancée : pole dance, danse, souplesse et renforcement musculaire. Les 50 premières inscrites deviennent « fondatrices » : elles sont prévenues en premier de l'adresse et de la date d'ouverture, et reçoivent leur premier cours offert.

- Lieu : proche de Lille, adresse exacte annoncée avant l'ouverture
- Ouverture : été 2027
- Cours : pole dance débutante, intermédiaire et avancée, Pole Tricks, Pole Contempo, Pole Ballet, Pole Sensual, Pole Urban ; cours complémentaires Be Graceful (ballet workout), Be Flexible (souplesse), Be Strong (renforcement) ; workshops (cabaret, tango…)
- Format : petits groupes, accessible quels que soient le niveau, l'âge ou la morphologie
- Inscription : liste des fondatrices sur ${u("/")} (bouton « Réserve ta place »)
- Contact : bonjour@studio-ode.fr, +33 6 74 21 86 49
- Instagram : https://www.instagram.com/ode.polestudio
- TikTok : https://www.tiktok.com/@studio.ode

## Pages

- [Accueil](${u("/")}): présentation du studio, des cours et questions fréquentes
- [Concept](${u("/concept")}): les quatre piliers du studio (incarner, explorer, renforcer, assouplir)
- [Communauté](${u("/communaute")}): l'esprit du studio et des cours en petit groupe
- [Le studio](${u("/studio")}): ouverture à l'été 2027 proche de Lille et liste des fondatrices
- [Figures](${u("/figures")}): catalogue de ${tricks.length} figures de pole dance avec étapes et conseils
- [Confidentialité et mentions légales](${u("/confidentialite")})

## Questions fréquentes

${FAQ.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}

## Figures de pole dance

${figures}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
