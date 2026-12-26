"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import BackgroundParticles from "@/components/BackgroundParticles";
import ProgressIndicator from "@/components/ProgressIndicator";
import SoundToggle from "@/components/SoundToggle";
import CustomCursor from "@/components/CustomCursor";
import IntroScreen from "@/components/IntroScreen";
import BirthdayLetter from "@/components/BirthdayLetter";
import CinematicFinale from "@/components/CinematicFinale";
import PhotoShowcase from "@/components/PhotoShowcase";

export default function Home() {
  const [step, setStep] = useState(1);
  const [sessionKey, setSessionKey] = useState(0);
  const [pwdUnlocked, setPwdUnlocked] = useState(false);
  const [complaintsAccepted, setComplaintsAccepted] = useState(false);
  const [finaleDone, setFinaleDone] = useState(false);
  const [musicTrigger, setMusicTrigger] = useState(0);

  const maxUnlockedStep = !pwdUnlocked
    ? 1
    : !complaintsAccepted
      ? 2
      : finaleDone
        ? 4
        : 3;

  const goToStep = useCallback(
    (nextStep) => {
      if (nextStep > maxUnlockedStep) return;
      setStep(nextStep);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [maxUnlockedStep]
  );

  const handleUnlock = useCallback(() => {
    setPwdUnlocked(true);
    setMusicTrigger((n) => n + 1);
  }, []);

  const handleNextFromIntro = useCallback(() => {
    setStep(2);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleNextFromLetter = useCallback(() => {
    if (!complaintsAccepted) return;
    setStep(3);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [complaintsAccepted]);

  const handleNextFromFinale = useCallback(() => {
    setFinaleDone(true);
    setStep(4);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleReplay = useCallback(() => {
    setSessionKey((prev) => prev + 1);
    setPwdUnlocked(false);
    setComplaintsAccepted(false);
    setFinaleDone(false);
    setStep(1);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Ambient starfield + floating glow particles */}
      <BackgroundParticles
        intensity={step === 3 ? "minimal" : step === 2 ? "normal" : "rich"}
      />

      {/* Subtle desktop-only cursor glow */}
      <CustomCursor />

      {/* Minimal top overlay: progress indicator + continuous music toggle */}
      <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-4 sm:px-6 pt-4 pb-2 pointer-events-none">
        <div className="pointer-events-auto">
          <ProgressIndicator
            currentStep={step}
            maxUnlockedStep={maxUnlockedStep}
            onNavigate={goToStep}
          />
        </div>
        <div className="pointer-events-auto">
          <SoundToggle autoStartTrigger={musicTrigger} />
        </div>
      </header>

      {/* Three-screen seamless experience */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <IntroScreen
            key={`step-1-${sessionKey}`}
            onUnlock={handleUnlock}
            onNext={handleNextFromIntro}
          />
        )}
        {step === 2 && (
          <BirthdayLetter
            key={`step-2-${sessionKey}`}
            complaintsAccepted={complaintsAccepted}
            onComplaintsAccepted={() => setComplaintsAccepted(true)}
            onNext={handleNextFromLetter}
          />
        )}
        {step === 3 && (
          <CinematicFinale
            key={`step-3-${sessionKey}`}
            onNext={handleNextFromFinale}
          />
        )}
        {step === 4 && (
          <PhotoShowcase
            key={`step-4-${sessionKey}`}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
