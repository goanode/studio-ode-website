// Short overview + steps for each trick page, keyed by slug.
// Every figure has an intro, a tip, 3–5 steps and the figures to master first (internal links, good for SEO).
// Written as a first draft: Justine should check the technique. Many figures follow the method of the Ode training book (photos from 2026-11-22).
// To add a trick: copy a block, change the slug, write an intro (1–2 sentences) and 3–5 short steps.

export interface TrickContent {
  intro: string;
  /** optional short meta description, for when the intro is too long for Google */
  desc?: string;
  /** optional short tip shown next to the photo */
  tip?: string;
  steps: { title: string; text: string }[];
  /** slugs of the figures to master first (shown as links) */
  pre?: string[];
}

export const content: Record<string, TrickContent> = {
  "reversed-superman": {
    intro: "Une figure tenue à l'horizontale : jambes serrées sur la barre, buste et tête en arrière, un bras tendu loin de la barre.",
    tip: "Éloigne les épaules des oreilles et serre bien les cuisses pour que ta prise ne glisse pas.",
    steps: [
      { title: "Pars de l'assise", text: "Grimpe ou hisse-toi en assise, jambes et cuisses bien serrées autour de la barre." },
      { title: "Penche-toi en arrière", text: "Mains devant la poitrine, laisse partir la tête et le buste en arrière, avec contrôle, jusqu'à l'horizontale." },
      { title: "Verrouille la main du bas", text: "Saisis la barre sous ton corps avec la main du bas (pistol grip) pour construire la tension." },
      { title: "Tends le bras du haut", text: "Lâche doucement la main du haut et allonge ce bras au-dessus de la tête, parallèle au sol." },
      { title: "Garde la tension", text: "Éloigne les épaules des oreilles, serre les cuisses et incline légèrement le bassin pour que la prise ne glisse pas." },
    ],
  },
  "dove": {
    intro: "Une figure tenue en grande cambrure : à partir du Superman, les mains saisissent la barre dans le dos et la poitrine s'ouvre.",
    tip: "Garde les fessiers et les cuisses serrés tout du long : ce sont eux qui te tiennent.",
    steps: [
      { title: "Pars du Superman", text: "Installe un Superman solide, cuisses serrées contre la barre et fessiers engagés." },
      { title: "Descends un peu les hanches", text: "Laisse les orteils plonger vers le sol et les hanches glisser à peine, pour rapprocher le haut du dos de la barre." },
      { title: "Tire et attrape derrière", text: "Tire le buste vers la barre avec le bras de prise, puis envoie l'autre main derrière le dos saisir la barre au-dessus des fessiers, en cup grip, pouce vers le bas." },
      { title: "Passe la deuxième main", text: "Lâche la main de devant, passe-la derrière le dos et saisis la barre juste au-dessus ou en dessous de l'autre, pouce vers le bas aussi." },
      { title: "Tourne et cambre", text: "Ouvre la poitrine à l'opposé de la barre et pousse dans les mains pour envoyer le haut du corps vers l'avant." },
      { title: "Relève les jambes", text: "Serre fessiers et quadriceps, pointe les pieds et ramène les talons vers le plafond pour créer la contre-pression et finir la cambrure." },
    ],
  },
  "bird-of-paradise": {
    intro: "Une inversion en liaison : le bras enroulé autour de la barre attrape le pied de la jambe libre, avant de s'étirer en ligne.",
    tip: "Ne relâche la jambe crochetée que lorsque la liaison et l'alignement hanche-épaule sont bien stables.",
    steps: [
      { title: "Entre en leg hang", text: "Monte assez haut pour avoir de l'espace, inverse-toi et crochète la jambe. Beaucoup commencent en Inside leg hang puis passent en Outside pour ouvrir la hanche." },
      { title: "Place tête et épaule", text: "Tourne le buste et appuie l'oreille ou la joue contre la barre, en créant de l'espace autour de la hanche et de l'épaule." },
      { title: "Enroule le bras du bas", text: "Passe le bras du bas autour de la barre, au creux du coude ou contre l'épaule. Aide-toi de l'autre main pour placer le coude." },
      { title: "Passe la jambe libre", text: "Fais tourner la jambe libre vers l'épaule ou l'aisselle, hanche ouverte, quadriceps et fléchisseurs actifs." },
      { title: "Joins les mains", text: "Passe la main libre sous la jambe pour attraper la cheville ou le pied, puis relie tes doigts pour fermer la liaison." },
      { title: "Étire et relâche", text: "Tends doucement les jambes, pointe les pieds et ouvre la poitrine, puis relâche peu à peu la jambe crochetée en extension." },
    ],
  },
  "backbend": {
    intro: "Une cambrure debout à la barre : la poitrine s'ouvre, la tête part en arrière et le bras tendu te soutient.",
    tip: "Pars du haut du dos et de la poitrine, sans t'effondrer dans le bas du dos.",
    steps: [
      { title: "Saisis la barre", text: "Place-toi à côté de la barre, ou légèrement devant, et saisis-la de la main intérieure (ou en baseball grip, avant-bras enroulé)." },
      { title: "Place tes pieds", text: "Écarte-les légèrement, à la largeur des hanches, et monte sur la pointe pour une belle ligne et plus d'équilibre." },
      { title: "Lance le mouvement", text: "Pars de la poitrine et regarde derrière toi, sans plier les genoux trop tôt ni t'effondrer dans le bas du dos." },
      { title: "Étire et ouvre", text: "Allonge le bras sur la barre et, si c'est confortable, envoie l'autre bras derrière pour ouvrir poitrine et épaules." },
    ],
  },
  "aline-k": {
    intro: "Une figure tenue en grande cambrure : les mains agrippées haut, un pied en appui sur la barre et l'autre jambe repliée en arrière.",
    tip: "Pousse dans le pied d'appui et garde les épaules engagées avant de cambrer.",
    steps: [
      { title: "Place tes mains", text: "Saisis la barre à deux mains, l'une au-dessus de l'autre." },
      { title: "Cale ton pied", text: "Place un pied bas contre la barre, jambe presque tendue." },
      { title: "Décolle", text: "Pousse dans ce pied, tire sur les bras et quitte le sol." },
      { title: "Cambre", text: "Monte la poitrine, ouvre le dos et laisse la tête suivre en arrière." },
      { title: "Dessine la jambe libre", text: "Plie-la derrière toi, pointe tendue." },
    ],
  },
  "stag-spin": {
    intro: "Une rotation élégante : une jambe repliée autour de la barre, l'autre allongée, comme un cerf en plein saut.",
    tip: "Épaules basses et actives : tire avec le bras du haut, pousse avec celui du bas.",
    steps: [
      { title: "Place tes mains", text: "Main intérieure haute (poignée de main ou cup grip), main extérieure devant la poitrine sur la barre, en prise poussée." },
      { title: "Avance et pivote", text: "Fais un pas avec le pied intérieur, sur la demi-pointe, et pivote légèrement pour lancer la rotation." },
      { title: "Dessine le cerf", text: "Replie une jambe autour de la barre et allonge l'autre vers l'arrière, genou bien soutenu." },
      { title: "Contrôle la rotation", text: "Garde le buste haut jusqu'à la réception, en douceur." },
    ],
  },
  "rainbow": {
    intro: "Une figure renversée tout en arc : un genou crocheté, l'autre jambe tendue et le dos arrondi comme un arc-en-ciel.",
    tip: "Ne relâche une prise que lorsque tu te sens parfaitement stable.",
    steps: [
      { title: "Monte et assieds-toi", text: "Grimpe et installe-toi en Cross knee sit ou en Stargazer." },
      { title: "Penche-toi en arrière", text: "Une main sur la barre, éloigne le buste avec contrôle et descends la tête vers le sol." },
      { title: "Tends la jambe libre", text: "Garde un genou bien crocheté, décroise l'autre jambe et allonge-la de l'autre côté de la barre." },
      { title: "Attrape ta cheville", text: "Avec une main, saisis la cheville de la jambe crochetée." },
      { title: "Ferme l'arc", text: "Arrondis la ligne avec contrôle, rapproche la cheville et laisse l'autre bras descendre vers le sol." },
    ],
  },
  "closed-rainbow": {
    intro: "Le rainbow en version fermée : un genou crocheté, le dos cambré et la main qui attrape le pied arrière pour boucler l'arc.",
    tip: "Échauffe bien le dos et les épaules, et garde le pli du genou et l'intérieur de la cuisse verrouillés du début à la fin.",
    steps: [
      { title: "Pars du Stargazer", text: "Grimpe à une hauteur confortable et installe un Stargazer solide : genou du haut bien crocheté, jambe du bas en appui contre la barre." },
      { title: "Assure ta prise", text: "Place la main opposée haut sur la barre, au-dessus du genou crocheté. Selon la mobilité de tes épaules, tu peux aussi garder en appui la main du même côté." },
      { title: "Libère la jambe du bas", text: "Décolle doucement le pied de la barre et envoie la jambe en arrière, derrière la barre. Le genou du haut et l'intérieur de la cuisse restent verrouillés." },
      { title: "Cambre et attrape ton pied", text: "Plie le genou du bas derrière toi, cambre le haut du dos et va chercher ton pied ou ta cheville avec la main libre : l'arc se ferme." },
      { title: "Tiens, puis sors en douceur", text: "Garde les fessiers et les abdos engagés. Pour sortir, lâche d'abord le pied arrière, redresse le buste avec les abdos et le bras du haut, puis reviens en montée ou en pole sit." },
    ],
    pre: ["stargazer", "rainbow"],
  },
  "baby-valentine": {
    intro: "Une inversion cambrée : la cheville pousse contre la barre, l'autre jambe file à l'horizontale, tenue par le bras intérieur.",
    tip: "Sois bien en confiance dans ton Gemini avant de relâcher le moindre point de contact.",
    steps: [
      { title: "Pars du Gemini", text: "Monte en inversion et installe un Outside leg hang solide." },
      { title: "Attrape ta cuisse", text: "Passe le bras intérieur sous ta jambe et saisis l'arrière ou l'intérieur de la cuisse." },
      { title: "Ouvre la jambe", text: "Emmène la jambe vers l'arrière en verrouillant le coude contre la barre." },
      { title: "Place la main du bas", text: "La main extérieure saisit la barre vers le sol, en prise poignée de main, cup grip ou classique." },
      { title: "Presse la cheville", text: "Relâche un peu le crochet du genou pour que la cheville appuie fermement sur la barre, pression constante dans les bras." },
    ],
    pre: ["gemini"],
  },
  "archer": {
    intro: "Une inversion sur le côté : un pied pousse contre la barre, l'autre jambe se replie en arrière et le buste s'ouvre.",
    tip: "Garde les épaules et les fessiers engagés : tu tiens la forme, sans t'affaisser dans les articulations.",
    steps: [
      { title: "Inverse et crochète", text: "Monte en inversion et crochète le genou extérieur. Pour apprendre, tu peux partir près du sol." },
      { title: "Place tes mains", text: "Une main saisit la barre sous ta tête, coude vers le bas, l'autre la tient plus haut, bras tendu. Épaules actives." },
      { title: "Pousse avec le pied", text: "Tends la jambe intérieure vers le haut et presse fermement le pied contre la barre." },
      { title: "Ouvre la forme", text: "Glisse un peu avec contrôle, tourne les hanches et la poitrine à l'opposé de la barre et replie la jambe libre en arrière." },
    ],
  },
  "archer-split": {
    intro: "Une inversion en grand écart : une jambe monte le long de la barre, l'autre s'ouvre vers le bas, comme un arc tendu.",
    tip: "La barre peut donner des crampes au pied : habitue-toi progressivement et garde la pointe active.",
    steps: [
      { title: "Choisis ton entrée", text: "Selon la variation : Outside leg hang, Fallen star, Tabletop ou position d'archer." },
      { title: "Ancre le haut du corps", text: "Cale l'épaule contre la barre et saisis-la sous ta tête, coude vers le bas. Gaine : tu ne dois pas tenir qu'avec la main." },
      { title: "Place la jambe du haut", text: "Tends-la vers le haut et presse fermement le pied contre la barre." },
      { title: "Ouvre le grand écart", text: "Descends l'autre jambe loin de la barre pour allonger la ligne." },
      { title: "Attrape ta jambe", text: "Une fois stable, saisis ton tibia avec la main libre et ouvre davantage." },
    ],
  },
  "arabesque": {
    intro: "Une figure tenue toute en lignes : un pied en appui sur la barre, l'autre jambe tendue en arrière et la poitrine ouverte.",
    tip: "Pousse les hanches vers la barre et dans ton pied d'appui avant de lâcher la main du haut.",
    steps: [
      { title: "Pars de l'assise", text: "Monte et installe-toi en assise, jambes croisées, légèrement inclinée sur le côté intérieur." },
      { title: "Place tes mains", text: "Main extérieure haute, pouce vers le bas. Le bras intérieur tient la barre au creux du coude." },
      { title: "Verrouille le pied", text: "Décroise les jambes et descends la jambe extérieure le long de la barre, pied ou cheville bien pressés contre elle." },
      { title: "Envoie la jambe en arrière", text: "Libère la jambe intérieure, tends-la derrière toi et attrape ta cuisse avec la main du bras enroulé : la barre reste serrée au creux du coude." },
      { title: "Ouvre et lâche", text: "Tourne la poitrine vers l'extérieur, puis lâche la main du haut et allonge le bras vers l'avant ou le ciel." },
    ],
  },
  "mermaid-sit": {
    intro: "Une assise tout en courbes : jambes serrées et repliées d'un côté, buste ouvert, comme une sirène.",
    tip: "Serre les jambes en continu : ce sont elles qui te tiennent.",
    steps: [
      { title: "Pars de l'assise", text: "Installe-toi bien en assise, la barre entre les jambes." },
      { title: "Place tes mains", text: "Une main haute sur la barre, l'autre en bas ou à l'extérieur, là où tu te sens stable." },
      { title: "Bascule et serre", text: "Déplace légèrement ton poids sur le côté, presse l'intérieur des cuisses et les mollets contre la barre, jambes serrées." },
      { title: "Dessine la sirène", text: "Oriente les jambes d'un côté et ouvre le buste en l'éloignant doucement, dans la courbe." },
    ],
  },
  "fairy-sit": {
    intro: "Une assise légère et sans les mains : le bassin incliné, une jambe repliée devant la barre et le buste penché vers l'avant.",
    tip: "Trois appuis te tiennent : la cuisse, la hanche et l'épaule. Ne lâche les mains que quand les trois sont verrouillés.",
    steps: [
      { title: "Monte en pole sit", text: "Grimpe à la hauteur voulue et installe une assise solide, cuisses bien serrées sur la barre." },
      { title: "Incline le bassin", text: "Descends une hanche un peu plus bas que l'autre pour basculer le bassin sur le côté. Continue de serrer l'intérieur des cuisses pour ne pas glisser." },
      { title: "Plie la jambe du dessus", text: "Du côté de la hanche haute, plie le genou et amène le tibia et le pied devant la barre. La jambe du dessous reste tendue ou légèrement fléchie, derrière la barre." },
      { title: "Penche le buste", text: "Avance le haut du corps jusqu'à ce que l'avant de l'épaule et la poitrine s'appuient contre la barre." },
      { title: "Libère les bras", text: "Quand la cuisse, la hanche et l'épaule tiennent bien, lâche les mains. Un bras part devant, l'autre derrière, coudes souples." },
    ],
    pre: ["mermaid-sit"],
  },
  "albatros": {
    intro: "Une figure tenue en équilibre, jambes verrouillées sur la barre et buste penché vers l'avant, bras grands ouverts comme des ailes.",
    tip: "Garde les mains sur la barre tant que tes jambes ne sont pas bien verrouillées.",
    steps: [
      { title: "Monte et assieds-toi", text: "Grimpe et installe-toi en assise de base, une main haute sur la barre." },
      { title: "Crochète la jambe du bas", text: "Plie le genou et serre la barre avec la cuisse et le creux du genou, pas seulement l'arrière du genou." },
      { title: "Tends la jambe du haut", text: "Décroise-la et presse l'arrière de la cuisse ou la cheville contre la barre, derrière toi. Jambe bien tendue : c'est ton contrepoids." },
      { title: "Bascule le buste", text: "Penche-toi lentement depuis les hanches, dos plat, poitrine parallèle au sol." },
      { title: "Ouvre les bras", text: "Lâche la barre et ouvre les bras en T, omoplates serrées. En variante, comme sur la photo, attrape ton pied arrière et tends l'autre bras devant." },
    ],
  },
  "air-walk": {
    intro: "Une rotation où tu marches dans le vide autour de la barre : les jambes alternent, pointes tendues, comme une balade dans les airs.",
    tip: "Garde les épaules basses, loin des oreilles, et le gainage actif : c'est lui qui te porte, pas seulement les bras.",
    steps: [
      { title: "Place tes mains", text: "Prise bracket : main du haut tendue loin au-dessus, main du bas à hauteur de hanches, et ce bras pousse légèrement pour éloigner tes hanches de la barre. Version débutante : crochète la barre avec le coude intérieur, main extérieure plus bas, index pointé vers le sol." },
      { title: "Décolle", text: "Un petit pas ou une légère impulsion pour quitter le sol. Engage le gainage et garde les épaules basses." },
      { title: "Marche dans les airs", text: "Ouvre légèrement le buste et les hanches sur le côté, puis alterne des pas lents avec les jambes. Pointes tendues, genoux à peine pliés." },
      { title: "Redescends en douceur", text: "Repose les pieds au sol avec contrôle, sans te laisser tomber." },
    ],
  },
  "back-support-tuck": {
    intro: "Une figure tenue dos à la barre, genoux repliés contre la poitrine : compacte, centrée et contrôlée.",
    tip: "Ne te laisse pas pendre dans tes articulations : épaules, dos et gainage restent engagés du début à la fin.",
    steps: [
      { title: "Place-toi et prépare ta posture", text: "Mets-toi contre la barre, avec la peau en contact là où il faut (évite les manches qui glissent sur une barre en métal). Engage épaules, dos et gainage, poitrine ouverte, et bascule légèrement le bassin pour laisser la place aux genoux sans te pencher en avant." },
      { title: "Monte sur la pointe des pieds", text: "Tire et engage dans les bras et les épaules en montant sur la pointe des pieds. Transfère ton poids en douceur, sans sauter dans la figure." },
      { title: "Replie les genoux", text: "Monte d'abord un genou vers la poitrine pour tester ton équilibre, puis rejoins-le avec le second en position groupée. Garde le gainage actif et le corps centré pour ne pas partir en balancier." },
    ],
  },
  "figurehead": {
    intro: "Une figure tenue de côté, accrochée par le genou, l'aisselle et la cheville, le buste ouvert vers l'avant comme une figure de proue.",
    tip: "Tout repose sur trois points : le pli du genou, l'aisselle et la cheville. Ne lâche les bras que quand les trois tiennent bien.",
    steps: [
      { title: "Place tes mains", text: "Debout à côté de la barre, main intérieure à hauteur du visage ou du cou, main extérieure juste au-dessus, en prise stronghold." },
      { title: "Crochète la jambe intérieure", text: "Monte la jambe intérieure et serre le pli du genou autour de la barre, talon tiré vers les fessiers." },
      { title: "Engage l'aisselle", text: "Tire vers le bas avec les deux bras, pousse les hanches vers la barre et cale bien la barre dans ton aisselle intérieure." },
      { title: "Verrouille la jambe extérieure", text: "Tends la jambe extérieure vers le bas, derrière la barre, et presse le dessus du pied ou la cheville contre le métal pour créer l'opposition." },
      { title: "Allonge les bras", text: "Quand genou, aisselle et cheville tiennent, lâche le bras extérieur pour l'ouvrir, ou tends les deux bras pour la ligne finale." },
    ],
  },
  "stargazer": {
    intro: "Une figure tenue en hauteur, accrochée par le genou, le buste qui part en arrière comme pour regarder les étoiles.",
    tip: "Garde la tension partout en te penchant : abdos, pli du genou et main sur la cheville travaillent ensemble.",
    steps: [
      { title: "Monte", text: "Fais une ou deux montées à la barre pour avoir assez de hauteur et d'espace." },
      { title: "Place ta prise", text: "Jambe intérieure du même côté de la barre que ton corps. Bras intérieur en prise avant-bras (ou main) à hauteur du menton ou de l'épaule, l'autre main tendue haut au-dessus." },
      { title: "Crochète la jambe", text: "Plie les genoux, éloigne légèrement les hanches de la barre et amène la jambe extérieure vers l'avant pour crocheter fermement la barre avec le pli du genou ou le mollet." },
      { title: "Attrape ta cheville", text: "Version débutante : attrape avec la main la cheville ou le pied de la jambe crochetée et tire-le légèrement vers toi pour plus de tenue." },
      { title: "Descends avec contrôle", text: "Fais glisser la jambe intérieure le long de la barre jusqu'à ce que la plus grande partie de la cuisse soit en contact." },
      { title: "Penche-toi en arrière", text: "Bascule doucement le haut du corps en arrière en gardant la tension dans les abdos, le pli du genou et la prise à la cheville. Les variantes plus avancées lâchent une main ou les deux." },
    ],
  },
  "aerial-invert": {
    intro: "La première inversion sans toucher le sol : depuis la barre, tu montes les hanches au-dessus des épaules pour passer tête en bas, avec contrôle.",
    tip: "Pas d'élan ni de coup de jambe : ce sont les hanches qui montent vers les mains, portées par le dos et les abdos.",
    steps: [
      { title: "Place ta prise", text: "Monte à la barre ou pars d'un stronghold ou d'une assise. Main du haut plus haut sur la barre, bras du bas dans ta prise d'inversion habituelle (avant-bras ou coude engagé), épaules basses, loin des oreilles." },
      { title: "Engage le haut du corps et le gainage", text: "Tire vers le bas et légèrement vers la barre avec les bras et le dos, en serrant abdos et fessiers." },
      { title: "Monte les hanches", text: "Ramène les genoux vers la poitrine ou les épaules et monte les hanches vers les mains, sans donner de coup de jambe." },
      { title: "Bascule en douceur", text: "Emmène la tête et le haut du corps en arrière dans un arc contrôlé, pendant que les hanches passent au-dessus des épaules." },
      { title: "Aligne et tiens", text: "Place les genoux ou ouvre les jambes en straddle, garde les épaules engagées (sans te laisser tomber dans les articulations), tiens un instant puis redescends avec contrôle." },
    ],
  },
  "anastasia": {
    intro: "Une figure tenue de côté, accrochée par le coude, la hanche et la jambe, une jambe allongée et le buste ouvert loin de la barre.",
    tip: "Ouvre le buste et lâche une main seulement quand le coude et la jambe sont bien verrouillés.",
    steps: [
      { title: "Monte et prends de la hauteur", text: "Fais une montée simple et contrôlée pour avoir assez de place en dessous pour glisser ou allonger les jambes. Gainage engagé, épaules actives." },
      { title: "Engage ta prise principale", text: "Crochète ou verrouille la jambe ou la hanche intérieure et cale la barre dans le pli du coude ou le haut du bras. Glisse légèrement dans la prise si besoin, pour que la barre tienne bien au coude, à la hanche et à la jambe sans glisser." },
      { title: "Place la ligne des jambes", text: "Selon la variante, allonge une jambe vers l'extérieur ou vers le haut (ou en grand écart) et plie ou replie l'autre pour équilibrer ton centre de gravité. Pointe les pieds pour garder la tension et des lignes nettes." },
      { title: "Ouvre le buste et ajuste les mains", text: "Quand le coude et la jambe ou la hanche sont bien verrouillés, ouvre légèrement le buste loin de la barre en engageant le dos et le gainage. Attrape ta jambe, ton tibia ou ton pied, ou allonge le bras libre, seulement quand tu te sens stable." },
    ],
  },
  "baby-jade": {
    intro: "Une inversion tenue par l'intérieur de la cuisse et l'aisselle, la jambe libre pliée : la petite sœur du jade split, sans le grand écart.",
    tip: "Serre l'intérieur de la cuisse contre la barre comme si tu la ramenais vers ton centre : ce sont tes adducteurs qui t'empêchent de glisser.",
    steps: [
      { title: "Mets-toi en position", text: "Monte ou inverse-toi en suspension par la jambe (le plus souvent une suspension par la jambe extérieure, ou Gemini), pour avoir de l'espace et du contrôle près de la barre." },
      { title: "Verrouille la jambe intérieure", text: "Passe la jambe intérieure autour de la barre pour que l'intérieur de la cuisse soit bien collé contre elle. Ramène-la vers ton centre en engageant les adducteurs pour ne pas glisser." },
      { title: "Place la prise du haut du corps", text: "Amène ta main vers ta hanche ou le bas du dos et serre l'aisselle et le bras contre la barre pour ancrer le buste." },
      { title: "Dessine la jambe libre", text: "Garde l'autre jambe pliée, repliée ou à moitié allongée, sans descendre en grand écart. Selon la variante, tu peux attraper ton genou ou ton pied." },
    ],
  },
  "ballerina": {
    desc: "Ballerina, une pose inspirée de l'arabesque : buste ouvert et jambe arrière allongée comme en danse classique. Niveau intermédiaire : étapes et conseil clé.",
    intro: "Une pose inspirée de l'arabesque, souvent sur barre spinning ou depuis une montée, une assise ou une prise twistée : buste ouvert, jambe arrière allongée comme en danse classique.",
    tip: "Grandis-toi : poitrine levée, dos long et pieds pointés, c'est ce qui donne la ligne de ballerine.",
    steps: [
      { title: "Place ta base", text: "Pars d'une montée, d'une assise de côté ou debout à côté de la barre, la jambe intérieure ancrée ou enroulée selon ta variante." },
      { title: "Engage ta prise", text: "Prends une prise sûre, par exemple la main ou le bras intérieur en ancrage et la main extérieure plus haut ou en prise twistée, épaules engagées." },
      { title: "Tourne et ouvre le buste", text: "Fais pivoter le buste vers l'extérieur, loin de la barre selon la forme voulue, en levant la poitrine et en gardant le dos long." },
      { title: "Allonge la jambe arrière", text: "Étire la jambe extérieure loin derrière toi, pied pointé, pour dessiner la ligne de danse classique. Ou adapte selon ta variante : ballerina spin, jambes croisées ou jambe attrapée." },
    ],
  },
  "crescent-moon": {
    intro: "Une figure en layback, les mains qui poussent la barre derrière la tête : le corps dessine un grand arc, comme un croissant de lune.",
    tip: "Pense sécurité : un tapis de réception et quelqu'un qui te pare, surtout les premières fois.",
    steps: [
      { title: "Monte et place-toi", text: "Fais une montée pour avoir assez de hauteur, en pensant à la sécurité : de préférence avec un tapis de réception et quelqu'un pour te parer." },
      { title: "Place la prise des jambes", text: "Croise les chevilles ou les jambes et serre fort les cuisses contre la barre pour garder ta prise." },
      { title: "Penche-toi en arrière", text: "Bascule doucement en layback et descends le haut du corps vers le sol avec contrôle." },
      { title: "Place les mains et pousse", text: "Pose les mains sur la barre derrière ta tête, à un endroit où tu peux bien pousser (ni trop haut ni trop bas). Tends les bras et repousse la barre en ouvrant la poitrine dans un arc." },
      { title: "Allonge la ligne", text: "Laisse un peu descendre les jambes ou allonge-les pour dessiner la ligne en croissant de lune, en gardant la tension dans le dos, les abdos et les cuisses." },
    ],
    pre: ["layback"],
  },
  "flatline": {
    intro: "Une inversion à l'horizontale : le corps forme une longue ligne parallèle au sol, tenu par la jambe, la hanche et le bras du bas.",
    tip: "Tourne le flanc vers la barre : c'est la hanche qui porte, pas le dos posé à plat.",
    steps: [
      { title: "Pars de ton entrée", text: "Inverse-toi en suspension par la jambe intérieure (inside leg hang, ou butterfly), jambe bien crochetée et mains stables." },
      { title: "Place la prise du bras du bas", text: "Fais glisser la main intérieure plus bas sur la barre, doigts vers le bas (index pointé vers le sol), et pousse activement. Épaules basses, loin des oreilles." },
      { title: "Tourne le buste sur le côté", text: "Oriente légèrement la poitrine et le nombril vers la barre, pour que le flanc et le creux de la hanche soient en contact avec la barre plutôt que le dos à plat." },
      { title: "Aligne le corps à l'horizontale", text: "Engage le gainage et le soutien latéral en tendant la jambe extérieure et en allongeant le buste, jusqu'à former une longue ligne parallèle au sol." },
      { title: "Finis la ligne", text: "Quand tu es équilibrée et soutenue par la jambe, la hanche et le bras du bas, lâche la main du haut et allonge-la au-dessus de la tête, dans le prolongement du corps." },
    ],
    pre: ["scorpio"],
  },
  "aerial-shoulder-mount": {
    desc: "Aerial shoulder mount, une montée en force sans toucher le sol : l'épaule contre la barre, les hanches passent au-dessus de la tête. Étapes et conseil clé.",
    intro: "Une montée en force sans toucher le sol : l'épaule calée contre la barre, tu passes sous toi pour monter les hanches au-dessus de la tête.",
    tip: "Commence tout près du sol pour pouvoir sortir en sécurité, et vérifie la hauteur du plafond avant de monter.",
    steps: [
      { title: "Commence bas", text: "Entraîne-toi d'abord à quelques centimètres du sol (petite montée, ou crochet de jambe en masthead) pour pouvoir sortir en sécurité. Pense à la hauteur du plafond." },
      { title: "Place l'épaule et la tête", text: "Pose l'arrière de l'épaule de travail haut sur la barre, dans la partie molle vers le cou (pas sur la clavicule). Décale la tête de l'autre côté et regarde vers le plafond, côté épaule." },
      { title: "Place ta prise", text: "Reste sur ton côté et ta prise habituels. En général, la main du côté de l'épaule de travail va plus bas et l'autre plus haut, en prise cup (pouce aligné avec les doigts, pas enroulé)." },
      { title: "Passe de l'extension au groupé", text: "L'entrée part souvent le dos plus étiré et le bassin basculé vers l'avant. Engage les dorsaux, le gainage et les omoplates pour ramener les coudes vers les hanches, puis enroule le bassin en passant sous toi pour monter." },
      { title: "Monte et stabilise", text: "Avec un élan contrôlé, ou en montant les jambes en straddle ou les genoux, pousse les hanches vers le haut jusqu'au shoulder mount, puis stabilise-toi." },
    ],
  },
  "batwing": {
    intro: "Une inversion tenue par les deux coudes, le buste ouvert loin de la barre et les jambes libres, comme des ailes de chauve-souris.",
    tip: "Ne lâche le crochet de la jambe que quand les deux coudes tiennent et que les abdos et les obliques sont engagés.",
    steps: [
      { title: "Inverse-toi et crochète", text: "Inverse-toi en suspension par la jambe intérieure (ou pars d'un broken doll ou d'une suspension par la jambe extérieure, puis change), jusqu'à te sentir stable et équilibrée." },
      { title: "Passe le bras intérieur", text: "Glisse le bras intérieur jusqu'à la barre et crochète-la solidement avec le coude du bas." },
      { title: "Place les jambes", text: "Change ou place les jambes pour que la jambe intérieure soit bien crochetée et que la jambe du dessus reste libre." },
      { title: "Ajoute le second coude", text: "Descends le bras du haut pour crocheter aussi la barre avec ce coude." },
      { title: "Ouvre et attrape", text: "Ouvre la poitrine loin de la barre en engageant les abdos et les obliques. Passe les mains derrière la barre pour attraper tes cuisses, puis lâche le crochet de la jambe et allonge les jambes en straddle ou en V." },
    ],
    pre: ["scorpio"],
  },
  "dragontail-drop": {
    desc: "Dragontail drop, une descente spectaculaire depuis le dragon tail : tu glisses à la verticale le long de la barre, freinée par les bras. Étapes et conseil.",
    intro: "Une descente spectaculaire depuis le dragon tail : la main derrière le dos, tu lâches les jambes et tu glisses à la verticale le long de la barre, en freinant avec les bras.",
    tip: "Le drop se contrôle avec les bras et le buste : garde la tension du tiré et du poussé jusqu'en bas.",
    steps: [
      { title: "Place la suspension", text: "Inverse-toi en suspension par la jambe (extérieure ou intérieure) ou en flatline, avec assez de hauteur pour le drop." },
      { title: "Prends la prise derrière le dos", text: "Passe la main du haut (extérieure) derrière ton dos et attrape la barre, pouce vers le haut." },
      { title: "Place le bras du bas", text: "Fais glisser la main du bas (intérieure) plus bas sur la barre pour que ce bras puisse s'appuyer et pousser loin de la barre quand tu tournes." },
      { title: "Installe-toi en dragon tail", text: "Tourne le buste et la poitrine vers le sol et la barre, allonge ou ouvre les jambes comme tu veux, et engage activement le tiré et le poussé." },
      { title: "Lance le drop", text: "Lâche la prise des jambes et bascule le buste vers le bas pour que la gravité t'emmène dans une descente verticale le long de la barre." },
      { title: "Contrôle la descente", text: "Garde une tension active dans les bras et le buste pour freiner, jusqu'à ce que tes pieds arrivent près du sol. Termine accroupie ou debout." },
    ],
    pre: ["flatline"],
  },
  "inverted-eagle": {
    intro: "Une inversion en cambré, tenue par les jambes, les mains qui attrapent les chevilles : le corps s'ouvre comme un aigle, tête en bas.",
    tip: "Ne lâche les mains que quand la prise des jambes est vraiment solide, et reprends la barre avant de défaire le verrou des jambes.",
    steps: [
      { title: "Inverse-toi et verrouille", text: "Passe tête en bas et prends une prise de jambe solide sur la barre (crochet du genou, ou intérieur de la cuisse et pli du genou). Vérifie que le contact des jambes tient bien avant de lâcher les mains." },
      { title: "Descends en cambré", text: "Lâche les mains avec précaution et descends le buste dans un cambré contrôlé ou en suspension verticale. Garde le gainage actif, sans te laisser tomber d'un coup." },
      { title: "Attrape tes chevilles", text: "Tends un bras après l'autre vers l'arrière pour trouver et tenir ta cheville ou ton pied, puis ajoute la seconde main." },
      { title: "Ouvre en forme d'aigle", text: "Cambre le dos et ouvre les jambes largement, en aigle ou presque en grand écart, en gardant la prise des jambes active sur la barre." },
      { title: "Sors avec contrôle", text: "Ramène les jambes ensemble, reprends la barre avec les mains avant de lâcher le verrou des jambes, et redescends en sécurité." },
    ],
  },
  "jallegra": {
    intro: "Une inversion avancée tenue par le coude derrière le dos, le buste ouvert et les jambes en grand écart : un mélange d'allegra et de jade split.",
    tip: "Tout part du coude bien crocheté derrière l'épaule : ne change de jambes que quand il tient.",
    steps: [
      { title: "Monte et inverse-toi", text: "Monte et inverse-toi en suspension par la jambe solide. Beaucoup partent d'une suspension par la jambe intérieure, ou passent par une suspension par la jambe extérieure ou un flatline." },
      { title: "Crochète le coude", text: "Déplace ton poids et crochète la barre avec le coude opposé (celui du bas), derrière ton dos ou ton épaule, en tournant dans l'alignement de l'allegra ou du broken doll." },
      { title: "Change les jambes", text: "Relâche en douceur la première suspension et change de jambes : une jambe s'allonge pendant que l'autre se place autour de la barre ou vers ta prise." },
      { title: "Verrouille le grand écart", text: "Engage le haut du dos, ouvre la poitrine et allonge les jambes en grand écart ou en V ouvert. Selon la variante, ta main attrape le pied ou la cheville, ou s'appuie contre la jambe ou le buste pour plus de stabilité." },
      { title: "Sors avec contrôle", text: "Recrochète bien la jambe ou repasse par un broken doll avant de lâcher le coude, puis redescends en sécurité." },
    ],
    pre: ["allegra"],
  },
  "pegasus": {
    intro: "Une figure avancée tenue par le bras derrière la nuque et le coude autour de la barre, les jambes qui s'ouvrent en grand écart comme des ailes.",
    tip: "Garde les hanches hautes et proches de la barre : si elles s'éloignent, la figure tire sur les bras.",
    steps: [
      { title: "Place la suspension", text: "Installe-toi dans une suspension solide par la jambe extérieure, le buste légèrement tourné vers le plafond." },
      { title: "Place la main extérieure", text: "Monte la main extérieure derrière ta nuque ou ta tête, pour que la barre passe devant ton visage ou ton cou et que le bras et l'avant-bras puissent s'engager." },
      { title: "Place la prise du bras intérieur", text: "Passe l'autre bras en prise de coude autour de la barre et attrape ta cuisse. C'est plus facile en commençant près de l'intérieur de la cuisse, avant de remonter vers le genou." },
      { title: "Descends et aligne", text: "Descends légèrement dans ta prise pour engager le bras, l'avant-bras et l'épaule, sans laisser les hanches s'éloigner de la barre." },
      { title: "Lâche et allonge", text: "Décroche la jambe et ouvre les deux jambes en grand écart ou en stag, hanches hautes et proches de la barre." },
    ],
  },
  "russian-split": {
    intro: "Un grand écart depuis le cupid : la jambe du bas verrouillée contre la barre, les hanches qui s'éloignent et la jambe du haut qui s'allonge.",
    tip: "Garde les mains un peu plus haut que le genou du bas : à hauteur du genou ou en dessous, il devient bien plus difficile et risqué de revenir.",
    steps: [
      { title: "Installe ton cupid", text: "Monte par traction ou par une montée, crochète une jambe en cupid et garde les hanches à environ 45 degrés de la barre." },
      { title: "Tourne la poitrine", text: "Tourne la poitrine loin de la barre et plie le genou de la jambe crochetée pour que le verrou du genou tienne sans glisser." },
      { title: "Ajuste ta prise", text: "Place les mains un peu plus haut que le genou du bas. On utilise souvent une prise cup ou en C, selon ton entrée." },
      { title: "Pousse les hanches et allonge", text: "Presse fermement la jambe ou le pied du bas contre la barre en poussant les hanches loin d'elle, et allonge la jambe du haut vers la ligne du grand écart." },
      { title: "Sors en sécurité", text: "Fais le mouvement à l'envers : ramène les jambes vers le cupid, garde une prise ferme et les épaules engagées, et redescends en glissant avec contrôle. Utilise un tapis de réception pendant l'apprentissage." },
    ],
    pre: ["cupid"],
  },
  "spatchy": {
    intro: "Une figure avancée, aussi appelée spatchcock : les pieds verrouillés sur la barre, le buste passe devant pour que la barre se cale dans le dos.",
    tip: "Ne lâche les mains que quand les jambes et le dos sont complètement calés : c'est le serrage des cuisses et la poitrine ouverte qui tiennent la barre.",
    steps: [
      { title: "Monte et inverse-toi", text: "Fais au moins deux montées pour avoir de la hauteur, inverse-toi et crochète une suspension solide par la jambe intérieure." },
      { title: "Place ta prise tiré-poussé", text: "Fais glisser la main du bas plus bas sur la barre, bras légèrement plié (un peu plus de 90 degrés), pour repousser le buste pendant que la main du haut tire." },
      { title: "Place la nuque et la première jambe", text: "Cale l'arrière de la nuque ou le haut des trapèzes contre la barre. Décroche la jambe intérieure et fais glisser ce pied le long de la barre jusqu'à ce qu'il tienne bien sous ta main du haut." },
      { title: "Amène le second pied", text: "Cambre légèrement le dos et plie-toi aux hanches (en forme de pancake) pour faire passer la jambe du bas autour et crocheter ce pied sur la barre, à côté du premier ou tout près." },
      { title: "Passe le buste", text: "Quand les deux chevilles ou pieds sont verrouillés contre la barre, fais passer entièrement le haut du corps par l'espace devant la barre, jusqu'à ce qu'elle repose au milieu ou en bas du dos." },
      { title: "Verrouille et lâche (optionnel)", text: "Serre l'intérieur des cuisses et ouvre la poitrine pour bien caler la barre dans ton dos. Ne lâche les mains que quand les jambes et le dos sont complètement calés." },
    ],
    pre: ["scorpio"],
  },
  "chair-spin": {
    intro: "Une rotation assise dans le vide : genoux pliés et serrés, comme si tu t'asseyais sur une chaise invisible en tournant.",
    tip: "Pense « genoux vers la poitrine » : plus tu es compacte, plus tu tournes vite et longtemps.",
    steps: [
      { title: "Place tes mains", text: "Main intérieure haute, main extérieure en dessous, comme pour le fireman spin." },
      { title: "Prends de l'élan", text: "Un ou deux pas autour de la barre pour lancer la rotation." },
      { title: "Plie les genoux", text: "Monte les deux genoux ensemble, pieds joints, dos droit." },
      { title: "Descends en douceur", text: "Garde la position assise jusqu'au sol et pose les pieds." },
    ],
  },
  "martini-sit": {
    intro: "Une assise élégante, une jambe crochetée et l'autre croisée, qui ressemble à la silhouette d'un verre à martini.",
    tip: "Serre bien le pli du genou du dessus : c'est le point d'accroche de la figure.",
    steps: [
      { title: "Monte en pole sit", text: "Commence assise, cuisses serrées." },
      { title: "Crochète la jambe du dessus", text: "Plie le genou du dessus autour de la barre." },
      { title: "Croise l'autre", text: "La jambe du dessous vient croiser devant, pied pointé." },
      { title: "Ouvre le buste", text: "Lâche une main et allonge-toi doucement vers l'arrière." },
    ],
  },
  "crucifix": {
    intro: "Une figure tenue sans les mains, debout le long de la barre : tout se tient avec les jambes.",
    tip: "Le point de contact principal est au niveau du pubis : serre là, en plus des genoux et des chevilles.",
    steps: [
      { title: "Monte en push up", text: "Fais une montée push up." },
      { title: "Grandis-toi", text: "Tracte-toi par le haut pour être le long de la barre." },
      { title: "Serre les jambes", text: "Garde le grip aux chevilles et aux genoux, contact au niveau du pubis." },
      { title: "Libère les bras", text: "Un bras peut rester devant, barre dans l'aisselle, le temps de bien serrer. Puis repasse-le derrière." },
    ],
    pre: ["chair-spin"],
  },
  "superman": {
    intro: "Une figure horizontale, tenue par les cuisses et une main, le corps allongé comme si tu volais.",
    tip: "Croise les chevilles pour verrouiller ta prise et serrer plus facilement les cuisses.",
    steps: [
      { title: "Pars du Viva", text: "Replace la main du haut le plus près possible du genou, bras plié." },
      { title: "Laisse partir le buste", text: "En tendant le bras, le buste part en arrière : tu as la place de passer la hanche." },
      { title: "Pivote", text: "Pousse la barre avec la jambe intérieure, tends la jambe du haut et pivote le buste de l'autre côté pour te retourner." },
      { title: "Allonge-toi", text: "Garde les jambes gainées et tends-les." },
    ],
    pre: ["cupid"],
  },
  "one-hand-flying": {
    desc: "One hand flying, une rotation où tu voles autour de la barre avec une seule main en haut, tenue par l'épaule et le gainage. Étapes et conseil clé.",
    intro: "Une rotation où tu t'élances autour de la barre avec une seule main en haut : les hanches et les jambes volent, l'épaule et le gainage te tiennent.",
    tip: "Garde l'omoplate basse et l'épaule active pendant tout le vol : c'est elle qui protège ton épaule.",
    steps: [
      { title: "Position de départ", text: "Place-toi à côté de la barre, main intérieure en haut dans une prise solide. Tire l'omoplate vers le bas et vers l'arrière pour activer l'épaule." },
      { title: "Prends de l'élan", text: "Fais quelques pas ou une petite course autour de la barre pour prendre de la vitesse, en gainant le centre du corps et les hanches." },
      { title: "Décolle et envole-toi", text: "Monte sur la pointe des pieds, pousse fort au sol et lance les jambes et les hanches dans les airs autour de la barre, une seule main en haut." },
      { title: "Atterris", text: "Garde le contrôle avec l'épaule et le gainage, puis pose les pieds en douceur en laissant la rotation ralentir tranquillement." },
    ],
  },
  "scorpio": {
    intro: "L'inside leg : inversée, la jambe intérieure accrochée à la barre et la jambe extérieure tendue en arrière.",
    tip: "Garde le buste haut en t'inversant pour que la barre reste sous les côtes.",
    steps: [
      { title: "Inverse-toi", text: "Passe en Open V en gardant le buste haut." },
      { title: "Accroche la jambe intérieure", text: "Plie-la et place le pli du genou au-dessus des mains, genou vers le haut, pied pointé vers le sol. Serre." },
      { title: "Décharge l'autre jambe", text: "Tends et gaine la jambe extérieure, puis laisse-la descendre en arrière." },
      { title: "Trouve le grip", text: "La prise se fait entre le mollet et la cuisse." },
    ],
    pre: ["aerial-invert"],
  },
  "layback": {
    intro: "Assise sur la barre, le buste qui s'allonge en arrière, tête vers le sol : une figure de confiance et de souplesse.",
    tip: "Serre les cuisses avant de partir en arrière, et descends lentement, une vertèbre après l'autre.",
    steps: [
      { title: "Monte en pole sit", text: "Cuisses et chevilles serrées." },
      { title: "Vérifie ta prise", text: "Lâche une main pour tester ta tenue." },
      { title: "Allonge-toi", text: "Descends le buste en arrière, mains qui glissent le long de la barre." },
      { title: "Ouvre les bras", text: "Lâche les mains, puis remonte en reprenant la barre." },
    ],
    pre: ["crucifix"],
  },
  "bow-and-arrow": {
    intro: "Depuis le Pencil, un pied repasse derrière la barre et l'autre jambe part devant, bassin en avant, comme un arc tendu.",
    tip: "Avance vraiment le bassin avec la jambe : c'est ce qui crée la courbe de l'arc.",
    steps: [
      { title: "Pars du Pencil", text: "Inversée le long de la barre, jambes serrées." },
      { title: "Repasse un pied", text: "Fais repasser un pied derrière la barre." },
      { title: "Envoie l'autre jambe", text: "Envoie la seconde jambe devant, ainsi que le bassin." },
      { title: "Cambre", text: "Cambre et passe la tête pour la relever d'un côté." },
    ],
    pre: ["iguana"],
  },
  "inverted-crucifix": {
    intro: "Le crucifix tête en bas : tenue par les cuisses, les bras ouverts vers le sol.",
    tip: "Serre l'intérieur des cuisses et des genoux avant de lâcher : sans prise solide, ne lâche pas.",
    steps: [
      { title: "Inverse-toi", text: "Basic invert, jambes ouvertes." },
      { title: "Referme les jambes", text: "Croise-les autour de la barre, cuisses serrées." },
      { title: "Teste la prise", text: "Lâche une main puis l'autre progressivement." },
      { title: "Ouvre les bras", text: "Bras en croix, puis reprends la barre pour sortir." },
    ],
    pre: ["crucifix"],
  },
  "jade-split": {
    intro: "Le grand écart inversé du Jade : la jambe arrière est tirée vers le sol pour ouvrir au maximum.",
    tip: "Continue de plaquer la jambe intérieure à l'opposé : c'est ce qui garde la prise en haut de la cuisse.",
    steps: [
      { title: "Pars du Jade", text: "Barre serrée au niveau de l'aisselle." },
      { title: "Tends le bras", text: "Tends le bras vers l'arrière pour venir tenir ta cheville." },
      { title: "Tire vers le sol", text: "Tire cette jambe vers le sol pour ouvrir l'écart." },
      { title: "Garde le grip", text: "Continue à plaquer la jambe intérieure à l'opposé." },
    ],
    pre: ["scorpio"],
  },
  "gemini": {
    intro: "L'outside leg hang : tête en bas, suspendue par le creux d'un genou. Une base pour beaucoup de figures, de drops et de transitions.",
    tip: "Ne lâche les mains que quand le crochet de la jambe et le contact sur le côté sont solides. Travaille-la avec une professeure et un tapis.",
    steps: [
      { title: "Inverse-toi", text: "Monte les hanches en inversion, ou entre dans la figure depuis une montée ou une variante avec appui." },
      { title: "Accroche la jambe extérieure", text: "Crochète solidement l'arrière du genou autour de la barre et plie bien la jambe." },
      { title: "Place ton corps", text: "Garde la barre plaquée contre ton côté, au niveau de la hanche, et ouvre la poitrine." },
      { title: "Allonge la jambe libre", text: "Tends-la ou descends-la, loin de la barre, pour équilibrer la forme." },
      { title: "Libère les mains", text: "Commence avec les deux mains sur la barre. Lâche-en une, puis les deux, seulement quand tu te sens stable." },
    ],
    pre: ["aerial-invert"],
  },
  "butterfly": {
    intro: "Tête en bas, les mains en split grip et une jambe accrochée : tu pousses d'un bras et tires de l'autre. Une étape vers l'ayesha.",
    tip: "Garde le coude du bas légèrement fléchi pour pouvoir pousser, et travaille-la avec une professeure et un tapis.",
    steps: [
      { title: "Inverse-toi et accroche", text: "Pars d'une inversion solide, d'un crucifix ou d'un leg hang, les hanches bien alignées l'une au-dessus de l'autre." },
      { title: "Place ton split grip", text: "Main du haut plus haute pour tirer, main du bas plus basse, doigts vers le sol, pour pousser." },
      { title: "Engage et tourne", text: "Pousse avec le bras du bas et tire avec celui du haut, en gainant le ventre, les fessiers et les épaules." },
      { title: "Libère la jambe arrière", text: "Une fois les hanches alignées et l'équilibre trouvé, éloigne la jambe arrière de la barre, tendue ou pliée. L'autre reste bien accrochée." },
    ],
    pre: ["aerial-invert"],
  },
  "ayesha": {
    intro: "Tête en bas, seules tes mains tiennent la barre et ton corps s'éloigne en V. Une figure de force et d'équilibre.",
    tip: "Travaille-la avec une professeure et un tapis : la prise de mains doit être maîtrisée avant de lâcher les jambes.",
    steps: [
      { title: "Inverse-toi", text: "Basic invert, jambes croisées autour de la barre." },
      { title: "Place tes mains", text: "Main du haut en twisted grip, main du bas en cup grip, bras tendu." },
      { title: "Pousse et tire", text: "Le bras du bas pousse, celui du haut tire. Épaules basses." },
      { title: "Ouvre en V", text: "Décroise les jambes et ouvre-les en V, hanches loin de la barre." },
    ],
    pre: ["butterfly"],
  },
  "iron-x": {
    intro: "Le drapeau : le corps à l'horizontale, perpendiculaire à la barre, tenu uniquement par les bras.",
    tip: "Le bras du bas pousse, le bras du haut tire : l'opposition doit être maximale.",
    steps: [
      { title: "Prise en split grip", text: "Bras tendus, mains écartées." },
      { title: "Lance les jambes", text: "Un petit saut, jambes groupées." },
      { title: "Tends le corps", text: "Ouvre les jambes en V, corps à l'horizontale." },
      { title: "Tiens", text: "Quelques secondes, puis redescends contrôlé." },
    ],
    pre: ["ayesha"],
  },
  "allegra": {
    intro: "Une figure inversée depuis l'inside leg : la main tient la jambe, le bras extérieur passe derrière la barre pour attraper le pied.",
    tip: "Échauffe bien le dos et les épaules : la figure demande d'ouvrir la poitrine.",
    steps: [
      { title: "Pars de l'inside leg", text: "Place ta main intérieure en normal grip derrière le genou intérieur : la jambe est entre la barre et le bras." },
      { title: "Relâche le buste", text: "Laisse descendre le buste vers le bas." },
      { title: "Attrape le pied", text: "Passe le bras extérieur derrière la barre pour attraper le pied, la cheville ou le tibia de la jambe extérieure." },
      { title: "Tends la jambe intérieure", text: "Variation : main intérieure en cup ou normal grip, et main extérieure qui tient la cheville de la jambe opposée." },
    ],
    pre: ["scorpio"],
  },
  "yogini": {
    intro: "Une figure tenue inspirée du yoga : jambes croisées, une main tient la barre et l'autre le pied, buste ouvert.",
    tip: "Respire dans la posture : elle se travaille dans la lenteur.",
    steps: [
      { title: "Monte en pole sit", text: "Cuisses serrées." },
      { title: "Crochète une jambe", text: "Genou du dessus plié autour de la barre." },
      { title: "Attrape le pied", text: "La main libre vient chercher le pied de l'autre jambe." },
      { title: "Ouvre la poitrine", text: "Allonge-toi doucement, regard vers le plafond." },
    ],
    pre: ["martini-sit"],
  },
  "janeiro": {
    intro: "Une figure renversée en grand écart, le corps à l'horizontale, tenue par une jambe et les mains.",
    tip: "La jambe crochetée travaille autant que les bras : serre fort.",
    steps: [
      { title: "Inverse-toi", text: "Basic invert, mains en split grip." },
      { title: "Crochète une jambe", text: "L'arrière du genou tient la barre." },
      { title: "Allonge le corps", text: "Buste vers l'horizontale." },
      { title: "Ouvre en grand écart", text: "Jambe libre tendue, puis reviens." },
    ],
    pre: ["jade-split"],
  },
  "broken-doll": {
    intro: "Une figure inversée tenue par la cheville, la taille et le coude : le buste s'ouvre vers le sol et les mains partent attraper la jambe arrière.",
    tip: "Ne lâche une main que quand la cheville et la taille sont bien verrouillées. Travaille-la avec une professeure et un tapis.",
    steps: [
      { title: "Pars de l'inside leg", text: "Inverse-toi et crochète la jambe intérieure, souvent depuis un gemini. Garde le buste haut, à l'horizontale, sans t'affaisser." },
      { title: "Crochète le coude du bas", text: "La main intérieure tient la barre en haut. Enroule le bras extérieur autour de la barre et cale le pli du coude, ou presse fort l'avant-bras." },
      { title: "Ouvre la poitrine", text: "Tourne la poitrine vers le sol en pressant le coude et la taille contre la barre." },
      { title: "Passe sur la cheville extérieure", text: "Décroche la jambe intérieure et tends-la droit derrière toi. Crochète le cou-de-pied ou la cheville de la jambe extérieure sur l'avant de la barre." },
      { title: "Attrape le pied arrière", text: "Quand la cheville et la taille sont verrouillées, lâche la main du bas et va chercher le pied ou la cheville de la jambe libre." },
      { title: "Lâche la main du haut", text: "Seulement si tu te sens parfaitement stable : attrape la jambe arrière à deux mains. C'est le broken doll complet." },
    ],
    pre: ["scorpio", "gemini"],
  },
  "flatline-scorpio": {
    intro: "Un scorpio à l'horizontale : le corps à plat, perpendiculaire à la barre, tenu par une jambe.",
    tip: "Garde le corps parfaitement gainé : la moindre cassure fait glisser la jambe.",
    steps: [
      { title: "Scorpio", text: "Commence dans la figure, jambe intérieure crochetée." },
      { title: "Allonge le buste", text: "Monte le buste vers l'horizontale." },
      { title: "Tends la jambe libre", text: "Dans le prolongement du corps." },
      { title: "Tiens", text: "Gainée, puis reviens au scorpio." },
    ],
    pre: ["scorpio"],
  },
  "extended-butterfly": {
    intro: "Le Butterfly en version ouverte : la jambe du haut s'allonge, la jambe du bas part vers le sol.",
    tip: "Pour garder le talon en contact jambe tendue, ouvre la hanche vers l'extérieur.",
    steps: [
      { title: "Place le Butterfly", text: "Open V, puis Outside leg, bras intérieur tendu derrière la barre, buste pivoté face à la barre." },
      { title: "Trouve les contacts", text: "La jambe extérieure crochetée s'ouvre : contact genou, mollet, talon." },
      { title: "Tends la jambe du haut", text: "Garde le contact à l'arrière du talon." },
      { title: "Ouvre", text: "Envoie la jambe du bas vers le sol. Selon ta souplesse de hanche, le buste reste face à la barre ou s'ouvre." },
    ],
    pre: ["scorpio"],
  },
  "apprentice": {
    intro: "Une figure tenue qui part du Viva : la jambe du bas se plie et pousse vers la barre, la jambe du haut s'allonge.",
    tip: "Garde la pression du pied du bas contre la barre du début à la fin : c'est elle qui te tient.",
    steps: [
      { title: "Pars du Viva", text: "Installe-toi en Viva, jambe intérieure crochetée et mains à la barre." },
      { title: "Plie la jambe du bas", text: "Plie-la en poussant vers la barre pour verrouiller la prise." },
      { title: "Tends la jambe du haut", text: "Allonge-la, pied pointé, sans relâcher la jambe du bas." },
      { title: "Variation", text: "Place la voûte plantaire contre la barre et pousse : tu peux alors ouvrir le bras intérieur vers l'arrière." },
    ],
    pre: ["chair-spin"],
  },
  "boomerang": {
    intro: "Une rotation où les deux jambes montent tendues devant toi : la base des spins jambes allongées.",
    tip: "Verrouille bien le poignet du bas, index pointé vers le sol : c'est lui qui t'éloigne de la barre.",
    steps: [
      { title: "Place tes mains", text: "Main du haut en normal grip, main du bas à hauteur du bassin, index pointé vers le sol." },
      { title: "Tire et pousse", text: "Tire avec la main du haut et pousse avec celle du bas pour éloigner ton corps de la barre." },
      { title: "Monte les jambes", text: "Prends un petit élan et monte les deux jambes tendues devant toi." },
      { title: "Laisse tourner", text: "Garde la position gainée pendant la rotation, puis redescends en douceur." },
    ],
    pre: ["chair-spin"],
  },
  "cross-knee-release": {
    intro: "Une assise renversée en arrière, jambes croisées : le genou plié bloque la barre et libère tes mains.",
    tip: "Les premières fois, fais-toi parer : bascule petit à petit jusqu'à te sentir en confiance seule.",
    steps: [
      { title: "Assieds-toi", text: "Monte à la barre et installe-toi en Seat, jambes croisées." },
      { title: "Tiens la barre", text: "Mains à hauteur du visage." },
      { title: "Bloque la jambe pliée", text: "Garde la jambe du dessous gainée, tends-la et envoie-la vers le haut : elle bloque la jambe pliée contre la barre." },
      { title: "Bascule en arrière", text: "Descends le buste en arrière progressivement, puis lâche les mains quand la prise est sûre." },
    ],
    pre: ["crucifix"],
  },
  "cross-ankle-release": {
    intro: "Le full layback : assise, chevilles croisées, tu bascules complètement en arrière, tenue par les jambes.",
    tip: "Croise bien les chevilles et serre l'intérieur des cuisses avant de lâcher quoi que ce soit.",
    steps: [
      { title: "Assieds-toi", text: "Monte à la barre et installe-toi en Seat." },
      { title: "Tiens la barre", text: "Mains à hauteur du visage." },
      { title: "Croise les chevilles", text: "Tends les jambes, croise-les au niveau des chevilles et envoie-les vers le haut." },
      { title: "Bascule en arrière", text: "Descends le buste petit à petit, avec une pareuse au début, puis seule." },
    ],
    pre: ["cross-knee-release"],
  },
  "baby-angel": {
    intro: "L'angel spin : une rotation dos à la barre, le bassin passe derrière et une jambe s'enroule devant.",
    tip: "Pense à passer le bassin derrière la barre avant d'enrouler la jambe, sinon tu glisses.",
    steps: [
      { title: "Dos à la barre", text: "Une main tire en haut, l'autre pousse en bas à hauteur du bassin." },
      { title: "Prends ton élan", text: "Lance la rotation avec la jambe." },
      { title: "Passe le bassin", text: "Fais passer ton corps du côté du bras du haut, bassin derrière la barre." },
      { title: "Enroule la jambe", text: "Enroule une jambe devant la barre et laisse tourner." },
    ],
    pre: ["chair-spin"],
  },
  "hood-ornament": {
    intro: "Une figure tenue sous l'aisselle, jambes tendues, comme la statuette à l'avant d'une voiture.",
    tip: "Pousse fort avec le coup de pied contre la barre : c'est l'opposition qui te tient, pas les bras.",
    steps: [
      { title: "Monte en side climb", text: "Fais une montée de côté et grandis-toi le long de la barre." },
      { title: "Barre sous l'aisselle", text: "Place la barre au niveau de l'aisselle du bras intérieur." },
      { title: "Pousse avec le pied", text: "Le coup de pied de la jambe extérieure pousse contre la barre." },
      { title: "Tends l'autre jambe", text: "Allonge la jambe intérieure en appuyant vers l'arrière contre la barre." },
    ],
    pre: ["figurehead"],
  },
  "remi-sit": {
    intro: "Le Lotus : une assise jambes croisées et verrouillées autour de la barre, buste libre.",
    tip: "Ne bascule le buste que lorsque les deux jambes sont bien verrouillées.",
    steps: [
      { title: "Crochète une jambe", text: "Monte à la barre, jambe pliée derrière la barre, accrochée dans le pli du genou." },
      { title: "Croise la seconde", text: "La seconde jambe pliée vient par-dessus la première, au niveau de la cheville, pour la bloquer." },
      { title: "Verrouille", text: "Repasse le pied devant la barre pour verrouiller les deux jambes." },
      { title: "Ouvre le buste", text: "Amène le buste en arrière bras tendus, ou garde les mains à la barre." },
    ],
    pre: ["martini-sit"],
  },
  "cupid": {
    intro: "Une figure tenue par le genou intérieur et le pied extérieur, corps aligné et bras ouvert.",
    tip: "Apprends d'abord la position depuis le sol, puis essaie-la en sortant d'un Viva.",
    steps: [
      { title: "Crochète le genou", text: "Place ta jambe intérieure à la barre au niveau du genou et serre." },
      { title: "Pose le pied extérieur", text: "Mains hautes, tracte-toi pour poser la voûte plantaire du pied extérieur sur la barre." },
      { title: "Tends la jambe", text: "Pousse dans ce pied pour tendre la jambe et avance le bassin dans l'alignement de la cuisse." },
      { title: "Ouvre le bras", text: "Tends le bras extérieur et garde la main intérieure à la barre. Variation : tiens ta cheville au lieu de la barre." },
    ],
    pre: ["apprentice"],
  },
  "dragonfly": {
    intro: "Depuis le Viva, le buste descend et pivote face à la barre, les deux jambes restent serrées dessus.",
    tip: "Garde les jambes serrées pendant toute la descente : ce sont elles qui te tiennent.",
    steps: [
      { title: "Pars du Viva", text: "Jambe intérieure tendue et gainée, jambe extérieure pliée et serrée." },
      { title: "Laisse descendre", text: "Fais glisser la main du bas pour que le buste descende." },
      { title: "Pivote face à la barre", text: "Tourne le buste face à la barre, sans relâcher les jambes." },
      { title: "Place les mains", text: "Mains vers le bas bras tendus pour garder le buste haut, ou sans les mains en gainant le dos." },
    ],
    pre: ["cupid"],
  },
  "genie": {
    intro: "Une figure tenue jambe pliée devant la barre, accrochée dans le genou, qui libère les deux mains.",
    tip: "Serre vraiment les deux jambes avant d'enlever les mains, une main après l'autre.",
    steps: [
      { title: "Pars du Viva", text: "Place la main du bas au niveau de l'entrejambe." },
      { title: "Passe la jambe", text: "Repousse dans ce bras pour passer la jambe du bas devant la barre, pliée." },
      { title: "Accroche le genou", text: "L'accroche se fait dans le pli du genou, orienté vers le bas." },
      { title: "Lâche les mains", text: "Serre dans les deux jambes, puis enlève les mains." },
    ],
    pre: ["cupid"],
  },
  "iguana": {
    intro: "Une inversion cambrée : depuis le Pencil, les genoux s'ouvrent et les pieds se rejoignent.",
    tip: "Ouvre la tête vers l'arrière en même temps que tu cambres : le mouvement vient de tout le dos.",
    steps: [
      { title: "Pars du Pencil", text: "Inversée le long de la barre, jambes serrées." },
      { title: "Plie les jambes", text: "Plie-les vers l'arrière." },
      { title: "Ouvre les genoux", text: "Ouvre-les vers l'extérieur et fais se toucher tes pieds." },
      { title: "Cambre", text: "Ouvre la tête vers l'arrière et cambre." },
    ],
    pre: ["bow-and-arrow"],
  },
  "meathook": {
    intro: "Une inversion compacte : en leg hang, tête vers le sol, une jambe crochète la barre et l'autre s'ouvre, bassin bien haut.",
    tip: "Garde obliques et abdos engagés pour que les hanches restent hautes, sans s'affaisser.",
    steps: [
      { title: "Place la prise et le leg hang", text: "Installe un Outside leg hang avec une prise solide. Le bras du bas reste actif sur la barre pour porter ton poids." },
      { title: "Laisse tomber la tête", text: "Descends la tête droit vers le sol : la barre passe derrière l'épaule et le buste reste aligné." },
      { title: "Crochète et serre", text: "Fais tourner la jambe intérieure pour crocheter ou serrer la barre. Obliques et abdos engagés, hanches hautes." },
      { title: "Allonge et compresse", text: "Envoie la jambe libre vers le haut ou sur le côté, puis rapproche le genou de la poitrine pour compresser, jambe crochetée active." },
      { title: "Ajuste tes mains", text: "Garde la deuxième main sur la barre le temps de trouver ton équilibre. Ne lâche ou n'allonge la main du haut que lorsque le bras du bas et le crochet de jambe te tiennent bien." },
    ],
    pre: ["aerial-invert"],
  },
  "machine-gun": {
    intro: "Une figure tenue buste devant la barre, tenue par le bras, la cuisse et la cheville, la jambe libre envoyée en arrière.",
    tip: "Verrouille le contact buste, barre et cuisse avant de basculer vers l'avant.",
    steps: [
      { title: "Pars du sol ou du Seat", text: "Passe le buste devant la barre." },
      { title: "Place le bras intérieur", text: "Glisse-le sous la jambe intérieure." },
      { title: "Verrouille", text: "Bascule le bassin sur le côté pour verrouiller le contact buste/barre/cuisse, en tenant ta cheville avec la main opposée." },
      { title: "Envoie la jambe", text: "Le corps bascule en avant : tends la seconde jambe, gaine-la et envoie-la en arrière." },
    ],
    pre: ["superman"],
  },
};
