"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EMAIL = "hello@batman.dev";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Fallback for browsers without clipboard permission
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10">
      <div
        className="orb left-1/2 top-[-20%] h-[400px] w-[600px] -translate-x-1/2"
        style={{ "--orb-color": "rgba(247,198,8,0.14)" } as React.CSSProperties}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-28 md:px-10 md:pt-40">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-center font-mono text-sm uppercase tracking-[0.3em] text-accent"
        >
          Gotham needs a developer?
        </motion.p>
        <motion.a
          href="mailto:hello@batman.dev"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="group block text-center"
        >
          <span className="font-display text-[11vw] font-bold leading-none tracking-tight transition-colors duration-500 group-hover:text-accent md:text-[8vw]">
            SEND THE
          </span>
          <br />
          <span className="text-stroke font-display text-[11vw] font-bold leading-none tracking-tight md:text-[8vw]">
            BAT-SIGNAL ↗
          </span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href="mailto:hello@batman.dev"
            className="font-mono text-lg text-muted underline-offset-8 transition-colors hover:text-accent-2 hover:underline"
          >
            hello@batman.dev
          </a>
        </motion.div>

        <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="font-mono text-xs text-muted">
            © {year ?? ""} Batman — Built in the Batcave with Next.js
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${EMAIL}?subject=Let%27s%20build%20something`}
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors duration-300 hover:bg-accent hover:text-white"
            >
              Signal me
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="relative rounded-full border border-white/20 px-6 py-3 text-sm transition-colors duration-300 hover:border-accent-2 hover:text-accent-2"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "copied" : "copy"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  {copied ? "Copied to clipboard ✓" : "Copy email"}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
          <a
            href="#top"
            className="font-mono text-xs text-muted transition-colors hover:text-accent-2"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
