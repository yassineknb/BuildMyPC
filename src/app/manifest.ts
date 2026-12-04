import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BuildMyPC.ma — Configurateur PC Maroc",
    short_name: "BuildMyPC",
    description: "Composez un PC cohérent, estimez le neuf et l'occasion en MAD et vérifiez la compatibilité.",
    start_url: "/",
    display: "standalone",
    background_color: "#090D14",
    theme_color: "#090D14",
    dir: "ltr",
    lang: "fr",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
