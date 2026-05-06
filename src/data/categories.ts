import type { TxType } from "../types";

export const EXPENSE_CATEGORIES = [
  "Makan",
  "Transport",
  "Belanja",
  "Tagihan",
  "Hiburan",
  "Kesehatan",
  "Pendidikan",
  "Lainnya",
] as const;

export const INCOME_CATEGORIES = [
  "Gaji",
  "Bonus",
  "Investasi",
  "Hadiah",
  "Freelance",
  "Lainnya",
] as const;

export const EXPENSE_CATEGORIES_EN: Record<string, string> = {
  Makan: "Food",
  Transport: "Transport",
  Belanja: "Shopping",
  Tagihan: "Bills",
  Hiburan: "Entertainment",
  Kesehatan: "Health",
  Pendidikan: "Education",
  Lainnya: "Other",
};

export const INCOME_CATEGORIES_EN: Record<string, string> = {
  Gaji: "Salary",
  Bonus: "Bonus",
  Investasi: "Investment",
  Hadiah: "Gift",
  Freelance: "Freelance",
  Lainnya: "Other",
};

export function getCategories(type: TxType): readonly string[] {
  return type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

export function translateCategory(name: string, type: TxType, lang: "id" | "en"): string {
  if (lang === "id") return name;
  const map = type === "income" ? INCOME_CATEGORIES_EN : EXPENSE_CATEGORIES_EN;
  return map[name] ?? name;
}

export const CATEGORY_COLORS: Record<string, string> = {
  Makan: "#ef4444",
  Transport: "#3b82f6",
  Belanja: "#a855f7",
  Tagihan: "#f59e0b",
  Hiburan: "#ec4899",
  Kesehatan: "#06b6d4",
  Pendidikan: "#8b5cf6",
  Gaji: "#10b981",
  Bonus: "#22c55e",
  Investasi: "#0ea5e9",
  Hadiah: "#f97316",
  Freelance: "#14b8a6",
  Lainnya: "#94a3b8",
};
