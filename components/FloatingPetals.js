"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const PETAL_COLORS = [
  "rgba(244, 182, 194, 0.5)",
  "rgba(196, 181, 253, 0.45)",
  "rgba(245, 223, 182, 0.42)",
  "rgba(232, 165, 190, 0.38)",
];

export default function FloatingPetals({ count = 14 }) {
  const petals = useMemo(() => {
    // Deterministic pseudo-random layout so hydration stays clean
    const rand = (seed) => {
      const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
      return x - Math.floor(x);
    };

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(rand(i + 1) * 96 + 2).toFixed(2)}%`,
      size: 10 + Math.floor(rand(i + 11) * 12),
      duration: 14 + rand(i + 23) * 12,
      delay: rand(i + 37) * 10,
      sway: (rand(i + 53) - 0.5) * 90,
      rotateStart: Math.floor(rand(i + 71) * 360),
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }));
  }, [count]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[2]"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: "-8vh",
            x: 0,
            opacity: 0,
            rotate: petal.rotateStart,
          }}
          animate={{
            y: "112vh",
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
            opacity: [0, 0.75, 0.6, 0],
            rotate: petal.rotateStart + 240,
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.35,
          }}
        >
          <svg viewBox="0 0 24 32" fill="none" className="w-full h-full">
            <path
              d="M12 0C18.5 6 24 14.5 22 23C20.5 29 16 32 12 32C8 32 3.5 29 2 23C0 14.5 5.5 6 12 0Z"
              fill={petal.color}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
