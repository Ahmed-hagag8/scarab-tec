import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Scarab Tec (Scarab Tech) — Scarab Technology & Software Solutions",
    short_name: SITE.shortName,
    description:
      "Scarab Tec (Scarab Tech & Scarab Technology) — Custom Scarab Software Solutions, SaaS platforms, ERP & CRM systems.",
    start_url: "/en",
    display: "standalone",
    background_color: "#06090f",
    theme_color: "#06090f",
    icons: [
      {
        src: "/favicon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/images/scarab-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
