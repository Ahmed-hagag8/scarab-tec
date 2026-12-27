"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Clock,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Zap,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ContactForm } from "@/components/ContactForm";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { FinalCta } from "@/components/home/FinalCta";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/data/site";

export function ContactView() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const contactCards = [
    {
      icon: Mail,
      label: isAr ? "البريد الإلكتروني" : "Email",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      ltr: true,
    },
    {
      icon: Phone,
      label: isAr ? "الهاتف / واتساب" : "Phone / WhatsApp",
      value: "+20 100 000 0000",
      href: "tel:+201000000000",
      ltr: true,
    },
    {
      icon: Clock,
      label: isAr ? "ساعات العمل" : "Working Hours",
      value: isAr ? "الأحد – الخميس · 9ص – 6م" : "Sun – Thu · 9 AM – 6 PM EET",
      ltr: false,
    },
    {
      icon: Zap,
      label: isAr ? "سرعة الاستجابة" : "Response Time",
      value: isAr ? "خلال 1–2 يوم عمل" : "Within 1–2 business days",
      ltr: false,
    },
  ];

  const locations = isAr
    ? [
        {
          city: "القاهرة، مصر",
          role: "المقر الرئيسي والهندسة",
          detail: "نعمل عن قرب مع الشركات في مصر والشرق الأوسط.",
        },
        {
          city: "لندن، المملكة المتحدة",
          role: "مركز الشراكات",
          detail: "تنسيق مرن للمشاريع الأوروبية والدولية.",
        },
        {
          city: "عالمياً",
          role: "تنفيذ عن بُعد",
          detail: "فرق متزامنة تغطي مختلف المناطق الزمنية بكفاءة.",
        },
      ]
    : [
        {
          city: "Cairo, Egypt",
          role: "Headquarters & Engineering",
          detail: "Working closely with businesses across Egypt and the MENA region.",
        },
        {
          city: "London, UK",
          role: "Partner Hub",
          detail: "Seamless collaboration for European and international clients.",
        },
        {
          city: "Worldwide",
          role: "Remote Delivery",
          detail: "Distributed engineering aligned with your preferred time zone.",
        },
      ];

  const faqs = isAr
    ? [
        {
          q: "كيف نبدأ مشروعاً مع Scarab Tec؟",
          a: "املأ نموذج استفسار المشروع أعلاه أو راسلنا عبر البريد الإلكتروني. سنراجع التفاصيل ونحدد مكالمة استكشاف سريعة ثم نرسل لك خطة عمل وعرضاً واضحاً.",
        },
        {
          q: "هل تعملون مع الشركات الناشئة أم المؤسسات فقط؟",
          a: "نعمل مع الشركات الناشئة والمتوسطة والمؤسسات الكبيرة على حد سواء — سواء لبناء منتج SaaS جديد أو تطوير نظام ERP/CRM مخصص.",
        },
        {
          q: "كم تستغرق مدة تطوير المشروع؟",
          a: "تعتمد المدة على النطاق والتعقيد: مواقع الشركات والأنظمة المتوسطة تستغرق عادة من 3 إلى 6 أسابيع، بينما المنصات المؤسسية و SaaS تُنفذ على مراحل واضحة.",
        },
        {
          q: "هل أمتلك الكود المصدري بالكامل؟",
          a: "نعم، بمجرد إتمام المشروع وتسليمه، تمتلك شركتك حقوق الملكية الكاملة للكود المصدري والبيانات.",
        },
        {
          q: "هل توفرون دعماً فنياً بعد الإطلاق؟",
          a: "بالتأكيد. نقدم باقات صيانة وتطوير مستمرة ومراقبة للأداء لضمان استقرار منصتك ونموها.",
        },
      ]
    : [
        {
          q: "How do we start a project with Scarab Tec?",
          a: "Fill out the project inquiry form above or email us directly. We’ll review your scope, schedule a short discovery call, and send a clear proposal and timeline.",
        },
        {
          q: "Do you work with startups as well as enterprises?",
          a: "Yes — we partner with ambitious startups, growing SMEs, and established enterprises across custom software, SaaS platforms, ERP/CRM systems, and web/mobile builds.",
        },
        {
          q: "How long does a typical project take?",
          a: "Timelines depend on scope and complexity. Corporate web platforms typically launch in 3–6 weeks, while full-stack CRM, ERP, or SaaS platforms are delivered in structured milestones.",
        },
        {
          q: "Do we retain full ownership of the source code?",
          a: "Absolutely. Upon completion and handover, your organization retains full ownership of the codebase, infrastructure configs, and data.",
        },
        {
          q: "Do you offer ongoing support after launch?",
          a: "Yes. We provide long-term maintenance, feature evolution, performance monitoring, and dedicated engineering support.",
        },
      ];

  return (
    <div>
      {/* 1. HERO – LET'S TALK */}
      <PageHero
        eyebrow={isAr ? "لنتحدث" : "LET'S TALK"}
        topRight={
          <a
            href={`mailto:${SITE.email}`}
            className="transition-colors hover:text-[#00c2ff]"
            dir="ltr"
          >
            {SITE.email}
          </a>
        }
        title={
          isAr ? (
            <>
              لنبني مستقبل{" "}
              <span className="text-brand-gradient">أعمالك معاً.</span>
            </>
          ) : (
            <>
              Let’s build the future of your{" "}
              <span className="text-brand-gradient">business.</span>
            </>
          )
        }
        description={
          isAr
            ? "شاركنا فكرة مشروعك أو تحدي أعمالك — سيقوم فريقنا الهندسي بمراجعة طلبك والرد خلال 1 إلى 2 يوم عمل."
            : "Tell us about your project, technical challenge, or partnership goal. Our engineering team responds within 1–2 business days."
        }
      />

      {/* 2. CONTACT INFORMATION */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-24">
          <Eyebrow>
            {isAr ? "معلومات التواصل" : "CONTACT INFORMATION"}
          </Eyebrow>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              const content = (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-6 text-[12px] font-medium tracking-[0.12em] text-white/45 rtl:tracking-normal">
                    {card.label}
                  </div>
                  <div
                    className="mt-1.5 text-[16px] font-semibold text-white"
                    dir={card.ltr ? "ltr" : undefined}
                  >
                    {card.value}
                  </div>
                </>
              );

              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {card.href ? (
                    <a
                      href={card.href}
                      className="group relative block h-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0a0f18]/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00c2ff]/45"
                    >
                      <div
                        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00c2ff]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      {content}
                    </a>
                  ) : (
                    <div className="h-full rounded-[20px] border border-white/[0.08] bg-[#0a0f18]/80 p-6">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PROJECT INQUIRY FORM */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 py-24 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>
                {isAr ? "استفسار مشروع" : "PROJECT INQUIRY FORM"}
              </Eyebrow>
              <h2 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-[42px]">
                {isAr ? "أخبرنا عن مشروعك" : "Tell us about your project"}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-white/62">
                {isAr
                  ? "الميزانية والجدول الزمني اختياريان لمساعدتنا في تقديم اقتراح أدق دون تقييد."
                  : "Budget and timeline are optional — sharing them helps us prepare a sharper technical proposal."}
              </p>

              <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#00c2ff]/25 bg-[#00c2ff]/[0.06] px-4 py-2 text-[13px] text-white/80">
                <span className="blue-dot" aria-hidden="true" />
                <span>
                  {isAr
                    ? "نستقبل مشاريع وشراكات جديدة"
                    : "Accepting new projects & partnerships"}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/[0.08] bg-[#0a0f18]/70 p-6 sm:p-10 lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 4. WHY WORK WITH US */}
      <WhyChooseSection />

      {/* 5. LOCATION / GLOBAL PRESENCE */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>
                {isAr ? "الحضور العالمي" : "LOCATION & GLOBAL PRESENCE"}
              </Eyebrow>
              <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
                {isAr ? "نخدم عملاءنا حول العالم" : "Built locally, delivered globally"}
              </h2>
            </div>
            <Globe2 className="hidden h-10 w-10 text-[#00c2ff]/60 md:block" aria-hidden="true" />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {locations.map((loc, idx) => (
              <motion.div
                key={loc.city}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-[20px] border border-white/[0.08] bg-[#0a0f18]/80 p-7 transition-colors hover:border-[#00c2ff]/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff]">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-[22px] font-semibold text-white">
                  {loc.city}
                </h3>
                <div className="mt-1 text-[12px] font-medium tracking-[0.1em] text-[#00c2ff] rtl:tracking-normal">
                  {loc.role}
                </div>
                <p className="mt-3 text-[15px] leading-[1.6] text-white/62">
                  {loc.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-24 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>
              {isAr ? "الأسئلة الشائعة" : "FREQUENTLY ASKED QUESTIONS"}
            </Eyebrow>
            <h2 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-[42px]">
              {isAr ? "إجابات سريعة" : "Common questions"}
            </h2>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-start"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[18px] font-semibold text-white sm:text-[20px]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#00c2ff] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-[15px] leading-[1.7] text-white/68 sm:text-[16px]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA (+ 8. Footer from layout.tsx) */}
      <FinalCta />
    </div>
  );
}
