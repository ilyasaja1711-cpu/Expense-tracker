import type { Rates, Transaction } from "../types";
import { getCurrency, isNoDecimalCurrency } from "../data/currencies";

export function convert(
  amount: number,
  from: string,
  to: string,
  rates: Rates | null
): number {
  if (!rates || from === to) return amount;
  const fromRate = rates.rates[from];
  const toRate = rates.rates[to];
  if (!fromRate || !toRate) return amount;
  const inUSD = amount / fromRate;
  return inUSD * toRate;
}

export function formatMoney(
  amount: number,
  currency: string,
  options?: { compact?: boolean; signed?: boolean }
): string {
  const info = getCurrency(currency);
  const noDecimal = isNoDecimalCurrency(currency);
  try {
    const formatter = new Intl.NumberFormat(info.locale, {
      style: "currency",
      currency,
      minimumFractionDigits: noDecimal ? 0 : 2,
      maximumFractionDigits: noDecimal ? 0 : 2,
      notation: options?.compact ? "compact" : "standard",
      signDisplay: options?.signed ? "exceptZero" : "auto",
    });
    return formatter.format(amount);
  } catch {
    const fixed = noDecimal ? amount.toFixed(0) : amount.toFixed(2);
    return `${info.symbol} ${fixed}`;
  }
}

export function parseAmount(input: string): number {
  if (!input) return 0;
  const cleaned = input.replace(/[^\d.,-]/g, "").replace(/,/g, ".");
  const parts = cleaned.split(".");
  const normalized =
    parts.length > 1
      ? parts.slice(0, -1).join("") + "." + parts[parts.length - 1]
      : cleaned;
  const n = parseFloat(normalized);
  return isNaN(n) ? 0 : n;
}

/** Round to valid minor units for the ISO currency (integer for zero-decimal currencies). */
export function roundMoney(amount: number, currency: string): number {
  if (!Number.isFinite(amount)) return 0;
  if (isNoDecimalCurrency(currency)) {
    return Math.round(amount);
  }
  return Math.round(amount * 100) / 100;
}

/** All-time income minus expenses, in `currency`, optionally excluding one transaction (e.g. while editing). */
export function netBalanceInCurrency(
  transactions: readonly Transaction[],
  currency: string,
  rates: Rates | null,
  excludeTransactionId?: string | null
): number {
  let bal = 0;
  for (const t of transactions) {
    if (excludeTransactionId && t.id === excludeTransactionId) continue;
    const v = convert(t.amount, t.currency, currency, rates);
    if (t.type === "income") bal += v;
    else bal -= v;
  }
  return bal;
}
