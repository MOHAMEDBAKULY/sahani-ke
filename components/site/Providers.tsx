"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Currency } from "@/lib/types";
import { CurrencyContext } from "@/lib/currency-context";

const CURRENCY_KEY = "sahani.currency";
const listeners = new Set<() => void>();

function emitCurrency() {
  listeners.forEach((listener) => listener());
}

function subscribeCurrency(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === CURRENCY_KEY) emitCurrency();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getCurrencySnapshot(): Currency {
  const saved = localStorage.getItem(CURRENCY_KEY);
  return saved === "KES" || saved === "USD" ? saved : "USD";
}

function getCurrencyServerSnapshot(): Currency {
  return "USD";
}

export function Providers({ children }: { children: React.ReactNode }) {
  const currency = useSyncExternalStore(
    subscribeCurrency,
    getCurrencySnapshot,
    getCurrencyServerSnapshot,
  );

  const setCurrency = useCallback((c: Currency) => {
    localStorage.setItem(CURRENCY_KEY, c);
    emitCurrency();
  }, []);

  const value = useMemo(() => ({ currency, setCurrency }), [currency, setCurrency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
