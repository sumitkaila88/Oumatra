"use client";
import { createContext, useState } from "react";
import { base, configure, type Config } from "./model";
export const SelectionContext = createContext<{ c: Config; update: (patch: Partial<Config>) => void }>({
  c: base,
  update: () => {},
});
export function Selection({ children }: { children: React.ReactNode }) {
  const [c, set] = useState(base);
  return (
    <SelectionContext.Provider value={{ c, update: (patch) => set((old) => configure(old, patch)) }}>
      {children}
    </SelectionContext.Provider>
  );
}
