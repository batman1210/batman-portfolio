"use client";

import { Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTransition } from "@/context/transition-context";

const easeIn  = [0.76, 0, 0.24, 1] as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

function TransitionInner() {
  const { color, phase, onCoverComplete, onRevealComplete } = useTransition();

  return (
    <AnimatePresence>
      {phase === "covering" && (
        <motion.div
          key="cover"
          className="fixed inset-0 z-[200]"
          style={{ background: color, transformOrigin: "left center" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: easeIn }}
          onAnimationComplete={onCoverComplete}
        />
      )}

      {phase === "revealing" && (
        <motion.div
          key="reveal"
          className="fixed inset-0 z-[200]"
          style={{ background: color, transformOrigin: "right center" }}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: 0.5, ease: easeOut }}
          onAnimationComplete={onRevealComplete}
        />
      )}
    </AnimatePresence>
  );
}

export default function PageTransition() {
  return (
    <Suspense fallback={null}>
      <TransitionInner />
    </Suspense>
  );
}
