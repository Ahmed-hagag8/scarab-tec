import type { Metadata } from "next";
import { CodeFieldCanvas } from "@/components/CodeFieldCanvas";
import { HeroSection } from "@/components/home/HeroSection";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { SelectedWork } from "@/components/home/SelectedWork";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FinalCta } from "@/components/home/FinalCta";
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
    ? "Scarab Tec (سكاراب تك | Scarab Tech) — حلول برمجية وتكنولوجيا الأعمال"
    : "Scarab Tec (Scarab Tech) | Scarab Technology & Software Solutions";

  const description = isAr
    ? "شركة Scarab Tec (سكاراب تك — Scarab Tech) تقدم حلول Scarab Software Solutions: برمجيات مخصصة، منصات SaaS، وأنظمة ERP و CRM في مصر."
    : "Scarab Tec (Scarab Tech) & Scarab Technology deliver Scarab Software Solutions: custom software, SaaS platforms, ERP & CRM, and AI automation.";

  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/"),
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      locale: isAr ? "ar_EG" : "en_US",
      alternateLocale: [isAr ? "en_US" : "ar_EG"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function HomePage() {
  return (
    <div className="relative">
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 32%, rgba(0, 194, 255, 0.14) 0%, rgba(6, 9, 15, 0) 70%)",
          }}
        />
        <CodeFieldCanvas density={72} />
      </div>

      <div className="relative z-10">
        <HeroSection />
        <ManifestoSection />
        <SolutionsSection />
        <ApproachSection />
        <SelectedWork />
        <WhyChooseSection />
        <FinalCta />
      </div>
    </div>
  );
}
