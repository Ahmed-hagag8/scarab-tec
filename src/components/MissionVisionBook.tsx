"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Compass, Target } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";

interface PageWriterProps {
  headerLabel: string;
  title: string;
  body: string;
  icon: "mission" | "vision";
  isRtl: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}

function PageWriter({
  headerLabel,
  title,
  body,
  icon,
  isRtl,
  progress,
  range,
}: PageWriterProps) {
  const [start, end] = range;
  const words = body.trim().split(/\s+/);
  const Icon = icon === "mission" ? Target : Compass;

  const paraRef = useRef<HTMLParagraphElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const penElRef = useRef<HTMLSpanElement | null>(null);
  const lastIdxRef = useRef<number>(-1);
  const lastVisibleRef = useRef<boolean>(false);
  const [activeIdx, setActiveIdx] = useState<number>(-1);

  const positionPen = (idx: number, visible: boolean) => {
    const penEl = penElRef.current;
    if (!penEl) return;
    if (!visible || idx < 0) {
      if (lastVisibleRef.current) {
        penEl.style.opacity = "0";
        lastVisibleRef.current = false;
      }
      return;
    }
    const el = wordRefs.current[idx];
    if (!el) return;
    const x = Math.round(isRtl ? el.offsetLeft : el.offsetLeft + el.offsetWidth);
    const y = Math.round(el.offsetTop + el.offsetHeight * 0.55 - 26);
    penEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (!lastVisibleRef.current) {
      penEl.style.opacity = "1";
      lastVisibleRef.current = true;
    }
  };

  useMotionValueEvent(progress, "change", (latest) => {
    if (latest < start - 0.02 || latest > end + 0.02) {
      const targetIdx = latest > end + 0.02 ? words.length - 1 : -1;
      if (lastIdxRef.current !== targetIdx) {
        lastIdxRef.current = targetIdx;
        setActiveIdx(targetIdx);
      }
      positionPen(-1, false);
      return;
    }

    const t = Math.max(0, Math.min(1, (latest - start) / (end - start)));
    const idx = Math.min(words.length - 1, Math.floor(t * words.length));
    if (lastIdxRef.current !== idx) {
      lastIdxRef.current = idx;
      setActiveIdx(idx);
      positionPen(idx, true);
    }
  });

  useEffect(() => {
    const onResize = () => {
      if (lastIdxRef.current >= 0 && lastVisibleRef.current) {
        positionPen(lastIdxRef.current, true);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  });

  return (
    <div
      className="relative flex h-full w-full flex-col justify-start overflow-hidden rounded-e-[18px] rounded-s-[6px] border border-[#00c2ff]/25 bg-[#0a101b] p-6 shadow-[inset_0_0_50px_rgba(0,0,0,0.65)] sm:rounded-e-[20px] sm:p-10 lg:p-14"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(148,184,230,0.05) 35px, rgba(148,184,230,0.05) 36px)",
      }}
    >
      {/* Top cyan accent edge */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3ce7ff]/65 to-transparent"
        aria-hidden="true"
      />

      {/* Binding crease shadow */}
      <div
        className={`pointer-events-none absolute top-0 bottom-0 w-10 ${
          isRtl
            ? "right-0 bg-gradient-to-l from-black/65 to-transparent"
            : "left-0 bg-gradient-to-r from-black/65 to-transparent"
        }`}
        aria-hidden="true"
      />

      {/* Silk cyan bookmark ribbon */}
      <div
        className={`pointer-events-none absolute top-0 z-20 h-10 w-3.5 rounded-b-[3px] bg-gradient-to-b from-[#3ce7ff] to-[#0066cc] shadow-[0_6px_18px_rgba(0,194,255,0.55)] ${
          isRtl ? "left-8" : "right-8"
        }`}
        style={{
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 50% 78%, 0% 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Page Header */}
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00c2ff]/35 bg-[#00c2ff]/[0.1] text-[#3ce7ff] sm:h-12 sm:w-12">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#3ce7ff] uppercase rtl:tracking-normal">
              {headerLabel}
            </span>
            <h3 className="mt-0.5 text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-white rtl:tracking-normal sm:text-[32px] lg:text-[38px]">
              {title}
            </h3>
          </div>
        </div>

        {/* Hairline divider */}
        <div className="mt-6 h-px w-full bg-gradient-to-r from-[#00c2ff]/30 via-white/[0.08] to-transparent rtl:bg-gradient-to-l sm:mt-7" />

        {/* Written text with live Scarab Tec logo pen */}
        <p
          ref={paraRef}
          className="relative mt-6 min-h-[150px] text-[17px] leading-[1.9] text-white/90 sm:mt-8 sm:min-h-[175px] sm:text-[21px] lg:text-[24px]"
        >
          {words.map((word, idx) => {
            const revealed = idx <= activeIdx;
            const isWritingNow = idx === activeIdx && activeIdx < words.length - 1;
            return (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className={`inline-block me-[0.26em] transition-opacity duration-200 ${
                  revealed ? "opacity-100" : "opacity-[0.09]"
                } ${isWritingNow ? "text-[#7bf0ff]" : "text-white/90"}`}
              >
                {word}
              </span>
            );
          })}

          {/* Gliding Scarab Tec logo pen nib — updated directly via DOM ref for 60fps */}
          <span
            ref={penElRef}
            aria-hidden="true"
            className="pointer-events-none absolute z-30 flex items-center transition-[transform,opacity] duration-150 ease-out will-change-transform"
            style={{
              left: 0,
              top: 0,
              opacity: 0,
              transform: "translate3d(0px, 0px, 0)",
            }}
          >
            <span className="relative flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#3ce7ff]/75 bg-[#06090f]/95 shadow-[0_0_22px_rgba(0,194,255,0.85)]">
              <Image
                src="/images/scarab-icon.png"
                alt="Scarab Tec"
                width={22}
                height={22}
                className="h-[22px] w-[22px] object-contain drop-shadow-[0_0_8px_rgba(60,231,255,0.9)]"
              />
              <span className="absolute -bottom-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 rounded-[1px] bg-[#3ce7ff] shadow-[0_0_10px_#3ce7ff]" />
            </span>
          </span>
        </p>
      </div>
    </div>
  );
}

interface MissionVisionBookProps {
  eyebrow: string;
  missionTitle: string;
  missionBody: string;
  visionTitle: string;
  visionBody: string;
  isRtl: boolean;
}

export function MissionVisionBook({
  eyebrow,
  missionTitle,
  missionBody,
  visionTitle,
  visionBody,
  isRtl,
}: MissionVisionBookProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const flipDir = isRtl ? 1 : -1;

  // Hardcover opens: 0.04 -> 0.17
  const coverRotateY = useTransform(
    scrollYProgress,
    [0.04, 0.17],
    [0, 102 * flipDir]
  );
  const coverOpacity = useTransform(scrollYProgress, [0.11, 0.18], [1, 0]);
  const coverScale = useTransform(scrollYProgress, [0.04, 0.18], [1, 0.96]);

  // Page 1 (Our Mission): written 0.18 -> 0.49, flips out 0.51 -> 0.62
  const page1RotateY = useTransform(
    scrollYProgress,
    [0.51, 0.62],
    [0, 96 * flipDir]
  );
  const page1Opacity = useTransform(scrollYProgress, [0.56, 0.63], [1, 0]);
  const page1Scale = useTransform(scrollYProgress, [0.51, 0.63], [1, 0.94]);

  // Page 2 (Our Vision): flips in 0.55 -> 0.64, written 0.64 -> 0.95
  const page2RotateY = useTransform(
    scrollYProgress,
    [0.55, 0.64],
    [-92 * flipDir, 0]
  );
  const page2Opacity = useTransform(scrollYProgress, [0.55, 0.63], [0, 1]);
  const page2Scale = useTransform(scrollYProgress, [0.55, 0.64], [0.95, 1]);

  // 3-step indicator dots (Cover · Mission · Vision)
  const dot0Opacity = useTransform(scrollYProgress, [0, 0.12, 0.2], [1, 1, 0.3]);
  const dot1Opacity = useTransform(
    scrollYProgress,
    [0.12, 0.2, 0.52, 0.6],
    [0.3, 1, 1, 0.3]
  );
  const dot2Opacity = useTransform(scrollYProgress, [0.52, 0.62, 1], [0.3, 1, 1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] border-b border-white/[0.08] sm:h-[330vh]"
    >
      {/* Always-readable semantic Mission & Vision copy for search crawlers & screen readers */}
      <div className="sr-only">
        <h2>{eyebrow}</h2>
        <h3>{missionTitle}</h3>
        <p>{missionBody}</p>
        <h3>{visionTitle}</h3>
        <p>{visionBody}</p>
      </div>

      <div className="sticky top-0 flex h-[100svh] isolate flex-col items-center justify-center overflow-hidden px-4 sm:px-6 md:px-10">
        {/* Ambient radial glow behind book */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0, 194, 255, 0.18) 0%, rgba(6, 9, 15, 0) 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[920px]">
          <div className="mb-5 flex items-center justify-between sm:mb-7">
            <Eyebrow>{eyebrow}</Eyebrow>
            <div className="flex items-center gap-2" aria-hidden="true">
              <motion.span
                style={{ opacity: dot0Opacity }}
                className="h-1.5 w-4 rounded-full bg-[#3ce7ff] shadow-[0_0_8px_rgba(0,194,255,0.75)]"
              />
              <motion.span
                style={{ opacity: dot1Opacity }}
                className="h-1.5 w-6 rounded-full bg-[#3ce7ff] shadow-[0_0_8px_rgba(0,194,255,0.75)]"
              />
              <motion.span
                style={{ opacity: dot2Opacity }}
                className="h-1.5 w-6 rounded-full bg-[#3ce7ff] shadow-[0_0_8px_rgba(0,194,255,0.75)]"
              />
            </div>
          </div>

          {/* Real 3D Hardcover Book Container */}
          <div
            className="relative h-[430px] w-full sm:h-[465px] lg:h-[500px]"
            style={{ perspective: "1900px" }}
          >
            {/* Outer thick hardcover base + spine bar */}
            <div
              className={`pointer-events-none absolute top-0 bottom-0 z-40 w-4 rounded-s-[10px] border border-[#00c2ff]/35 bg-gradient-to-b from-[#0b1524] via-[#060c16] to-[#0b1524] shadow-[inset_0_0_14px_rgba(0,194,255,0.2)] sm:w-5 ${
                isRtl ? "right-0 rounded-s-none rounded-e-[10px]" : "left-0"
              }`}
              aria-hidden="true"
            />

            {/* Realistic stacked paper thickness on the fore-edge & bottom */}
            <div
              className={`pointer-events-none absolute top-2 bottom-2 z-0 w-2.5 border border-[#00c2ff]/12 bg-[repeating-linear-gradient(to_right,rgba(190,215,245,0.12)_0px,rgba(190,215,245,0.12)_1px,rgba(10,16,28,0.95)_1px,rgba(10,16,28,0.95)_3px)] ${
                isRtl ? "-left-2 rounded-l-[6px]" : "-right-2 rounded-r-[6px]"
              }`}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-2.5 left-4 right-3 z-0 h-3 rounded-b-[14px] border border-t-0 border-white/[0.1] bg-[repeating-linear-gradient(to_bottom,rgba(190,215,245,0.1)_0px,rgba(190,215,245,0.1)_1px,rgba(7,11,20,0.98)_1px,rgba(7,11,20,0.98)_3px)]"
              aria-hidden="true"
            />

            {/* SLIDE 2: Our Vision (underneath Page 1) */}
            <motion.div
              style={{
                rotateY: page2RotateY,
                opacity: page2Opacity,
                scale: page2Scale,
                transformOrigin: isRtl ? "right center" : "left center",
                backfaceVisibility: "hidden",
              }}
              className={`absolute inset-0 z-10 rounded-e-[22px] rounded-s-[10px] bg-[#06090f] p-1.5 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.92),0_0_50px_-28px_rgba(0,194,255,0.38)] sm:rounded-e-[26px] sm:p-2 ${
                isRtl ? "pr-4 sm:pr-5" : "pl-4 sm:pl-5"
              }`}
            >
              <PageWriter
                headerLabel={
                  isRtl ? "SCARAB TEC · رؤيتنا" : "SCARAB TEC · OUR VISION"
                }
                title={visionTitle}
                body={visionBody}
                icon="vision"
                isRtl={isRtl}
                progress={scrollYProgress}
                range={[0.64, 0.95]}
              />
            </motion.div>

            {/* SLIDE 1: Our Mission */}
            <motion.div
              style={{
                rotateY: page1RotateY,
                opacity: page1Opacity,
                scale: page1Scale,
                transformOrigin: isRtl ? "right center" : "left center",
                backfaceVisibility: "hidden",
              }}
              className={`absolute inset-0 z-20 rounded-e-[22px] rounded-s-[10px] bg-[#06090f] p-1.5 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.92),0_0_50px_-28px_rgba(0,194,255,0.38)] sm:rounded-e-[26px] sm:p-2 ${
                isRtl ? "pr-4 sm:pr-5" : "pl-4 sm:pl-5"
              }`}
            >
              <PageWriter
                headerLabel={
                  isRtl ? "SCARAB TEC · رسالتنا" : "SCARAB TEC · OUR MISSION"
                }
                title={missionTitle}
                body={missionBody}
                icon="mission"
                isRtl={isRtl}
                progress={scrollYProgress}
                range={[0.18, 0.49]}
              />
            </motion.div>

            {/* FRONT HARDCOVER: Embossed Scarab Tec name + glowing logo */}
            <motion.div
              style={{
                rotateY: coverRotateY,
                opacity: coverOpacity,
                scale: coverScale,
                transformOrigin: isRtl ? "right center" : "left center",
                backfaceVisibility: "hidden",
              }}
              className={`absolute inset-0 z-30 flex flex-col items-center justify-center overflow-hidden rounded-e-[22px] rounded-s-[10px] border border-[#00c2ff]/40 bg-[radial-gradient(ellipse_at_50%_40%,#0e1d33_0%,#070d17_55%,#04070d_100%)] p-8 text-center shadow-[0_38px_100px_-26px_rgba(0,0,0,0.95),inset_0_0_60px_rgba(0,194,255,0.12)] sm:rounded-e-[26px] sm:p-12 ${
                isRtl ? "pr-6 sm:pr-12" : "pl-6 sm:pl-12"
              }`}
            >
              {/* Embossed gold/cyan-foil inner border frame */}
              <div
                className="pointer-events-none absolute inset-4 rounded-e-[14px] rounded-s-[6px] border border-[#3ce7ff]/28 sm:inset-6"
                aria-hidden="true"
              />
              {/* Metallic foil corner brackets */}
              <span
                className="pointer-events-none absolute top-6 left-8 h-5 w-5 border-t-2 border-l-2 border-[#3ce7ff]/70 sm:top-8 sm:left-10"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute top-6 right-8 h-5 w-5 border-t-2 border-r-2 border-[#3ce7ff]/70 sm:top-8 sm:right-10"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-6 left-8 h-5 w-5 border-b-2 border-l-2 border-[#3ce7ff]/70 sm:bottom-8 sm:left-10"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-6 right-8 h-5 w-5 border-b-2 border-r-2 border-[#3ce7ff]/70 sm:bottom-8 sm:right-10"
                aria-hidden="true"
              />

              {/* Subtle cover spine crease */}
              <div
                className={`pointer-events-none absolute top-0 bottom-0 w-px bg-[#3ce7ff]/35 ${
                  isRtl ? "right-7 sm:right-9" : "left-7 sm:left-9"
                }`}
                aria-hidden="true"
              />

              {/* Glowing embossed Scarab Tec logo medallion */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#3ce7ff]/50 bg-[radial-gradient(circle,rgba(0,194,255,0.22)_0%,rgba(6,9,15,0.92)_75%)] shadow-[0_0_50px_rgba(0,194,255,0.35)] sm:h-28 sm:w-28">
                <Image
                  src="/images/scarab-icon.png"
                  alt="Scarab Tec"
                  width={68}
                  height={68}
                  className="h-14 w-14 object-contain drop-shadow-[0_0_16px_rgba(60,231,255,0.85)] sm:h-[68px] sm:w-[68px]"
                />
              </div>

              {/* Cover Brand Title */}
              <div
                className="mt-7 text-[28px] font-bold tracking-[0.22em] text-white sm:text-[38px]"
                dir="ltr"
              >
                <span className="text-brand-gradient-animated">
                  SCARAB TEC
                </span>
              </div>

              <div className="mt-3 h-px w-24 bg-gradient-to-r from-transparent via-[#3ce7ff]/70 to-transparent" />

              <p className="mt-4 text-[12px] font-medium tracking-[0.24em] text-white/55 uppercase rtl:tracking-normal sm:text-[13px]">
                {isRtl ? "رسالتنا · رؤيتنا" : "OUR MISSION · OUR VISION"}
              </p>

              <span className="mt-8 text-[11px] font-medium tracking-[0.18em] text-[#3ce7ff]/75 uppercase rtl:tracking-normal">
                {isRtl ? "مرّر للأسفل لفتح الكتاب" : "Scroll to open"}
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
