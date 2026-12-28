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

interface CodeParticle {
  x: number;
  y: number;
  text: string;
  size: number;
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
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let particles: CodeParticle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = Array.from({ length: density }, () => {
        const isSmall = Math.random() > 0.3;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          text: CODE_TOKENS[Math.floor(Math.random() * CODE_TOKENS.length)],
          size: isSmall ? 12 : 14,
          alpha: isSmall
            ? 0.28 + Math.random() * 0.22
            : 0.38 + Math.random() * 0.24,
          speedY: -(0.12 + Math.random() * 0.24),
          speedX: (Math.random() - 0.5) * 0.04,
          twinkleSpeed: 0.008 + Math.random() * 0.016,
          twinklePhase: Math.random() * Math.PI * 2,
          isBlue: Math.random() < 0.42,
        };
      });
    };

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawFrame = (advance: boolean) => {
      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = "middle";

      for (const p of particles) {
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
        const a = p.alpha * twinkle;

        ctx.font = `500 ${p.size}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
        ctx.fillStyle = p.isBlue
          ? `rgba(0, 200, 255, ${a.toFixed(3)})`
          : `rgba(220, 240, 255, ${a.toFixed(3)})`;
        ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
      }
    };

    const loop = () => {
      drawFrame(true);
      animationId = window.requestAnimationFrame(loop);
    };

    const onResize = () => {
      resize();
      if (prefersReduced) drawFrame(false);
    };

    const onVisibilityChange = () => {
      if (prefersReduced) return;
      if (document.hidden) {
        window.cancelAnimationFrame(animationId);
        animationId = 0;
      } else if (!animationId) {
        animationId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    if (prefersReduced) {
      drawFrame(false);
    } else {
      loop();
    }

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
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
