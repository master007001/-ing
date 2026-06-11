import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';

interface WatchlistCtx {
  codes: string[];
  add: (code: string) => void;
  remove: (code: string) => void;
  has: (code: string) => boolean;
  toggle: (code: string) => void;
}

const Ctx = createContext<WatchlistCtx | null>(null);
const KEY = 'stock_watchlist_v1';

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [codes, setCodes] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(codes));
  }, [codes]);

  const add = useCallback((code: string) => {
    setCodes((prev) => (prev.includes(code) ? prev : [...prev, code]));
  }, []);

  const remove = useCallback((code: string) => {
    setCodes((prev) => prev.filter((c) => c !== code));
  }, []);

  const has = useCallback((code: string) => codes.includes(code), [codes]);

  const toggle = useCallback((code: string) => {
    setCodes((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  }, []);

  return <Ctx.Provider value={{ codes, add, remove, has, toggle }}>{children}</Ctx.Provider>;
}

export function useWatchlist() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('WatchlistProvider missing');
  return ctx;
}
