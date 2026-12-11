"use client";

import { createContext, useContext, useRef, useState, useCallback } from "react";

type TransitionContextValue = {
  /** Accent color of the hero being navigated to */
  color: string;
  /** True while the cover overlay is animating in */
  isEntering: boolean;
  /**
   * Trigger the cover animation then run `cb` (the router.push call)
   * once the overlay has fully covered the screen.
   */
  triggerTransition: (color: string, cb: () => void) => void;
  /** Called by PageTransition when the cover animation completes */
  onOverlayComplete: () => void;
};

const TransitionContext = createContext<TransitionContextValue>({
  color: "#ffffff",
  isEntering: false,
  triggerTransition: (_c, cb) => cb(),
  onOverlayComplete: () => {},
});

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const [color, setColor]       = useState("#ffffff");
  const [isEntering, setIsEntering] = useState(false);
  const callbackRef = useRef<(() => void) | null>(null);

  const triggerTransition = useCallback((newColor: string, cb: () => void) => {
    setColor(newColor);
    setIsEntering(true);
    callbackRef.current = cb;
  }, []);

  const onOverlayComplete = useCallback(() => {
    // Fire the navigation callback
    callbackRef.current?.();
    callbackRef.current = null;
    // Reset entering state so AnimatePresence removes the cover layer
    setIsEntering(false);
  }, []);

  return (
    <TransitionContext.Provider
      value={{ color, isEntering, triggerTransition, onOverlayComplete }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

export const useTransition = () => useContext(TransitionContext);
