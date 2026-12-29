"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";
import { ABOUT_CONTENT } from "@/data/about";

export function WhyChooseSection() {
  const { lang } = useLanguage();
  const c = ABOUT_CONTENT[lang].whyChoose;
  const isRtl = lang === "ar";
  const gridRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 0.78", "end 0.58"],
  });

  // Main spine fills smoothly as user scrolls through the rows
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Group items into pairs (2 cards per row)
  const rows: (typeof c.items)[] = [];
  for (let i = 0; i < c.items.length; i += 2) {
    rows.push(c.items.slice(i, i + 2));
  }

  return (
    <section className="overflow-x-clip border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          >
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-white rtl:tracking-normal sm:mt-5 sm:text-[48px] lg:text-[54px]">
              {c.title}
            </h2>
          </motion.div>
        </div>

        <div ref={gridRef} className="relative mt-10 sm:mt-16">
          {/* Desktop center spine track */}
          <div
            className="pointer-events-none absolute top-6 bottom-6 left-1/2 hidden w-[2px] -translate-x-1/2 rounded-full bg-white/[0.08] md:block"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: spineScaleY }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#3ce7ff] via-[#00c2ff] to-[#0077ff] shadow-[0_0_16px_rgba(0,194,255,0.75)]"
            />
          </div>

          {/* Mobile start-edge spine track */}
          <div
            className="pointer-events-none absolute top-4 bottom-4 start-[9px] w-[2px] rounded-full bg-white/[0.08] md:hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: spineScaleY }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#3ce7ff] via-[#00c2ff] to-[#0077ff] shadow-[0_0_12px_rgba(0,194,255,0.65)]"
            />
          </div>

          {/* Connected rows (2 cards per row on md+) */}
          <div className="space-y-6 md:space-y-10">
            {rows.map((pair, rowIdx) => {
              const rowStart = rowIdx / rows.length;
              return (
                <div
                  key={`row-${rowIdx}`}
                  className="relative grid grid-cols-1 gap-6 ps-8 md:grid-cols-2 md:gap-20 md:ps-0"
                >
                  {/* Center row node on desktop */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0.35 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3ce7ff]/70 bg-[#06090f] shadow-[0_0_18px_rgba(0,194,255,0.6)] md:flex"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#3ce7ff]" />
                  </motion.div>

                  {pair.map((item, colIdx) => {
                    const idx = rowIdx * 2 + colIdx;
                    const isFirstInRow = colIdx === 0;
                    const slideFrom =
                      isFirstInRow ? (isRtl ? 28 : -28) : isRtl ? -28 : 28;

                    return (
                      <div key={item.title} className="relative">
                        {/* Mobile node dot connecting to start-edge spine */}
                        <span
                          className="pointer-events-none absolute -start-[28px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#3ce7ff]/70 bg-[#06090f] md:hidden"
                          aria-hidden="true"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3ce7ff]" />
                        </span>

                        {/* Desktop horizontal branch connector from card to center spine */}
                        <motion.span
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.65,
                            delay: rowStart * 0.2 + 0.12 + colIdx * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`pointer-events-none absolute top-1/2 hidden h-[1.5px] w-10 -translate-y-1/2 bg-gradient-to-r md:block ${
                            isFirstInRow
                              ? "-end-10 origin-right from-transparent to-[#3ce7ff]/80 rtl:origin-left rtl:bg-gradient-to-l"
                              : "-start-10 origin-left from-[#3ce7ff]/80 to-transparent rtl:origin-right rtl:bg-gradient-to-l"
                          }`}
                          aria-hidden="true"
                        />

                        <motion.div
                          initial={{ opacity: 0, x: slideFrom }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.08 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.08 + colIdx * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="group relative h-full overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0a0f18]/88 p-5 transition-colors duration-300 hover:border-[#00c2ff]/50 hover:bg-[#0b1320] sm:p-7"
                        >
                          {/* Hover fill sweep */}
                          <div
                            className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#00c2ff]/[0.07] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l"
                            aria-hidden="true"
                          />

                          <div className="relative z-10 flex items-start gap-3.5 sm:gap-4">
                            <div className="flex flex-col items-center gap-1.5 pt-0.5">
                              <span
                                className="text-[11px] font-semibold tracking-[0.16em] text-[#3ce7ff]/80 transition-colors group-hover:text-[#3ce7ff]"
                                dir="ltr"
                              >
                                0{idx + 1}
                              </span>
                              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#00c2ff] transition-transform duration-300 group-hover:scale-110" />
                            </div>
                            <div className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                              <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-white sm:text-[20px]">
                                {item.title}
                              </h3>
                              <p className="mt-1.5 text-[14.5px] leading-[1.65] text-white/62 transition-colors group-hover:text-white/80 sm:mt-2 sm:text-[15px]">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
