import { Inbox } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { Card } from "../ui/Card";
import { TransactionItem } from "./TransactionItem";
import { useApp } from "../../context/AppContext";
import type { Transaction } from "../../types";

type Props = {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (tx: Transaction) => void;
};

export function TransactionList({ transactions, onEdit, onDelete }: Props) {
  const { t } = useApp();

  if (transactions.length === 0) {
    return (
      <Card className="p-10">
        <div className="flex flex-col items-center text-center gap-3">
          <span className="h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
            <Inbox className="h-7 w-7" />
          </span>
          <div>
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t("list.empty_title")}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {t("list.empty_subtitle")}
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <ul className="space-y-2">
      <AnimatePresence initial={false}>
        {transactions.map((tx) => (
          <TransactionItem key={tx.id} tx={tx} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </ul>
  );
}
