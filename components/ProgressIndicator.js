"use client";

import { motion } from "framer-motion";

const STEPS = [
  { id: 1, label: "Surprise" },
  { id: 2, label: "Letter" },
  { id: 3, label: "Finale" },
  { id: 4, label: "Her" },
];

export default function ProgressIndicator({
  currentStep,
  onNavigate,
  maxUnlockedStep = 1,
}) {
  return (
    <nav
      aria-label="Surprise progress"
      className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full glass-panel"
    >
      {STEPS.map((step) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;
        const canJump = step.id <= maxUnlockedStep;

        return (
          <button
            key={step.id}
            type="button"
            disabled={!canJump}
            onClick={() => canJump && onNavigate?.(step.id)}
            className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-colors ${
              isActive
                ? "text-white"
                : isCompleted
                  ? "text-lavender/80 hover:text-white cursor-pointer"
                  : "text-white/35 cursor-default"
            }`}
            aria-current={isActive ? "step" : undefined}
          >
            {isActive && (
              <motion.span
                layoutId="activeStepPill"
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-soft-purple/40 via-blush/25 to-champagne/25 border border-lavender/40"
              />
            )}
            <span
              className={`relative z-10 w-1.5 h-1.5 rounded-full transition-colors ${
                isActive
                  ? "bg-champagne shadow-[0_0_8px_rgba(245,223,182,0.9)]"
                  : isCompleted
                    ? "bg-lavender/80"
                    : "bg-white/25"
              }`}
            />
            <span className="relative z-10 hidden sm:inline tracking-wide">
              {step.label}
            </span>
            <span className="relative z-10 sm:hidden tracking-wide">
              0{step.id}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
