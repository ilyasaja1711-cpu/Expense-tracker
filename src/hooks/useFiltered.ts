import { useMemo } from "react";
import type { FilterState, Rates, Transaction } from "../types";
import { convert } from "../utils/currency";

export function useFiltered(
  transactions: Transaction[],
  filter: FilterState,
  displayCurrency: string,
  rates: Rates | null
): Transaction[] {
  return useMemo(() => {
    const fromTime = filter.dateFrom ? new Date(filter.dateFrom).getTime() : -Infinity;
    const toTime = filter.dateTo
      ? new Date(filter.dateTo + "T23:59:59").getTime()
      : Infinity;
    const q = filter.search.toLowerCase().trim();

    const filtered = transactions.filter((t) => {
      if (filter.type !== "all" && t.type !== filter.type) return false;
      if (filter.categories.length > 0 && !filter.categories.includes(t.category)) return false;
      if (q && !t.description.toLowerCase().includes(q)) return false;
      const tt = new Date(t.date).getTime();
      if (tt < fromTime || tt > toTime) return false;
      return true;
    });

    const sorted = [...filtered];
    switch (filter.sort) {
      case "date_asc":
        sorted.sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt);
        break;
      case "date_desc":
        sorted.sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
        break;
      case "amount_asc":
        sorted.sort(
          (a, b) =>
            convert(a.amount, a.currency, displayCurrency, rates) -
            convert(b.amount, b.currency, displayCurrency, rates)
        );
        break;
      case "amount_desc":
        sorted.sort(
          (a, b) =>
            convert(b.amount, b.currency, displayCurrency, rates) -
            convert(a.amount, a.currency, displayCurrency, rates)
        );
        break;
    }
    return sorted;
  }, [transactions, filter, displayCurrency, rates]);
}
