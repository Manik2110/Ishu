"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import AsciiPortrait from "./AsciiPortrait";
import MemoryGallery from "./MemoryGallery";

// Soft golden floating particles canvas for Scene 1 & subtle backdrop
function GoldenDust({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let w = 0;
    let h = 0;
    let dust = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 640 ? 42 : 76;
      dust = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.1 + 0.6,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -Math.random() * 0.22 - 0.04,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.016 + 0.006,
        base: Math.random() * 0.55 + 0.2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const mult = active ? 1 : 0.35;

      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx;
        d.y += d.vy;
        d.phase += d.speed;
        if (d.y < -12) {
          d.y = h + 12;
          d.x = Math.random() * w;
        }
        if (d.x < -12) d.x = w + 12;
        if (d.x > w + 12) d.x = -12;

        const alpha = d.base * (0.55 + 0.45 * Math.sin(d.phase)) * mult;
        const rad = d.r * 4.2;
        const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, rad);
        grad.addColorStop(0, `rgba(245, 223, 182, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(232, 198, 138, ${(alpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, "rgba(245, 223, 182, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
}

// Delicate soft instrumental felt-piano loop via Web Audio API
function useSoftPiano(shouldPlay) {
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const stop = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (gainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      gainRef.current.gain.cancelScheduledValues(now);
      gainRef.current.gain.setTargetAtTime(0, now, 0.35);
    }
  };

  useEffect(() => {
    if (!shouldPlay) {
      stop();
      return;
    }

    // Romantic slow Cmaj9 - Am9 - Fmaj7 - G6 piano arpeggio
    const pattern = [
      261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63,
      220.0, 261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 261.63,
      174.61, 220.0, 261.63, 329.63, 392.0, 329.63, 261.63, 220.0,
      196.0, 246.94, 293.66, 392.0, 440.0, 392.0, 293.66, 246.94,
    ];

    const start = async () => {
      try {
        if (!ctxRef.current) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          const ctx = new AC();
          const master = ctx.createGain();
          master.gain.setValueAtTime(0, ctx.currentTime);
          master.connect(ctx.destination);
          ctxRef.current = ctx;
          gainRef.current = master;
        }
        const ctx = ctxRef.current;
        if (ctx.state === "suspended") await ctx.resume();

        gainRef.current.gain.cancelScheduledValues(ctx.currentTime);
        gainRef.current.gain.setTargetAtTime(0.18, ctx.currentTime, 0.6);

        const playNote = () => {
          const now = ctx.currentTime;
          const freq = pattern[stepRef.current % pattern.length];
          const isBass = stepRef.current % 8 === 0;
          stepRef.current += 1;

          // Felt-piano tone: gentle triangle + soft sine harmonic + quick lowpass warmth
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const noteGain = ctx.createGain();

          osc1.type = "triangle";
          osc1.frequency.setValueAtTime(freq, now);
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(freq * 2, now);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(isBass ? 620 : 1200, now);

          noteGain.gain.setValueAtTime(0.0001, now);
          noteGain.gain.linearRampToValueAtTime(isBass ? 0.24 : 0.14, now + 0.03);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + (isBass ? 3.4 : 2.1));

          osc1.connect(filter);
          osc2.connect(filter);
          filter.connect(noteGain);
          noteGain.connect(gainRef.current);

          osc1.start(now);
          osc2.start(now);
          osc1.stop(now + 3.6);
          osc2.stop(now + 3.6);
        };

        playNote();
        timerRef.current = window.setInterval(playNote, 680);
      } catch {
        // Silently ignore if browser blocks autoplay
      }
    };

    start();
    return () => stop();
  }, [shouldPlay]);

  useEffect(() => {
    return () => {
      stop();
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
    };
  }, []);
}

function FinalLetterScene({ onReplay }) {
  const { scene4 } = BIRTHDAY_CONFIG.finale;
  const fullText = scene4.letterText;

  const [typedLength, setTypedLength] = useState(0);
  const [pianoOn, setPianoOn] = useState(true);
  const [secretOpen, setSecretOpen] = useState(false);

  const isDone = typedLength >= fullText.length;

  useSoftPiano(pianoOn);

  useEffect(() => {
    if (typedLength >= fullText.length) return;
    const ch = fullText[typedLength];
    const delay =
      ch === "\n" ? 280 : ch === "." || ch === "?" ? 210 : ch === "," ? 110 : 28;
    const id = window.setTimeout(() => {
      setTypedLength((n) => n + 1);
    }, delay);
    return () => window.clearTimeout(id);
  }, [typedLength, fullText]);

  return (
    <motion.div
      key="finale-scene-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full min-h-[76dvh] flex flex-col items-center justify-center px-6 sm:px-10 pb-20 text-center"
    >
      {/* Subtle warm ambient light behind the open text (no card/box!) */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25 blur-[120px] -z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(245,223,182,0.32) 0%, rgba(159,122,234,0.16) 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-10 sm:mb-12">
          <span className="text-[11px] uppercase tracking-[0.28em] text-champagne/65">
            {scene4.eyebrow}
          </span>

          <button
            type="button"
            onClick={() => setPianoOn((p) => !p)}
            className="inline-flex items-center gap-1.5 text-[11px] tracking-wide text-lavender/70 hover:text-champagne transition-colors cursor-pointer"
            aria-label={pianoOn ? "Mute soft piano" : "Play soft piano"}
          >
            {pianoOn ? (
              <Volume2 className="w-3.5 h-3.5 text-champagne" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-white/40" />
            )}
            <span>{scene4.pianoLabel}</span>
          </button>
        </div>

        {/* Open full-page typewriter text — zero box or border */}
        <div
          className="min-h-[210px] whitespace-pre-line font-sans text-[16px] sm:text-[18.5px] md:text-[19.5px] leading-[1.95] text-[#f5f0fa]/92 font-light text-left sm:text-center cursor-pointer drop-shadow-[0_2px_16px_rgba(0,0,0,0.6)]"
          onClick={() => {
            if (!isDone) setTypedLength(fullText.length);
          }}
          title={isDone ? undefined : "Tap to show full letter"}
        >
          {fullText.slice(0, typedLength)}
          {!isDone && (
            <span className="inline-block w-[2px] h-[1.05em] bg-champagne align-middle ml-0.5 animate-pulse" />
          )}
        </div>

        {/* Closing lines floating cleanly on the dark backdrop */}
        <AnimatePresence>
          {isDone && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 pt-10 border-t border-champagne/20 text-center"
            >
              <p className="font-serif italic text-2xl sm:text-3xl md:text-[2.1rem] text-white/95 leading-snug max-w-xl mx-auto">
                {scene4.closingQuote}
              </p>
              <p className="mt-5 font-hand text-3xl sm:text-4xl md:text-5xl text-champagne">
                {scene4.closingWish}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skip hint while typing / Replay when finished */}
        <div className="mt-12 text-center">
          {!isDone ? (
            <button
              type="button"
              onClick={() => setTypedLength(fullText.length)}
              className="text-[11px] uppercase tracking-[0.22em] text-lavender/45 hover:text-champagne transition-colors cursor-pointer"
            >
              Tap anywhere to skip typing
            </button>
          ) : (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              onClick={onReplay}
              className="btn-glow group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#241b4b]/90 to-[#39224d]/90 text-champagne text-sm sm:text-base font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 transition-transform duration-500 group-hover:-rotate-180" />
              <span>{scene4.replayButtonText}</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Hidden tiny heart tucked quietly in the bottom-right corner of the page */}
      <button
        type="button"
        onClick={() => setSecretOpen(true)}
        aria-label="Secret heart"
        title="?"
        className="fixed bottom-5 right-5 z-30 p-2 text-blush/30 hover:text-blush transition-all duration-500 hover:scale-125 cursor-pointer"
      >
        <Heart className="w-4 h-4 fill-current" />
      </button>

      {/* Secret hidden heart modal */}
      <AnimatePresence>
        {secretOpen && (
          <motion.div
            key="secret-heart-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSecretOpen(false)}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl p-7 text-center bg-gradient-to-b from-[#1a1530] to-[#110e22] border border-champagne/35 shadow-[0_24px_70px_rgba(0,0,0,0.8)]"
            >
              <button
                type="button"
                onClick={() => setSecretOpen(false)}
                aria-label="Close secret note"
                className="absolute top-3.5 right-3.5 p-1.5 text-white/45 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <Heart className="w-6 h-6 text-blush fill-blush/40 mx-auto mb-3" />
              <h3 className="font-serif italic text-2xl text-champagne mb-3">
                {scene4.secretHeartTitle}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#f2ecf9]/90 font-light">
                {scene4.secretHeartMessage}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CinematicFinale({ onReplay }) {
  const { scene1 } = BIRTHDAY_CONFIG.finale;
  const [scene, setScene] = useState(1); // 1 | 2 | 3 | 4
  const [maxScene, setMaxScene] = useState(1);

  const goScene = (next) => {
    setScene(next);
    setMaxScene((m) => Math.max(m, next));
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.section
      key="cinematic-finale-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center pt-20 pb-12 bg-[#04040a]/90"
    >
      {/* Floating golden particles across all 4 scenes (strongest in Scene 1) */}
      <GoldenDust active={scene === 1} />

      {/* Minimal 4-dot chapter indicator */}
      <div
        className="relative z-20 flex items-center gap-2 mb-8"
        aria-label="Finale scenes"
      >
        {[1, 2, 3, 4].map((dot) => {
          const isCurrent = dot === scene;
          const canJump = dot <= maxScene;
          return (
            <button
              key={dot}
              type="button"
              disabled={!canJump}
              onClick={() => canJump && goScene(dot)}
              aria-label={`Scene ${dot}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                isCurrent
                  ? "w-7 bg-champagne shadow-[0_0_12px_rgba(245,223,182,0.75)]"
                  : dot < scene
                    ? "w-2 bg-champagne/45 hover:bg-champagne/75 cursor-pointer"
                    : "w-1.5 bg-white/20 cursor-default"
              }`}
            />
          );
        })}
      </div>

      {/* Scenes */}
      <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {scene === 1 && (
            <motion.div
              key="finale-scene-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[60dvh] flex flex-col items-center justify-center text-center px-6"
            >
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 0.75, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 }}
                className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-champagne/80 mb-5"
              >
                {scene1.eyebrow}
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.55 }}
                className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-white/95 max-w-xl leading-snug mb-12"
              >
                {scene1.caption}
              </motion.h2>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.05 }}
                onClick={() => goScene(2)}
                className="btn-glow px-9 py-4 rounded-full bg-gradient-to-r from-[#231a42]/90 via-[#2e204c]/90 to-[#392241]/90 text-champagne text-sm sm:text-base font-medium tracking-wider shadow-[0_12px_45px_rgba(245,223,182,0.16)] cursor-pointer"
              >
                {scene1.buttonText}
              </motion.button>
            </motion.div>
          )}

          {scene === 2 && <AsciiPortrait onNext={() => goScene(3)} />}

          {scene === 3 && <MemoryGallery onNext={() => goScene(4)} />}

          {scene === 4 && <FinalLetterScene onReplay={onReplay} />}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
