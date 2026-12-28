"use client";

import { useEffect, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { PROJECTS, type Project } from "@/data/projects";
import { SITE } from "@/data/site";
import "@/app/work/portfolio-ascend.css";

const ScarabPlanetCanvas = dynamic(
  () =>
    import("@/components/ScarabPlanetCanvas").then(
      (mod) => mod.ScarabPlanetCanvas
    ),
  { ssr: false }
);

type CategoryId = "all" | "web" | "enterprise";

const PROJECT_CATEGORY: Record<string, CategoryId[]> = {
  "sigma-safe": ["web"],
  sarhan: ["web"],
  "view-tech": ["enterprise"],
};

function rdStyle(ms: number): CSSProperties {
  return { ["--rd" as string]: `${ms}ms` };
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function PortfolioView() {
  const { lang, t, href } = useLanguage();
  const isAr = lang === "ar";
  const [activeCat, setActiveCat] = useState<CategoryId>("all");

  const categories: { id: CategoryId; label: string }[] = isAr
    ? [
        { id: "all", label: "كل الأعمال" },
        { id: "web", label: "منصات ومواقع الشركات" },
        { id: "enterprise", label: "أنظمة الإدارة و CRM" },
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

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(".ascend-portfolio [data-reveal]")
    );

    if (prefersReduced) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="ascend-portfolio" id="top">
      {/* Fixed full-viewport WebGL 3D Scarab planet scene */}
      <ScarabPlanetCanvas />

      {/* 1. HERO (original content in Ascend template styling) */}
      <header className="asc-hero">
        <div className="asc-hero-inner">
          <h1 className="asc-hero-title" data-reveal="" style={rdStyle(60)}>
            {t.workPage.titleStart}
            <br />
            <em>{t.workPage.titleAccent}</em>
          </h1>
          <p className="asc-hero-sub" data-reveal="" style={rdStyle(180)}>
            {t.workPage.description}
          </p>
          <div className="asc-hero-actions" data-reveal="" style={rdStyle(300)}>
            <Link href={href("/contact")} className="asc-btn asc-btn-primary">
              <span>{t.workPage.cta}</span>
              <ArrowIcon />
            </Link>
            <a href={`mailto:${SITE.email}`} className="asc-btn asc-btn-outline" dir="ltr">
              {SITE.email}
            </a>
          </div>

          <div className="asc-logos" data-reveal="" style={rdStyle(420)}>
            <p className="asc-logos-label">
              {isAr ? "أنظمة ومنصات بنيناها لعملائنا" : "Featured client platforms"}
            </p>
            <div className="asc-logos-row" dir="ltr">
              {PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  href={href(`/work/${project.slug}`)}
                  className="asc-logo"
                >
                  {project.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* 2. PROJECT CATEGORIES & FILTERS + 3. FEATURED PROJECTS */}
      <section className="asc-section" id="portfolio-projects">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-reveal="">
            <span className="asc-eyebrow">
              {isAr ? "تصنيف الأعمال" : "PROJECT CATEGORIES"}
            </span>
            <h2 className="text-[clamp(30px,4.4vw,50px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-white [text-shadow:0_2px_40px_rgba(0,0,0,0.6)]">
              {isAr ? "أبرز المشاريع المنفّذة" : "Featured projects"}
            </h2>
          </div>

          {/* Interactive Framer Motion filter pills styled in Ascend glass/mint */}
          <div
            className="flex flex-wrap gap-2"
            data-reveal=""
            style={rdStyle(120)}
          >
            {categories.map((cat) => {
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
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
                      className="absolute inset-0 rounded-full border border-[#00c2ff]/45 bg-[#00c2ff]/[0.14] backdrop-blur-md"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Featured Projects Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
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
                <a
                  href={`#case-study-${project.slug}`}
                  className="asc-project-card group relative flex h-[300px] flex-col justify-between overflow-hidden p-5"
                >
                  <div
                    className={`absolute inset-0 ${
                      project.lightLogoBg ? "bg-white" : "bg-[#06090f]/75"
                    }`}
                  />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-14 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      project.lightLogoBg
                        ? "bg-gradient-to-t from-[#04060f]/90 via-[#04060f]/10 via-30% to-transparent"
                        : "bg-gradient-to-t from-[#04060f]/95 via-[#04060f]/35 to-[#04060f]/45 group-hover:via-[#04060f]/25"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] text-white/85 backdrop-blur-md rtl:tracking-normal">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#3ce7ff] shadow-[0_0_8px_#00c2ff]"
                        aria-hidden="true"
                      />
                      {isAr ? project.disciplineAr : project.discipline}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/75 backdrop-blur-md transition-all duration-300 group-hover:border-[#00c2ff]/60 group-hover:bg-[#00c2ff]/20 group-hover:text-white">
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
                    <h3 className="mt-1.5 text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-white">
                      <span dir="ltr" className="inline-block">
                        {project.title}
                      </span>
                    </h3>
                  </div>
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 4. INDIVIDUAL CASE STUDIES */}
      <section className="asc-section" id="case-studies">
        <div className="asc-section-head">
          <span className="asc-eyebrow" data-reveal="">
            {isAr ? "تفاصيل المشاريع" : "INDIVIDUAL CASE STUDIES"}
          </span>
          <h2 data-reveal="" style={rdStyle(80)}>
            {isAr ? "نظرة قريبة على كل مشروع" : "Deep dives into every build"}
          </h2>
        </div>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            const highlights = (
              isAr ? project.highlightsAr : project.highlights
            ).slice(0, 3);

            return (
              <div
                key={`cs-${project.slug}`}
                id={`case-study-${project.slug}`}
                data-reveal=""
                style={rdStyle(idx * 90)}
                className="asc-dashboard scroll-mt-24 grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12"
              >
                {/* Visual column */}
                <div className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}>
                  <Link
                    href={href(`/work/${project.slug}`)}
                    className={`group relative block aspect-[16/10] overflow-hidden rounded-[18px] border border-[rgba(150,175,230,0.18)] ${
                      project.lightLogoBg ? "bg-white/95" : "bg-[#04060f]/80"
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
                <div className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}>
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

                  <h3 className="mt-4 text-[30px] font-extrabold tracking-[-0.02em] text-white sm:text-[38px]">
                    <span dir="ltr" className="inline-block">
                      {project.title}
                    </span>
                  </h3>

                  <p className="mt-4 text-[16px] leading-[1.68] text-white/68">
                    {isAr ? project.summaryAr : project.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-3 text-[14px] leading-[1.55] text-white/85"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3ce7ff] shadow-[0_0_8px_#00c2ff]"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={href(`/work/${project.slug}`)}
                      className="asc-btn asc-btn-primary"
                    >
                      <span>
                        {isAr ? "تفاصيل المشروع كاملة" : "Read case study"}
                      </span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="asc-btn asc-btn-outline"
                      >
                        <span>{t.caseStudy.visitLive}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. TECHNOLOGY STACK BY PROJECT */}
      <section className="asc-section" id="tech-stack">
        <div className="asc-section-head">
          <span className="asc-eyebrow" data-reveal="">
            {isAr ? "التقنيات المستخدمة" : "TECHNOLOGY STACK BY PROJECT"}
          </span>
          <h2 data-reveal="" style={rdStyle(80)}>
            {isAr ? "التقنيات المشغّلة لكل منصة" : "Verified stack behind every build"}
          </h2>
        </div>

        <div className="asc-feature-grid">
          {PROJECTS.map((project, idx) => (
            <div
              key={`stack-${project.slug}`}
              data-reveal=""
              style={rdStyle(idx * 90)}
              className="asc-card flex flex-col"
            >
              <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div>
                  <h3 className="!mb-0 text-[22px] font-bold text-white">
                    <span dir="ltr" className="inline-block">
                      {project.title}
                    </span>
                  </h3>
                  <p className="mt-1 text-[13px] text-white/50">
                    {isAr ? project.disciplineAr : project.discipline}
                  </p>
                </div>
                <div className="asc-card-icon !mb-0 !h-10 !w-10">
                  <Cpu className="h-4 w-4" />
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    dir="ltr"
                    className="rounded-full border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] px-3 py-1.5 text-[12px] font-medium text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="relative z-10 mt-auto pt-8">
                <Link
                  href={href(`/work/${project.slug}`)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#00c2ff] transition-colors hover:text-[#3ce7ff]"
                >
                  <span>{isAr ? "استعراض المشروع" : "Explore project"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FINAL CTA (original copy, Ascend glass card design) */}
      <section className="asc-section" id="cta">
        <div className="asc-cta-card">
          <span className="asc-eyebrow" data-reveal="" style={rdStyle(60)}>
            {t.finalCta.eyebrow}
          </span>
          <h2 data-reveal="" style={rdStyle(140)}>
            {t.finalCta.titleStart}{" "}
            <span className="text-brand-gradient">
              {t.finalCta.titleAccent}
            </span>
          </h2>
          <p data-reveal="" style={rdStyle(220)}>
            {t.finalCta.description}
          </p>
          <div className="asc-hero-actions" data-reveal="" style={rdStyle(300)}>
            <Link href={href("/contact")} className="asc-btn asc-btn-primary">
              <span>{t.finalCta.primaryCta}</span>
              <ArrowIcon />
            </Link>
            <Link href={href("/work")} className="asc-btn asc-btn-outline">
              {t.finalCta.secondaryCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
