"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pt-[64px] pb-20 text-center sm:px-6 sm:pb-16"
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
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="relative aspect-[16/9] w-[520px] sm:w-[760px] lg:w-[980px]"
          style={{
            maskImage:
              "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.5) 72%, transparent 94%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.5) 72%, transparent 94%)",
          }}
        >
          <Image
            src="/images/scarab-3d-blue.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 520px, (max-width: 1024px) 760px, 980px"
            className="object-contain opacity-55 mix-blend-screen"
          />
        </motion.div>
      </motion.div>

      {/* Soft center scrim only — leaves outer code tokens sharp */}
      <div
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse 42% 36% at 50% 50%, rgba(6, 9, 15, 0.38) 0%, rgba(6, 9, 15, 0) 75%)",
        }}
        aria-hidden="true"
      />

      {/* Foreground copy */}
      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Eyebrow centered>{t.hero.eyebrow}</Eyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-[920px] text-[36px] font-semibold leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.92)] rtl:leading-[1.2] rtl:tracking-normal sm:text-[64px] lg:text-[92px]"
          style={{ textWrap: "balance" }}
        >
          {t.hero.titleStart}{" "}
          <span className="text-brand-gradient">{t.hero.titleAccent}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-[560px] text-[16px] font-normal leading-[1.55] text-white/75 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] sm:text-[18px]"
          style={{ textWrap: "balance" }}
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <Link href="/contact" className="pill-btn group">
            <span>{t.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white rtl:rotate-180" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 sm:bottom-8 sm:flex"
        aria-hidden="true"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/45">
          Scroll
        </span>
        <motion.div
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-px origin-top bg-gradient-to-b from-[#00c2ff] to-transparent"
        />
      </motion.div>
    </section>
  );
}
