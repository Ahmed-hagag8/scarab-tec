"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building,
  Factory,
  GraduationCap,
  HeartPulse,
  Layers,
  Rocket,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { PageHero } from "@/components/PageHero";
import { CodeFieldCanvas } from "@/components/CodeFieldCanvas";
import { MissionVisionBook } from "@/components/MissionVisionBook";
import { useLanguage } from "@/components/LanguageProvider";
import { ABOUT_CONTENT } from "@/data/about";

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

function TimelineArrow({
  progress,
  threshold,
  isLast,
}: {
  progress: MotionValue<number>;
  threshold: number;
  isLast: boolean;
}) {
  const start = Math.max(0, threshold - 0.045);
  const end = Math.min(1, threshold + 0.03);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scaleX = useTransform(progress, [start, end], [0.1, 1]);

  return (
    <motion.span
      style={{ opacity, scaleX }}
      className={`pointer-events-none absolute -start-[36px] top-[14px] flex origin-left items-center sm:-start-[52px] rtl:origin-right md:-translate-y-1/2 ${
        isLast ? "md:top-1/2" : "md:top-[calc(50%-1.25rem)]"
      }`}
      aria-hidden="true"
    >
      <span className="h-[2px] w-5 bg-gradient-to-r from-[#3ce7ff] to-[#00c2ff] shadow-[0_0_8px_rgba(0,194,255,0.75)] sm:w-8 rtl:bg-gradient-to-l" />
      <ArrowRight className="-ms-1.5 h-3.5 w-3.5 shrink-0 text-[#3ce7ff] drop-shadow-[0_0_6px_rgba(60,231,255,0.9)] rtl:rotate-180" />
    </motion.span>
  );
}

export function AboutView() {
  const { lang, href } = useLanguage();
  const c = ABOUT_CONTENT[lang];
  const processRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start 0.78", "end 0.52"],
  });
  const lineScaleY = useTransform(processProgress, [0, 1], [0, 1]);

  const techItems = Array.from(
    new Map(
      c.techStack.categories.flatMap((cat) =>
        cat.items.map((name) => [name, { name, category: cat.label }])
      )
    ).values()
  );
  const techHalf = Math.ceil(techItems.length / 2);
  const techRowOne = techItems.slice(0, techHalf);
  const techRowTwo = techItems.slice(techHalf);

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
            <Link href={href("/#solutions")} className="pill-btn group">
              <span>{c.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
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
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.95,
                    delay: i * 0.14,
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
                  <div className="text-[28px] font-semibold tracking-[-0.02em] text-[#00c2ff] sm:text-[36px]">
                    <span dir="ltr" className="inline-block">
                      {h.value}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[12px] font-medium tracking-[0.06em] text-white/50 sm:text-[13px] rtl:tracking-normal">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & VISION — Open Book with Scroll-Driven Writing Pen */}
      <MissionVisionBook
        eyebrow={c.missionVision.eyebrow}
        missionTitle={c.missionVision.missionTitle}
        missionBody={c.missionVision.missionBody}
        visionTitle={c.missionVision.visionTitle}
        visionBody={c.missionVision.visionBody}
        isRtl={lang === "ar"}
      />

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

          <div ref={processRef} className="relative mt-12 ps-12 sm:mt-16 sm:ps-16">
            {/* Static faint track — exact center at start: 12px */}
            <div
              className="pointer-events-none absolute top-4 bottom-4 start-[11px] w-[2px] rounded-full bg-white/[0.08]"
              aria-hidden="true"
            />
            {/* Animated scroll-linked glowing cyan progress line */}
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="pointer-events-none absolute top-4 bottom-4 start-[11px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#3ce7ff] via-[#00c2ff] to-[#0066cc] shadow-[0_0_12px_rgba(0,194,255,0.65)]"
              aria-hidden="true"
            />

            <div className="space-y-10">
              {c.process.steps.map((step, idx) => (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, x: lang === "ar" ? 16 : -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.9,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative grid grid-cols-1 gap-3 border-b border-white/[0.06] pb-10 last:border-b-0 last:pb-0 md:grid-cols-12 md:items-center md:gap-8"
                >
                  {/* Arrow appears & lights up only when the scroll-linked spine reaches this step */}
                  <TimelineArrow
                    progress={processProgress}
                    threshold={
                      c.process.steps.length > 1
                        ? 0.04 + (idx / (c.process.steps.length - 1)) * 0.92
                        : 0.04
                    }
                    isLast={idx === c.process.steps.length - 1}
                  />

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

          {/* Dual-direction horizontal marquee rows */}
          <div
            className="marquee-edge-mask mt-10 space-y-4 overflow-hidden py-1 sm:mt-14 sm:space-y-5"
            dir="ltr"
          >
            {/* Row 1: LTR (second copy marked aria-hidden so crawlers/SR only index once) */}
            <div className="marquee-track-ltr flex gap-3 sm:gap-4">
              {techRowOne.map((tech) => (
                <div
                  key={`r1-a-${tech.name}`}
                  className="flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/[0.1] bg-[#0a0f18]/85 px-6 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-white/90 transition-colors duration-300 hover:border-[#00c2ff]/55 hover:bg-[#0b1320] hover:text-[#3ce7ff] sm:px-8 sm:py-4 sm:text-[15.5px]"
                >
                  {tech.name}
                </div>
              ))}
              {techRowOne.map((tech) => (
                <div
                  key={`r1-b-${tech.name}`}
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/[0.1] bg-[#0a0f18]/85 px-6 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-white/90 transition-colors duration-300 hover:border-[#00c2ff]/55 hover:bg-[#0b1320] hover:text-[#3ce7ff] sm:px-8 sm:py-4 sm:text-[15.5px]"
                >
                  {tech.name}
                </div>
              ))}
            </div>

            {/* Row 2: RTL */}
            <div className="marquee-track-rtl flex gap-3 sm:gap-4">
              {techRowTwo.map((tech) => (
                <div
                  key={`r2-a-${tech.name}`}
                  className="flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/[0.1] bg-[#0a0f18]/85 px-6 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-white/90 transition-colors duration-300 hover:border-[#00c2ff]/55 hover:bg-[#0b1320] hover:text-[#3ce7ff] sm:px-8 sm:py-4 sm:text-[15.5px]"
                >
                  {tech.name}
                </div>
              ))}
              {techRowTwo.map((tech) => (
                <div
                  key={`r2-b-${tech.name}`}
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/[0.1] bg-[#0a0f18]/85 px-6 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-white/90 transition-colors duration-300 hover:border-[#00c2ff]/55 hover:bg-[#0b1320] hover:text-[#3ce7ff] sm:px-8 sm:py-4 sm:text-[15.5px]"
                >
                  {tech.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. INDUSTRIES WE SERVE (Realistic Laptop OS Home Screen) */}
      <section className="overflow-x-clip border-b border-white/[0.08]">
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

          {/* Realistic Laptop Frame with Scarab Tec wallpaper + 8 industry desktop apps */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-10 max-w-[1040px] sm:mt-14"
          >
            {/* Screen Bezel / Lid */}
            <div className="relative mx-auto w-[94%] rounded-t-[18px] border border-white/[0.16] bg-[#0b1019] p-2 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.92),0_0_60px_-30px_rgba(0,194,255,0.35)] sm:w-[95%] sm:rounded-t-[26px] sm:p-3.5">
              {/* Top webcam camera dot */}
              <div
                className="pointer-events-none absolute top-1 left-1/2 flex h-1.5 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-black/80 sm:top-2 sm:w-16"
                aria-hidden="true"
              >
                <span className="h-1 w-1 rounded-full bg-[#3ce7ff]/55" />
              </div>

              {/* Laptop Display / OS Home Screen */}
              <div className="relative isolate flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[10px] border border-white/[0.08] bg-[#050a14] sm:min-h-[460px] sm:rounded-[16px]">
                {/* Desktop Wallpaper: glowing Scarab Tec logo centered */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 68% 62% at 50% 48%, rgba(0,194,255,0.22) 0%, rgba(0,70,150,0.08) 42%, rgba(5,10,20,0.98) 78%)",
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="relative h-[220px] w-[220px] opacity-35 sm:h-[300px] sm:w-[300px]">
                    <Image
                      src="/images/scarab-icon.png"
                      alt="Scarab Tec OS wallpaper"
                      fill
                      loading="lazy"
                      sizes="300px"
                      className="object-contain drop-shadow-[0_0_38px_rgba(0,194,255,0.65)]"
                    />
                  </div>
                </div>

                {/* Subtle OS Top Menu Bar */}
                <div
                  className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.07] bg-black/45 px-3 py-2 text-[9.5px] font-medium text-white/65 sm:px-5 sm:text-[11px]"
                  dir="ltr"
                >
                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3ce7ff] shadow-[0_0_8px_#00c2ff] sm:h-2 sm:w-2" />
                    <span className="tracking-[0.1em] text-white/85 sm:tracking-[0.12em]">
                      SCARAB TEC
                    </span>
                  </div>
                  <div className="shrink-0 tracking-[0.08em] text-white/55 sm:tracking-[0.12em]">
                    {c.industries.items.length} INDUSTRIES
                  </div>
                </div>

                {/* App Icons Grid (2x4 on mobile, 4x2 on sm+) */}
                <div className="relative z-10 grid flex-1 grid-cols-2 place-items-center gap-x-3 gap-y-5 px-3 py-6 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-10 sm:px-10 sm:py-12">
                  {c.industries.items.map((sector, idx) => {
                    const Icon = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
                    return (
                      <motion.div
                        key={sector}
                        initial={{ opacity: 0, scale: 0.86, y: 14 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.08 }}
                        transition={{
                          duration: 0.7,
                          delay: (idx % 4) * 0.08 + Math.floor(idx / 4) * 0.12,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="group flex w-full max-w-[140px] cursor-pointer flex-col items-center text-center"
                      >
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-[16px] border border-[#3ce7ff]/30 bg-gradient-to-br from-[#0e223d] via-[#091426] to-[#060c16] text-[#3ce7ff] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:border-[#3ce7ff]/75 group-hover:shadow-[0_18px_36px_-10px_rgba(0,194,255,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] sm:h-16 sm:w-16 sm:rounded-[18px]">
                          <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                        </div>
                        <span className="mt-2.5 text-[12px] font-medium leading-[1.35] text-white/85 transition-colors group-hover:text-[#3ce7ff] sm:text-[13px]">
                          {sector}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Laptop Hinge & Lower Metallic Keyboard Base Deck — centered, zero overflow in LTR/RTL */}
            <div className="relative mx-auto -mt-px w-full">
              <div className="relative h-3.5 rounded-b-[14px] border border-t-0 border-white/[0.16] bg-gradient-to-b from-[#1e2736] via-[#111722] to-[#0a0e16] shadow-[0_24px_50px_-14px_rgba(0,0,0,0.9)] sm:h-5 sm:rounded-b-[18px]">
                {/* Center thumb-notch cutout */}
                <div
                  className="mx-auto h-1.5 w-16 rounded-b-full bg-[#06090f] shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] sm:h-2 sm:w-28"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>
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
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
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
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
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
                <Link
                  href={href("/contact#inquiry-form")}
                  className="pill-btn-sheen group relative inline-flex items-center gap-3.5 rounded-full border border-[#3ce7ff]/45 bg-gradient-to-r from-[#00c2ff]/20 via-[#0a1b33]/90 to-[#0077ff]/20 py-2 ps-6 pe-2 text-[14.5px] font-semibold tracking-[0.01em] text-white shadow-[0_12px_36px_-14px_rgba(0,194,255,0.55),inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3ce7ff]/80 hover:shadow-[0_18px_44px_-12px_rgba(0,194,255,0.72),inset_0_1px_0_rgba(255,255,255,0.28)]"
                >
                  <span className="relative z-10">
                    {c.finalCta.secondaryCta}
                  </span>
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#3ce7ff] to-[#0077ff] text-[#04101e] shadow-[0_0_18px_rgba(0,194,255,0.65)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12 rtl:group-hover:-rotate-12">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.4] rtl:-scale-x-100" />
                  </span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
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
