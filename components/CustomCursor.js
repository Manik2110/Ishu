"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[100]"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          x: pos.x - 16,
          y: pos.y - 16,
          opacity: visible ? 0.65 : 0,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 24, mass: 0.45 }}
        className="w-8 h-8 rounded-full border border-lavender/50 bg-lavender/5 shadow-[0_0_20px_rgba(196,181,253,0.28)]"
      />
      <motion.div
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          opacity: visible ? 0.95 : 0,
        }}
        transition={{ type: "spring", stiffness: 800, damping: 38, mass: 0.1 }}
        className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-champagne shadow-[0_0_10px_rgba(245,223,182,0.9)]"
      />
    </div>
  );
}
