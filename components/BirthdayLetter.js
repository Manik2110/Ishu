"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Sparkles, ChevronDown } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";
import FloatingPetals from "./FloatingPetals";
import ComplaintCards from "./ComplaintCards";
import RomanticNote from "./RomanticNote";

export default function BirthdayLetter({
  onNext,
  complaintsAccepted,
  onComplaintsAccepted,
}) {
  const { letter } = BIRTHDAY_CONFIG;
  const [opened, setOpened] = useState(false);
  const complaintsRef = useRef(null);

  const scrollToComplaints = () => {
    window.setTimeout(() => {
      complaintsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);
  };

  return (
    <motion.div
      key="letter-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(6px)" }}
      transition={{ duration: 0.7 }}
      className="relative z-10 min-h-[100dvh] w-full pt-24 pb-16 px-3 sm:px-6"
    >
      <FloatingPetals count={12} />

      <div className="relative z-10 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {!opened ? (
            /* Animated Envelope Introduction */
            <motion.div
              key="envelope-view"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30, scale: 0.94 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[70dvh] flex flex-col items-center justify-center text-center"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-champagne/80 mb-3">
                {letter.dateLabel}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-10">
                {letter.title}
              </h2>

              <motion.button
                type="button"
                onClick={() => setOpened(true)}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                className="group relative w-[min(90vw,360px)] aspect-[16/11] rounded-2xl cursor-pointer focus:outline-none"
                aria-label="Open birthday letter envelope"
              >
                {/* Envelope shadow glow */}
                <div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-soft-purple/30 via-blush/25 to-champagne/25 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />

                {/* Envelope body */}
                <div className="relative w-full h-full rounded-2xl border border-champagne/30 bg-gradient-to-br from-[#231b42] via-[#181432] to-[#110f24] shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
                  {/* Diagonal crease lines */}
                  <svg
                    viewBox="0 0 360 248"
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 0 L180 132 L360 0"
                      fill="rgba(255,255,255,0.04)"
                      stroke="rgba(245,223,182,0.22)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M0 248 L150 112 M360 248 L210 112"
                      stroke="rgba(196,181,253,0.16)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Top flap */}
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-[56%] origin-top"
                    animate={{ rotateX: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      background:
                        "linear-gradient(180deg, rgba(50,36,88,0.92) 0%, rgba(30,22,56,0.95) 100%)",
                      borderBottom: "1px solid rgba(245,223,182,0.25)",
                    }}
                  />

                  {/* Wax seal button */}
                  <motion.div
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#e7a8b9] via-[#b86f8c] to-[#7c4d8d] shadow-[0_6px_28px_rgba(244,182,194,0.5)] border border-champagne/60 flex items-center justify-center"
                  >
                    <Mail className="w-6 h-6 text-white drop-shadow" />
                  </motion.div>

                  {/* Name label */}
                  <div className="absolute bottom-4 inset-x-0 text-center">
                    <span className="font-hand text-2xl sm:text-3xl text-champagne tracking-wide">
                      {letter.envelopeLabel}
                    </span>
                  </div>
                </div>
              </motion.button>

              <p className="mt-7 inline-flex items-center gap-2 text-xs sm:text-sm text-lavender/80 animate-float-slow">
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                {letter.envelopeHint}
              </p>
            </motion.div>
          ) : (
            /* Opened Letter + Complaints + Romantic Note */
            <motion.div
              key="letter-content"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Section A: Handwritten Birthday Letter Card */}
              <article className="letter-paper relative max-w-2xl mx-auto rounded-3xl px-6 py-8 sm:px-11 sm:py-12 overflow-hidden">
                {/* Decorative top corner shimmer */}
                <div
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/55 to-transparent"
                  aria-hidden="true"
                />
                <Sparkles
                  className="absolute top-5 right-5 w-4 h-4 text-champagne/50"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-champagne/70 mb-6 pb-4 border-b border-white/10">
                  <span>{letter.dateLabel}</span>
                  <span>{letter.envelopeLabel}</span>
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1 }}
                  className="font-hand text-3xl sm:text-4xl text-champagne leading-snug mb-6"
                >
                  {letter.greeting}
                </motion.h1>

                <div className="space-y-4 sm:space-y-5">
                  {letter.paragraphs.map((para, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: Math.min(0.2 + index * 0.08, 1.4),
                      }}
                      className="text-[15px] sm:text-[16.5px] leading-[1.85] text-[#f3eef9]/92 font-light"
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 1.4 }}
                  className="mt-9 pt-6 border-t border-white/10"
                >
                  <p className="font-serif italic text-2xl sm:text-3xl text-blush mb-2">
                    {letter.signOff}
                  </p>
                  <p className="font-hand text-2xl sm:text-[1.7rem] text-lavender/90 leading-snug">
                    {letter.signature}
                  </p>
                </motion.div>
              </article>

              {/* Gentle scroll cue */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="flex flex-col items-center mt-10 text-lavender/65 text-xs tracking-[0.18em] uppercase"
              >
                <span>Keep scrolling</span>
                <ChevronDown className="w-4 h-4 mt-1 animate-bounce" />
              </motion.div>

              {/* Section B: Playful Complaints (compulsory!) */}
              <ComplaintCards
                sectionRef={complaintsRef}
                accepted={complaintsAccepted}
                onAccept={onComplaintsAccepted}
              />

              {/* Section C: Romantic Note + transition to Page 3 */}
              <RomanticNote
                unlocked={complaintsAccepted}
                onBlocked={scrollToComplaints}
                onNext={onNext}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
