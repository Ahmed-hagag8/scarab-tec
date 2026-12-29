"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Eyebrow } from "@/components/Eyebrow";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";

interface CaseStudyViewProps {
  project: Project;
  nextProject: Project;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  const { lang, t, href } = useLanguage();
  const isAr = lang === "ar";

  const discipline = isAr ? project.disciplineAr : project.discipline;
  const summary = isAr ? project.summaryAr : project.summary;
  const overview = isAr ? project.overviewAr : project.overview;
  const challenge = isAr ? project.challengeAr : project.challenge;
  const solution = isAr ? project.solutionAr : project.solution;
  const highlights = isAr ? project.highlightsAr : project.highlights;

  return (
    <article>
      <PageHero
        topLeft={
          <Link
            href={href("/work")}
            className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.14em] text-white/60 transition-colors hover:text-white rtl:tracking-normal"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            {t.caseStudy.backToWork}
          </Link>
        }
        topRight={discipline}
        title={
          <span dir="ltr">
            {project.title}
            <span className="text-brand-gradient">.</span>
          </span>
        }
        description={summary}
        actions={
          project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn group"
            >
              <span>{t.caseStudy.visitLive}</span>
              <ArrowUpRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          ) : undefined
        }
      />

      {/* 3-column metadata row */}
      <section className="mx-auto max-w-[1440px] px-5 py-9 sm:px-6 sm:py-12 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8"
        >
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] text-white/40 rtl:tracking-normal">
              {t.caseStudy.client}
            </div>
            <div className="mt-2 text-[16px] font-medium text-white">
              <span dir="ltr" className="inline-block">
                {project.client}
              </span>
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] text-white/40 rtl:tracking-normal">
              {t.caseStudy.year}
            </div>
            <div className="mt-2 text-[16px] font-medium text-white">
              <span dir="ltr" className="inline-block">
                {project.year}
              </span>
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] text-white/40 rtl:tracking-normal">
              {t.caseStudy.discipline}
            </div>
            <div className="mt-2 text-[16px] font-medium text-white">
              {discipline}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main logo showcase */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className={`relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-white/[0.08] sm:rounded-[24px] ${
            project.lightLogoBg ? "bg-white" : "bg-[#0a0f18]"
          }`}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 1440px) 100vw, 1440px"
            className={`object-contain p-6 sm:p-14 lg:p-24 ${
              project.lightLogoBg ? "mix-blend-multiply" : ""
            }`}
          />
        </motion.div>
      </section>

      {/* Numbered editorial narrative sections */}
      <section className="mx-auto max-w-[1440px] space-y-12 px-5 py-14 sm:space-y-16 sm:px-6 sm:py-20 md:px-10 md:py-28">
        {[
          { num: "01 / 03", heading: t.caseStudy.overview, body: overview },
          { num: "02 / 03", heading: t.caseStudy.challenge, body: challenge },
          { num: "03 / 03", heading: t.caseStudy.solution, body: solution },
        ].map((block, idx) => (
          <motion.div
            key={block.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.9,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:gap-6 sm:pt-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <div className="text-[12px] font-medium tracking-[0.24em] text-[#00c2ff]">
                <span dir="ltr" className="inline-block">
                  {block.num}
                </span>
              </div>
              <h2 className="mt-2.5 text-[24px] font-semibold tracking-[-0.015em] text-white sm:mt-3 sm:text-[34px]">
                {block.heading}
              </h2>
            </div>
            <p className="max-w-[680px] text-[15.5px] leading-[1.72] text-white/72 sm:text-[18px] sm:leading-[1.75] lg:col-span-8">
              {block.body}
            </p>
          </motion.div>
        ))}

        {/* Tech stack */}
        <div className="grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-8 sm:gap-6 sm:pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>{t.caseStudy.techStack}</Eyebrow>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-8">
            {project.tech.map((item) => (
              <span
                key={item}
                dir="ltr"
                className="rounded-full border border-[#00c2ff]/25 bg-[#00c2ff]/[0.06] px-4 py-1.5 text-[13px] font-medium text-white/85"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Outcomes */}
        <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>{t.caseStudy.outcomes}</Eyebrow>
          </div>
          <ul className="space-y-4 lg:col-span-8">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 text-[17px] leading-[1.6] text-white/85"
              >
                <span className="blue-dot mt-2.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery — Platform visuals */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 md:px-10">
          <Eyebrow>{t.caseStudy.preview}</Eyebrow>
          <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.02em] text-white rtl:tracking-normal sm:text-[36px] lg:text-[42px]">
            {t.caseStudy.platformVisuals}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 md:items-stretch">
            {project.gallery.map((item, idx) => (
              <motion.figure
                key={item.src}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.9,
                  delay: (idx % 2) * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0a0f18] shadow-[0_12px_40px_-24px_rgba(0,0,0,0.85)] transition-all duration-400 hover:-translate-y-1 hover:border-[#00c2ff]/45 hover:shadow-[0_20px_50px_-22px_rgba(0,194,255,0.28)]"
              >
                {item.isLogo ? (
                  <div
                    className={`relative aspect-[16/9] w-full overflow-hidden ${
                      project.lightLogoBg ? "bg-white" : "bg-[#06090f]"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={isAr ? item.captionAr : item.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-10 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div
                    className={`relative w-full overflow-hidden ${
                      project.lightLogoBg
                        ? "aspect-[16/10] bg-white"
                        : "aspect-[16/9] bg-[#06090f]"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={isAr ? item.captionAr : item.caption}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`${
                        project.lightLogoBg
                          ? "object-cover object-top"
                          : "object-contain"
                      } transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                    />
                  </div>
                )}
                <figcaption className="mt-auto border-t border-white/[0.08] bg-[#080d16] px-5 py-4 text-[13.5px] font-medium leading-[1.55] text-white/70 transition-colors group-hover:text-white/90">
                  {isAr ? item.captionAr : item.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Next project link */}
      <section className="border-t border-white/[0.08]">
        <Link
          href={href(`/work/${nextProject.slug}`)}
          className="group mx-auto flex max-w-[1440px] flex-row items-center justify-between gap-4 px-5 py-14 transition-colors hover:bg-white/[0.015] sm:px-6 sm:py-20 md:px-10 md:py-28"
        >
          <div>
            <div className="text-[12px] font-medium tracking-[0.18em] text-[#00c2ff] rtl:tracking-normal">
              {t.caseStudy.nextProject}
            </div>
            <div
              className="mt-2 text-[30px] font-semibold tracking-[-0.02em] text-white transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:mt-3 sm:text-[56px]"
              dir="ltr"
            >
              {nextProject.title}
            </div>
          </div>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-[#00c2ff] group-hover:bg-[#00c2ff]/15 sm:h-14 sm:w-14">
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </span>
        </Link>
      </section>
    </article>
  );
}
