"use client";

import { createContext, useContext, useRef, useState, useCallback } from "react";

type TransitionContextValue = {
  color: string;
  phase: "idle" | "covering" | "revealing";
  triggerTransition: (color: string, cb: () => void) => void;
  onCoverComplete: () => void;
  onRevealComplete: () => void;
};

const TransitionContext = createContext<TransitionContextValue>({
  color: "#ffffff",
  phase: "idle",
  triggerTransition: (_c, cb) => cb(),
  onCoverComplete: () => {},
  onRevealComplete: () => {},
});

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const [color, setColor] = useState("#ef4444");
  const [phase, setPhase] = useState<"idle" | "covering" | "revealing">("idle");
  const callbackRef = useRef<(() => void) | null>(null);

  const triggerTransition = useCallback((newColor: string, cb: () => void) => {
    // If already animating, just navigate immediately — no double-trigger
    if (phase !== "idle") {
      cb();
      return;
    }
    setColor(newColor);
    setPhase("covering");
    callbackRef.current = cb;
  }, [phase]);

  // Cover is fully over the screen → navigate NOW, then immediately start reveal
  const onCoverComplete = useCallback(() => {
    callbackRef.current?.();
    callbackRef.current = null;
    setPhase("revealing");
  }, []);

  // Reveal done → back to idle
  const onRevealComplete = useCallback(() => {
    setPhase("idle");
  }, []);

  return (
    <TransitionContext.Provider value={{ color, phase, triggerTransition, onCoverComplete, onRevealComplete }}>
      {children}
    </TransitionContext.Provider>
  );
}

export const useTransition = () => useContext(TransitionContext);
