"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";
import { ABOUT_CONTENT } from "@/data/about";

export function WhyChooseSection() {
  const { lang } = useLanguage();
  const c = ABOUT_CONTENT[lang].whyChoose;

  return (
    <section className="border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h2 className="mt-5 text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[54px]">
          {c.title}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-x-14 md:grid-cols-2">
          {c.items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: (idx % 2) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative border-t border-white/[0.08] py-8"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.08 + idx * 0.04 }}
                className="pointer-events-none absolute top-[-1px] start-0 h-[1px] w-full origin-left bg-gradient-to-r from-[#00c2ff]/60 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100 rtl:origin-right rtl:bg-gradient-to-l"
                aria-hidden="true"
              />
              <div className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#00c2ff]" />
                <div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-white/62">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
