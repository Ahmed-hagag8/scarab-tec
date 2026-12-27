"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function ProcessSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useLanguage();
  const steps = t.process.steps;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const count = steps.length;
    const clamped = Math.min(0.9999, Math.max(0, latest));
    const nextIndex = Math.floor(clamped * count);
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  const handleStepClick = (index: number) => {
    setActiveIndex(index);
    const el = containerRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const targetY = top + (index / steps.length + 0.08) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <section
      ref={containerRef}
      className="relative h-[320vh] w-full"
      aria-label={t.process.eyebrow}
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10">
          <Eyebrow>{t.process.eyebrow}</Eyebrow>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left/Start vertical step list with scroll progress rail */}
            <div className="relative flex flex-col border-s border-white/[0.08] lg:col-span-4">
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="pointer-events-none absolute top-0 start-[-1px] h-full w-[1px] origin-top bg-[#00c2ff]/40"
                aria-hidden="true"
              />

              {steps.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={step.index}
                    type="button"
                    onClick={() => handleStepClick(index)}
                    className={`relative flex cursor-pointer items-center gap-5 px-6 py-5 text-start transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-white/40 hover:text-white/75"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="process-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 32,
                        }}
                        className="absolute top-0 start-[-1px] h-full w-[2px] bg-[#00c2ff] shadow-[0_0_12px_rgba(0,194,255,0.85)]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`text-[13px] font-medium tracking-[0.2em] ${
                        isActive ? "text-[#00c2ff]" : "text-white/35"
                      }`}
                      dir="ltr"
                    >
                      {step.index}
                    </span>
                    <span className="text-[20px] font-medium tracking-[-0.01em] sm:text-[22px]">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right/End active step detail + giant watermark numeral */}
            <div className="relative flex min-h-[260px] flex-col justify-center lg:col-span-8 lg:ps-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeStep.index}-${activeStep.title}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 max-w-[580px]"
                >
                  <div className="text-[13px] font-medium tracking-[0.18em] text-[#00c2ff]">
                    {t.process.stepLabel} {activeStep.index} / 04
                  </div>
                  <h3 className="mt-4 text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-[52px]">
                    {activeStep.title}
                  </h3>
                  <p className="mt-6 text-[17px] leading-[1.7] text-white/70 sm:text-[18px]">
                    {activeStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.span
                  key={`wm-${activeStep.index}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute end-0 top-1/2 -translate-y-1/2 select-none text-[180px] font-semibold leading-none tracking-[-0.04em] text-white/[0.035] sm:text-[260px] lg:text-[320px]"
                  aria-hidden="true"
                  dir="ltr"
                >
                  {activeStep.index}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
