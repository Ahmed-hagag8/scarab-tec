"use client";

import { useEffect, useRef } from "react";

interface StarfieldCanvasProps {
  density?: number;
  className?: string;
  bokeh?: boolean;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speedY: number;
  speedX: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isBlue: boolean;
}

export function StarfieldCanvas({
  density = 95,
  className = "",
  bokeh = true,
}: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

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

      particles = Array.from({ length: density }, (_, i) => {
        const isBokeh = bokeh && i % 11 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: isBokeh ? 1.8 + Math.random() * 2.4 : 0.5 + Math.random() * 1.15,
          alpha: isBokeh ? 0.16 + Math.random() * 0.28 : 0.22 + Math.random() * 0.65,
          speedY: -(0.04 + Math.random() * 0.14),
          speedX: (Math.random() - 0.5) * 0.08,
          twinkleSpeed: 0.008 + Math.random() * 0.02,
          twinklePhase: Math.random() * Math.PI * 2,
          isBlue: Math.random() < 0.28,
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX;
        p.twinklePhase += p.twinkleSpeed;

        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);
        const a = p.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

        if (p.r > 1.7) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.4);
          if (p.isBlue) {
            grad.addColorStop(0, `rgba(99, 142, 255, ${a})`);
            grad.addColorStop(1, "rgba(99, 142, 255, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${a})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          }
          ctx.fillStyle = grad;
          ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = p.isBlue
            ? `rgba(140, 175, 255, ${a})`
            : `rgba(255, 255, 255, ${a})`;
        }

        ctx.fill();
      }

      animationId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationId);
    };
  }, [density, bokeh]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
