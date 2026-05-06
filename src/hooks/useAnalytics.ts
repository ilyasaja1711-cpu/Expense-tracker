import { useMemo } from "react";
import type { Rates, Transaction } from "../types";
import { convert } from "../utils/currency";
import {
  addDays,
  endOfMonth,
  formatMonthShort,
  startOfDay,
  startOfMonth,
  subMonths,
  ymKey,
} from "../utils/date";

export type AnalyticsResult = {
  totalIncomeAll: number;
  totalExpenseAll: number;
  balanceAll: number;
  totalIncomeMonth: number;
  totalExpenseMonth: number;
  balanceMonth: number;
  prevMonthExpense: number;
  monthDeltaPct: number | null;
  trend30: { date: string; label: string; expense: number }[];
  topExpenses: Transaction[];
  categoryBreakdown: { name: string; value: number; color: string }[];
  monthlySeries: { month: string; income: number; expense: number }[];
};

export function useAnalytics(
  transactions: Transaction[],
  displayCurrency: string,
  rates: Rates | null,
  language: "id" | "en",
  categoryColors: Record<string, string>
): AnalyticsResult {
  return useMemo(() => {
    const conv = (t: Transaction) =>
      convert(t.amount, t.currency, displayCurrency, rates);

    const now = new Date();
    const thisMonthStart = startOfMonth(now);
    const thisMonthEnd = endOfMonth(now);
    const lastMonthStart = startOfMonth(subMonths(now, 1));
    const lastMonthEnd = endOfMonth(subMonths(now, 1));

    let totalIncomeAll = 0;
    let totalExpenseAll = 0;
    let totalIncomeMonth = 0;
    let totalExpenseMonth = 0;
    let prevMonthExpense = 0;

    for (const t of transactions) {
      const v = conv(t);
      const time = new Date(t.date).getTime();
      if (t.type === "income") {
        totalIncomeAll += v;
        if (time >= thisMonthStart.getTime() && time <= thisMonthEnd.getTime()) {
          totalIncomeMonth += v;
        }
      } else {
        totalExpenseAll += v;
        if (time >= thisMonthStart.getTime() && time <= thisMonthEnd.getTime()) {
          totalExpenseMonth += v;
        }
        if (time >= lastMonthStart.getTime() && time <= lastMonthEnd.getTime()) {
          prevMonthExpense += v;
        }
      }
    }

    const monthDeltaPct =
      prevMonthExpense > 0
        ? ((totalExpenseMonth - prevMonthExpense) / prevMonthExpense) * 100
        : totalExpenseMonth > 0
        ? 100
        : null;

    // Trend 30 hari
    const today = startOfDay(now);
    const trend30: { date: string; label: string; expense: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = addDays(today, -i);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString(language === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "short",
      });
      trend30.push({ date: iso, label, expense: 0 });
    }
    const trendIdx = new Map(trend30.map((d, i) => [d.date, i]));
    for (const t of transactions) {
      if (t.type !== "expense") continue;
      const idx = trendIdx.get(t.date);
      if (idx !== undefined) trend30[idx].expense += conv(t);
    }

    // Top 5 expenses (this month)
    const topExpenses = transactions
      .filter((t) => {
        const time = new Date(t.date).getTime();
        return (
          t.type === "expense" &&
          time >= thisMonthStart.getTime() &&
          time <= thisMonthEnd.getTime()
        );
      })
      .map((t) => ({ tx: t, val: conv(t) }))
      .sort((a, b) => b.val - a.val)
      .slice(0, 5)
      .map((x) => x.tx);

    // Category breakdown (this month, expense)
    const catMap = new Map<string, number>();
    for (const t of transactions) {
      if (t.type !== "expense") continue;
      const time = new Date(t.date).getTime();
      if (time < thisMonthStart.getTime() || time > thisMonthEnd.getTime()) continue;
      catMap.set(t.category, (catMap.get(t.category) ?? 0) + conv(t));
    }
    const categoryBreakdown = Array.from(catMap.entries())
      .map(([name, value]) => ({
        name,
        value,
        color: categoryColors[name] ?? "#94a3b8",
      }))
      .sort((a, b) => b.value - a.value);

    // Monthly series (last 6 months)
    const monthlySeries: { month: string; income: number; expense: number }[] = [];
    const monthKeyToIdx = new Map<string, number>();
    for (let i = 5; i >= 0; i--) {
      const d = subMonths(now, i);
      const key = ymKey(d);
      monthKeyToIdx.set(key, monthlySeries.length);
      monthlySeries.push({
        month: formatMonthShort(d, language),
        income: 0,
        expense: 0,
      });
    }
    for (const t of transactions) {
      const d = new Date(t.date);
      const key = ymKey(d);
      const idx = monthKeyToIdx.get(key);
      if (idx === undefined) continue;
      const v = conv(t);
      if (t.type === "income") monthlySeries[idx].income += v;
      else monthlySeries[idx].expense += v;
    }

    return {
      totalIncomeAll,
      totalExpenseAll,
      balanceAll: totalIncomeAll - totalExpenseAll,
      totalIncomeMonth,
      totalExpenseMonth,
      balanceMonth: totalIncomeMonth - totalExpenseMonth,
      prevMonthExpense,
      monthDeltaPct,
      trend30,
      topExpenses,
      categoryBreakdown,
      monthlySeries,
    };
  }, [transactions, displayCurrency, rates, language, categoryColors]);
}
