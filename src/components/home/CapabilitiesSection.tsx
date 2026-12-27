"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function CapabilitiesSection() {
  const { t } = useLanguage();

  return (
    <section className="relative mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-36">
      <div>
        <Eyebrow>{t.capabilities.eyebrow}</Eyebrow>
        <h2 className="mt-5 text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px]">
          {t.capabilities.title}
        </h2>
      </div>

      <div className="mt-16 border-b border-white/[0.08]">
        {t.capabilities.items.map((cap, index) => (
          <motion.div
            key={cap.index}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.6,
              delay: index * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group relative border-t border-white/[0.08] py-8 transition-colors hover:bg-white/[0.015] md:py-10"
          >
            {/* Animated electric-cyan top progress bar */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                duration: 0.9,
                delay: 0.1 + index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute top-[-1px] start-0 h-[1px] w-full origin-left bg-gradient-to-r from-[#00c2ff] via-[#0099ff]/60 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-100 rtl:origin-right rtl:bg-gradient-to-l"
              aria-hidden="true"
            />

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center md:gap-8">
              <div className="flex items-baseline gap-6 md:gap-10">
                <span className="text-[13px] font-medium tracking-[0.2em] text-[#00c2ff]" dir="ltr">
                  {cap.index}
                </span>
                <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.015em] text-white transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 sm:text-[32px]">
                  {cap.title}
                </h3>
              </div>

              <div className="flex items-center justify-between gap-6 md:max-w-[460px] md:justify-end">
                <p className="text-[15px] leading-[1.6] text-white/60 transition-colors group-hover:text-white/80">
                  {cap.description}
                </p>
                <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00c2ff]" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
