"use client";

import { useEffect, useRef } from "react";

interface CodeFieldCanvasProps {
  density?: number;
  className?: string;
}

const CODE_TOKENS = [
  "{}",
  "</>",
  "=>",
  "01",
  "const",
  "async",
  "await",
  "API",
  "[]",
  "();",
  "import",
  "export",
  "return",
  "type",
  "null",
  "true",
  "//",
  "&&",
  "===",
  "next",
  "fn()",
  "0x1A",
  "sql",
  "json",
  "erp",
  "saas",
  "dev",
  "git",
  "< />",
  "{ }",
];

const FONT_SMALL =
  "500 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
const FONT_LARGE =
  "500 14px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

interface CodeParticle {
  x: number;
  y: number;
  text: string;
  isSmall: boolean;
  alpha: number;
  speedY: number;
  speedX: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isBlue: boolean;
}

export function CodeFieldCanvas({
  density = 64,
  className = "",
}: CodeFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let smallParticles: CodeParticle[] = [];
    let largeParticles: CodeParticle[] = [];
    let isInViewport = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const effectiveCount =
        width < 768 ? Math.max(18, Math.round(density * 0.55)) : density;

      smallParticles = [];
      largeParticles = [];

      for (let i = 0; i < effectiveCount; i++) {
        const isSmall = Math.random() > 0.3;
        const p: CodeParticle = {
          x: Math.random() * width,
          y: Math.random() * height,
          text: CODE_TOKENS[Math.floor(Math.random() * CODE_TOKENS.length)],
          isSmall,
          alpha: isSmall
            ? 0.28 + Math.random() * 0.22
            : 0.38 + Math.random() * 0.24,
          speedY: -(0.12 + Math.random() * 0.24),
          speedX: (Math.random() - 0.5) * 0.04,
          twinkleSpeed: 0.008 + Math.random() * 0.016,
          twinklePhase: Math.random() * Math.PI * 2,
          isBlue: Math.random() < 0.42,
        };
        if (isSmall) {
          smallParticles.push(p);
        } else {
          largeParticles.push(p);
        }
      }
    };

    const drawBucket = (bucket: CodeParticle[], font: string, advance: boolean) => {
      if (bucket.length === 0) return;
      ctx.font = font;
      for (let i = 0; i < bucket.length; i++) {
        const p = bucket[i];
        if (advance) {
          p.y += p.speedY;
          p.x += p.speedX;
          p.twinklePhase += p.twinkleSpeed;

          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
            p.text =
              CODE_TOKENS[Math.floor(Math.random() * CODE_TOKENS.length)];
          }
          if (p.x < -40) p.x = width + 40;
          if (p.x > width + 40) p.x = -40;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.isBlue ? "#00c8ff" : "#dcf0ff";
        ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
      }
    };

    const drawFrame = (advance: boolean) => {
      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = "middle";
      drawBucket(smallParticles, FONT_SMALL, advance);
      drawBucket(largeParticles, FONT_LARGE, advance);
      ctx.globalAlpha = 1;
    };

    const shouldRun = () => !prefersReduced && !document.hidden && isInViewport;

    const loop = () => {
      if (!shouldRun()) {
        animationId = 0;
        return;
      }
      drawFrame(true);
      animationId = window.requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (shouldRun()) {
        if (!animationId) animationId = window.requestAnimationFrame(loop);
      } else if (animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = 0;
      }
    };

    const onResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const nextWidth = parent.clientWidth;
      const nextHeight = parent.clientHeight;
      if (
        width > 0 &&
        nextWidth === width &&
        Math.abs(nextHeight - height) < 160
      ) {
        return;
      }
      resize();
      if (prefersReduced) drawFrame(false);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewport = entry.isIntersecting;
        }
        syncLoop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    resize();
    if (prefersReduced) {
      drawFrame(false);
    } else {
      syncLoop();
    }

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", syncLoop);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", syncLoop);
      window.cancelAnimationFrame(animationId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
