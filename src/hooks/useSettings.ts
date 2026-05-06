import { useCallback } from "react";
import type { Budget, Settings } from "../types";
import { useLocalStorage } from "./useLocalStorage";

const KEY = "ft_settings";

const defaultSettings = (): Settings => {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const guessIDR =
    typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("id");
  return {
    baseCurrency: guessIDR ? "IDR" : "USD",
    displayCurrency: guessIDR ? "IDR" : "USD",
    theme: prefersDark ? "dark" : "light",
    language: guessIDR ? "id" : "en",
    budgets: [],
  };
};

export function useSettings() {
  const [settings, setSettings] = useLocalStorage<Settings>(KEY, defaultSettings());

  const update = useCallback(
    (patch: Partial<Settings>) => setSettings((prev) => ({ ...prev, ...patch })),
    [setSettings]
  );

  const setBudget = useCallback(
    (budget: Budget) =>
      setSettings((prev) => {
        const exists = prev.budgets.some((b) => b.category === budget.category);
        const budgets = exists
          ? prev.budgets.map((b) => (b.category === budget.category ? budget : b))
          : [...prev.budgets, budget];
        return { ...prev, budgets };
      }),
    [setSettings]
  );

  const removeBudget = useCallback(
    (category: string) =>
      setSettings((prev) => ({
        ...prev,
        budgets: prev.budgets.filter((b) => b.category !== category),
      })),
    [setSettings]
  );

  return { settings, update, setBudget, removeBudget };
}
