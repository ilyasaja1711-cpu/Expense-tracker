import { useCallback } from "react";
import type { Transaction } from "../types";
import { useLocalStorage } from "./useLocalStorage";
import { uid } from "../utils/id";

const KEY = "ft_transactions";

export type NewTransaction = Omit<Transaction, "id" | "createdAt">;

export function useTransactions() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(KEY, []);

  const add = useCallback(
    (data: NewTransaction): Transaction => {
      const tx: Transaction = { ...data, id: uid(), createdAt: Date.now() };
      setTransactions((prev) => [tx, ...prev]);
      return tx;
    },
    [setTransactions]
  );

  const update = useCallback(
    (id: string, data: NewTransaction) => {
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...data } : t))
      );
    },
    [setTransactions]
  );

  const remove = useCallback(
    (id: string) => setTransactions((prev) => prev.filter((t) => t.id !== id)),
    [setTransactions]
  );

  const clearAll = useCallback(() => setTransactions([]), [setTransactions]);

  return { transactions, add, update, remove, clearAll };
}
