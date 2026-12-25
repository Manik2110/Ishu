"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Lock, Unlock, Eye, EyeOff, HelpCircle } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

export default function IntroScreen({ onNext, onUnlock }) {
  const { intro } = BIRTHDAY_CONFIG;
  const pwdCfg = intro.password;

  const [input, setInput] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [showHint, setShowHint] = useState(false);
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
      // Give a tiny joyful unlock moment before transitioning smoothly to Page 2
      window.setTimeout(() => {
        onNext?.();
      }, 650);
    } else {
      setError(pwdCfg.wrongMessage);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
    }
  };

  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-20 text-center"
    >
      {/* Subtle decorative halo */}
      <div
        className="absolute w-[18rem] h-[18rem] sm:w-[26rem] sm:h-[26rem] rounded-full pointer-events-none opacity-35 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, rgba(196,181,253,0.45) 0%, rgba(244,182,194,0.22) 50%, rgba(0,0,0,0) 75%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] sm:text-xs uppercase tracking-[0.2em] text-champagne/90 mb-7"
      >
        <Sparkles className="w-3.5 h-3.5 text-blush" />
        <span>{intro.badge}</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-semibold tracking-tight leading-[1.08] max-w-3xl"
      >
        <span className="text-white drop-shadow-[0_0_24px_rgba(196,181,253,0.35)]">
          {intro.heading}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.55 }}
        className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-lavender/85 font-light max-w-xl leading-relaxed"
      >
        {intro.subheading}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.8 }}
        className="mt-6 px-4 sm:px-5 py-2.5 rounded-2xl bg-white/[0.04] border border-blush/20 max-w-md"
      >
        <motion.p
          animate={{ opacity: [0.78, 1, 0.78] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-xs sm:text-sm text-blush/95 tracking-wide font-medium"
        >
          {intro.warningLine}
        </motion.p>
      </motion.div>

      {/* Secret password card */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.05 }}
        className="mt-9 w-full max-w-sm"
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
          className="relative glass-panel rounded-2xl p-4 sm:p-5 border border-lavender/20"
        >
          <label
            htmlFor="secret-password"
            className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-champagne/85 mb-3"
          >
            {unlocked ? (
              <Unlock className="w-3.5 h-3.5 text-champagne" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-blush" />
            )}
            <span>{pwdCfg.label}</span>
          </label>

          <div className="relative flex items-center">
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
              className={`w-full rounded-xl bg-[#0a0a18]/80 border px-4 py-3 pr-11 text-sm sm:text-base text-center text-white placeholder:text-white/35 focus:outline-none transition-all ${
                unlocked
                  ? "border-champagne/60 shadow-[0_0_20px_rgba(245,223,182,0.2)]"
                  : error
                    ? "border-blush/60 shadow-[0_0_16px_rgba(244,182,194,0.18)]"
                    : "border-white/15 focus:border-lavender/60 focus:shadow-[0_0_18px_rgba(196,181,253,0.18)]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPwd((s) => !s)}
              aria-label={showPwd ? "Hide password" : "Show password"}
              className="absolute right-3 p-1 text-white/45 hover:text-lavender transition-colors cursor-pointer"
            >
              {showPwd ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {error && !unlocked && (
              <motion.p
                key="pwd-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-2.5 text-xs text-blush leading-snug"
              >
                {error}
              </motion.p>
            )}
            {unlocked && (
              <motion.p
                key="pwd-unlocked"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-2.5 text-xs text-champagne font-medium"
              >
                {pwdCfg.unlockedMessage}
              </motion.p>
            )}
          </AnimatePresence>

          {!unlocked && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1 text-[11px] text-lavender/60 hover:text-champagne transition-colors cursor-pointer"
              >
                <HelpCircle className="w-3 h-3" />
                <span>{pwdCfg.hintButton}</span>
              </button>
              <AnimatePresence>
                {showHint && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-1.5 text-[11px] text-lavender/75 leading-relaxed overflow-hidden"
                  >
                    {pwdCfg.hintText}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        <div className="mt-7">
          <button
            type="submit"
            disabled={unlocked}
            className="btn-glow group inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-4 rounded-full bg-gradient-to-r from-[#241b4b]/90 via-[#2e2058]/90 to-[#3a224d]/90 text-white text-sm sm:text-base font-medium tracking-wide shadow-[0_10px_40px_rgba(159,122,234,0.28)] cursor-pointer disabled:opacity-90"
          >
            <span className="text-champagne group-hover:text-white transition-colors">
              {unlocked ? "Opening your surprise..." : intro.buttonText}
            </span>
            <ArrowRight className="w-4 h-4 text-lavender transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </motion.form>
    </motion.section>
  );
}
