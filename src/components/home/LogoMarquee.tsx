"use client";

import { CLIENTS } from "@/data/site";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function LogoMarquee() {
  const { t } = useLanguage();
  const trackItems = [...CLIENTS, ...CLIENTS];

  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] py-16 md:py-20">
      <div className="mb-10 flex justify-center px-6">
        <Eyebrow centered trailingDot>
          {t.marquee.eyebrow}
        </Eyebrow>
      </div>

      <div className="marquee-mask relative overflow-hidden" dir="ltr">
        <div className="marquee-track items-center gap-16 md:gap-24">
          {trackItems.map((client, idx) => (
            <span
              key={`${client}-${idx}`}
              className="select-none text-[18px] font-semibold tracking-[0.28em] text-white/85 transition-colors hover:text-[#00c2ff] sm:text-[22px]"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
