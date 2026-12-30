"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface PolicyFilterState {
  selectedTopic: string;
  setSelectedTopic: (topic: string) => void;
}

const PolicyFilterContext = createContext<PolicyFilterState | null>(null);

export function PolicyFilterProvider({ children }: { children: ReactNode }) {
  const [selectedTopic, setSelectedTopic] = useState<string>("all");

  return (
    <PolicyFilterContext.Provider value={{ selectedTopic, setSelectedTopic }}>
      {children}
    </PolicyFilterContext.Provider>
  );
}

export function usePolicyFilter() {
  const ctx = useContext(PolicyFilterContext);
  if (!ctx) {
    throw new Error("usePolicyFilter must be used within PolicyFilterProvider");
  }
  return ctx;
}
