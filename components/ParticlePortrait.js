"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Sparkles, ImagePlus } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

// Smooth cubic ease-out
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// Smooth quintic ease-in-out for dreamy glide into target
function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

// Check if normalized point (nx, ny) is inside ellipse (cx, cy, rx, ry)
function insideEllipse(nx, ny, e) {
  const dx = (nx - e.x) / e.rx;
  const dy = (ny - e.y) / e.ry;
  return dx * dx + dy * dy <= 1.0;
}

export default function ParticlePortrait({ onReplay }) {
  const { portrait } = BIRTHDAY_CONFIG;
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const [stage, setStage] = useState("darkness"); // darkness | eyes | assembling | complete
  const [showMessage, setShowMessage] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let isCancelled = false;
    let startTimestamp = null;
    let particles = [];
    let ambientDust = [];
    let viewW = 0;
    let viewH = 0;
    let dpr = 1;

    setStage("darkness");
    setShowMessage(false);
    setImageError(false);

    const img = new Image();
    img.crossOrigin = "anonymous";

    const buildScene = (loadedImg) => {
      if (isCancelled) return;

      const isMobile = window.innerWidth < 640;
      const maxW = Math.min(window.innerWidth - (isMobile ? 32 : 80), 460);
      const maxH = Math.min(window.innerHeight * (isMobile ? 0.56 : 0.62), 580);

      // Preserve original aspect ratio — never stretch or distort
      const imgAspect = loadedImg.naturalWidth / loadedImg.naturalHeight;
      let drawW = maxW;
      let drawH = drawW / imgAspect;
      if (drawH > maxH) {
        drawH = maxH;
        drawW = drawH * imgAspect;
      }

      viewW = Math.round(drawW);
      viewH = Math.round(drawH);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Offscreen canvas for true pixel sampling
      const offscreen = document.createElement("canvas");
      offscreen.width = viewW;
      offscreen.height = viewH;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      offCtx.imageSmoothingEnabled = true;
      offCtx.imageSmoothingQuality = "high";
      offCtx.drawImage(loadedImg, 0, 0, viewW, viewH);

      let imgData;
      try {
        imgData = offCtx.getImageData(0, 0, viewW, viewH).data;
      } catch {
        setImageError(true);
        return;
      }

      const cfg = portrait.particles;
      let baseStep = isMobile ? cfg.mobileSampleStep : cfg.desktopSampleStep;
      let faceStep = isMobile ? cfg.mobileFaceStep : cfg.desktopFaceStep;
      let eyeStep = isMobile ? cfg.mobileEyeStep : cfg.desktopEyeStep;
      const maxParticles = isMobile
        ? cfg.maxParticlesMobile
        : cfg.maxParticlesDesktop;

      // Ensure grid step stays completely gap-free without random stride skipping
      const estOuter = Math.ceil(viewW / baseStep) * Math.ceil(viewH / baseStep);
      while (estOuter > maxParticles * 0.85 && baseStep < 10) {
        baseStep += 1;
        faceStep = Math.max(faceStep, Math.min(baseStep - 1, faceStep + 1));
      }

      const { left: leftEye, right: rightEye, faceCenter } = portrait.eyes;
      const eyeMidX = (leftEye.x + rightEye.x) / 2;
      const eyeMidY = (leftEye.y + rightEye.y) / 2;

      const eyeParticles = [];
      const faceParticles = [];
      const outerParticles = [];

      const { timing } = portrait;

      // Helper to sample a single cell cleanly with slight color-averaging
      // inside a 2x2 neighborhood so pixels stay smooth (less harsh aliasing/tearing)
      const createParticle = (x, y, step, tier) => {
        const idx = (y * viewW + x) * 4;
        let r = imgData[idx];
        let g = imgData[idx + 1];
        let b = imgData[idx + 2];
        const a = imgData[idx + 3];
        if (a < 20) return null;

        // Soft 2-tap neighbor average for larger tiles so colors blend seamlessly
        if (step >= 3 && x + 1 < viewW && y + 1 < viewH) {
          const idxR = (y * viewW + (x + 1)) * 4;
          const idxD = ((y + 1) * viewW + x) * 4;
          r = Math.round((r * 2 + imgData[idxR] + imgData[idxD]) / 4);
          g = Math.round((g * 2 + imgData[idxR + 1] + imgData[idxD + 1]) / 4);
          b = Math.round((b * 2 + imgData[idxR + 2] + imgData[idxD + 2]) / 4);
        }

        const nx = x / viewW;
        const ny = y / viewH;
        const distFromEyes = Math.hypot(nx - eyeMidX, ny - eyeMidY);

        const angle = Math.random() * Math.PI * 2;
        const scatter = 40 + Math.random() * (Math.max(viewW, viewH) * 0.78);
        const sx = viewW * 0.5 + Math.cos(angle) * scatter;
        const sy = viewH * 0.44 + Math.sin(angle) * scatter;

        const sparkleTint =
          tier === 0
            ? "rgba(245, 223, 182, 0.92)"
            : tier === 1
              ? "rgba(244, 182, 194, 0.85)"
              : "rgba(196, 181, 253, 0.75)";

        const particle = {
          sx,
          sy,
          tx: x,
          ty: y,
          color: `rgb(${r},${g},${b})`,
          sparkleTint,
          // Slight overlap (+0.8px) eliminates dark seam lines/tearing between squares
          size: step + 0.8,
          tier,
          distFromEyes,
          startMs: 0,
          durationMs: 1850,
          driftPhase: Math.random() * Math.PI * 2,
          driftAmp: 2 + Math.random() * 4.5,
          glowChance: Math.random(),
        };

        if (tier === 0) {
          particle.startMs = timing.eyesStartMs + Math.random() * 850;
          particle.durationMs = 1500 + Math.random() * 800;
        } else if (tier === 1) {
          particle.startMs =
            timing.faceStartMs - 550 + distFromEyes * 1250 + Math.random() * 750;
          particle.durationMs = 1600 + Math.random() * 850;
        } else {
          particle.startMs =
            timing.faceStartMs + 150 + distFromEyes * 2100 + Math.random() * 900;
          particle.durationMs = 1650 + Math.random() * 950;
        }

        return particle;
      };

      // Pass 1: Complete uniform outer portrait grid (ZERO holes/tearing!)
      for (let y = 0; y < viewH; y += baseStep) {
        for (let x = 0; x < viewW; x += baseStep) {
          const p = createParticle(x, y, baseStep, 2);
          if (p) outerParticles.push(p);
        }
      }

      // Pass 2: Finer face-center detail layer on top
      for (let y = 0; y < viewH; y += faceStep) {
        const ny = y / viewH;
        for (let x = 0; x < viewW; x += faceStep) {
          const nx = x / viewW;
          if (!insideEllipse(nx, ny, faceCenter)) continue;
          const p = createParticle(x, y, faceStep, 1);
          if (p) faceParticles.push(p);
        }
      }

      // Pass 3: Finest eyes-first detail layer on top
      for (let y = 0; y < viewH; y += eyeStep) {
        const ny = y / viewH;
        for (let x = 0; x < viewW; x += eyeStep) {
          const nx = x / viewW;
          if (
            !insideEllipse(nx, ny, leftEye) &&
            !insideEllipse(nx, ny, rightEye)
          ) {
            continue;
          }
          const p = createParticle(x, y, eyeStep, 0);
          if (p) eyeParticles.push(p);
        }
      }

      // Draw outer first, then face, then eyes on top for crispest layering
      particles = [...outerParticles, ...faceParticles, ...eyeParticles];

      // Ambient Stage-1 glowing lavender/purple dust particles
      ambientDust = Array.from({ length: isMobile ? 28 : 44 }, () => ({
        x: Math.random() * viewW,
        y: Math.random() * viewH,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.2,
        r: 1 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        color:
          Math.random() > 0.5
            ? "rgba(196, 181, 253, "
            : Math.random() > 0.4
              ? "rgba(159, 122, 234, "
              : "rgba(245, 223, 182, ",
      }));

      let currentStage = "darkness";
      let messageShown = false;

      const animate = (timestamp) => {
        if (isCancelled) return;
        if (startTimestamp === null) startTimestamp = timestamp;
        const elapsed = timestamp - startTimestamp;

        // Stage transitions
        if (elapsed >= timing.fullRevealMs && currentStage !== "complete") {
          currentStage = "complete";
          setStage("complete");
        } else if (
          elapsed >= timing.faceStartMs &&
          elapsed < timing.fullRevealMs &&
          currentStage !== "assembling"
        ) {
          currentStage = "assembling";
          setStage("assembling");
        } else if (
          elapsed >= timing.eyesStartMs &&
          elapsed < timing.faceStartMs &&
          currentStage !== "eyes"
        ) {
          currentStage = "eyes";
          setStage("eyes");
        }

        if (elapsed >= timing.messageDelayMs && !messageShown) {
          messageShown = true;
          setShowMessage(true);
        }

        // Smooth trails during flight, then crisp clean frame as portrait settles
        const crispPhase = elapsed >= timing.fullRevealMs - 600;
        if (crispPhase) {
          ctx.clearRect(0, 0, viewW, viewH);
        } else {
          ctx.fillStyle =
            elapsed < timing.eyesStartMs
              ? "rgba(6, 6, 16, 0.36)"
              : "rgba(6, 6, 16, 0.3)";
          ctx.fillRect(0, 0, viewW, viewH);
        }

        // Render Stage-1 floating lavender dust (fades gracefully once portrait settles)
        const dustFade =
          elapsed < timing.fullRevealMs
            ? 1
            : Math.max(0, 1 - (elapsed - timing.fullRevealMs) / 1400);

        if (dustFade > 0.02) {
          for (let i = 0; i < ambientDust.length; i++) {
            const d = ambientDust[i];
            d.x += d.vx;
            d.y += d.vy;
            d.phase += 0.03;
            if (d.y < -8) d.y = viewH + 8;
            if (d.x < -8) d.x = viewW + 8;
            if (d.x > viewW + 8) d.x = -8;
            const alpha = (0.25 + 0.35 * Math.sin(d.phase)) * dustFade;
            ctx.fillStyle = `${d.color}${Math.max(0, alpha).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Render settled particle grid underneath while resolving to full-res photo
        const resolveStart = timing.fullRevealMs - 100;
        const resolveDuration = 1200;
        const resolveProgress =
          elapsed <= resolveStart
            ? 0
            : Math.min((elapsed - resolveStart) / resolveDuration, 1);

        let allSettled = true;
        if (resolveProgress < 1) {
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const localElapsed = elapsed - p.startMs;

            if (localElapsed < 0) {
              allSettled = false;
              if (p.tier === 0 && elapsed > 380 && p.glowChance > 0.88) {
                const driftX =
                  p.sx + Math.sin(elapsed * 0.001 + p.driftPhase) * p.driftAmp;
                const driftY =
                  p.sy + Math.cos(elapsed * 0.001 + p.driftPhase) * p.driftAmp;
                ctx.fillStyle = "rgba(196, 181, 253, 0.35)";
                ctx.fillRect(driftX, driftY, 1.6, 1.6);
              }
              continue;
            }

            const rawProgress = Math.min(localElapsed / p.durationMs, 1);
            const eased =
              p.tier === 0
                ? easeInOutQuart(rawProgress)
                : easeOutCubic(rawProgress);

            if (rawProgress < 1) {
              allSettled = false;
            }

            // Snap settled particles to whole integers so there are zero dark seam lines
            const curX =
              rawProgress < 1 ? p.sx + (p.tx - p.sx) * eased : p.tx;
            const curY =
              rawProgress < 1 ? p.sy + (p.ty - p.sy) * eased : p.ty;
            const size =
              rawProgress < 1 ? p.size * (0.72 + 0.28 * eased) : p.size;

            if (rawProgress < 0.8 && p.glowChance > 0.84) {
              ctx.globalAlpha = 0.6 + rawProgress * 0.4;
              ctx.fillStyle = rawProgress < 0.42 ? p.sparkleTint : p.color;
              ctx.fillRect(
                curX - size * 0.5,
                curY - size * 0.5,
                size * 1.1,
                size * 1.1
              );
              ctx.globalAlpha = 1;
            } else {
              ctx.fillStyle = p.color;
              ctx.fillRect(
                Math.floor(curX),
                Math.floor(curY),
                Math.ceil(size),
                Math.ceil(size)
              );
            }
          }
        }

        // Once particles have assembled, smoothly sharpen to the crystal-clear
        // original high-resolution photograph directly on the DPR-scaled canvas
        if (resolveProgress > 0) {
          ctx.save();
          ctx.globalAlpha = easeOutCubic(resolveProgress);
          ctx.drawImage(loadedImg, 0, 0, viewW, viewH);
          ctx.restore();
        }

        const done = resolveProgress >= 1 && allSettled && messageShown;
        if (!done) {
          rafId = window.requestAnimationFrame(animate);
        }
      };

      rafId = window.requestAnimationFrame(animate);
    };

    img.onload = () => buildScene(img);
    img.onerror = () => {
      if (!isCancelled) {
        setImageError(true);
        setShowMessage(true);
        setStage("complete");
      }
    };
    img.src = portrait.imagePath;

    const handleResize = () => {
      if (img.complete && img.naturalWidth > 0) {
        if (rafId) window.cancelAnimationFrame(rafId);
        startTimestamp = null;
        buildScene(img);
      }
    };

    let resizeTimer;
    const debouncedResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(handleResize, 250);
    };
    window.addEventListener("resize", debouncedResize);

    return () => {
      isCancelled = true;
      window.removeEventListener("resize", debouncedResize);
      window.clearTimeout(resizeTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [portrait, replaySeed]);

  const captionText =
    portrait.stageCaptions[stage] || portrait.openingCaption;

  return (
    <motion.section
      key="portrait-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 pt-20 pb-16 bg-[#05050d]/70"
    >
      {/* Dynamic stage caption */}
      <div className="h-10 flex items-center justify-center mb-5 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={stage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.55 }}
            className={`font-serif italic text-lg sm:text-2xl tracking-wide ${
              stage === "complete" ? "text-shimmer font-medium" : "text-lavender/85"
            }`}
          >
            {captionText}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Portrait Canvas Frame */}
      <div
        ref={containerRef}
        className="relative flex items-center justify-center"
      >
        {/* Subtle bloom glow once portrait completes */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: stage === "complete" ? 0.55 : stage === "assembling" ? 0.25 : 0.1,
            scale: stage === "complete" ? 1.05 : 0.96,
          }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute -inset-6 rounded-[2rem] blur-[55px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(196,181,253,0.45) 0%, rgba(244,182,194,0.3) 50%, rgba(245,223,182,0.18) 80%, transparent 100%)",
          }}
        />

        {!imageError ? (
          <div className="relative rounded-2xl p-2 sm:p-2.5 bg-[#090916]/90 border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden">
            <canvas
              ref={canvasRef}
              className="block rounded-xl bg-[#05050d]"
              aria-label="Particle reconstruction portrait of Isha"
            />
          </div>
        ) : (
          /* Friendly fallback when /public/her-photo.jpg is missing */
          <div className="w-[min(90vw,380px)] p-8 rounded-3xl glass-panel text-center border border-champagne/25">
            <div className="w-12 h-12 rounded-2xl bg-lavender/10 border border-lavender/30 flex items-center justify-center mx-auto mb-4">
              <ImagePlus className="w-6 h-6 text-champagne" />
            </div>
            <h3 className="font-serif text-xl text-white mb-2">
              {portrait.fallbackTitle}
            </h3>
            <p className="text-sm text-lavender/75 leading-relaxed">
              {portrait.fallbackText}
            </p>
          </div>
        )}
      </div>

      {/* Subtle watch-again button for portrait animation */}
      {!imageError && stage === "complete" && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
          onClick={() => setReplaySeed((s) => s + 1)}
          className="mt-4 text-[11px] uppercase tracking-[0.2em] text-lavender/70 hover:text-champagne transition-colors cursor-pointer"
        >
          Re-watch particle reveal
        </motion.button>
      )}

      {/* Final Birthday Message */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl mx-auto mt-10 text-center px-2"
          >
            <div className="glass-panel rounded-3xl px-6 py-8 sm:px-9 sm:py-9 border border-champagne/20">
              <Sparkles className="w-4 h-4 text-champagne mx-auto mb-4 opacity-85" />
              <div className="space-y-3 sm:space-y-3.5">
                {portrait.finalMessage.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.14 }}
                    className={
                      i === portrait.finalMessage.length - 1
                        ? "font-serif italic text-2xl sm:text-3xl text-blush pt-2"
                        : "text-sm sm:text-[15.5px] leading-relaxed text-[#f2ecf9]/90 font-light"
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="mt-6 pt-5 border-t border-white/10 text-xs sm:text-sm text-lavender/70 italic"
              >
                {portrait.finalCredit}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7 }}
              className="mt-8"
            >
              <button
                type="button"
                onClick={onReplay}
                className="btn-glow group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#241b4b]/90 to-[#39224d]/90 text-champagne text-sm sm:text-base font-medium shadow-[0_10px_35px_rgba(159,122,234,0.25)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 transition-transform duration-500 group-hover:-rotate-180" />
                <span>{portrait.replayButtonText}</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
