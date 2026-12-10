"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import WorkBack from "@/components/work-back";
import WorkHero from "@/components/work-hero";

const bars = [42, 68, 35, 80, 55, 92, 61, 74, 48, 88, 66, 97];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1600, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <span>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function NebulaDashboard() {
  const [yearly, setYearly] = useState(false);
  const [activeBar, setActiveBar] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#0b0714] px-6 pb-24 pt-24 text-white md:px-12">
      <WorkBack />
      <WorkHero image="/images/batman/bat-6.jpg" caseNumber="01" />

      <section className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-fuchsia-400"
        >
          Nebula — Analytics, reimagined
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="max-w-3xl font-display text-5xl font-bold leading-tight md:text-7xl"
        >
          Your data,{" "}
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            finally beautiful.
          </span>
        </motion.h1>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { target: 12480, suffix: "", label: "Active users" },
            { target: 99, suffix: "%", label: "Uptime SLA" },
            { target: 240, suffix: "ms", label: "Median response" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.12 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <p className="font-display text-4xl font-bold text-fuchsia-300">
                <Counter target={s.target} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-sm text-white/50">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Monthly traffic</h2>
            <span className="font-mono text-xs text-white/40">
              {activeBar === null
                ? "Hover the bars"
                : `Month ${activeBar + 1}: ${bars[activeBar]}k visits`}
            </span>
          </div>
          <div className="flex h-48 items-end gap-2 md:gap-3">
            {bars.map((h, i) => (
              <motion.button
                key={i}
                type="button"
                aria-label={`Month ${i + 1}: ${h}k visits`}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.6 + i * 0.05, type: "spring", stiffness: 80 }}
                onMouseEnter={() => setActiveBar(i)}
                onMouseLeave={() => setActiveBar(null)}
                onFocus={() => setActiveBar(i)}
                onBlur={() => setActiveBar(null)}
                className={`flex-1 rounded-t-md transition-colors ${
                  activeBar === i
                    ? "bg-fuchsia-400"
                    : "bg-gradient-to-t from-violet-600 to-fuchsia-500/70 hover:bg-fuchsia-400"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Pricing with working toggle */}
        <div className="mt-16 text-center">
          <h2 className="font-display text-3xl font-bold">Simple pricing</h2>
          <button
            type="button"
            onClick={() => setYearly(!yearly)}
            className="mx-auto mt-6 flex items-center gap-3 rounded-full border border-white/15 p-1.5 text-sm"
          >
            <span className={`rounded-full px-4 py-1.5 transition ${!yearly ? "bg-fuchsia-500" : ""}`}>
              Monthly
            </span>
            <span className={`rounded-full px-4 py-1.5 transition ${yearly ? "bg-fuchsia-500" : ""}`}>
              Yearly −20%
            </span>
          </button>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { name: "Starter", monthly: 9 },
              { name: "Pro", monthly: 29 },
              { name: "Scale", monthly: 79 },
            ].map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-fuchsia-400/60"
              >
                <p className="text-sm text-white/50">{plan.name}</p>
                <motion.p
                  key={yearly ? "y" : "m"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 font-display text-4xl font-bold"
                >
                  ${yearly ? Math.round(plan.monthly * 0.8) : plan.monthly}
                  <span className="text-base font-normal text-white/40">/mo</span>
                </motion.p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
