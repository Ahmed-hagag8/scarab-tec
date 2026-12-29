"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

interface FocusWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function FocusWord({ word, progress, range }: FocusWordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block me-[0.26em] text-white"
    >
      {word}
    </motion.span>
  );
}

export function ApproachSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const logoScale = useTransform(scrollYProgress, [0, 1], [0.84, 1.12]);
  const logoOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.85, 1],
    [0.25, 0.52, 0.52, 0.35]
  );
  const ringScale = useTransform(scrollYProgress, [0, 1], [0.78, 1.16]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const subtitleOpacity = useTransform(scrollYProgress, [0.62, 0.88], [0, 1]);
  const subtitleY = useTransform(scrollYProgress, [0.62, 0.88], [18, 0]);
  const headingScale = useTransform(scrollYProgress, [0, 0.65], [0.94, 1]);

  const words = t.approach.words;

  return (
    <section ref={containerRef} className="relative h-[155vh] sm:h-[195vh] lg:h-[220vh]">
      <div className="sticky top-0 flex h-[100svh] isolate flex-col items-center justify-center overflow-hidden px-5 text-center sm:px-6">
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0, 194, 255, 0.16) 0%, rgba(6, 9, 15, 0) 56%)",
          }}
          aria-hidden="true"
        />

        <motion.div
          style={{ scale: ringScale, rotate: ringRotate }}
          className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="relative h-[280px] w-[280px] rounded-full border border-white/[0.08] sm:h-[460px] sm:w-[460px] lg:h-[560px] lg:w-[560px]">
            <div className="absolute inset-4 rounded-full border border-[#00c2ff]/22" />
            <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#3ce7ff] shadow-[0_0_12px_rgba(0,194,255,0.9)]" />
            <div className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/60" />
          </div>
        </motion.div>

        <motion.div
          style={{ scale: logoScale, opacity: logoOpacity }}
          className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
          aria-hidden="true"
        >
          <div
            className="relative aspect-[16/9] w-[88vw] max-w-[420px] sm:w-[680px] sm:max-w-none lg:w-[860px]"
            style={{
              maskImage:
                "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.45) 72%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.45) 72%, transparent 92%)",
            }}
          >
            <Image
              src="/images/scarab-3d-blue.jpg"
              alt="Scarab Technology 3D brand symbol"
              fill
              sizes="(max-width: 640px) 460px, (max-width: 1024px) 680px, 860px"
              className="object-contain mix-blend-screen"
            />
          </div>
        </motion.div>

        <div
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{
            background:
              "radial-gradient(ellipse 42% 36% at 50% 50%, rgba(6, 9, 15, 0.24) 0%, rgba(6, 9, 15, 0) 75%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[960px]">
          <Eyebrow centered>{t.approach.eyebrow}</Eyebrow>

          <motion.h2
            style={{ textWrap: "balance", scale: headingScale }}
            className="mt-5 text-[27px] font-semibold leading-[1.15] tracking-[-0.02em] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] rtl:leading-[1.3] rtl:tracking-normal sm:mt-8 sm:text-[52px] lg:text-[68px]"
          >
            {words.map((word, idx) => {
              const start = 0.05 + (idx / words.length) * 0.56;
              const end = start + 0.14;
              return (
                <FocusWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, Math.min(0.8, end)]}
                />
              );
            })}
          </motion.h2>

          <motion.p
            style={{ opacity: subtitleOpacity, y: subtitleY }}
            className="mx-auto mt-5 max-w-[560px] text-[15px] leading-[1.62] text-white/75 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] sm:mt-8 sm:text-[18px]"
          >
            {t.approach.subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
