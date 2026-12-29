"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function FinalCta() {
  const { t, href } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden border-t border-white/[0.08]">
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 40% 55% at 78% 54%, rgba(0, 194, 255, 0.16) 0%, rgba(6, 9, 15, 0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 sm:px-6 sm:py-20 md:px-10 md:py-24">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center sm:pb-8">
          <Eyebrow>{t.finalCta.eyebrow}</Eyebrow>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-14 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2
              className="text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] text-white rtl:tracking-normal sm:text-[54px] lg:text-[72px]"
              style={{ textWrap: "balance" }}
            >
              {t.finalCta.titleStart}{" "}
              <span className="text-brand-gradient">
                {t.finalCta.titleAccent}
              </span>
            </h2>

            <p className="mt-5 max-w-[500px] text-[15px] leading-[1.65] text-white/68 sm:mt-7 sm:text-[18px]">
              {t.finalCta.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-6">
              <Link href={href("/contact#inquiry-form")} className="pill-btn group">
                <span>{t.finalCta.primaryCta}</span>
                <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
              </Link>

              <Link
                href={href("/work")}
                className="text-[14px] font-medium text-white/60 transition-colors hover:text-white"
              >
                {t.finalCta.secondaryCta}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            <div
              className="relative aspect-[16/9] w-full max-w-[560px]"
              style={{
                maskImage:
                  "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 94%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 94%)",
              }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src="/images/scarab-3d-blue.jpg"
                  alt="Scarab Tec 3D logo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-contain mix-blend-screen"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
