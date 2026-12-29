"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Zap,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/data/site";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function ContactView() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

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
      value: SITE.phone,
      href: SITE.whatsappHref,
      external: true,
      ltr: true,
    },
    {
      icon: Clock,
      label: isAr ? "مواعيد العمل" : "Working Hours",
      value: isAr ? "طوال الأسبوع · 9 ص – 6 م" : "All Week · 9 AM – 6 PM EET",
      ltr: false,
    },
    {
      icon: Zap,
      label: isAr ? "مدة الرد" : "Response Time",
      value: isAr ? "خلال يوم عمل واحد" : "Within 1 working day",
      ltr: false,
    },
  ];

  const locations = isAr
    ? [
        {
          city: "القاهرة، مصر",
          role: "المقر الرئيسي",
          detail: "مقرنا في القاهرة، ونتعاون مباشرة مع الشركات في مصر والمنطقة العربية.",
        },
        {
          city: "أونلاين 100%",
          role: "شركة ناشئة تعمل عن بُعد",
          detail: "فريق هندسي مرن يعمل رقمياً بالكامل لسرعة الإنجاز والتواصل المباشر.",
        },
        {
          city: "في أي مكان",
          role: "تنفيذ وتسليم عن بُعد",
          detail: "نعمل بخطة مراحل واضحة واجتماعات دورية تناسب توقيتك أينما كنت.",
        },
      ]
    : [
        {
          city: "Cairo, Egypt",
          role: "Headquarters",
          detail: "Headquartered in Cairo, working closely with businesses across Egypt and MENA.",
        },
        {
          city: "100% Online",
          role: "Remote-First Startup",
          detail: "A lean, fast-moving engineering team operating digitally with zero office overhead.",
        },
        {
          city: "Worldwide",
          role: "Flexible Global Delivery",
          detail: "Structured milestones and async updates aligned with your preferred time zone.",
        },
      ];

  const faqs = isAr
    ? [
        {
          q: "كيف نبدأ مشروعنا مع Scarab Tec؟",
          a: "ابعت لنا تفاصيل مشروعك من خلال النموذج بالأسفل أو عبر واتساب والإيميل. نراجع الفكرة، نرتب مكالمة سريعة لفهم كل التفاصيل، ثم نرسل لك عرضاً فنياً ومالياً واضحاً بجدول التنفيذ.",
        },
        {
          q: "هل تعملون مع الشركات الناشئة أم الشركات الكبيرة فقط؟",
          a: "نعمل مع الطرفين — سواء كنت شركة ناشئة تبني أول نسخة من منتجها (MVP)، أو شركة قائمة تحتاج نظام ERP/CRM أو منصة ويب مخصصة لتنظيم شغلها.",
        },
        {
          q: "كم يستغرق تنفيذ المشروع عادةً؟",
          a: "يعتمد الوقت على حجم المشروع؛ مواقع ومنصات الشركات تستغرق غالباً من 3 إلى 6 أسابيع، أما أنظمة الإدارة المتكاملة ومنصات SaaS فنقسمها لمراحل تسليم واضحة ومتتابعة.",
        },
        {
          q: "هل نمتلك الكود المصدري بالكامل بعد التسليم؟",
          a: "طبعاً. فور اكتمال المشروع وتسليمه، تكون ملكية الكود المصدري وقواعد البيانات وإعدادات التشغيل بالكامل لشركتك.",
        },
        {
          q: "هل يوجد دعم فني وصيانة بعد الإطلاق؟",
          a: "أكيد. نوفر متابعة فنية وصيانة مستمرة وتطوير لمميزات جديدة بعد التشغيل لضمان استقرار النظام مع نمو شغلك.",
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
        eyebrow={isAr ? "تواصل معنا" : "LET'S TALK"}
        title={
          isAr ? (
            <>
              جاهز نبدأ{" "}
              <span className="text-brand-gradient">مشروعك القادم؟</span>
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
            ? "اشرح لنا عن مشروعك أو النظام الذي تحتاجه شركتك — يراجع فريقنا طلبك ويرد عليك خلال يوم عمل واحد بخطوات واضحة."
            : "Tell us about your project, technical challenge, or partnership goal. Our engineering team responds within 1 working day."
        }
      />

      {/* 2. CONTACT INFORMATION */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-6 sm:py-20 md:px-10 md:py-24">
          <Eyebrow>
            {isAr ? "قنوات التواصل" : "CONTACT INFORMATION"}
          </Eyebrow>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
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
                  <div className="mt-1.5 break-all text-[15px] font-semibold text-white sm:text-[16px]">
                    {card.ltr ? (
                      <span dir="ltr" className="inline-block">
                        {card.value}
                      </span>
                    ) : (
                      card.value
                    )}
                  </div>
                </>
              );

              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.85,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.external ? "_blank" : undefined}
                      rel={card.external ? "noopener noreferrer" : undefined}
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

          {/* Modern Social & Quick Copy Strip */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <a
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0a0f18]/88 px-6 py-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-[#00c2ff]/50 hover:bg-[#0b1322]/95 md:bg-[#0a0f18]/75 md:backdrop-blur-md"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(0,194,255,0.1),transparent_50%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff] transition-transform duration-300 group-hover:scale-105">
                  <InstagramIcon />
                </div>
                <div className="text-start">
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase rtl:tracking-normal">
                    Instagram
                  </div>
                  <div className="mt-0.5 text-[15px] font-semibold text-white">
                    <span dir="ltr" className="inline-block">
                      @scarab_tec1
                    </span>
                  </div>
                </div>
              </div>
              <ArrowUpRight className="relative z-10 h-4 w-4 text-white/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3ce7ff]" />
            </a>

            <a
              href={SITE.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0a0f18]/88 px-6 py-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-[#00c2ff]/50 hover:bg-[#0b1322]/95 md:bg-[#0a0f18]/75 md:backdrop-blur-md"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(0,194,255,0.1),transparent_50%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff] transition-transform duration-300 group-hover:scale-105">
                  <FacebookIcon />
                </div>
                <div className="text-start">
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase rtl:tracking-normal">
                    Facebook
                  </div>
                  <div className="mt-0.5 text-[15px] font-semibold text-white">
                    <span dir="ltr" className="inline-block">
                      Scarab Tec
                    </span>
                  </div>
                </div>
              </div>
              <ArrowUpRight className="relative z-10 h-4 w-4 text-white/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3ce7ff]" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative flex cursor-pointer items-center justify-between overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0a0f18]/88 px-6 py-5 text-start transition-all duration-400 hover:-translate-y-0.5 hover:border-[#00c2ff]/50 hover:bg-[#0b1322]/95 md:bg-[#0a0f18]/75 md:backdrop-blur-md"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(0,194,255,0.1),transparent_50%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative z-10 flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff]">
                  {copied ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Copy className="h-5 w-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase rtl:tracking-normal">
                    {isAr ? "نسخ سريع" : "Quick Copy"}
                  </div>
                  <div className="mt-0.5 truncate text-[14px] font-semibold text-white sm:text-[15px]">
                    {copied ? (
                      isAr ? (
                        "تم نسخ البريد!"
                      ) : (
                        "Email copied!"
                      )
                    ) : (
                      <span dir="ltr" className="inline-block">
                        {SITE.email}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <span className="relative z-10 rounded-full border border-[#00c2ff]/30 bg-[#00c2ff]/[0.08] px-3 py-1 text-[11px] font-semibold text-[#3ce7ff]">
                {copied ? (isAr ? "تم" : "Done") : isAr ? "نسخ" : "Copy"}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. PROJECT INQUIRY FORM */}
      <section
        id="inquiry-form"
        className="scroll-mt-20 border-b border-white/[0.08]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-14 sm:gap-12 sm:px-6 sm:py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>
                {isAr ? "ابدأ مشروعك" : "PROJECT INQUIRY FORM"}
              </Eyebrow>
              <h2 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-[42px]">
                {isAr ? "اشرح لنا عن مشروعك" : "Tell us about your project"}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-white/62">
                {isAr
                  ? "تحديد موعد البدء المتوقع اختياري، لكنه يساعدنا نجهز لك تصور وعرض أنسب لاحتياجك."
                  : "Sharing your expected timeline is optional, but it helps us prepare a sharper proposal."}
              </p>

              <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#00c2ff]/25 bg-[#00c2ff]/[0.06] px-4 py-2 text-[13px] text-white/80">
                <span className="blue-dot" aria-hidden="true" />
                <span>
                  {isAr
                    ? "متاحون لاستقبال مشاريع جديدة"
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

      {/* 4. HEADQUARTERS & ONLINE PRESENCE */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-6 sm:py-20 md:px-10 md:py-28">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>
                {isAr ? "المقر والعمل عن بُعد" : "HEADQUARTERS & ONLINE PRESENCE"}
              </Eyebrow>
              <h2 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-white rtl:tracking-normal sm:mt-5 sm:text-[48px]">
                {isAr ? "مقرنا القاهرة، ونخدم عملاءنا حول العالم" : "Based in Cairo, delivering online worldwide"}
              </h2>
            </div>
            <Globe2 className="hidden h-10 w-10 text-[#00c2ff]/60 md:block" aria-hidden="true" />
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
            {locations.map((loc, idx) => (
              <motion.div
                key={loc.city}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.9,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-[20px] border border-white/[0.08] bg-[#0a0f18]/80 p-5 transition-colors hover:border-[#00c2ff]/40 sm:p-7"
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

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 py-14 sm:gap-10 sm:px-6 sm:py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Eyebrow>
              {isAr ? "الأسئلة الشائعة" : "FREQUENTLY ASKED QUESTIONS"}
            </Eyebrow>
            <h2 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-[42px]">
              {isAr ? "أهم الأسئلة المتكررة" : "Common questions"}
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
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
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
    </div>
  );
}
