"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/config/birthday";

// Fallback ambient chord progression (Hz) if public/song.mp3 isn't added yet
const CHORDS = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 392.0], // G6
];

const MELODY_NOTES = [
  523.25, 659.25, 587.33, 493.88,
  523.25, 440.0, 392.0, 493.88,
  523.25, 659.25, 783.99, 659.25,
  587.33, 493.88, 440.0, 523.25,
];

export default function SoundToggle({ autoStartTrigger = 0 }) {
  const { music } = BIRTHDAY_CONFIG;
  const [isPlaying, setIsPlaying] = useState(false);

  const audioElRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const useFallbackRef = useRef(false);
  const hasAutoStartedRef = useRef(false);

  // Web Audio API fallback refs
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const loopTimerRef = useRef(null);
  const chordIdxRef = useRef(0);
  const noteIdxRef = useRef(0);

  const clearFade = () => {
    if (fadeTimerRef.current) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const stopFallback = useCallback(() => {
    if (loopTimerRef.current) {
      window.clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setTargetAtTime(0, now, 0.25);
    }
  }, []);

  const startFallback = useCallback(async () => {
    if (!music.fallbackToAmbient) return false;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass =
          window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return false;
        const ctx = new AudioContextClass();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0, ctx.currentTime);
        master.connect(ctx.destination);
        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
      masterGainRef.current.gain.setTargetAtTime(0.28, ctx.currentTime, 0.35);

      const playWarmPadChord = (freqs) => {
        const now = ctx.currentTime;
        freqs.forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.03, now + 1.2);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);
          osc.connect(gain);
          gain.connect(masterGainRef.current);
          osc.start(now);
          osc.stop(now + 4.6);
        });
      };

      const playBellNote = (freq, delay = 0) => {
        const start = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.042, start + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.2);
        osc.connect(gain);
        gain.connect(masterGainRef.current);
        osc.start(start);
        osc.stop(start + 2.3);
      };

      const tick = () => {
        const chord = CHORDS[chordIdxRef.current % CHORDS.length];
        playWarmPadChord(chord);
        playBellNote(MELODY_NOTES[noteIdxRef.current % MELODY_NOTES.length], 0.35);
        playBellNote(MELODY_NOTES[(noteIdxRef.current + 1) % MELODY_NOTES.length], 1.85);
        chordIdxRef.current += 1;
        noteIdxRef.current += 2;
      };

      tick();
      if (loopTimerRef.current) window.clearInterval(loopTimerRef.current);
      loopTimerRef.current = window.setInterval(tick, 3800);
      return true;
    } catch {
      return false;
    }
  }, [music.fallbackToAmbient]);

  const fadeTo = useCallback((targetVolume, onDone) => {
    const el = audioElRef.current;
    if (!el) return;
    clearFade();
    const step = 0.03;
    fadeTimerRef.current = window.setInterval(() => {
      const diff = targetVolume - el.volume;
      if (Math.abs(diff) <= step) {
        el.volume = targetVolume;
        clearFade();
        onDone?.();
      } else {
        el.volume = Math.max(0, Math.min(1, el.volume + (diff > 0 ? step : -step)));
      }
    }, 60);
  }, []);

  const startMusic = useCallback(async () => {
    // Try real MP3 song first (public/song.mp3)
    if (!useFallbackRef.current) {
      try {
        if (!audioElRef.current) {
          const el = new Audio(music.songPath);
          el.loop = true;
          el.preload = "auto";
          el.volume = 0;
          el.addEventListener("error", () => {
            useFallbackRef.current = true;
          });
          audioElRef.current = el;
        }
        const el = audioElRef.current;
        el.volume = 0;
        await el.play();
        fadeTo(music.volume ?? 0.18);
        setIsPlaying(true);
        return;
      } catch {
        // File missing or blocked — gracefully use built-in ambient melody
        useFallbackRef.current = true;
      }
    }

    const ok = await startFallback();
    if (ok) setIsPlaying(true);
  }, [fadeTo, music.songPath, music.volume, startFallback]);

  const stopMusic = useCallback(() => {
    if (audioElRef.current && !audioElRef.current.paused) {
      fadeTo(0, () => {
        audioElRef.current?.pause();
      });
    }
    stopFallback();
    setIsPlaying(false);
  }, [fadeTo, stopFallback]);

  // Gently start music once she unlocks Page 1 (user gesture!)
  useEffect(() => {
    if (autoStartTrigger > 0 && !hasAutoStartedRef.current && !isPlaying) {
      hasAutoStartedRef.current = true;
      startMusic();
    }
  }, [autoStartTrigger, isPlaying, startMusic]);

  const toggleSound = async () => {
    if (isPlaying) {
      stopMusic();
    } else {
      hasAutoStartedRef.current = true;
      await startMusic();
    }
  };

  useEffect(() => {
    return () => {
      clearFade();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      stopFallback();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopFallback]);

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-label={isPlaying ? "Mute music" : "Play music"}
      title={isPlaying ? "Mute music" : "Play music"}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass-panel text-[11px] text-lavender/85 hover:text-white hover:border-lavender/40 transition-all active:scale-95 cursor-pointer"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-champagne" />
          <span className="hidden sm:inline text-[11px] tracking-wide">
            Playing
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-white/55" />
          <span className="hidden sm:inline text-[11px] tracking-wide text-white/55">
            Muted
          </span>
        </>
      )}
    </button>
  );
}
