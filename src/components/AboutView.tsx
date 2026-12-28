"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building,
  Compass,
  Cpu,
  Factory,
  GraduationCap,
  HeartPulse,
  Layers,
  Rocket,
  ShoppingBag,
  Target,
  Truck,
} from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { PageHero } from "@/components/PageHero";
import { CodeFieldCanvas } from "@/components/CodeFieldCanvas";
import { useLanguage } from "@/components/LanguageProvider";
import { ABOUT_CONTENT } from "@/data/about";
import { SITE } from "@/data/site";

const INDUSTRY_ICONS = [
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Truck,
  Building,
  Factory,
  Briefcase,
  Rocket,
];

export function AboutView() {
  const { lang } = useLanguage();
  const c = ABOUT_CONTENT[lang];
  const [activeTech, setActiveTech] = useState<string>("all");
  const processRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start 0.78", "end 0.52"],
  });
  const lineScaleY = useTransform(processProgress, [0, 1], [0, 1]);

  const visibleTechItems =
    activeTech === "all"
      ? Array.from(
          new Map(
            c.techStack.categories.flatMap((cat) =>
              cat.items.map((name) => [name, { name, category: cat.label }])
            )
          ).values()
        )
      : c.techStack.categories
          .filter((cat) => cat.id === activeTech)
          .flatMap((cat) =>
            cat.items.map((name) => ({ name, category: cat.label }))
          );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <PageHero
        eyebrow={c.hero.eyebrow}
        topRight={c.hero.topRight}
        title={
          <>
            {c.hero.titleStart}{" "}
            <span className="text-brand-gradient">{c.hero.titleAccent}</span>
          </>
        }
        description={c.hero.description}
        actions={
          <>
            <a href="#core-solutions" className="pill-btn group">
              <span>{c.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
            </a>
            <Link
              href="/contact"
              className="text-[14px] font-medium text-white/65 transition-colors hover:text-white"
            >
              {c.hero.secondaryCta}
            </Link>
          </>
        }
      />

      {/* 2. WHO WE ARE */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>{c.whoWeAre.eyebrow}</Eyebrow>
              <h2
                className="mt-5 text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-white rtl:leading-[1.24] rtl:tracking-normal sm:mt-6 sm:text-[38px] lg:text-[44px]"
                style={{ textWrap: "balance" }}
              >
                {c.whoWeAre.heading}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-[15.5px] leading-[1.72] text-white/72 sm:space-y-6 sm:text-[17px] lg:text-[18px]">
              {c.whoWeAre.paragraphs.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-8">
              {c.whoWeAre.highlights.map((h) => (
                <div key={h.label}>
                  <div
                    className="text-[28px] font-semibold tracking-[-0.02em] text-[#00c2ff] sm:text-[36px]"
                    dir="ltr"
                  >
                    {h.value}
                  </div>
                  <div className="mt-1.5 text-[12px] font-medium tracking-[0.06em] text-white/50 sm:text-[13px]">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & VISION */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0, 194, 255, 0.14) 0%, rgba(6, 9, 15, 0) 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
          <Eyebrow>{c.missionVision.eyebrow}</Eyebrow>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#0a0f18]/85 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#00c2ff]/45 sm:rounded-[24px] sm:p-8 lg:p-10"
            >
              <div
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#00c2ff]/70 via-[#3ce7ff]/40 to-transparent"
                aria-hidden="true"
              />
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00c2ff]/30 bg-[#00c2ff]/[0.1] text-[#3ce7ff] sm:h-12 sm:w-12">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.015em] text-white rtl:tracking-normal sm:mt-7 sm:text-[28px] lg:text-[32px]">
                {c.missionVision.missionTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/70 sm:mt-4 sm:text-[16px] lg:text-[17px]">
                {c.missionVision.missionBody}
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#0a0f18]/85 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#00c2ff]/45 sm:rounded-[24px] sm:p-8 lg:p-10"
            >
              <div
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0099ff]/55 to-[#3ce7ff]/70"
                aria-hidden="true"
              />
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00c2ff]/30 bg-[#00c2ff]/[0.1] text-[#3ce7ff] sm:h-12 sm:w-12">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-[24px] font-semibold tracking-[-0.015em] text-white rtl:tracking-normal sm:mt-7 sm:text-[28px] lg:text-[32px]">
                {c.missionVision.visionTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-white/70 sm:mt-4 sm:text-[16px] lg:text-[17px]">
                {c.missionVision.visionBody}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. OUR DEVELOPMENT PROCESS (Scroll-Linked 6-Step Timeline) */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
          <div className="max-w-[720px]">
            <Eyebrow>{c.process.eyebrow}</Eyebrow>
            <h2
              className="mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-white rtl:leading-[1.24] rtl:tracking-normal sm:text-[38px] lg:text-[48px]"
              style={{ textWrap: "balance" }}
            >
              {c.process.title}
            </h2>
          </div>

          <div ref={processRef} className="relative mt-12 ps-10 sm:mt-16 sm:ps-14">
            {/* Static faint track */}
            <div
              className="pointer-events-none absolute top-2 bottom-2 start-[11px] w-px bg-white/[0.08] sm:start-[15px]"
              aria-hidden="true"
            />
            {/* Animated scroll-linked glowing cyan progress line */}
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="pointer-events-none absolute top-2 bottom-2 start-[11px] w-[2px] origin-top bg-gradient-to-b from-[#3ce7ff] via-[#00c2ff] to-[#0066cc] shadow-[0_0_12px_rgba(0,194,255,0.6)] sm:start-[15px]"
              aria-hidden="true"
            />

            <div className="space-y-10">
              {c.process.steps.map((step, idx) => (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, x: lang === "ar" ? 16 : -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative grid grid-cols-1 gap-3 border-b border-white/[0.06] pb-10 last:border-b-0 last:pb-0 md:grid-cols-12 md:items-center md:gap-8"
                >
                  {/* Glowing node on the timeline */}
                  <span
                    className="absolute -start-[34px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#00c2ff]/60 bg-[#06090f] sm:-start-[46px] sm:h-6 sm:w-6"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#3ce7ff] shadow-[0_0_10px_rgba(60,231,255,0.9)]" />
                  </span>

                  <div className="flex items-baseline gap-4 md:col-span-5">
                    <span
                      className="text-[13px] font-semibold tracking-[0.2em] text-[#00c2ff]"
                      dir="ltr"
                    >
                      {step.index}
                    </span>
                    <h3 className="text-[22px] font-semibold tracking-[-0.015em] text-white sm:text-[26px]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-[15px] leading-[1.65] text-white/65 md:col-span-7 sm:text-[16px]">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGIES WE WORK WITH (Interactive Category Filter Tabs) */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <div>
              <Eyebrow>{c.techStack.eyebrow}</Eyebrow>
              <h2 className="mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-white rtl:leading-[1.24] rtl:tracking-normal sm:text-[38px] lg:text-[48px]">
                {c.techStack.title}
              </h2>
            </div>
            <p className="max-w-[320px] text-[14px] leading-[1.6] text-white/50 md:text-end">
              {c.techStack.note}
            </p>
          </div>

          {/* Animated filter tabs */}
          <div className="mt-12 flex flex-wrap gap-2">
            {[
              { id: "all", label: c.techStack.allLabel },
              ...c.techStack.categories.map((cat) => ({
                id: cat.id,
                label: cat.label,
              })),
            ].map((tab) => {
              const active = activeTech === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTech(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "text-[#3ce7ff]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="about-tech-tab"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full border border-[#00c2ff]/45 bg-[#00c2ff]/[0.12]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated tech cards grid */}
          <motion.div
            layout
            className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6"
            dir="ltr"
          >
            <AnimatePresence mode="popLayout">
              {visibleTechItems.map((tech) => (
                <motion.div
                  key={`${activeTech}-${tech.name}`}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col items-start justify-between rounded-[16px] border border-white/[0.08] bg-[#0a0f18]/75 p-4 transition-colors hover:border-[#00c2ff]/45 hover:bg-[#0b1320] sm:p-5"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00c2ff]/[0.08] text-[#3ce7ff]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div className="mt-4 w-full sm:mt-5">
                    <div className="break-words text-[14px] font-semibold text-white sm:text-[15px]">
                      {tech.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-white/40">
                      {tech.category}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 8. INDUSTRIES WE SERVE (4x2 Sector Tile Grid) */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <div>
              <Eyebrow>{c.industries.eyebrow}</Eyebrow>
              <h2 className="mt-5 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-white rtl:leading-[1.24] rtl:tracking-normal sm:text-[38px] lg:text-[48px]">
                {c.industries.title}
              </h2>
            </div>
            <p className="max-w-[340px] text-[14.5px] leading-[1.6] text-white/58 sm:text-[15px] md:text-end">
              {c.industries.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {c.industries.items.map((sector, idx) => {
              const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
              return (
                <motion.div
                  key={sector}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 4) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex items-center gap-4 rounded-[18px] border border-white/[0.08] bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#00c2ff]/40 hover:bg-[#00c2ff]/[0.04]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0a0f18] text-[#00c2ff] transition-colors group-hover:border-[#00c2ff]/40">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[16px] font-medium text-white/90">
                    {sector}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. OUR COMMITMENT (Centered Editorial Statement) */}
      <section className="relative overflow-hidden border-b border-white/[0.08] px-4 py-20 text-center sm:px-6 sm:py-28 md:px-10 md:py-36">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0, 194, 255, 0.14) 0%, rgba(6, 9, 15, 0) 70%)",
          }}
          aria-hidden="true"
        />
        <Layers
          className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 text-white/[0.02] sm:h-[280px] sm:w-[280px]"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto max-w-[880px]"
        >
          <Eyebrow centered>{c.commitment.eyebrow}</Eyebrow>
          <h2
            className="mt-6 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white rtl:leading-[1.28] rtl:tracking-normal sm:mt-8 sm:text-[44px] lg:text-[62px]"
            style={{ textWrap: "balance" }}
          >
            {c.commitment.titleStart}{" "}
            <span className="text-brand-gradient">
              {c.commitment.titleAccent}
            </span>
          </h2>
          <p className="mx-auto mt-8 max-w-[660px] text-[17px] leading-[1.7] text-white/70 sm:text-[18px]">
            {c.commitment.p1}
          </p>
          <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-[1.7] text-white/55">
            {c.commitment.p2}
          </p>
        </motion.div>
      </section>

      {/* 10. FINAL CTA — LET'S BUILD SOMETHING GREAT */}
      <section className="relative overflow-hidden">
        <CodeFieldCanvas density={52} className="z-0 opacity-75" />

        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 40% 55% at 78% 54%, rgba(0, 194, 255, 0.16) 0%, rgba(6, 9, 15, 0) 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-14 md:px-10 md:pb-24 md:pt-20">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-center">
            <Eyebrow>{c.finalCta.eyebrow}</Eyebrow>
            <a
              href={`mailto:${SITE.email}`}
              className="break-all text-[13px] font-medium tracking-[0.14em] text-white/60 transition-colors hover:text-[#00c2ff]"
              dir="ltr"
            >
              {SITE.email}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <h2
                className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-white rtl:leading-[1.24] rtl:tracking-normal sm:text-[50px] lg:text-[72px]"
                style={{ textWrap: "balance" }}
              >
                {c.finalCta.titleStart}{" "}
                <span className="text-brand-gradient">
                  {c.finalCta.titleAccent}
                </span>
              </h2>

              <p className="mt-7 max-w-[540px] text-[16px] leading-[1.65] text-white/68 sm:text-[18px]">
                {c.finalCta.description}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link href="/contact" className="pill-btn group">
                  <span>{c.finalCta.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white/65 transition-colors hover:text-white"
                >
                  <span>{c.finalCta.secondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center lg:col-span-5"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="relative aspect-[16/9] w-full max-w-[560px]"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 94%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 94%)",
                }}
              >
                <Image
                  src="/images/scarab-3d-blue.jpg"
                  alt="Scarab Tec 3D logo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-contain mix-blend-screen"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
