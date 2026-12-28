import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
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
  const title = isAr ? "من نحن" : "About";
  const description = isAr
    ? "تعرّف على Scarab Tec — شركة برمجيات في القاهرة تبني أنظمة مخصصة وحلول ERP و CRM ومنصات SaaS للشركات الطموحة."
    : "Scarab Tec builds custom software solutions, ERP & CRM platforms, and scalable SaaS applications that empower businesses to grow and operate smarter.";

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/about"),
    openGraph: {
      title: `${title} — SCARAB TEC`,
      description,
      url: `/${locale}/about`,
    },
  };
}

export default function AboutPage() {
  return <AboutView />;
}
