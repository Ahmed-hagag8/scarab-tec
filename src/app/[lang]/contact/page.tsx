import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";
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
    ? "تواصل مع Scarab Technology"
    : "Contact Scarab Technology";
  const description = isAr
    ? "تواصل مع Scarab Tec (سكاراب تك — Scarab Tech & Scarab Software Solutions) في القاهرة أو أونلاين لمشاريع البرمجيات المخصصة ومنصات SaaS وأنظمة ERP و CRM."
    : "Contact Scarab Tec (Scarab Tech, Scarab Technology & Scarab Software Solutions) in Cairo or online worldwide for custom software, SaaS platforms, and ERP & CRM systems.";

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/contact"),
    openGraph: {
      title: `${title} — SCARAB TEC`,
      description,
      url: localePath(locale, "/contact"),
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const isAr = locale === "ar";

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: isAr
      ? [
          {
            "@type": "Question",
            name: "كيف نبدأ مشروعنا مع Scarab Tec؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "ابعت لنا تفاصيل مشروعك عبر النموذج أو واتساب والإيميل. نراجع الفكرة ونحدد مكالمة سريعة ثم نرسل لك عرضاً فنياً ومالياً واضحاً.",
            },
          },
          {
            "@type": "Question",
            name: "هل تعملون مع الشركات الناشئة أم الشركات الكبيرة فقط؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "نعمل مع الطرفين — سواء كنت شركة ناشئة تبني أول نسخة MVP أو شركة قائمة تحتاج نظام ERP/CRM أو منصة ويب مخصصة.",
            },
          },
          {
            "@type": "Question",
            name: "كم يستغرق تنفيذ المشروع عادةً؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "مواقع ومنصات الشركات تستغرق غالباً من 3 إلى 6 أسابيع، أما أنظمة الإدارة المتكاملة ومنصات SaaS فتُنفّذ على مراحل تسليم واضحة.",
            },
          },
          {
            "@type": "Question",
            name: "هل نمتلك الكود المصدري بالكامل بعد التسليم؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "نعم، فور اكتمال المشروع وتسليمه تكون ملكية الكود المصدري وقواعد البيانات بالكامل لشركتك.",
            },
          },
          {
            "@type": "Question",
            name: "هل يوجد دعم فني وصيانة بعد الإطلاق؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "نعم، نوفر متابعة فنية وصيانة مستمرة وتطوير لمميزات جديدة بعد التشغيل.",
            },
          },
        ]
      : [
          {
            "@type": "Question",
            name: "How do we start a project with Scarab Tec?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Fill out the project inquiry form or email us directly at scarabtech004@gmail.com. We review your scope, schedule a short discovery call, and send a clear proposal and timeline.",
            },
          },
          {
            "@type": "Question",
            name: "Do you work with startups as well as enterprises?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we partner with ambitious startups, growing SMEs, and established enterprises across custom software, SaaS platforms, ERP/CRM systems, and web/mobile builds.",
            },
          },
          {
            "@type": "Question",
            name: "How long does a typical project take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Corporate web platforms typically launch in 3–6 weeks, while full-stack CRM, ERP, or SaaS platforms are delivered in structured milestones.",
            },
          },
          {
            "@type": "Question",
            name: "Do we retain full ownership of the source code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Absolutely. Upon completion and handover, your organization retains full ownership of the codebase, infrastructure configs, and data.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer ongoing support after launch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We provide long-term maintenance, feature evolution, performance monitoring, and dedicated engineering support.",
            },
          },
        ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${SITE.url}${localePath(locale, "/contact")}`,
            name: isAr ? "تواصل مع Scarab Tec" : "Contact Scarab Tec",
            inLanguage: locale,
            mainEntity: { "@id": `${SITE.url}/#organization` },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ContactView />
    </>
  );
}
