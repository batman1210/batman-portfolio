"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import WorkBack from "@/components/work-back";
import WorkHero from "@/components/work-hero";

type Track = { title: string; artist: string; notes: number[]; bpm: number };

const tracks: Track[] = [
  { title: "Midnight Drive", artist: "Echo Collective", notes: [220, 261.63, 329.63, 440, 329.63, 261.63], bpm: 300 },
  { title: "Neon Rain", artist: "Luna Waves", notes: [196, 246.94, 293.66, 392, 493.88, 392, 293.66], bpm: 260 },
  { title: "Solar Drift", artist: "Helios", notes: [174.61, 220, 261.63, 349.23, 261.63, 220], bpm: 380 },
];

export default function EchoMusic() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [step, setStep] = useState(0);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const track = tracks[trackIndex];

  const stop = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setPlaying(false);
  };

  const play = () => {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext;
      ctxRef.current = new Ctx();
      gainRef.current = ctxRef.current.createGain();
      gainRef.current.gain.value = volume;
      gainRef.current.connect(ctxRef.current.destination);
    }
    const audioCtx = ctxRef.current;
    void audioCtx.resume();

    const playNote = () => {
      if (!gainRef.current) return;
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = track.notes[stepRef.current % track.notes.length];
      noteGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.6, audioCtx.currentTime + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
      osc.connect(noteGain);
      noteGain.connect(gainRef.current);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.55);
      setStep(stepRef.current);
      stepRef.current += 1;
    };

    playNote();
    timerRef.current = window.setInterval(playNote, track.bpm);
    setPlaying(true);
  };

  // Stop when switching tracks or leaving the page
  useEffect(() => {
    stop();
    stepRef.current = 0;
    setStep(0);
  }, [trackIndex]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      void ctxRef.current?.close();
    };
  }, []);

  useEffect(() => {
    if (gainRef.current) gainRef.current.gain.value = volume;
  }, [volume]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#04120c] px-6 py-24 text-white">
      <WorkBack />
      <WorkHero image="/images/batman/bat-7.jpg" caseNumber="05" />

      <div className="w-full max-w-md">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center font-display text-4xl font-bold"
        >
          echo<span className="text-emerald-400">.</span>music
        </motion.h1>

        {/* Player card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-3xl border border-emerald-400/20 bg-white/[0.04] p-8 backdrop-blur"
        >
          {/* Equalizer */}
          <div className="mb-8 flex h-24 items-end justify-center gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                className="w-2.5 rounded-full bg-gradient-to-t from-emerald-500 to-lime-300"
                animate={{
                  height: playing
                    ? [12, 20 + ((i * 37 + step * 53) % 80), 12]
                    : 12,
                }}
                transition={
                  playing
                    ? { duration: 0.6, repeat: Infinity, delay: i * 0.05 }
                    : { duration: 0.3 }
                }
              />
            ))}
          </div>

          <h2 className="text-center font-display text-2xl font-semibold">{track.title}</h2>
          <p className="mt-1 text-center text-sm text-white/50">{track.artist}</p>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Previous track"
              onClick={() => setTrackIndex((trackIndex + tracks.length - 1) % tracks.length)}
              className="text-2xl text-white/60 transition hover:text-emerald-300"
            >
              ⏮
            </button>
            <motion.button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              whileTap={{ scale: 0.9 }}
              onClick={playing ? stop : play}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400 text-2xl text-[#04120c] shadow-[0_0_40px_rgba(52,211,153,0.4)] transition hover:bg-emerald-300"
            >
              {playing ? "⏸" : "▶"}
            </motion.button>
            <button
              type="button"
              aria-label="Next track"
              onClick={() => setTrackIndex((trackIndex + 1) % tracks.length)}
              className="text-2xl text-white/60 transition hover:text-emerald-300"
            >
              ⏭
            </button>
          </div>

          {/* Volume */}
          <div className="mt-8 flex items-center gap-3">
            <span className="font-mono text-xs text-white/50">VOL</span>
            <input
              type="range"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="flex-1 accent-emerald-400"
            />
            <span className="w-8 font-mono text-xs text-white/50">{Math.round(volume * 100)}</span>
          </div>

          <p className="mt-6 text-center font-mono text-[11px] text-white/35">
            Real audio — synthesized live with the Web Audio API
          </p>
        </motion.div>

        {/* Track list */}
        <div className="mt-6 space-y-2">
          {tracks.map((t, i) => (
            <button
              key={t.title}
              type="button"
              onClick={() => setTrackIndex(i)}
              aria-pressed={i === trackIndex}
              className={`flex w-full items-center justify-between rounded-xl border px-5 py-3 text-left text-sm transition ${
                i === trackIndex
                  ? "border-emerald-400/60 bg-emerald-400/10"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <span>{t.title}</span>
              <span className="text-white/40">{t.artist}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
