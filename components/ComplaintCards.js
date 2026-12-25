"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CheckCircle2, Sparkles, Heart, AlertCircle } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

const NOTE_TILTS = ["-rotate-[1deg]", "rotate-[0.8deg]", "-rotate-[0.5deg]", "rotate-[1deg]", "-rotate-[0.7deg]"];

export default function ComplaintCards({ accepted, onAccept, sectionRef }) {
  const { complaints } = BIRTHDAY_CONFIG;
  const totalCount = complaints.items.length;

  const [checkedIds, setCheckedIds] = useState([]);
  const [needAllWarning, setNeedAllWarning] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const allTicked = checkedIds.length === totalCount;

  const toggleItem = (id) => {
    if (accepted) return;
    setNeedAllWarning(false);
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAccept = () => {
    if (!allTicked) {
      setNeedAllWarning(true);
      setShakeKey((k) => k + 1);
      return;
    }
    setNeedAllWarning(false);
    onAccept?.();
  };

  return (
    <motion.section
      ref={sectionRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl mx-auto mt-20 sm:mt-28 px-4 sm:px-0 scroll-mt-24"
    >
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-panel text-[11px] uppercase tracking-[0.2em] text-blush/90 mb-4">
          <Sparkles className="w-3 h-3" />
          {complaints.badge}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-snug">
          {complaints.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-lavender/75 max-w-md mx-auto">
          {complaints.subheading}
        </p>

        {/* Subtle progress pill */}
        <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs text-lavender/80">
          <span
            className={`w-2 h-2 rounded-full transition-colors ${
              accepted || allTicked ? "bg-champagne shadow-[0_0_8px_rgba(245,223,182,0.85)]" : "bg-blush/60"
            }`}
          />
          <span>
            {accepted
              ? `${totalCount} / ${totalCount} accepted`
              : `${checkedIds.length} / ${totalCount} ticked`}
          </span>
        </div>
      </div>

      {/* Playful sticky-note checklist cards */}
      <div className="space-y-4">
        {complaints.items.map((item, idx) => {
          const isChecked = accepted || checkedIds.includes(item.id);
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.012, y: -2 }}
              whileTap={{ scale: 0.99 }}
              className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden cursor-pointer ${
                NOTE_TILTS[idx % NOTE_TILTS.length]
              } hover:rotate-0 ${
                isChecked
                  ? "bg-gradient-to-br from-[#231d47]/90 to-[#191636]/95 border-champagne/45 shadow-[0_12px_32px_rgba(245,223,182,0.12)]"
                  : "glass-panel hover:border-lavender/35"
              }`}
            >
              {/* Small decorative pin dot */}
              <span
                className={`absolute top-3.5 right-4 w-2 h-2 rounded-full transition-colors ${
                  isChecked ? "bg-champagne shadow-[0_0_8px_rgba(245,223,182,0.8)]" : "bg-blush/45"
                }`}
                aria-hidden="true"
              />

              <div className="flex items-start gap-4">
                <div
                  className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                    isChecked
                      ? "bg-gradient-to-br from-champagne to-blush border-transparent text-midnight scale-105"
                      : "border-lavender/35 bg-white/[0.04]"
                  }`}
                >
                  <AnimatePresence>
                    {isChecked && (
                      <motion.span
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                        transition={{ type: "spring", stiffness: 450, damping: 20 }}
                      >
                        <Check className="w-4 h-4 stroke-[2.8]" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex-1 pr-3">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-champagne/80">
                      {item.tag}
                    </span>
                    {isChecked && (
                      <motion.span
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-champagne/15 text-champagne border border-champagne/25"
                      >
                        Accepted
                      </motion.span>
                    )}
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#f1ecf8]/92">
                    {item.text}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Honest heartfelt follow-up */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="mt-10 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-white/[0.05] to-lavender/[0.04] border border-white/10 text-center"
      >
        <p className="font-hand text-2xl sm:text-3xl text-champagne mb-2">
          {complaints.honestLead}
        </p>
        <p className="text-sm sm:text-base text-lavender/85 leading-relaxed max-w-lg mx-auto">
          {complaints.honestMessage}
        </p>
      </motion.div>

      {/* Accept button & funny signed confirmation */}
      <div className="mt-8 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key="accept-btn-wrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="flex flex-col items-center"
            >
              <motion.button
                key={shakeKey}
                type="button"
                onClick={handleAccept}
                animate={
                  shakeKey > 0 && !allTicked
                    ? { x: [0, -8, 8, -6, 6, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.4 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium transition-all cursor-pointer ${
                  allTicked
                    ? "btn-glow bg-gradient-to-r from-[#281e52]/95 to-[#3d234f]/95 text-champagne shadow-[0_8px_30px_rgba(159,122,234,0.25)]"
                    : "bg-white/[0.06] border border-white/15 text-white/55 hover:border-blush/35 hover:text-lavender/85"
                }`}
              >
                <span>{complaints.buttonText}</span>
              </motion.button>

              <AnimatePresence>
                {needAllWarning && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm text-blush text-center"
                  >
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{complaints.needAllText}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="accepted-banner"
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-full max-w-md p-5 rounded-2xl bg-gradient-to-r from-champagne/15 via-blush/15 to-lavender/15 border border-champagne/40 text-center shadow-[0_10px_40px_rgba(245,223,182,0.12)]"
            >
              <div className="flex items-center justify-center gap-2 text-champagne mb-1">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold text-sm sm:text-base">
                  {complaints.acceptedTitle}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-lavender/80 flex items-center justify-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-blush fill-blush/40" />
                {complaints.acceptedSubtitle}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-5 text-[11px] sm:text-xs text-white/45 text-center max-w-sm leading-relaxed">
          {complaints.footer}
        </p>
      </div>
    </motion.section>
  );
}
