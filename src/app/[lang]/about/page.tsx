import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
import { SITE } from "@/data/site";
import {
  buildAlternates,
  isLocale,
  localePath,
  DEFAULT_LOCALE,
  LOCALES,
} from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const isAr = locale === "ar";
  const title = isAr
    ? "من نحن | Scarab Technology & Software Solutions"
    : "About Scarab Technology & Software Solutions";
  const description = isAr
    ? "تعرّف على Scarab Tec (سكاراب تك — Scarab Tech & Scarab Technology): شركة حلول برمجية (Scarab Software Solutions) في القاهرة تبني أنظمة ERP و CRM ومنصات SaaS."
    : "Learn about Scarab Tec (Scarab Tech & Scarab Technology) — delivering Scarab Software Solutions, custom enterprise ERP & CRM platforms, and scalable SaaS applications.";

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/about"),
    openGraph: {
      title: `${title} — Scarab Tec (Scarab Tech)`,
      description,
      url: `/${locale}/about`,
      locale: isAr ? "ar_EG" : "en_US",
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const isAr = locale === "ar";

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE.url}${localePath(locale, "/about")}`,
    name: isAr
      ? "عن Scarab Tec — Scarab Technology & Software Solutions"
      : "About Scarab Tec (Scarab Tech) — Scarab Technology & Software Solutions",
    inLanguage: locale,
    mainEntity: { "@id": `${SITE.url}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AboutView />
    </>
  );
}
