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
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[26px] border border-[#00c2ff]/22 bg-[radial-gradient(120%_130%_at_80%_0%,rgba(0,194,255,0.14),rgba(10,15,24,0.82)_55%)] p-6 shadow-[0_30px_90px_-35px_rgba(0,194,255,0.3)] sm:rounded-[32px] sm:p-10 md:p-14"
        >
          {/* Corner precision brackets */}
          <span
            className="pointer-events-none absolute top-4 start-4 h-4 w-4 border-t border-s border-[#3ce7ff]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-4 end-4 h-4 w-4 border-t border-e border-[#3ce7ff]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-4 start-4 h-4 w-4 border-b border-s border-[#3ce7ff]/60"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-4 end-4 h-4 w-4 border-b border-e border-[#3ce7ff]/60"
            aria-hidden="true"
          />

          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:pb-7">
            <Eyebrow>{t.finalCta.eyebrow}</Eyebrow>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:mt-12 sm:gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 1.05, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[32px] font-semibold leading-[1.08] tracking-[-0.02em] text-white rtl:tracking-normal sm:text-[50px] lg:text-[66px]"
                  style={{ textWrap: "balance" }}
                >
                  {t.finalCta.titleStart}{" "}
                  <span className="text-brand-gradient-animated">
                    {t.finalCta.titleAccent}
                  </span>
                </motion.h2>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.95, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-[500px] text-[15px] leading-[1.65] text-white/70 sm:mt-7 sm:text-[18px]"
              >
                {t.finalCta.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.9, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-6"
              >
                <Link
                  href={href("/contact#inquiry-form")}
                  className="pill-btn pill-btn-sheen group"
                >
                  <span className="relative z-10">{t.finalCta.primaryCta}</span>
                  <ArrowRight className="relative z-10 h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
                </Link>

                <Link
                  href={href("/work")}
                  className="text-[14px] font-medium text-white/62 transition-colors hover:text-[#3ce7ff]"
                >
                  {t.finalCta.secondaryCta}
                </Link>
              </motion.div>
            </div>

            <div className="relative flex items-center justify-center lg:col-span-5">
              <div
                className="relative aspect-[16/9] w-full max-w-[520px]"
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
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-contain mix-blend-screen"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
