import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.shortName} — Custom Software, SaaS, ERP & CRM`,
    short_name: SITE.shortName,
    description: SITE.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#06090f",
    theme_color: "#06090f",
    icons: [
      {
        src: "/images/scarab-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
