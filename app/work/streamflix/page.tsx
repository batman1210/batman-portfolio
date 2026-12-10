"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WorkBack from "@/components/work-back";
import WorkHero from "@/components/work-hero";

const faqs = [
  {
    q: "What is Streamflix?",
    a: "A demo streaming experience — unlimited movies and shows in this concept UI. No real subscription, just really good frontend.",
  },
  {
    q: "How much does it cost?",
    a: "In this demo, nothing. Pick a plan below to see the selection interaction in action.",
  },
  {
    q: "Can I watch anywhere?",
    a: "The concept is designed responsively, so the interface itself works beautifully on phone, tablet, and desktop.",
  },
  {
    q: "Is this a real Netflix page?",
    a: "No — it's a Netflix-inspired clone built as a frontend exercise to practice layout, motion, and form validation.",
  },
];

const plans = [
  { name: "Basic", price: 199, quality: "720p" },
  { name: "Standard", price: 499, quality: "1080p" },
  { name: "Premium", price: 649, quality: "4K + HDR" },
];

export default function Streamflix() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [plan, setPlan] = useState("Standard");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      setStarted(false);
      return;
    }
    setError("");
    setStarted(true);
  };

  return (
    <main className="min-h-screen bg-black px-6 pb-24 pt-24 text-white md:px-12">
      <WorkBack />
      <WorkHero image="/images/batman/bat-2.jpg" caseNumber="03" />

      <p className="fixed right-6 top-6 z-40 font-display text-2xl font-extrabold tracking-tight text-[#e50914]">
        STREAMFLIX
      </p>

      {/* Hero */}
      <section className="relative mx-auto max-w-4xl py-16 text-center md:py-24">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(229,9,20,0.25),transparent_65%)]" />
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl font-extrabold leading-tight md:text-6xl"
        >
          Unlimited movies, TV shows, and more.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-lg text-white/70"
        >
          Watch anywhere. Cancel anytime. (It&apos;s a demo, so definitely free.)
        </motion.p>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          noValidate
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            aria-label="Email address"
            className="flex-1 rounded-md border border-white/30 bg-black/60 px-4 py-3.5 outline-none transition focus:border-white"
          />
          <button
            type="submit"
            className="rounded-md bg-[#e50914] px-7 py-3.5 font-semibold transition-colors hover:bg-[#f6121d]"
          >
            Get Started &gt;
          </button>
        </motion.form>
        <div className="mt-3 min-h-6 text-sm">
          {error && <p className="text-[#e50914]">{error}</p>}
          {started && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-400">
              You&apos;re on the list with the {plan} plan. Welcome aboard ✓
            </motion.p>
          )}
        </div>
      </section>

      {/* Plans */}
      <section className="mx-auto max-w-5xl border-t border-white/15 py-14">
        <h2 className="mb-8 text-center font-display text-3xl font-bold">Choose your plan</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {plans.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setPlan(p.name)}
              aria-pressed={plan === p.name}
              className={`rounded-xl border p-6 text-left transition-all duration-300 ${
                plan === p.name
                  ? "scale-[1.03] border-[#e50914] bg-[#e50914]/10"
                  : "border-white/15 hover:border-white/40"
              }`}
            >
              <p className="font-display text-xl font-bold">{p.name}</p>
              <p className="mt-1 text-sm text-white/60">{p.quality}</p>
              <p className="mt-4 font-mono text-2xl">₹{p.price}<span className="text-sm text-white/50">/mo</span></p>
              {plan === p.name && <p className="mt-3 text-sm text-[#ff4d55]">Selected ✓</p>}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl border-t border-white/15 py-14">
        <h2 className="mb-8 text-center font-display text-3xl font-bold">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="overflow-hidden rounded-md bg-white/[0.06]">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                aria-expanded={openFaq === i}
                className="flex w-full items-center justify-between px-6 py-5 text-left text-lg transition-colors hover:bg-white/[0.09]"
              >
                {faq.q}
                <motion.span animate={{ rotate: openFaq === i ? 45 : 0 }} className="text-2xl">
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-6 pb-6 leading-relaxed text-white/70">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
