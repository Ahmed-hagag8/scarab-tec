import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { LOCALES, localePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPaths: {
    path: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/about", changeFrequency: "monthly", priority: 0.85 },
    { path: "/work", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const item of staticPaths) {
    const enUrl = `${SITE.url}${localePath("en", item.path)}`;
    const arUrl = `${SITE.url}${localePath("ar", item.path)}`;
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE.url}${localePath(locale, item.path)}`,
        lastModified,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: {
          languages: {
            en: enUrl,
            ar: arUrl,
            "x-default": enUrl,
          },
        },
      });
    }
  }

  for (const project of PROJECTS) {
    const path = `/work/${project.slug}`;
    const enUrl = `${SITE.url}${localePath("en", path)}`;
    const arUrl = `${SITE.url}${localePath("ar", path)}`;
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE.url}${localePath(locale, path)}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        images: [
          `${SITE.url}${project.image}`,
          ...project.gallery.map((g) => `${SITE.url}${g.src}`),
        ],
        alternates: {
          languages: {
            en: enUrl,
            ar: arUrl,
            "x-default": enUrl,
          },
        },
      });
    }
  }

  return entries;
}
