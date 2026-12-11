"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useTransition } from "@/context/transition-context";

// Sharp ease-in for the cover swipe, smooth ease-out for the reveal
const easeIn  = [0.76, 0, 0.24, 1] as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

export default function PageTransition() {
  const { color, isEntering, onOverlayComplete } = useTransition();
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const [showReveal, setShowReveal] = useState(false);

  // When the pathname changes (new page loaded) start the reveal (slide-out)
  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      setShowReveal(true);
    }
  }, [pathname]);

  return (
    <>
      {/* ① Cover — slides IN from left, covering the portal */}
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

      {/* ② Reveal — slides OUT to right, uncovering the new hero page */}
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
