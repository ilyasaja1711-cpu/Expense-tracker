import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Budget, Rates, Settings, Toast, ToastKind, Transaction } from "../types";
import { useSettings } from "../hooks/useSettings";
import { useTransactions, type NewTransaction } from "../hooks/useTransactions";
import { useRates } from "../hooks/useRates";
import { translate } from "../i18n";
import { uid } from "../utils/id";

type AppContextValue = {
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  setBudget: (b: Budget) => void;
  removeBudget: (category: string) => void;

  transactions: Transaction[];
  addTransaction: (data: NewTransaction) => Transaction;
  updateTransaction: (id: string, data: NewTransaction) => void;
  removeTransaction: (id: string) => void;

  rates: Rates;
  ratesLoading: boolean;
  ratesError: string | null;
  ratesStale: boolean;
  ratesFromCache: boolean;
  refreshRates: () => void;

  t: (key: string, vars?: Record<string, string | number>) => string;

  toasts: Toast[];
  pushToast: (kind: ToastKind, message: string) => void;
  dismissToast: (id: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const { settings, update: updateSettings, setBudget, removeBudget } = useSettings();
  const {
    transactions,
    add: addTransaction,
    update: updateTransaction,
    remove: removeTransaction,
  } = useTransactions();
  const ratesState = useRates();
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [settings.theme]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) =>
      translate(settings.language, key, vars),
    [settings.language]
  );

  const pushToast = useCallback((kind: ToastKind, message: string) => {
    const id = uid();
    setToasts((prev) => [...prev, { id, kind, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback(
    (id: string) => setToasts((prev) => prev.filter((x) => x.id !== id)),
    []
  );

  const value = useMemo<AppContextValue>(
    () => ({
      settings,
      updateSettings,
      setBudget,
      removeBudget,
      transactions,
      addTransaction,
      updateTransaction,
      removeTransaction,
      rates: ratesState.rates,
      ratesLoading: ratesState.loading,
      ratesError: ratesState.error,
      ratesStale: ratesState.isStale,
      ratesFromCache: ratesState.fromCache,
      refreshRates: ratesState.refresh,
      t,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      settings,
      updateSettings,
      setBudget,
      removeBudget,
      transactions,
      addTransaction,
      updateTransaction,
      removeTransaction,
      ratesState.rates,
      ratesState.loading,
      ratesState.error,
      ratesState.isStale,
      ratesState.fromCache,
      ratesState.refresh,
      t,
      toasts,
      pushToast,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
