"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Lock, Unlock, Eye, EyeOff } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

export default function IntroScreen({ onNext, onUnlock }) {
  const { intro } = BIRTHDAY_CONFIG;
  const pwdCfg = intro.password;

  const [input, setInput] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [wrongCount, setWrongCount] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (unlocked) {
      onNext?.();
      return;
    }

    const trimmed = input.trim();
    const expected = pwdCfg.value;
    const isMatch = pwdCfg.caseSensitive
      ? trimmed === expected
      : trimmed.toLowerCase() === expected.toLowerCase();

    if (isMatch) {
      setError("");
      setUnlocked(true);
      onUnlock?.();
      window.setTimeout(() => {
        onNext?.();
      }, 650);
    } else {
      setWrongCount((c) => c + 1);
      setError(pwdCfg.wrongMessage);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
    }
  };

  const hintsList = pwdCfg.hints || [];
  const activeHint =
    wrongCount === 0
      ? null
      : wrongCount <= hintsList.length
        ? hintsList[wrongCount - 1]
        : pwdCfg.finalHint;

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-[100dvh] w-full flex flex-col justify-between px-6 sm:px-10 md:px-14 pt-24 pb-12 sm:pb-14 text-center"
    >
      {/* Full-viewport soft ambient halos */}
      <div
        className="fixed inset-0 pointer-events-none opacity-35 blur-[110px] -z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 24%, rgba(196,181,253,0.42) 0%, rgba(244,182,194,0.22) 38%, rgba(245,223,182,0.1) 62%, rgba(0,0,0,0) 80%)",
        }}
        aria-hidden="true"
      />

      {/* TOP HERO: Full-page birthday greeting */}
      <div className="flex flex-col items-center pt-4 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] sm:text-xs uppercase tracking-[0.24em] text-champagne/90 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-blush" />
          <span>{intro.badge}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl sm:text-5xl md:text-[3.5rem] font-semibold tracking-tight leading-[1.15] max-w-4xl"
        >
          <span className="text-shimmer drop-shadow-[0_0_24px_rgba(196,181,253,0.28)]">
            {intro.heading}
          </span>{" "}
          <span
            className="inline-block align-baseline text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.5)]"
            style={{ fontStyle: "normal" }}
            aria-label="heart"
          >
            ❤️
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48 }}
          className="mt-5 sm:mt-6 font-serif italic text-xl sm:text-2xl md:text-3xl text-lavender/90 font-light max-w-2xl leading-relaxed"
        >
          {intro.subheading}
        </motion.p>
      </div>

      {/* MIDDLE: Heartfelt opening lines filling the open page */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.72 }}
        className="w-full max-w-2xl mx-auto my-10 sm:my-12 space-y-5 sm:space-y-6"
      >
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent mx-auto mb-6" />

        {intro.lines?.map((line, idx) => (
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.82 + idx * 0.14 }}
            className="text-[15px] sm:text-lg md:text-[1.18rem] text-[#f3eef9]/85 font-light leading-[1.85] max-w-xl mx-auto"
          >
            {line}
          </motion.p>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.2 }}
          className="mt-4 px-5 py-3 rounded-2xl border border-dashed border-champagne/35 bg-champagne/[0.05] max-w-lg mx-auto"
        >
          <p className="text-xs sm:text-sm text-champagne/95 tracking-wide leading-relaxed">
            {intro.warningLine}
          </p>
        </motion.div>

        <div className="w-16 h-px bg-gradient-to-r from-transparent via-lavender/35 to-transparent mx-auto mt-6" />
      </motion.div>

      {/* BOTTOM: Secret password gate required last */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 1.15 }}
        className="w-full max-w-lg mx-auto pb-2"
        autoComplete="off"
      >
        <motion.div
          key={shakeKey}
          animate={
            shakeKey > 0 && !unlocked
              ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center"
        >
          <label
            htmlFor="secret-password"
            className="flex items-center justify-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-champagne/80 mb-3.5"
          >
            {unlocked ? (
              <Unlock className="w-3.5 h-3.5 text-champagne" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-blush" />
            )}
            <span>{pwdCfg.label}</span>
          </label>

          <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 flex items-center">
              <input
                ref={inputRef}
                id="secret-password"
                type={showPwd ? "text" : "password"}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError("");
                }}
                disabled={unlocked}
                placeholder={pwdCfg.placeholder}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className={`w-full rounded-full bg-white/[0.05] backdrop-blur-md border px-5 py-3.5 pr-11 text-sm sm:text-base text-center sm:text-left text-white placeholder:text-white/35 focus:outline-none transition-all ${
                  unlocked
                    ? "border-champagne/60 shadow-[0_0_22px_rgba(245,223,182,0.22)]"
                    : error
                      ? "border-blush/65 shadow-[0_0_18px_rgba(244,182,194,0.2)]"
                      : "border-white/15 focus:border-lavender/60 focus:shadow-[0_0_20px_rgba(196,181,253,0.18)]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                aria-label={showPwd ? "Hide password" : "Show password"}
                className="absolute right-4 p-1 text-white/45 hover:text-lavender transition-colors cursor-pointer"
              >
                {showPwd ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <button
              type="submit"
              disabled={unlocked}
              className="btn-glow group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#241b4b]/95 via-[#2e2058]/95 to-[#3a224d]/95 text-white text-sm sm:text-base font-medium tracking-wide whitespace-nowrap shadow-[0_10px_40px_rgba(159,122,234,0.28)] cursor-pointer disabled:opacity-90"
            >
              <span className="text-champagne group-hover:text-white transition-colors">
                {unlocked ? "Opening..." : intro.buttonText}
              </span>
              <ArrowRight className="w-4 h-4 text-lavender transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {error && !unlocked && (
              <motion.p
                key="pwd-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-3 text-xs text-blush leading-snug"
              >
                {error}
              </motion.p>
            )}
            {unlocked && (
              <motion.p
                key="pwd-unlocked"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-3 text-xs text-champagne font-medium"
              >
                {pwdCfg.unlockedMessage}
              </motion.p>
            )}
          </AnimatePresence>

          {!unlocked && activeHint && (
            <AnimatePresence mode="wait">
              <motion.p
                key={`hint-${wrongCount}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-2.5 text-xs text-champagne/90 leading-relaxed max-w-md"
              >
                {activeHint}
              </motion.p>
            </AnimatePresence>
          )}
        </motion.div>
      </motion.form>
    </motion.section>
  );
}
