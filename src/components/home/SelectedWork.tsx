"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function SelectedWork() {
  const { lang, t, href } = useLanguage();

  return (
    <section
      id="work"
      className="relative mx-auto max-w-[1440px] scroll-mt-[72px] px-6 py-28 md:px-10 md:py-36"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>{t.selectedWork.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px]">
            {t.selectedWork.title}
          </h2>
        </div>
        <p className="max-w-[340px] text-[15px] leading-[1.6] text-white/60 md:text-end">
          {t.selectedWork.subtitle}
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: (index % 3) * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link
              href={href(`/work/${project.slug}`)}
              className={`group relative flex h-[300px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.1] p-5 backdrop-blur-md transition-all duration-500 hover:border-[#00c2ff]/45 ${
                project.lightLogoBg ? "bg-white" : "bg-[#0a0f18]/50"
              }`}
            >
              {/* Centered project logo */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-contain p-14 transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle dark gradient scrim for crisp legibility */}
              <div
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  project.lightLogoBg
                    ? "bg-gradient-to-t from-[#06090f]/90 via-[#06090f]/10 via-30% to-transparent"
                    : "bg-gradient-to-t from-[#06090f]/95 via-[#06090f]/35 to-[#06090f]/45 group-hover:via-[#06090f]/25"
                }`}
                aria-hidden="true"
              />

              {/* Top glassmorphic pill badge + arrow */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] text-white/85 backdrop-blur-md rtl:tracking-normal">
                  <span className="blue-dot" aria-hidden="true" />
                  {lang === "ar" ? project.disciplineAr : project.discipline}
                </span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/70 backdrop-blur-md transition-all duration-300 group-hover:border-[#00c2ff]/60 group-hover:bg-[#00c2ff]/20 group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              {/* Bottom metadata + bold official project name */}
              <div className="relative z-10">
                <div className="flex items-center justify-between text-[12px] tracking-[0.08em] text-white/60" dir="ltr">
                  <span>{project.client}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-1.5 text-[26px] font-semibold leading-[1.1] tracking-[-0.01em] text-white">
                  <span dir="ltr" className="inline-block">
                    {project.title}
                  </span>
                </h3>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
