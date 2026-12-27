"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CodeFieldCanvas } from "@/components/CodeFieldCanvas";
import { Eyebrow } from "@/components/Eyebrow";

interface PageHeroProps {
  eyebrow?: string;
  topLeft?: React.ReactNode;
  topRight?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  logoSrc?: string;
  logoAlt?: string;
}

export function PageHero({
  eyebrow,
  topLeft,
  topRight,
  title,
  description,
  actions,
  logoSrc = "/images/scarab-3d-blue.jpg",
  logoAlt = "Scarab Tec 3D logo",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] pt-[64px]">
      {/* Sharp animated coding background */}
      <CodeFieldCanvas density={50} className="z-0 opacity-75" />

      {/* Ambient cyan-blue glow on right side behind the 3D Scarab */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 40% 58% at 78% 54%, rgba(0, 194, 255, 0.16) 0%, rgba(6, 9, 15, 0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-14 md:px-10 md:pb-24 md:pt-16">
        {/* Top editorial hairline row */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-center">
          <div>{topLeft ?? (eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null)}</div>
          {topRight && (
            <div className="text-[13px] font-medium tracking-[0.14em] text-white/60">
              {topRight}
            </div>
          )}
        </div>

        {/* Open asymmetric split: headline left, 3D Scarab logo right */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h1
              className="text-[40px] font-semibold leading-[1.03] tracking-[-0.02em] text-white sm:text-[56px] lg:text-[72px]"
              style={{ textWrap: "balance" }}
            >
              {title}
            </h1>

            {description && (
              <p className="mt-6 max-w-[540px] text-[16px] leading-[1.6] text-white/68 sm:text-[18px]">
                {description}
              </p>
            )}

            {actions && (
              <div className="mt-9 flex flex-wrap items-center gap-5">
                {actions}
              </div>
            )}
          </motion.div>

          {/* Floating 3D Scarab Tec logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[16/9] w-full max-w-[540px]"
              style={{
                maskImage:
                  "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 94%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 46% 62% at 50% 50%, rgba(0,0,0,1) 44%, rgba(0,0,0,0.45) 74%, transparent 94%)",
              }}
            >
              <Image
                src={logoSrc}
                alt={logoAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-contain mix-blend-screen"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
