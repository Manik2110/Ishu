"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Lock } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

export default function RomanticNote({ onNext, unlocked = false, onBlocked }) {
  const { romanticNote } = BIRTHDAY_CONFIG;
  const [showWarning, setShowWarning] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const handleClick = () => {
    if (!unlocked) {
      setShowWarning(true);
      setShakeKey((k) => k + 1);
      onBlocked?.();
      return;
    }
    setShowWarning(false);
    onNext?.();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl mx-auto mt-20 sm:mt-28 pb-16 px-4 sm:px-0"
    >
      <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-champagne/45 via-blush/35 to-lavender/45 shadow-[0_25px_80px_rgba(159,122,234,0.2)]">
        <div className="relative rounded-3xl bg-gradient-to-b from-[#15122b]/95 via-[#100e24]/98 to-[#0d0b1d]/98 px-6 py-9 sm:px-10 sm:py-12 overflow-hidden">
          {/* Soft corner glows */}
          <div
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-blush/15 blur-[60px] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-lavender/15 blur-[60px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 text-center">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.06] border border-champagne/30 mb-5">
              <Sparkles className="w-4 h-4 text-champagne" />
            </div>

            <h2 className="font-serif italic text-3xl sm:text-4xl text-shimmer font-medium mb-7">
              {romanticNote.heading}
            </h2>

            <div className="space-y-4 sm:space-y-5 max-w-lg mx-auto">
              {romanticNote.paragraphs.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: i * 0.1 }}
                  className="text-sm sm:text-[16px] leading-[1.85] text-[#f4eef9]/90 font-light"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-10 flex flex-col items-center"
            >
              <motion.button
                key={shakeKey}
                type="button"
                onClick={handleClick}
                animate={
                  shakeKey > 0 && !unlocked
                    ? { x: [0, -8, 8, -6, 6, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.4 }}
                className={`group inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm sm:text-base font-medium tracking-wide cursor-pointer transition-all ${
                  unlocked
                    ? "btn-glow bg-gradient-to-r from-[#2c1f57] via-[#3c2459] to-[#46264b] text-white shadow-[0_12px_45px_rgba(244,182,194,0.2)]"
                    : "bg-white/[0.06] border border-white/15 text-white/55 hover:border-blush/35 hover:text-lavender/85"
                }`}
              >
                {unlocked ? (
                  <>
                    <span className="text-champagne group-hover:text-white transition-colors">
                      {romanticNote.buttonText}
                    </span>
                    <ArrowRight className="w-4 h-4 text-blush transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-blush/80" />
                    <span>{romanticNote.lockedButtonText}</span>
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {showWarning && !unlocked && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 text-xs sm:text-sm text-blush"
                  >
                    {romanticNote.lockedWarning}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
