"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WorkBack from "@/components/work-back";
import WorkHero from "@/components/work-hero";

const products = [
  { id: 1, name: "Aurora Lamp", price: 89, gradient: "from-teal-300 to-cyan-500" },
  { id: 2, name: "Drift Chair", price: 249, gradient: "from-emerald-300 to-teal-500" },
  { id: 3, name: "Halo Speaker", price: 129, gradient: "from-cyan-300 to-sky-500" },
  { id: 4, name: "Bloom Vase", price: 45, gradient: "from-lime-200 to-emerald-400" },
];

export default function AuroraCommerce() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);

  const add = (name: string, id: number) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    setToast(`${name} added to cart`);
    window.setTimeout(() => setToast(null), 1800);
  };

  return (
    <main className="min-h-screen bg-[#f5f2ec] px-6 pb-24 pt-24 text-[#12211c] md:px-12">
      <WorkBack />
      <WorkHero image="/images/batman/bat-1.jpg" caseNumber="02" />

      {/* Cart button */}
      <button
        type="button"
        onClick={() => setCartOpen(!cartOpen)}
        className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full bg-[#12211c] px-5 py-2.5 text-sm text-white shadow-lg transition-transform hover:scale-105"
      >
        Cart
        <AnimatePresence mode="popLayout">
          <motion.span
            key={count}
            initial={{ scale: 0.4 }}
            animate={{ scale: 1 }}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 font-mono text-xs font-bold text-[#12211c]"
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </button>

      {/* Cart panel */}
      <AnimatePresence>
        {cartOpen && (
          <motion.aside
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            className="fixed right-5 top-20 z-50 w-72 rounded-2xl bg-white p-5 shadow-2xl"
          >
            <h3 className="mb-3 font-display font-semibold">Your cart</h3>
            {count === 0 ? (
              <p className="text-sm text-black/50">Nothing here yet. Go add something nice.</p>
            ) : (
              <>
                <ul className="space-y-2 text-sm">
                  {products
                    .filter((p) => cart[p.id])
                    .map((p) => (
                      <li key={p.id} className="flex justify-between">
                        <span>
                          {p.name} × {cart[p.id]}
                        </span>
                        <span className="font-mono">${p.price * cart[p.id]}</span>
                      </li>
                    ))}
                </ul>
                <p className="mt-4 flex justify-between border-t pt-3 font-semibold">
                  Total <span className="font-mono">${total}</span>
                </p>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>

      <section className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs uppercase tracking-[0.35em] text-emerald-700"
        >
          Aurora — Objects for calm living
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mt-4 max-w-3xl font-display text-5xl font-bold leading-tight md:text-7xl"
        >
          Design that makes home feel like{" "}
          <span className="italic text-emerald-700">exhaling.</span>
        </motion.h1>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="group"
            >
              <div
                className={`h-56 rounded-2xl bg-gradient-to-br ${p.gradient} transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.03]`}
              />
              <h2 className="mt-4 font-display text-lg font-semibold">{p.name}</h2>
              <p className="font-mono text-sm text-black/50">${p.price}</p>
              <button
                type="button"
                onClick={() => add(p.name, p.id)}
                className="mt-3 w-full rounded-full border border-[#12211c] py-2 text-sm font-medium transition-colors hover:bg-[#12211c] hover:text-white"
              >
                Add to cart
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#12211c] px-6 py-3 text-sm text-white shadow-xl"
          >
            {toast} ✓
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
