"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Building2,
  Cloud,
  Code2,
  Smartphone,
  Users,
} from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";
import { ABOUT_CONTENT } from "@/data/about";

const SOLUTION_ICONS = [
  Code2,
  Building2,
  Users,
  Cloud,
  Smartphone,
  Bot,
];

export function SolutionsSection() {
  const { lang, href } = useLanguage();
  const c = ABOUT_CONTENT[lang].coreSolutions;

  return (
    <section
      id="solutions"
      className="relative scroll-mt-[72px] border-y border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-white rtl:tracking-normal sm:mt-5 sm:text-[48px] lg:text-[56px]">
              {c.title}
            </h2>
          </div>
          <p className="max-w-[360px] text-[14.5px] leading-[1.6] text-white/60 sm:text-[15px] md:text-end">
            {c.subtitle}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {c.items.map((item, idx) => {
            const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0a0f18]/85 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00c2ff]/45 hover:bg-[#0b1320]/70 md:bg-[#0a0f18]/50 md:backdrop-blur-md sm:min-h-[220px] sm:rounded-[22px] sm:p-7"
              >
                <div
                  className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00c2ff]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00c2ff]/25 bg-[#00c2ff]/[0.08] text-[#3ce7ff] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-[0.2em] text-[#00c2ff]"
                    dir="ltr"
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-6 sm:mt-9">
                  <h3 className="text-[19px] font-semibold leading-[1.2] tracking-[-0.015em] text-white sm:text-[23px]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-white/60 transition-colors group-hover:text-white/80">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href={href("/work")}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#00c2ff] transition-colors hover:text-[#3ce7ff]"
          >
            <span>{lang === "ar" ? "شاهد مشاريعنا المنفّذة" : "Explore our delivered work"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
