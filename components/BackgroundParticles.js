"use client";

import { useEffect, useRef } from "react";

export default function BackgroundParticles({ intensity = "normal" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationId;
    let width = 0;
    let height = 0;
    let particles = [];
    let stars = [];

    const palette = [
      "rgba(196, 181, 253, ", // lavender
      "rgba(244, 182, 194, ", // blush
      "rgba(245, 223, 182, ", // champagne gold
      "rgba(167, 139, 250, ", // soft purple
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 640;
      const baseCount = isMobile ? 28 : 52;
      const count =
        intensity === "minimal"
          ? Math.floor(baseCount * 0.45)
          : intensity === "rich"
            ? Math.floor(baseCount * 1.25)
            : baseCount;

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.7,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -Math.random() * 0.2 - 0.04,
        baseAlpha: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.006,
        color: palette[Math.floor(Math.random() * palette.length)],
      }));

      const starCount = isMobile ? 55 : 105;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.15 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005,
        baseAlpha: Math.random() * 0.55 + 0.12,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReduced) s.phase += s.speed;
        const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(248, 245, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft drifting glowing particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase));
        const glowRadius = p.r * 3.8;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, `${p.color}${alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `${p.color}${(alpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, `${p.color}0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [intensity]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient soft gradient orbs */}
      <div
        className="absolute -top-32 -left-24 w-[28rem] h-[28rem] sm:w-[36rem] sm:h-[36rem] rounded-full opacity-25 blur-[100px] animate-pulse-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(159, 122, 234, 0.55) 0%, rgba(159, 122, 234, 0) 70%)",
        }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem] rounded-full opacity-20 blur-[110px] animate-pulse-glow"
        style={{
          animationDelay: "2s",
          background:
            "radial-gradient(circle, rgba(244, 182, 194, 0.45) 0%, rgba(244, 182, 194, 0) 70%)",
        }}
      />
      <div
        className="absolute -bottom-32 left-1/4 w-[24rem] h-[24rem] sm:w-[32rem] sm:h-[32rem] rounded-full opacity-15 blur-[110px] animate-pulse-glow"
        style={{
          animationDelay: "3.5s",
          background:
            "radial-gradient(circle, rgba(245, 223, 182, 0.35) 0%, rgba(245, 223, 182, 0) 70%)",
        }}
      />

      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
