// Structured data (schema.org JSON-LD) shared across pages: who Ode is, the site, and the homepage FAQ.
// Keep FAQ in sync with the "Questions" section of src/pages/index.astro (Google wants the same text on the page).
export const SITE = "https://studio-ode.fr";

export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Studio Ode",
  alternateName: ["Ode", "ODE pole studio"],
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  image: `${SITE}/og/ode.jpg`,
  description: "Studio de pole dance proche de Lille : cours de débutante à avancée, danse, souplesse et renforcement, en petit groupe. Ouverture à l’été 2027.",
  email: "bonjour@studio-ode.fr",
  telephone: "+33674218649",
  areaServed: { "@type": "City", name: "Lille" },
  knowsAbout: ["Pole dance", "Danse", "Souplesse", "Renforcement musculaire"],
  sameAs: ["https://www.instagram.com/ode.polestudio", "https://www.tiktok.com/@studio.ode"],
};

export const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "Studio Ode",
  url: `${SITE}/`,
  inLanguage: ["fr-FR", "en"],
  publisher: { "@id": `${SITE}/#organization` },
};

export const FAQ: [string, string][] = [
  ["La pole dance, c’est pour moi si je débute ?", "Oui. Les cours de pole dance débutante partent de zéro : tu apprends les bases pas à pas, à ton rythme. Pas besoin d’être souple ni sportive, la force et la souplesse viennent avec la pratique."],
  ["Que porter pour un cours de pole dance ?", "Un short et une brassière ou un haut court : la peau doit toucher la barre pour bien tenir. Évite les crèmes et l’huile le jour du cours, et retire tes bijoux."],
  ["Quand ouvre le studio de pole dance proche de Lille ?", "Ode ouvre ses portes proche de Lille à l’été 2027. Réserve ta place pour connaître l’adresse et la date d’ouverture en avant-première, et profiter des avantages fondatrice."],
  ["Quels cours sont proposés au studio ?", "Cinq cours de pole dance (Pole Tricks, Pole Contempo, Pole Ballet, Pole Sensual et Pole Urban) et trois cours complémentaires : Be Graceful, un ballet workout, Be Flexible pour la souplesse et Be Strong pour le renforcement. Les cours se font en petit groupe, pour que chaque élève soit suivie de près et progresse en toute sécurité."],
  ["Puis-je faire un cours d’essai ?", "Oui, et sans engagement : les fondatrices reçoivent leur premier cours offert, pour découvrir la pole dance et le studio sans engagement."],
];

export const FAQ_PAGE = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

// English homepage (/en): same questions, in the same words as its "Questions" section
export const FAQ_EN: [string, string][] = [
  ["Is pole dance for me if I’m a beginner?", "Yes. Beginner pole classes start from zero: you learn the basics step by step, at your own pace. No need to be flexible or sporty, strength and flexibility come with practice."],
  ["What should I wear to a pole dance class?", "Shorts and a sports bra or crop top: your skin needs to touch the pole to grip. Skip lotion and oil on class day, and take off your jewellery."],
  ["When does the pole dance studio near Lille open?", "Ode opens its doors near Lille in summer 2027. Save your spot to be the first to hear the address and opening date, and get the founder perks."],
  ["Which classes does the studio offer?", "Five pole dance classes (Pole Tricks, Pole Contempo, Pole Ballet, Pole Sensual and Pole Urban) and three complementary ones: Be Graceful, a ballet workout, Be Flexible for flexibility and Be Strong for strength. Classes are in small groups, so every student gets close attention and progresses safely."],
  ["Can I take a trial class?", "Yes, with no commitment: founders get their first class free, to discover pole dance and the studio."],
];

export const FAQ_PAGE_EN = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en",
  mainEntity: FAQ_EN.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};
