"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useTransition } from "@/context/transition-context";

const easeIn  = [0.76, 0, 0.24, 1] as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

// usePathname must be inside Suspense for static prerendering
function TransitionInner() {
  const { color, isEntering, onOverlayComplete } = useTransition();
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const [showReveal, setShowReveal] = useState(false);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      setShowReveal(true);
    }
  }, [pathname]);

  return (
    <>
      <AnimatePresence>
        {isEntering && (
          <motion.div
            key="cover"
            className="fixed inset-0 z-[200]"
            style={{ background: color, transformOrigin: "left center" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: easeIn }}
            onAnimationComplete={onOverlayComplete}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showReveal && (
          <motion.div
            key={`reveal-${pathname}`}
            className="fixed inset-0 z-[200]"
            style={{ background: color, transformOrigin: "right center" }}
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 0.65, ease: easeOut }}
            onAnimationComplete={() => setShowReveal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default function PageTransition() {
  return (
    <Suspense fallback={null}>
      <TransitionInner />
    </Suspense>
  );
}
