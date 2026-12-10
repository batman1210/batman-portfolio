"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import WorkBack from "@/components/work-back";
import WorkHero from "@/components/work-hero";

const destinations = [
  {
    name: "Kyoto, Japan",
    price: 1499,
    gradient: "from-rose-300 via-orange-200 to-amber-200",
    detail: "Five nights among temples, tea houses, and bamboo forests. Includes a guided Fushimi Inari sunrise walk.",
  },
  {
    name: "Santorini, Greece",
    price: 1299,
    gradient: "from-sky-300 via-cyan-200 to-white",
    detail: "Four nights of caldera views, cliffside villages, and sunset sailing around the Aegean.",
  },
  {
    name: "Banff, Canada",
    price: 1099,
    gradient: "from-emerald-300 via-teal-200 to-sky-200",
    detail: "Six nights in the Rockies — turquoise lakes, glacier hikes, and stargazing from a cabin.",
  },
];

export default function TerraTravel() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const [open, setOpen] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [destination, setDestination] = useState(destinations[0].name);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const book = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please tell us your name (at least 2 characters).");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#faf6ef] text-[#2d2318]">
      <WorkBack />
      <WorkHero image="/images/batman/bat-5.jpg" caseNumber="06" />

      {/* Parallax hero */}
      <div ref={heroRef} className="relative flex h-[90vh] items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-[-20%] bg-[radial-gradient(ellipse_at_30%_20%,#fbbf24_0%,transparent_50%),radial-gradient(ellipse_at_75%_60%,#f97316_0%,transparent_45%),radial-gradient(ellipse_at_50%_90%,#e11d48_0%,transparent_55%)] opacity-60"
        />
        <motion.div style={{ y: textY }} className="relative z-10 px-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-xs uppercase tracking-[0.4em]"
          >
            Terra — Journeys, not trips
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-6xl font-bold tracking-tight md:text-8xl"
          >
            Go where you
            <br />
            <span className="italic">feel alive.</span>
          </motion.h1>
        </motion.div>
      </div>

      {/* Destinations accordion */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="mb-10 font-display text-4xl font-bold">This season&apos;s escapes</h2>
        <div className="space-y-4">
          {destinations.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="overflow-hidden rounded-2xl border border-[#2d2318]/10 bg-white"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center gap-5 p-5 text-left"
              >
                <span className={`h-16 w-16 shrink-0 rounded-xl bg-gradient-to-br ${d.gradient}`} />
                <span className="flex-1">
                  <span className="block font-display text-xl font-semibold">{d.name}</span>
                  <span className="font-mono text-sm text-[#2d2318]/50">from ${d.price}</span>
                </span>
                <motion.span animate={{ rotate: open === i ? 180 : 0 }} className="text-xl">
                  ↓
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="px-5 pb-5 leading-relaxed text-[#2d2318]/70">{d.detail}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Working booking form */}
      <section className="mx-auto max-w-xl px-6 pb-28">
        <div className="rounded-3xl bg-[#2d2318] p-8 text-[#faf6ef] md:p-10">
          <h2 className="font-display text-3xl font-bold">Reserve a spot</h2>
          {submitted ? (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
              <p className="text-lg">See you soon, {name.trim()} ✓</p>
              <p className="mt-2 text-[#faf6ef]/70">
                Your request for <strong>{destination}</strong> is noted. A travel designer would
                normally email you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                }}
                className="mt-6 rounded-full border border-[#faf6ef]/30 px-5 py-2 text-sm transition hover:bg-[#faf6ef] hover:text-[#2d2318]"
              >
                Book another trip
              </button>
            </motion.div>
          ) : (
            <form onSubmit={book} className="mt-6 space-y-4" noValidate>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                className="w-full rounded-xl border border-[#faf6ef]/20 bg-transparent px-4 py-3 outline-none transition placeholder:text-[#faf6ef]/40 focus:border-amber-300"
              />
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                aria-label="Destination"
                className="w-full rounded-xl border border-[#faf6ef]/20 bg-[#2d2318] px-4 py-3 outline-none focus:border-amber-300"
              >
                {destinations.map((d) => (
                  <option key={d.name}>{d.name}</option>
                ))}
              </select>
              {error && <p className="text-sm text-rose-300">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-400 py-3.5 font-semibold text-[#2d2318] transition hover:bg-amber-300"
              >
                Request booking
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
