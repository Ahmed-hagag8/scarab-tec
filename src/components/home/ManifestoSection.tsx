"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

interface RevealWordProps {
  text: string;
  accent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}

function RevealWord({ text, accent, progress, range }: RevealWordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block me-[0.26em] transition-colors ${
        accent ? "text-[#00c2ff]" : "text-white"
      }`}
    >
      {text}
    </motion.span>
  );
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "center 0.38"],
  });

  const words = t.manifesto.words;

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-36"
    >
      <Eyebrow>{t.manifesto.eyebrow}</Eyebrow>

      <h2 className="mt-6 max-w-[1160px] text-[25px] font-medium leading-[1.34] tracking-[-0.015em] rtl:tracking-normal sm:mt-10 sm:text-[42px] sm:leading-[1.28] lg:text-[56px]">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = start + 1 / words.length;
          return (
            <RevealWord
              key={`${word.text}-${index}`}
              text={word.text}
              accent={word.accent}
              progress={scrollYProgress}
              range={[start, Math.min(1, end + 0.08)]}
            />
          );
        })}
      </h2>
    </section>
  );
}
