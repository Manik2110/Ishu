"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ImagePlus, ArrowRight, RotateCcw } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

// Dense cinematic luminance ramp — dark stays transparent/quiet, bright glows cleanly
const ASCII_RAMP = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function insideEllipse(nx, ny, e) {
  const dx = (nx - e.x) / e.rx;
  const dy = (ny - e.y) / e.ry;
  return dx * dx + dy * dy <= 1.0;
}

export default function AsciiPortrait({ onNext }) {
  const { portrait, finale } = BIRTHDAY_CONFIG;
  const sceneCfg = finale.scene2;

  const canvasRef = useRef(null);
  const [formed, setFormed] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let isCancelled = false;
    let startTs = null;

    setFormed(false);
    setImageError(false);

    const img = new Image();
    img.crossOrigin = "anonymous";

    const init = (loadedImg) => {
      if (isCancelled) return;

      const screenW = window.innerWidth;
      const screenH = window.innerHeight;
      const isMobile = screenW < 640;

      // Full-viewport borderless canvas (no dialogue box!)
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(screenW * dpr);
      canvas.height = Math.floor(screenH * dpr);
      canvas.style.width = `${screenW}px`;
      canvas.style.height = `${screenH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit portrait generously inside full screen while preserving exact aspect ratio
      const aspect = loadedImg.naturalWidth / loadedImg.naturalHeight;
      let drawH = screenH * (isMobile ? 0.86 : 0.92);
      let drawW = drawH * aspect;
      if (drawW > screenW * 0.94) {
        drawW = screenW * 0.94;
        drawH = drawW / aspect;
      }
      const offsetX = (screenW - drawW) / 2;
      const offsetY = (screenH - drawH) / 2 - (isMobile ? 10 : 6);

      // High-density monospace grid so eyes, nose, lips & hair read clearly
      const cellW = isMobile ? 4.4 : 5.2;
      const cellH = cellW * 1.15;
      const cols = Math.max(40, Math.floor(drawW / cellW));
      const rows = Math.max(60, Math.floor(drawH / cellH));

      const offscreen = document.createElement("canvas");
      offscreen.width = cols;
      offscreen.height = rows;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      offCtx.imageSmoothingEnabled = true;
      offCtx.imageSmoothingQuality = "high";
      offCtx.drawImage(loadedImg, 0, 0, cols, rows);

      let data;
      try {
        data = offCtx.getImageData(0, 0, cols, rows).data;
      } catch {
        setImageError(true);
        return;
      }

      const { left: leftEye, right: rightEye, faceCenter } = portrait.eyes;
      const eyeMidX = (leftEye.x + rightEye.x) / 2;
      const eyeMidY = (leftEye.y + rightEye.y) / 2;

      const glyphs = [];
      for (let r = 0; r < rows; r++) {
        const ny = r / rows;
        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          const idx = (r * cols + c) * 4;
          const red = data[idx];
          const green = data[idx + 1];
          const blue = data[idx + 2];
          const alpha = data[idx + 3];
          if (alpha < 25) continue;

          // Perceptual luminance with gentle S-curve contrast for crisp facial features
          const rawLum = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
          const contrastLum = Math.max(
            0,
            Math.min(1, Math.pow(rawLum, 0.92) * 1.16 - 0.04)
          );

          // Soft elliptical vignette around outer edges so portrait dissolves seamlessly into black
          const edgeDx = (nx - 0.5) / 0.52;
          const edgeDy = (ny - 0.5) / 0.52;
          const edgeDist = Math.sqrt(edgeDx * edgeDx + edgeDy * edgeDy);
          const vignette =
            edgeDist < 0.72
              ? 1
              : Math.max(0, 1 - (edgeDist - 0.72) / 0.42);
          if (vignette < 0.08) continue;

          const finalLum = contrastLum * vignette;
          const charIdx = Math.floor(finalLum * (ASCII_RAMP.length - 1));
          const ch = ASCII_RAMP[charIdx];
          if (ch === " ") continue;

          const tx = offsetX + c * cellW + cellW * 0.5;
          const ty = offsetY + r * cellH + cellH * 0.5;

          const inEye =
            insideEllipse(nx, ny, leftEye) || insideEllipse(nx, ny, rightEye);
          const inFace = !inEye && insideEllipse(nx, ny, faceCenter);
          const distFromEyes = Math.hypot(nx - eyeMidX, ny - eyeMidY);

          // Scattered starting positions across the entire viewport
          const angle = Math.random() * Math.PI * 2;
          const scatter = 80 + Math.random() * (Math.max(screenW, screenH) * 0.55);
          const sx = screenW * 0.5 + Math.cos(angle) * scatter;
          const sy = screenH * 0.5 + Math.sin(angle) * scatter;

          // Rich warm skin/champagne-tinted true color so her face reads unmistakably
          const cr = Math.min(255, Math.round(red * 0.88 + 245 * 0.12));
          const cg = Math.min(255, Math.round(green * 0.86 + 226 * 0.14));
          const cb = Math.min(255, Math.round(blue * 0.82 + 195 * 0.18));

          const delayMs = inEye
            ? 200 + Math.random() * 650
            : inFace
              ? 700 + distFromEyes * 1250 + Math.random() * 600
              : 1300 + distFromEyes * 1900 + Math.random() * 750;

          glyphs.push({
            ch,
            sx,
            sy,
            tx,
            ty,
            color: `rgb(${cr},${cg},${cb})`,
            goldTint: inEye
              ? "rgba(255, 232, 188, 0.95)"
              : "rgba(245, 218, 174, 0.65)",
            delayMs,
            durationMs: 1400 + Math.random() * 700,
            lum: finalLum,
            vignette,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      const fontSize = isMobile ? 5.6 : 6.6;
      ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      let markedFormed = false;
      const doneAt = 4800;

      const frame = (ts) => {
        if (isCancelled) return;
        if (startTs === null) startTs = ts;
        const elapsed = ts - startTs;

        ctx.clearRect(0, 0, screenW, screenH);

        // Very subtle warm ambient light behind the portrait center
        const glowAlpha = Math.min(0.16, (elapsed / 3800) * 0.16);
        const bgGrad = ctx.createRadialGradient(
          screenW * 0.5,
          screenH * 0.48,
          20,
          screenW * 0.5,
          screenH * 0.48,
          Math.max(drawW, drawH) * 0.62
        );
        bgGrad.addColorStop(0, `rgba(245, 223, 182, ${glowAlpha.toFixed(3)})`);
        bgGrad.addColorStop(0.55, `rgba(159, 122, 234, ${(glowAlpha * 0.25).toFixed(3)})`);
        bgGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, screenW, screenH);

        let allArrived = true;
        for (let i = 0; i < glyphs.length; i++) {
          const g = glyphs[i];
          const local = elapsed - g.delayMs;

          if (local < 0) {
            allArrived = false;
            if (i % 9 === 0) {
              const dx = g.sx + Math.sin(elapsed * 0.001 + g.phase) * 6;
              const dy = g.sy + Math.cos(elapsed * 0.001 + g.phase) * 6;
              ctx.globalAlpha = 0.2;
              ctx.fillStyle = g.goldTint;
              ctx.fillText(g.ch, dx, dy);
            }
            continue;
          }

          const progress = Math.min(local / g.durationMs, 1);
          const eased = easeOutQuart(progress);
          if (progress < 1) allArrived = false;

          const x = g.sx + (g.tx - g.sx) * eased;
          const y = g.sy + (g.ty - g.sy) * eased;

          ctx.globalAlpha = (0.35 + g.lum * 0.65) * g.vignette;
          ctx.fillStyle = progress < 0.3 ? g.goldTint : g.color;
          ctx.fillText(g.ch, x, y);
        }
        ctx.globalAlpha = 1;

        if ((allArrived || elapsed >= doneAt) && !markedFormed) {
          markedFormed = true;
          setFormed(true);
        }

        if (!allArrived) {
          rafId = window.requestAnimationFrame(frame);
        }
      };

      rafId = window.requestAnimationFrame(frame);
    };

    img.onload = () => init(img);
    img.onerror = () => {
      if (!isCancelled) {
        setImageError(true);
        setFormed(true);
      }
    };
    img.src = portrait.imagePath;

    let resizeTimer;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (img.complete && img.naturalWidth > 0) {
          if (rafId) window.cancelAnimationFrame(rafId);
          startTs = null;
          init(img);
        }
      }, 220);
    };
    window.addEventListener("resize", onResize);

    return () => {
      isCancelled = true;
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [portrait, replaySeed]);

  return (
    <motion.div
      key="finale-scene-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(6px)" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-10 w-full h-[100dvh] flex flex-col justify-between pointer-events-none"
    >
      {/* Full-screen borderless ASCII canvas */}
      {!imageError ? (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 block w-full h-full"
          aria-label="Full-screen animated ASCII portrait of Isha"
        />
      ) : (
        <div className="fixed inset-0 flex items-center justify-center p-6 pointer-events-auto">
          <div className="text-center max-w-sm">
            <ImagePlus className="w-8 h-8 text-champagne mx-auto mb-3 opacity-80" />
            <p className="text-sm text-lavender/80 leading-relaxed">
              {portrait.fallbackText}
            </p>
          </div>
        </div>
      )}

      {/* Subtle top caption floating over dark space */}
      <div className="relative z-20 pt-24 sm:pt-28 text-center px-5">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.92, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="font-serif italic text-xl sm:text-2xl text-champagne drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]"
        >
          {sceneCfg.caption}
        </motion.p>
      </div>

      {/* Bottom floating controls (no box!) */}
      <div className="relative z-20 pb-8 sm:pb-10 px-5 flex flex-col items-center gap-3 pointer-events-auto min-h-[104px] justify-end">
        {/* Soft gradient scrim so text/buttons always read cleanly over the canvas */}
        <div
          className="fixed inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#04040a] via-[#04040a]/70 to-transparent pointer-events-none -z-10"
          aria-hidden="true"
        />

        {formed && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={onNext}
              className="btn-glow group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#1f1738]/90 to-[#331e43]/90 text-champagne text-sm sm:text-base font-medium cursor-pointer shadow-[0_10px_40px_rgba(0,0,0,0.7)]"
            >
              <span>{sceneCfg.buttonText}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {!imageError && (
              <button
                type="button"
                onClick={() => setReplaySeed((s) => s + 1)}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-lavender/65 hover:text-champagne transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{sceneCfg.replayLabel}</span>
              </button>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
