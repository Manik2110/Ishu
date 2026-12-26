"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

const TILTS = [
  "-rotate-2",
  "rotate-[1.5deg]",
  "-rotate-[1deg]",
  "rotate-2",
  "-rotate-[1.6deg]",
  "rotate-[1deg]",
];

export default function PhotoShowcase({ onReplay }) {
  const { showcase } = BIRTHDAY_CONFIG;
  const allItems = showcase.items || [];

  const [validItems, setValidItems] = useState([]);
  const [checked, setChecked] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(null);
  const [replaySeed, setReplaySeed] = useState(0);

  // Detect which real photos actually exist in /public/ so zero broken icons appear
  useEffect(() => {
    let cancelled = false;
    const probe = async () => {
      const results = await Promise.all(
        allItems.map(
          (item) =>
            new Promise((resolve) => {
              const img = new Image();
              img.onload = () => resolve(item);
              img.onerror = () => resolve(null);
              img.src = item.src;
            })
        )
      );
      if (cancelled) return;
      const found = results.filter(Boolean);
      setValidItems(found);
      setChecked(true);
    };
    probe();
    return () => {
      cancelled = true;
    };
  }, [allItems]);

  // Reveal photos gracefully one by one
  useEffect(() => {
    if (!checked || validItems.length === 0) return;
    setVisibleCount(0);

    let i = 0;
    const revealNext = () => {
      i += 1;
      setVisibleCount(i);
      if (i < validItems.length) {
        timer = window.setTimeout(revealNext, 950);
      }
    };
    let timer = window.setTimeout(revealNext, 350);

    return () => {
      window.clearTimeout(timer);
    };
  }, [checked, validItems.length, replaySeed]);

  const allShown = checked && visibleCount >= validItems.length;
  const activeItem = activeIndex !== null ? validItems[activeIndex] : null;

  const showPrev = (e) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev - 1 + validItems.length) % validItems.length);
  };

  const showNext = (e) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev + 1) % validItems.length);
  };

  return (
    <motion.section
      key="photo-showcase-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85 }}
      className="relative z-10 min-h-[100dvh] w-full px-5 sm:px-8 pt-24 pb-20"
    >
      {/* Subtle full-page glow */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25 blur-[120px] -z-10"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(244,182,194,0.3) 0%, rgba(196,181,253,0.18) 45%, rgba(245,223,182,0.12) 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-[11px] uppercase tracking-[0.24em] text-champagne/85 mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-blush" />
          <span>{showcase.eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-serif italic text-3xl sm:text-5xl text-shimmer font-medium leading-tight"
        >
          {showcase.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-3 text-sm sm:text-base text-lavender/80"
        >
          {showcase.subheading}
        </motion.p>
      </div>

      {/* Animated one-by-one polaroid collage */}
      <div className="max-w-6xl mx-auto">
        <div
          className={`grid gap-7 sm:gap-9 justify-items-center ${
            validItems.length <= 1
              ? "grid-cols-1 max-w-sm mx-auto"
              : validItems.length === 2
                ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {validItems.slice(0, visibleCount).map((item, idx) => (
            <motion.button
              key={`${item.id}-${replaySeed}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 38, scale: 0.88, rotate: idx % 2 === 0 ? -5 : 5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.03, rotate: 0 }}
              whileTap={{ scale: 0.98 }}
              className={`group w-full max-w-[310px] rounded-2xl p-3 pb-5 bg-[#f7f2ea]/[0.96] text-left shadow-[0_24px_60px_rgba(0,0,0,0.68)] cursor-pointer transition-transform ${
                TILTS[idx % TILTS.length]
              } hover:rotate-0`}
            >
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#141224]">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>

              <div className="pt-4 px-1">
                {item.tag && (
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#8d749a] mb-1">
                    {item.tag}
                  </p>
                )}
                <p className="font-hand text-[1.45rem] leading-snug text-[#251b32]">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Loading state while probing /public */}
        {!checked && (
          <div className="py-16 text-center text-sm text-lavender/60">
            Gathering her photos...
          </div>
        )}
      </div>

      {/* Closing message + replay controls once all photos open */}
      <AnimatePresence>
        {allShown && validItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="max-w-xl mx-auto mt-16 sm:mt-20 text-center"
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent mx-auto mb-8" />
            <p className="font-serif italic text-2xl sm:text-3xl text-white/95 leading-snug">
              {showcase.closingLine}
            </p>
            <p className="mt-3 font-hand text-3xl sm:text-4xl text-champagne">
              {showcase.closingSub}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={onReplay}
                className="btn-glow group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#241b4b]/95 to-[#3a224d]/95 text-champagne text-sm sm:text-base font-medium cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 transition-transform duration-500 group-hover:-rotate-180" />
                <span>{showcase.replayAllText}</span>
              </button>

              {validItems.length > 1 && (
                <button
                  type="button"
                  onClick={() => setReplaySeed((s) => s + 1)}
                  className="text-xs uppercase tracking-[0.2em] text-lavender/65 hover:text-champagne transition-colors cursor-pointer px-4 py-2"
                >
                  {showcase.replayCollageText}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen lightbox modal with prev/next arrows */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="showcase-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[90] bg-black/88 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl p-3 pb-6 bg-[#f7f2ea] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph"
                className="absolute -top-3.5 -right-3.5 w-9 h-9 rounded-full bg-[#1a152e] border border-champagne/40 text-champagne flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>

              {validItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photograph"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/75 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="w-full max-h-[65vh] rounded-xl overflow-hidden bg-[#141224] flex items-center justify-center">
                <img
                  src={activeItem.src}
                  alt={activeItem.caption}
                  className="w-full max-h-[65vh] object-contain"
                />
              </div>

              <p className="mt-4 px-2 font-hand text-2xl sm:text-3xl text-[#251b32] text-center leading-snug">
                {activeItem.caption}
              </p>
              {activeItem.tag && (
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#8d749a] text-center">
                  {activeItem.tag}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
