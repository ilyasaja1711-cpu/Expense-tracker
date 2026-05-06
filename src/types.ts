export type TxType = "income" | "expense";

export type Transaction = {
  id: string;
  type: TxType;
  description: string;
  amount: number;
  currency: string;
  category: string;
  date: string;
  createdAt: number;
};

export type Budget = {
  category: string;
  amount: number;
};

export type Theme = "light" | "dark";
export type Language = "id" | "en";

export type Settings = {
  baseCurrency: string;
  displayCurrency: string;
  theme: Theme;
  language: Language;
  budgets: Budget[];
};

export type Rates = {
  base: string;
  rates: Record<string, number>;
  fetchedAt: number;
};

export type CurrencyInfo = {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  locale: string;
};

export type SortKey = "date_desc" | "date_asc" | "amount_desc" | "amount_asc";

export type FilterState = {
  search: string;
  type: "all" | TxType;
  categories: string[];
  dateFrom: string | null;
  dateTo: string | null;
  sort: SortKey;
};

export type ToastKind = "success" | "error" | "info";

export type Toast = {
  id: string;
  kind: ToastKind;
  message: string;
};
