import { useMemo } from "react";
import type { Budget, Rates, Transaction } from "../types";
import { convert } from "../utils/currency";
import { endOfMonth, startOfMonth } from "../utils/date";

export type BudgetState = "ok" | "warning" | "over";

export type BudgetStatus = {
  category: string;
  spent: number;
  limit: number;
  remaining: number;
  percent: number;
  state: BudgetState;
};

export function useBudgetStatus(
  transactions: Transaction[],
  budgets: Budget[],
  baseCurrency: string,
  displayCurrency: string,
  rates: Rates | null
): BudgetStatus[] {
  return useMemo(() => {
    const now = new Date();
    const start = startOfMonth(now).getTime();
    const end = endOfMonth(now).getTime();

    return budgets.map((b) => {
      let spent = 0;
      for (const t of transactions) {
        if (t.type !== "expense" || t.category !== b.category) continue;
        const time = new Date(t.date).getTime();
        if (time < start || time > end) continue;
        spent += convert(t.amount, t.currency, displayCurrency, rates);
      }
      const limit = convert(b.amount, baseCurrency, displayCurrency, rates);
      const percent = limit > 0 ? (spent / limit) * 100 : 0;
      const state: BudgetState = percent > 100 ? "over" : percent >= 80 ? "warning" : "ok";
      return {
        category: b.category,
        spent,
        limit,
        remaining: Math.max(0, limit - spent),
        percent,
        state,
      };
    });
  }, [transactions, budgets, baseCurrency, displayCurrency, rates]);
}
