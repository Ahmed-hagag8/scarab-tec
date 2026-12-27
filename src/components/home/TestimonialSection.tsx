"use client";

import { motion } from "framer-motion";
import { TESTIMONIAL } from "@/data/site";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function TestimonialSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] px-6 pb-16 pt-24 md:px-10 md:pb-20 md:pt-32">
      <div className="relative mx-auto max-w-[980px] text-center">
        <span
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/3 select-none font-serif text-[220px] leading-none text-white/[0.04] sm:text-[320px]"
          aria-hidden="true"
        >
          &ldquo;
        </span>

        <div className="relative z-10">
          <Eyebrow centered>{t.testimonial.eyebrow}</Eyebrow>

          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 text-[26px] font-medium leading-[1.35] tracking-[-0.015em] text-white sm:text-[36px] lg:text-[44px]"
            style={{ textWrap: "balance" }}
          >
            &ldquo;{t.testimonial.quote}&rdquo;
          </motion.blockquote>

          <div className="mx-auto my-10 h-px w-10 bg-white/25" aria-hidden="true" />

          <div className="text-[16px] font-semibold text-white" dir="ltr">
            {TESTIMONIAL.author}
          </div>
          <div className="mt-1.5 text-[12px] font-medium tracking-[0.16em] text-white/45">
            {t.testimonial.role}
          </div>
        </div>
      </div>
    </section>
  );
}
