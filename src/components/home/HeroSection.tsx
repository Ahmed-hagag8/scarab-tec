"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";

export function HeroSection() {
  const { t } = useLanguage();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const sculptureX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const sculptureY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const sculptureRotate = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-14 text-center sm:px-6 sm:pt-16 sm:pb-16"
    >
      {/* Ambient cyan-blue radial glow behind 3D Scarab logo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 48% at 50% 48%, rgba(0, 194, 255, 0.16) 0%, rgba(6, 9, 15, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Centered 3D Scarab Tec logo sculpture with pointer parallax */}
      <motion.div
        style={{ x: sculptureX, y: sculptureY, rotate: sculptureRotate }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 z-2 flex items-center justify-center will-change-transform"
        aria-hidden="true"
      >
        <div
          className="relative aspect-video w-[92vw] max-w-[480px] sm:w-190 sm:max-w-none lg:w-245"
          style={{
            maskImage:
              "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.5) 72%, transparent 94%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.5) 72%, transparent 94%)",
          }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src="/images/scarab-3d-blue.jpg"
              alt="Scarab Tec (Scarab Tech) 3D glowing emblem"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 520px, (max-width: 1024px) 760px, 980px"
              className="object-contain opacity-55 mix-blend-screen"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Soft center scrim only — leaves outer code tokens sharp */}
      <div
        className="pointer-events-none absolute inset-0 z-3"
        style={{
          background:
            "radial-gradient(ellipse 42% 36% at 50% 50%, rgba(6, 9, 15, 0.38) 0%, rgba(6, 9, 15, 0) 75%)",
        }}
        aria-hidden="true"
      />

      {/* Foreground copy — kinetic curtain mask reveal */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <Eyebrow centered>{t.hero.eyebrow}</Eyebrow>
        </motion.div>

        <h1
          className="mt-5 max-w-290 text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.92)] rtl:leading-[1.2] rtl:tracking-normal sm:mt-7 sm:text-[52px] rtl:sm:text-[60px] lg:text-[66px] rtl:lg:text-[84px] xl:text-[74px] rtl:xl:text-[92px]"
          style={{ textWrap: "balance" }}
        >
          <span className="block overflow-hidden py-0.5">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1.15, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="block lg:whitespace-nowrap"
            >
              {t.hero.titleStart}
            </motion.span>
          </span>
          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1.25, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="text-brand-gradient-animated block lg:whitespace-nowrap"
            >
              {t.hero.titleAccent}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-170 text-[15px] font-normal leading-[1.62] text-white/75 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] sm:mt-7 sm:text-[18px]"
          style={{ textWrap: "balance" }}
        >
          {t.hero.description}
        </motion.p>
      </div>
    </section>
  );
}
