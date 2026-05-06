import type { Rates, Transaction } from "../types";
import { convert } from "./currency";

function escape(v: unknown): string {
  const s = String(v ?? "");
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function transactionsToCSV(
  txs: Transaction[],
  displayCurrency: string,
  rates: Rates | null
): string {
  const headers = [
    "date",
    "type",
    "description",
    "category",
    "amount",
    "currency",
    `equivalent_${displayCurrency}`,
  ];
  const rows = txs.map((t) => [
    t.date,
    t.type,
    t.description,
    t.category,
    t.amount,
    t.currency,
    convert(t.amount, t.currency, displayCurrency, rates).toFixed(2),
  ]);
  return [headers, ...rows].map((row) => row.map(escape).join(",")).join("\n");
}

export function downloadCSV(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
