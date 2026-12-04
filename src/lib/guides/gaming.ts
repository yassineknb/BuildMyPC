import type { Guide } from "./types";
export const GAMING_GUIDES: Guide[] = [
  {
    slug: "build-gaming-budget-maroc", title: "Construire un PC gaming à budget maîtrisé au Maroc", category: "Gaming", level: "debutant", minutes: 9, updatedAt: "2026-02-08", accent: "#22D3EE",
    excerpt: "Les arbitrages qui comptent vraiment quand chaque dirham est compté, sans tomber dans les fausses économies.",
    sections: [
      { heading: "Partir de l'écran, pas de la carte graphique", body: ["La résolution et le taux de rafraîchissement de votre écran définissent le budget GPU utile. Une RTX 4060 sur un écran 1080p 75 Hz est déjà confortable ; payer plus cher pour alimenter un écran que vous ne possédez pas encore n'a pas de sens.", "Si vous devez acheter l'écran, comptez-le dans le budget global. Un bon écran 1080p 144 Hz d'entrée de gamme coûte souvent moins qu'un saut de gamme GPU qui ne sera pas visible."] },
      { heading: "Le triptyque CPU, carte mère et mémoire", body: ["Sur un budget serré, la plateforme AM4 d'occasion (Ryzen 5 5600) ou l'entrée LGA1700 en DDR4 restent les options les plus rationnelles. Elles libèrent de l'argent pour le GPU, qui pèse le plus lourd en jeu.", "Évitez de mélanger une carte mère très bas de gamme et un processeur gourmand : les étages d'alimentation et la ventilation du VRM comptent."], bullets: ["Vérifiez le socket et la génération du BIOS.", "Deux barres de mémoire valent mieux que quatre petites barres.", "Activez le profil EXPO/XMP dès le premier démarrage."] },
      { heading: "Les postes où il ne faut pas économiser", body: ["L'alimentation est le composant qui peut détruire le reste. Choisissez une unité certifiée, de marque connue, avec une marge de 20 à 30 % sur la consommation estimée. Le stockage système doit être un SSD NVMe : un disque mécanique rend un PC moderne pénible.", "Le boîtier doit au minimum laisser entrer l'air. Trois ventilateurs corrects coûtent moins cher qu'un remplacement de GPU surchauffé."] },
    ],
  },
  {
    slug: "gpu-occasion-checklist", title: "Acheter une carte graphique d'occasion : la checklist", category: "Occasion", level: "intermediaire", minutes: 8, updatedAt: "2026-01-29", accent: "#A78BFA",
    excerpt: "Un protocole de test simple pour ne pas payer une carte fatiguée au prix du neuf.",
    sections: [
      { heading: "Avant la rencontre", body: ["Demandez des photos de la carte installée, une capture de GPU-Z et l'historique d'utilisation. Une carte de minage n'est pas automatiquement mauvaise, mais elle a souvent fonctionné 24 h/24 : la ventilation et les pads thermiques sont les premiers à souffrir.", "Comparez le prix demandé à notre estimation d'occasion. Une carte à 85 % du prix du neuf n'a aucun intérêt : le risque et l'absence de garantie doivent se payer."] },
      { heading: "Le test sur place", body: ["Exigez un test réel, pas une simple photo de l'écran de bureau. Lancez une scène 3D exigeante pendant 10 minutes et surveillez la température, les points chauds et l'apparition d'artefacts. Écoutez les ventilateurs : un bruit de roulement est un mauvais signe.", "Vérifiez le numéro de série, les vis de garantie et l'état des connecteurs PCIe. Une carte qui a été démontée plusieurs fois peut avoir des traces d'oxydation."], bullets: ["Test de charge réel, pas seulement un démarrage.", "Températures stables sous charge.", "Aucun artefact visuel ni écran noir.", "Connecteurs et PCB sans trace de surchauffe."] },
    ],
  },
  {
    slug: "bottleneck-comprendre", title: "Bottleneck : comprendre sans se perdre dans les chiffres", category: "Performance", level: "intermediaire", minutes: 6, updatedAt: "2026-01-10", accent: "#6366F1",
    excerpt: "Un PC équilibré n'est pas un PC où chaque composant est le plus rapide : c'est un PC où rien ne bloque inutilement.",
    sections: [
      { heading: "Le goulot d'étranglement est contextuel", body: ["Un processeur peut limiter un jeu à 1080p et ne plus limiter du tout à 4K, où le GPU devient le facteur limitant. Un benchmark général ne suffit donc pas : il faut regarder votre résolution, vos réglages et vos logiciels.", "Notre score de compatibilité et notre indication CPU-limited / GPU-limited sont des heuristiques pédagogiques, pas une mesure de votre machine réelle."] },
      { heading: "Équilibrer sans surpayer", body: ["La bonne question n'est pas quel est le meilleur composant, mais quel composant m'apporte le plus pour mon usage et mon budget. Un GPU plus rapide avec un CPU déjà suffisant est souvent le meilleur achat.", "À l'inverse, un CPU haut de gamme avec un GPU d'entrée de gamme est un déséquilibre coûteux pour le jeu. Pour la productivité, la logique est différente : le CPU et la mémoire peuvent passer devant."] },
    ],
  },
];
