import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { buildAlternates, isLocale, DEFAULT_LOCALE, LOCALES } from "@/lib/i18n";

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
    ? "أعمالنا | Scarab Software Solutions"
    : "Portfolio | Scarab Software Solutions";
  const description = isAr
    ? "استكشف أعمال Scarab Tec (Scarab Tech & Scarab Technology) في بناء الحلول البرمجية (Scarab Software Solutions) وأنظمة CRM لمشاريع Sigma-Safe و Sarhan و View-Tech."
    : "Explore Scarab Software Solutions by Scarab Tec (Scarab Tech & Scarab Technology) — custom web platforms and enterprise CRM systems across Sigma-Safe, Sarhan, and View-Tech.";

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/work"),
    openGraph: {
      title: `${title} — SCARAB TEC`,
      description,
      url: `/${locale}/work`,
    },
  };
}

export default function WorkPage() {
  return <PortfolioView />;
}
