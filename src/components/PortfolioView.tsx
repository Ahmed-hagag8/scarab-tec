"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Smartphone,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Eyebrow } from "@/components/Eyebrow";
import { FinalCta } from "@/components/home/FinalCta";
import { useLanguage } from "@/components/LanguageProvider";
import { PROJECTS, type Project } from "@/data/projects";
import { ABOUT_CONTENT } from "@/data/about";
import { SITE } from "@/data/site";

type CategoryId = "all" | "web" | "enterprise";

const PROJECT_CATEGORY: Record<string, CategoryId[]> = {
  "sigma-safe": ["web"],
  sarhan: ["web"],
  "view-tech": ["enterprise"],
};

const SOLUTION_ICONS = [
  Code2,
  Building2,
  Users,
  Cloud,
  Smartphone,
  Bot,
];

export function PortfolioView() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const [activeCat, setActiveCat] = useState<CategoryId>("all");

  const categories: { id: CategoryId; label: string }[] = isAr
    ? [
        { id: "all", label: "الكل" },
        { id: "web", label: "منصات الويب" },
        { id: "enterprise", label: "الأنظمة المؤسسية و CRM" },
      ]
    : [
        { id: "all", label: "All Projects" },
        { id: "web", label: "Web Platforms" },
        { id: "enterprise", label: "Enterprise & CRM" },
      ];

  const filteredProjects: Project[] =
    activeCat === "all"
      ? PROJECTS
      : PROJECTS.filter((p) =>
          (PROJECT_CATEGORY[p.slug] ?? []).includes(activeCat)
        );

  const capabilities = ABOUT_CONTENT[lang].coreSolutions;

  return (
    <>
      {/* 1. HERO – OUR WORK */}
      <PageHero
        eyebrow={t.workPage.eyebrow}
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
          <>
            {t.workPage.titleStart}{" "}
            <span className="text-brand-gradient">{t.workPage.titleAccent}</span>
          </>
        }
        description={t.workPage.description}
        actions={
          <Link href="/contact" className="pill-btn group">
            <span>{t.workPage.cta}</span>
            <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
          </Link>
        }
      />

      {/* 2. PROJECT CATEGORIES & FILTERS + 3. FEATURED PROJECTS */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>
                {isAr ? "تصفية المشاريع" : "PROJECT CATEGORIES"}
              </Eyebrow>
              <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
                {isAr ? "المشاريع المميزة" : "Featured projects"}
              </h2>
            </div>

            {/* Interactive Framer Motion filter pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                      active
                        ? "text-[#3ce7ff]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolio-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full border border-[#00c2ff]/45 bg-[#00c2ff]/[0.12]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Filtered Featured Projects Grid */}
          <motion.div
            layout
            className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className={`group relative flex h-[300px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.08] p-5 transition-all duration-500 hover:border-[#00c2ff]/45 ${
                      project.lightLogoBg ? "bg-white" : "bg-[#0a0f18]"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain p-14 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06090f]/95 via-[#06090f]/35 to-[#06090f]/45 transition-opacity duration-500 group-hover:via-[#06090f]/25"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] text-white/85 backdrop-blur-md">
                        <span className="blue-dot" aria-hidden="true" />
                        {isAr ? project.disciplineAr : project.discipline}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/70 backdrop-blur-md transition-all duration-300 group-hover:border-[#00c2ff]/60 group-hover:bg-[#00c2ff]/20 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                    <div className="relative z-10">
                      <div
                        className="flex items-center justify-between text-[12px] tracking-[0.08em] text-white/60"
                        dir="ltr"
                      >
                        <span>{project.client}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3
                        className="mt-1.5 text-[26px] font-semibold leading-[1.1] tracking-[-0.01em] text-white"
                        dir="ltr"
                      >
                        {project.title}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. INDIVIDUAL CASE STUDIES */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
          <Eyebrow>
            {isAr ? "دراسات الحالة" : "INDIVIDUAL CASE STUDIES"}
          </Eyebrow>
          <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
            {isAr ? "تفاصيل كل منصة" : "Deep dives into every build"}
          </h2>

          <div className="mt-16 space-y-16">
            {PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              const highlights = (isAr ? project.highlightsAr : project.highlights).slice(0, 3);

              return (
                <motion.div
                  key={`cs-${project.slug}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 items-center gap-10 rounded-[24px] border border-white/[0.08] bg-[#0a0f18]/75 p-6 sm:p-10 lg:grid-cols-12"
                >
                  {/* Visual column */}
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      className={`group relative block aspect-[16/10] overflow-hidden rounded-[18px] border border-white/[0.08] ${
                        project.lightLogoBg ? "bg-white" : "bg-[#06090f]"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-contain p-10 transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  {/* Narrative column */}
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="text-[12px] font-semibold tracking-[0.2em] text-[#00c2ff]"
                        dir="ltr"
                      >
                        0{idx + 1} / 0{PROJECTS.length}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-white/25" />
                      <span className="text-[13px] text-white/60">
                        {isAr ? project.disciplineAr : project.discipline}
                      </span>
                    </div>

                    <h3
                      className="mt-4 text-[32px] font-semibold tracking-[-0.02em] text-white sm:text-[40px]"
                      dir="ltr"
                    >
                      {project.title}
                    </h3>

                    <p className="mt-4 text-[16px] leading-[1.68] text-white/68">
                      {isAr ? project.summaryAr : project.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-3 text-[14px] leading-[1.55] text-white/80"
                        >
                          <span className="blue-dot mt-2" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/work/${project.slug}`}
                        className="pill-btn group"
                      >
                        <span>
                          {isAr ? "عرض دراسة الحالة" : "Read case study"}
                        </span>
                        <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white/65 transition-colors hover:text-[#00c2ff]"
                        >
                          <span>{t.caseStudy.visitLive}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OUR CAPABILITIES */}
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>
                {isAr ? "قدراتنا" : "OUR CAPABILITIES"}
              </Eyebrow>
              <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
                {capabilities.title}
              </h2>
            </div>
            <p className="max-w-[360px] text-[15px] leading-[1.6] text-white/60 md:text-end">
              {capabilities.subtitle}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.items.map((item, idx) => {
              const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 3) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#0a0f18]/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#00c2ff]/45"
                >
                  <div
                    className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00c2ff]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className="text-[11px] font-medium tracking-[0.2em] text-[#00c2ff]"
                      dir="ltr"
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h3 className="text-[20px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-white/60">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY STACK FOR EACH PROJECT */}
      <section>
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
          <Eyebrow>
            {isAr ? "التقنيات لكل مشروع" : "TECHNOLOGY STACK BY PROJECT"}
          </Eyebrow>
          <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
            {isAr ? "البنية التقنية الفعلية" : "Verified stack behind every build"}
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={`stack-${project.slug}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col rounded-[22px] border border-white/[0.08] bg-[#0a0f18]/80 p-7"
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <h3
                      className="text-[22px] font-semibold text-white"
                      dir="ltr"
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-white/50">
                      {isAr ? project.disciplineAr : project.discipline}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff]">
                    <Cpu className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5" dir="ltr">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#00c2ff]/25 bg-[#00c2ff]/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-8">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#00c2ff] transition-colors hover:text-[#3ce7ff]"
                  >
                    <span>{isAr ? "تفاصيل المشروع" : "Explore project"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA (+ 8. Footer from layout.tsx) */}
      <FinalCta />
    </>
  );
}
