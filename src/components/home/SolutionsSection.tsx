"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Building2,
  Cloud,
  Code2,
  Smartphone,
  Users,
} from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { useLanguage } from "@/components/LanguageProvider";
import { ABOUT_CONTENT } from "@/data/about";

const SOLUTION_ICONS = [Code2, Building2, Users, Cloud, Smartphone, Bot];

const DEG = Math.PI / 180;
const CX = 600;
const CY = 310;
const R_INNER = 88;
const R_OUTER = 198;
const GAP_DEG = 4;

// 6 symmetrical wedges around the circle (3 right, 3 left)
const WEDGE_ANGLES = [-60, 0, 60, 120, 180, -120];

// Matching connector targets on the 1200x620 viewBox
const CARD_LAYOUT: {
  side: "right" | "left";
  row: 0 | 1 | 2;
  targetX: number;
  targetY: number;
  elbowX: number;
}[] = [
  { side: "right", row: 0, targetX: 856, targetY: 96, elbowX: 790 },
  { side: "right", row: 1, targetX: 856, targetY: 310, elbowX: 816 },
  { side: "right", row: 2, targetX: 856, targetY: 524, elbowX: 790 },
  { side: "left", row: 2, targetX: 344, targetY: 524, elbowX: 410 },
  { side: "left", row: 1, targetX: 344, targetY: 310, elbowX: 384 },
  { side: "left", row: 0, targetX: 344, targetY: 96, elbowX: 410 },
];

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = angleDeg * DEG;
  return {
    x: +(cx + r * Math.cos(rad)).toFixed(2),
    y: +(cy + r * Math.sin(rad)).toFixed(2),
  };
}

function describeWedge(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  centerDeg: number
) {
  const span = 60 - GAP_DEG;
  const start = centerDeg - span / 2;
  const end = centerDeg + span / 2;
  const p1 = polar(cx, cy, rOut, start);
  const p2 = polar(cx, cy, rOut, end);
  const p3 = polar(cx, cy, rIn, end);
  const p4 = polar(cx, cy, rIn, start);
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOut} ${rOut} 0 0 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rIn} ${rIn} 0 0 0 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ");
}

function splitLabel(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 2) return [text];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

// Precomputed once at module load — zero trigonometry during hover/click re-renders
const WEDGE_PATHS = WEDGE_ANGLES.map((angle) =>
  describeWedge(CX, CY, R_INNER, R_OUTER, angle)
);
const WEDGE_LABEL_POS = WEDGE_ANGLES.map((angle) =>
  polar(CX, CY, (R_INNER + R_OUTER) / 2, angle)
);
const WEDGE_CONNECTOR_STARTS = WEDGE_ANGLES.map((angle) =>
  polar(CX, CY, R_OUTER + 4, angle)
);

export function SolutionsSection() {
  const { lang, href } = useLanguage();
  const c = ABOUT_CONTENT[lang].coreSolutions;
  const isRtl = lang === "ar";
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section
      id="solutions"
      className="relative isolate scroll-mt-[72px] overflow-x-clip border-y border-white/[0.08]"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 194, 255, 0.16) 0%, rgba(6, 9, 15, 0) 68%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 sm:px-6 sm:py-24 md:px-10 md:py-32">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          >
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-white rtl:tracking-normal sm:mt-5 sm:text-[48px] lg:text-[56px]">
              {c.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: isRtl ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[360px] text-[14.5px] leading-[1.6] text-white/60 sm:text-[15px] md:text-end"
          >
            {c.subtitle}
          </motion.p>
        </div>

        {/* DESKTOP (lg+): Radial 6-piece circle + center logo + connector lines + triangular pointed cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-14 hidden h-[620px] w-full max-w-[1260px] lg:block"
          dir="ltr"
        >
          {/* SVG wheel + connector lines */}
          <svg
            viewBox="0 0 1200 620"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="wedgeActiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3ce7ff" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0066cc" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="wedgeIdleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0e1b2d" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#070d16" stopOpacity="0.92" />
              </linearGradient>
            </defs>

            {/* Subtle outer orbital ring */}
            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER + 16}
              fill="none"
              stroke="rgba(0,194,255,0.16)"
              strokeDasharray="4 8"
              strokeWidth="1"
            />
            {/* Inner ring halo around center logo */}
            <circle
              cx={CX}
              cy={CY}
              r={R_INNER - 8}
              fill="#06090f"
              stroke="rgba(60,231,255,0.35)"
              strokeWidth="1.5"
            />

            {/* Connector lines from each wedge outer midpoint to its triangular card */}
            {c.items.slice(0, 6).map((item, idx) => {
              const layout = CARD_LAYOUT[idx];
              const start = WEDGE_CONNECTOR_STARTS[idx];
              const isActive = activeIdx === idx;
              const d = `M ${start.x} ${start.y} L ${layout.elbowX} ${layout.targetY} L ${layout.targetX} ${layout.targetY}`;

              return (
                <g key={`conn-${item.title}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isActive ? "#3ce7ff" : "rgba(0,194,255,0.28)"}
                    strokeWidth={isActive ? 2 : 1.2}
                    strokeLinejoin="round"
                    style={{ transition: "stroke 350ms ease, stroke-width 350ms ease" }}
                  />
                  <circle
                    cx={start.x}
                    cy={start.y}
                    r={isActive ? 4.5 : 3}
                    fill={isActive ? "#3ce7ff" : "#00c2ff"}
                    style={{ transition: "all 350ms ease" }}
                  />
                  <circle
                    cx={layout.targetX}
                    cy={layout.targetY}
                    r={isActive ? 4 : 2.5}
                    fill={isActive ? "#3ce7ff" : "rgba(0,194,255,0.6)"}
                    style={{ transition: "all 350ms ease" }}
                  />
                </g>
              );
            })}

            {/* 6 Separated Pie/Ring Wedges */}
            {c.items.slice(0, 6).map((item, idx) => {
              const isActive = activeIdx === idx;
              const labelPos = WEDGE_LABEL_POS[idx];
              const lines = splitLabel(item.title);
              const shortLines = lines.slice(0, 2);

              return (
                <g
                  key={`wedge-${item.title}`}
                  className="pointer-events-auto cursor-pointer"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                >
                  <path
                    d={WEDGE_PATHS[idx]}
                    fill={isActive ? "url(#wedgeActiveGrad)" : "url(#wedgeIdleGrad)"}
                    stroke={isActive ? "#3ce7ff" : "rgba(0,194,255,0.32)"}
                    strokeWidth={isActive ? 2 : 1.1}
                    style={{ transition: "all 350ms ease" }}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y - (shortLines.length > 1 ? 10 : 5)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={isActive ? "#3ce7ff" : "rgba(0,194,255,0.75)"}
                    fontSize="10.5"
                    fontWeight="700"
                    letterSpacing="0.16em"
                  >
                    0{idx + 1}
                  </text>
                  {shortLines.map((ln, lIdx) => (
                    <text
                      key={`${ln}-${lIdx}`}
                      x={labelPos.x}
                      y={labelPos.y + 8 + lIdx * 13 - (shortLines.length > 1 ? 4 : 0)}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isActive ? "#ffffff" : "rgba(255,255,255,0.82)"}
                      fontSize="10.5"
                      fontWeight="600"
                    >
                      {ln.length > 16 ? `${ln.slice(0, 15)}…` : ln}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>

          {/* Center Logo Core */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[152px] w-[152px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3ce7ff]/45 bg-[radial-gradient(circle,rgba(0,194,255,0.22)_0%,rgba(6,9,15,0.96)_72%)] shadow-[0_0_50px_rgba(0,194,255,0.28)]">
            <div className="relative h-[86px] w-[86px]">
              <Image
                src="/images/scarab-icon.png"
                alt="Scarab Tec logo"
                fill
                sizes="86px"
                className="object-contain drop-shadow-[0_0_18px_rgba(0,194,255,0.65)]"
              />
            </div>
          </div>

          {/* 6 Triangular Pointed Description Cards (3 Left, 3 Right) */}
          {c.items.slice(0, 6).map((item, idx) => {
            const layout = CARD_LAYOUT[idx];
            const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
            const isActive = activeIdx === idx;
            const isRight = layout.side === "right";
            const topClass =
              layout.row === 0
                ? "top-[12px]"
                : layout.row === 1
                ? "top-[226px]"
                : "top-[440px]";

            // Crisp triangular-nose / chevron card shape pointing directly at the circle
            const clipPath = isRight
              ? "polygon(22px 0%, 100% 0%, 100% 100%, 22px 100%, 0% 50%)"
              : "polygon(0% 0%, calc(100% - 22px) 0%, 100% 50%, calc(100% - 22px) 100%, 0% 100%)";

            return (
              <motion.div
                key={`card-${item.title}`}
                initial={{ opacity: 0, x: isRight ? 28 : -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.85,
                  delay: layout.row * 0.12 + (isRight ? 0 : 0.08),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`absolute ${topClass} ${
                  isRight ? "right-0" : "left-0"
                } h-[168px] w-[28.8%] cursor-pointer p-[1px] transition-transform duration-300 ${
                  isActive ? "-translate-y-1" : ""
                }`}
                style={{
                  clipPath,
                  background: isActive
                    ? "linear-gradient(135deg, rgba(60,231,255,0.85), rgba(0,119,255,0.45))"
                    : "linear-gradient(135deg, rgba(0,194,255,0.28), rgba(255,255,255,0.08))",
                }}
              >
                <div
                  className={`flex h-full w-full flex-col justify-center bg-[#08101c]/95 py-4 ${
                    isRight ? "pl-10 pr-5" : "pl-5 pr-10"
                  }`}
                  style={{ clipPath }}
                  dir={isRtl ? "rtl" : "ltr"}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00c2ff]/35 bg-[#00c2ff]/[0.1] text-[#3ce7ff]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className="text-[11px] font-semibold tracking-[0.18em] text-[#3ce7ff]"
                      dir="ltr"
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[16.5px] font-semibold leading-[1.22] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-[1.52] text-white/65">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* MOBILE & TABLET (< lg): Compact interactive 6-piece circle + stacked triangular cards */}
        <div className="mt-10 lg:hidden">
          <div className="relative mx-auto h-[290px] w-[290px] sm:h-[340px] sm:w-[340px]" dir="ltr">
            <svg viewBox="390 100 420 420" className="h-full w-full">
              <defs>
                <linearGradient id="mWedgeActive" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3ce7ff" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#0066cc" stopOpacity="0.24" />
                </linearGradient>
              </defs>
              {c.items.slice(0, 6).map((item, idx) => {
                const isActive = activeIdx === idx;
                const labelPos = WEDGE_LABEL_POS[idx];
                return (
                  <g
                    key={`mw-${item.title}`}
                    onClick={() => setActiveIdx(idx)}
                    className="cursor-pointer"
                  >
                    <path
                      d={WEDGE_PATHS[idx]}
                      fill={isActive ? "url(#mWedgeActive)" : "#0b1524"}
                      stroke={isActive ? "#3ce7ff" : "rgba(0,194,255,0.34)"}
                      strokeWidth={isActive ? 2.5 : 1.4}
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isActive ? "#3ce7ff" : "rgba(255,255,255,0.85)"}
                      fontSize="16"
                      fontWeight="700"
                    >
                      0{idx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[108px] w-[108px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3ce7ff]/45 bg-[radial-gradient(circle,rgba(0,194,255,0.24)_0%,rgba(6,9,15,0.96)_72%)] sm:h-[126px] sm:w-[126px]">
              <div className="relative h-[62px] w-[62px] sm:h-[72px] sm:w-[72px]">
                <Image
                  src="/images/scarab-icon.png"
                  alt="Scarab Tec logo"
                  fill
                  sizes="72px"
                  className="object-contain drop-shadow-[0_0_14px_rgba(0,194,255,0.65)]"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3.5">
            {c.items.slice(0, 6).map((item, idx) => {
              const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
              const isActive = activeIdx === idx;
              const mobileClip = isRtl
                ? "polygon(0% 0%, calc(100% - 16px) 0%, 100% 50%, calc(100% - 16px) 100%, 0% 100%)"
                : "polygon(16px 0%, 100% 0%, 100% 100%, 16px 100%, 0% 50%)";

              return (
                <motion.div
                  key={`mc-${item.title}`}
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer p-[1px]"
                  style={{
                    clipPath: mobileClip,
                    background: isActive
                      ? "linear-gradient(135deg, rgba(60,231,255,0.85), rgba(0,119,255,0.45))"
                      : "linear-gradient(135deg, rgba(0,194,255,0.28), rgba(255,255,255,0.08))",
                  }}
                >
                  <div
                    className={`flex items-start gap-3.5 bg-[#08101c]/95 py-4 ${
                      isRtl ? "ps-8 pe-5" : "ps-8 pe-5"
                    }`}
                    style={{ clipPath: mobileClip }}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00c2ff]/30 bg-[#00c2ff]/[0.09] text-[#3ce7ff]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[11px] font-semibold tracking-[0.16em] text-[#3ce7ff]"
                          dir="ltr"
                        >
                          0{idx + 1}
                        </span>
                        <h3 className="text-[16px] font-semibold text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/68">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex justify-end"
        >
          <Link
            href={href("/work")}
            className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#00c2ff] transition-colors hover:text-[#3ce7ff]"
          >
            <span>
              {lang === "ar"
                ? "شاهد مشاريعنا المنفّذة"
                : "Explore our delivered work"}
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
