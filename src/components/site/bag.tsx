import { createContext, useContext, useState, type ReactNode } from "react";

type BagCtx = { count: number; add: () => void };
const Ctx = createContext<BagCtx>({ count: 0, add: () => {} });
export const useBag = () => useContext(Ctx);

/** In-memory shopping bag counter (frontend-only demo). */
export function BagProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  return <Ctx.Provider value={{ count, add: () => setCount((c) => c + 1) }}>{children}</Ctx.Provider>;
}
