"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function FinalCta() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-t border-white/[0.08]">
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 40% 55% at 78% 54%, rgba(0, 194, 255, 0.16) 0%, rgba(6, 9, 15, 0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-10 md:px-10 md:pb-24 md:pt-14">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-center">
          <Eyebrow>{t.finalCta.eyebrow}</Eyebrow>
          <a
            href={`mailto:${SITE.email}`}
            className="text-[13px] font-medium tracking-[0.14em] text-white/60 transition-colors hover:text-[#00c2ff]"
            dir="ltr"
          >
            {SITE.email}
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2
              className="text-[40px] font-semibold leading-[1.06] tracking-[-0.02em] text-white sm:text-[58px] lg:text-[74px]"
              style={{ textWrap: "balance" }}
            >
              {t.finalCta.titleStart}{" "}
              <span className="text-brand-gradient">
                {t.finalCta.titleAccent}
              </span>
            </h2>

            <p className="mt-7 max-w-[500px] text-[16px] leading-[1.65] text-white/68 sm:text-[18px]">
              {t.finalCta.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="pill-btn group">
                <span>{t.finalCta.primaryCta}</span>
                <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
              </Link>

              <Link
                href="/work"
                className="text-[14px] font-medium text-white/60 transition-colors hover:text-white"
              >
                {t.finalCta.secondaryCta}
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
  );
}
