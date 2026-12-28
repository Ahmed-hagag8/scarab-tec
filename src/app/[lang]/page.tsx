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

  return {
    title: isAr
      ? "Scarab Tec | نبني حلولاً رقمية ذكية. تدفع أعمالك للأمام."
      : "Scarab Tec | Engineering Digital Solutions. Empowering Businesses.",
    description: isAr
      ? "شركة برمجيات مصرية متخصصة في تطوير الأنظمة المخصصة، ومنصات SaaS، وحلول ERP و CRM، وأتمتة الأعمال بالذكاء الاصطناعي."
      : "A technology company delivering intelligent software solutions, scalable SaaS platforms, and integrated enterprise systems that help businesses innovate, automate, and grow.",
    alternates: buildAlternates(locale, "/"),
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
