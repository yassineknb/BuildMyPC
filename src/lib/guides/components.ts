import type { Guide } from "./types";
export const COMPONENT_GUIDES: Guide[] = [
  {
    slug: "alimentation-psu-erreurs", title: "Alimentation PC : les erreurs qui coûtent cher", category: "Fiabilité", level: "intermediaire", minutes: 7, updatedAt: "2026-02-04", accent: "#F59E0B",
    excerpt: "Puissance annoncée, connecteurs, certification : comment lire une alimentation sans se faire piéger.",
    sections: [
      { heading: "La puissance n'est pas une garantie de qualité", body: ["Un bloc 800 W sans marque peut fournir une puissance réelle bien inférieure et une tension instable. La certification 80 PLUS indique un rendement, pas la qualité des composants internes ni la protection contre les pics.", "Pour une configuration gaming milieu de gamme, une bonne 650 W suffit largement. Une 850 W de qualité médiocre n'est pas plus sûre qu'une 650 W sérieuse."] },
      { heading: "Connecteurs : le détail qui bloque", body: ["Les cartes graphiques récentes demandent parfois deux connecteurs PCIe 8 broches, ou un connecteur 12VHPWR. Vérifiez le nombre de câbles fournis, pas seulement la puissance.", "Les cartes mères modernes utilisent un connecteur EPS 8 broches pour le CPU. Certaines alimentations n'en fournissent qu'un seul : c'est suffisant pour la majorité des builds, insuffisant pour l'overclocking extrême."], bullets: ["Comptez la puissance de crête, pas seulement la moyenne.", "Privilégiez une garantie de 5 ans ou plus.", "Méfiez-vous des câbles trop courts dans un grand boîtier."] },
    ],
  },
  {
    slug: "ddr4-vs-ddr5-2026", title: "DDR4 ou DDR5 en 2026 : faut-il vraiment changer ?", category: "Technique", level: "debutant", minutes: 6, updatedAt: "2026-01-22", accent: "#22C55E",
    excerpt: "Le bon choix dépend de votre plateforme et de votre horizon de mise à niveau, pas d'un tableau marketing.",
    sections: [
      { heading: "Ce qui change vraiment", body: ["La DDR5 apporte plus de bande passante et une meilleure efficacité sur les plateformes récentes. En jeu, l'écart est souvent modeste face au prix ; en productivité, compilation et IA locale, il peut devenir net.", "La DDR4 reste pertinente sur AM4 et sur les cartes mères Intel en DDR4. Le jour où vous changez de plateforme, la mémoire devra probablement changer aussi."] },
      { heading: "La règle pratique", body: ["Si vous construisez neuf sur AM5 ou une plateforme Intel récente, partez en DDR5 : c'est l'avenir de la plateforme. Si vous upgrader une machine AM4 existante, investir dans de la DDR4 rapide est rationnel.", "Dans les deux cas, deux barres identiques valent mieux que quatre, et 32 Go sont un confort réel pour le jeu moderne et la création."], bullets: ["Ne mélangez jamais DDR4 et DDR5.", "Vérifiez la liste QVL de votre carte mère.", "Activez EXPO/XMP et testez la stabilité."] },
    ],
  },
  {
    slug: "ia-locale-vram", title: "IA locale : combien de VRAM pour quel modèle ?", category: "IA", level: "avance", minutes: 10, updatedAt: "2026-01-15", accent: "#EF4444",
    excerpt: "Une estimation prudente de la mémoire nécessaire pour faire tourner des modèles ouverts sur votre machine.",
    sections: [
      { heading: "La VRAM est la contrainte principale", body: ["Un modèle de 7 à 8 milliards de paramètres quantifié en 4 bits tient généralement dans 6 à 8 Go de VRAM, selon le contexte et le moteur d'inférence. Les modèles 13-14 B demandent plutôt 10 à 12 Go, et les modèles 30-34 B autour de 20 à 24 Go.", "Ces ordres de grandeur sont approximatifs : la longueur du contexte, le KV cache et le backend utilisé changent la consommation. Prévoyez toujours une marge."] },
      { heading: "Quand la mémoire système prend le relais", body: ["Si le modèle dépasse la VRAM, il peut être chargé en mémoire système, avec une chute de vitesse importante. Pour un usage interactif, mieux vaut un modèle plus petit qui reste en VRAM qu'un modèle plus grand qui déborde.", "Les cartes 16 Go sont un bon compromis pour l'expérimentation. Pour l'entraînement local, la VRAM et la bande passante mémoire comptent encore plus que pour l'inférence."], bullets: ["8 Go : modèles 7B quantifiés, contexte court.", "12-16 Go : modèles 13B et contextes plus longs.", "24 Go et plus : modèles 30B, expérimentation sérieuse.", "Les chiffres varient selon le format et le moteur."] },
    ],
  },
];
