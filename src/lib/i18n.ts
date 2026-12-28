import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Builds a locale-prefixed path.
 * e.g. localePath("ar", "/work") => "/ar/work"
 *      localePath("en", "/")     => "/en"
 */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `/${locale}`;
  return `/${locale}${clean}`;
}

/**
 * Switches the leading locale segment of a pathname while preserving subpaths.
 * e.g. switchLocalePath("/en/work/sarhan", "ar") => "/ar/work/sarhan"
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  if (parts.length > 1 && isLocale(parts[1])) {
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }
  return localePath(target, pathname || "/");
}

/**
 * Builds canonical + hreflang alternates for Next.js Metadata.
 */
export function buildAlternates(
  locale: Locale,
  path = "/"
): Metadata["alternates"] {
  const enUrl = `${SITE.url}${localePath("en", path)}`;
  const arUrl = `${SITE.url}${localePath("ar", path)}`;
  return {
    canonical: localePath(locale, path),
    languages: {
      en: enUrl,
      ar: arUrl,
      "x-default": enUrl,
    },
  };
}
