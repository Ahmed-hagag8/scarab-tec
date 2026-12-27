"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { STATS } from "@/data/site";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

function CountUpNumber({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div
      ref={ref}
      dir="ltr"
      className="inline-block text-[48px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[62px] lg:text-[72px]"
    >
      {display}
      {suffix && <span className="text-[#00c2ff]">{suffix}</span>}
    </div>
  );
}

export function StatsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative border-y border-white/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
        <Eyebrow>{t.stats.eyebrow}</Eyebrow>

        <div className="mt-14 grid grid-cols-2 divide-white/[0.08] md:grid-cols-4 md:divide-x rtl:md:divide-x-reverse">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-6 ${idx > 0 ? "md:ps-10" : ""} ${
                idx < STATS.length - 1 ? "md:pe-6" : ""
              }`}
            >
              <CountUpNumber value={stat.value} suffix={stat.suffix} />
              <div className="mt-4 text-[12px] font-medium tracking-[0.14em] text-white/55">
                {t.stats.labels[idx] ?? stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
