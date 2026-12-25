"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

export default function MemoryGallery({ onNext }) {
  const { scene3 } = BIRTHDAY_CONFIG.finale;
  const items = scene3.items || [];
  const [activeItem, setActiveItem] = useState(null);

  return (
    <motion.div
      key="finale-scene-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, filter: "blur(5px)" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-4xl mx-auto px-4 text-center"
    >
      <h2 className="font-serif italic text-3xl sm:text-4xl text-shimmer font-medium">
        {scene3.heading}
      </h2>
      <p className="mt-2.5 text-sm sm:text-base text-lavender/70 mb-10">
        {scene3.subheading}
      </p>

      {/* Responsive polaroid memory cards */}
      <div
        className={`grid gap-6 sm:gap-8 mx-auto justify-items-center ${
          items.length === 1
            ? "grid-cols-1 max-w-sm"
            : items.length === 2
              ? "grid-cols-1 sm:grid-cols-2 max-w-2xl"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl"
        }`}
      >
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setActiveItem(item)}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: idx * 0.14 }}
            whileHover={{ y: -6, scale: 1.02, rotate: 0 }}
            whileTap={{ scale: 0.98 }}
            className={`group w-full max-w-[300px] rounded-2xl p-3 pb-5 bg-[#f7f2ea]/[0.96] text-left shadow-[0_22px_55px_rgba(0,0,0,0.65)] transition-transform cursor-pointer ${
              item.tilt || ""
            }`}
          >
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#131122]">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="pt-4 px-1">
              <p className="font-hand text-2xl leading-snug text-[#251b32]">
                {item.caption}
              </p>
              {item.date && (
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-[#7a6486]">
                  {item.date}
                </p>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.7 }}
        className="mt-12"
      >
        <button
          type="button"
          onClick={onNext}
          className="btn-glow group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#241b4b]/95 to-[#3a224d]/95 text-champagne text-sm sm:text-base font-medium cursor-pointer"
        >
          <span>{scene3.buttonText}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </motion.div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl p-3 pb-6 bg-[#f7f2ea] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close photograph"
                className="absolute -top-3.5 -right-3.5 w-9 h-9 rounded-full bg-[#1a152e] border border-champagne/40 text-champagne flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-full max-h-[65vh] rounded-xl overflow-hidden bg-[#131122] flex items-center justify-center">
                <img
                  src={activeItem.src}
                  alt={activeItem.caption}
                  className="w-full max-h-[65vh] object-contain"
                />
              </div>
              <p className="mt-4 px-2 font-hand text-2xl sm:text-3xl text-[#251b32] text-center leading-snug">
                {activeItem.caption}
              </p>
              {activeItem.date && (
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#7a6486] text-center">
                  {activeItem.date}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
