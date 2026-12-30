"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { safeGetStorage, safeSetStorage } from "@/lib/security";

export type TextSize = "normal" | "large" | "xlarge";

interface AccessibilityState {
  textSize: TextSize;
  highContrast: boolean;
  wideSpacing: boolean;
  reducedMotion: boolean;
  setTextSize: (size: TextSize) => void;
  toggleHighContrast: () => void;
  toggleWideSpacing: () => void;
  toggleReducedMotion: () => void;
  resetAll: () => void;
}

const STORAGE_KEY = "ntp-a11y-prefs";

const AccessibilityContext = createContext<AccessibilityState | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [textSize, setTextSizeState] = useState<TextSize>("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [wideSpacing, setWideSpacing] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raw = safeGetStorage(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Partial<{
          textSize: TextSize;
          highContrast: boolean;
          wideSpacing: boolean;
          reducedMotion: boolean;
        }>;
        if (
          parsed.textSize === "normal" ||
          parsed.textSize === "large" ||
          parsed.textSize === "xlarge"
        ) {
          setTextSizeState(parsed.textSize);
        }
        if (typeof parsed.highContrast === "boolean") {
          setHighContrast(parsed.highContrast);
        }
        if (typeof parsed.wideSpacing === "boolean") {
          setWideSpacing(parsed.wideSpacing);
        }
        if (typeof parsed.reducedMotion === "boolean") {
          setReducedMotion(parsed.reducedMotion);
        }
      } catch {
        // Ignore corrupted preference payload
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.setAttribute("data-text-size", textSize);
    root.setAttribute("data-contrast", highContrast ? "high" : "standard");
    root.setAttribute("data-spacing", wideSpacing ? "wide" : "normal");
    root.setAttribute("data-motion", reducedMotion ? "reduced" : "normal");

    safeSetStorage(
      STORAGE_KEY,
      JSON.stringify({ textSize, highContrast, wideSpacing, reducedMotion })
    );
  }, [textSize, highContrast, wideSpacing, reducedMotion, hydrated]);

  const setTextSize = (size: TextSize) => setTextSizeState(size);
  const toggleHighContrast = () => setHighContrast((v) => !v);
  const toggleWideSpacing = () => setWideSpacing((v) => !v);
  const toggleReducedMotion = () => setReducedMotion((v) => !v);
  const resetAll = () => {
    setTextSizeState("normal");
    setHighContrast(false);
    setWideSpacing(false);
    setReducedMotion(false);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        textSize,
        highContrast,
        wideSpacing,
        reducedMotion,
        setTextSize,
        toggleHighContrast,
        toggleWideSpacing,
        toggleReducedMotion,
        resetAll,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error("useAccessibility must be used within AccessibilityProvider");
  }
  return ctx;
}
