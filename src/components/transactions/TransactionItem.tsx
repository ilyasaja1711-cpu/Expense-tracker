import { ArrowDownCircle, ArrowUpCircle, Pencil, Trash2 } from "lucide-react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Badge } from "../ui/Badge";
import { useApp } from "../../context/AppContext";
import { convert, formatMoney } from "../../utils/currency";
import { formatDateLong } from "../../utils/date";
import { translateCategory } from "../../data/categories";
import type { Transaction } from "../../types";

type Props = {
  tx: Transaction;
  onEdit: (tx: Transaction) => void;
  onDelete: (tx: Transaction) => void;
};

export function TransactionItem({ tx, onEdit, onDelete }: Props) {
  const { settings, rates, t } = useApp();
  const display = settings.displayCurrency;
  const equivalent = convert(tx.amount, tx.currency, display, rates);
  const showEquivalent = tx.currency !== display;
  const isIncome = tx.type === "income";

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className={clsx(
        "group flex items-center gap-3 p-3 rounded-xl",
        "bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800",
        "hover:shadow-md transition-shadow"
      )}
    >
      <span
        className={clsx(
          "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0",
          isIncome
            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300"
            : "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300"
        )}
      >
        {isIncome ? <ArrowUpCircle className="h-5 w-5" /> : <ArrowDownCircle className="h-5 w-5" />}
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
          {tx.description}
        </p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <Badge tone={isIncome ? "income" : "expense"}>
            {translateCategory(tx.category, tx.type, settings.language)}
          </Badge>
          <span className="text-xs text-slate-400">
            {formatDateLong(tx.date, settings.language)}
          </span>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <p
          className={clsx(
            "text-sm font-bold num-tabular",
            isIncome
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
          )}
        >
          {isIncome ? "+" : "-"}
          {formatMoney(tx.amount, tx.currency)}
        </p>
        {showEquivalent && (
          <p className="text-[11px] text-slate-400 num-tabular mt-0.5">
            ≈ {formatMoney(equivalent, display)}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(tx)}
          className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors"
          aria-label={t("list.edit")}
          title={t("list.edit")}
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          onClick={() => onDelete(tx)}
          className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          aria-label={t("list.delete")}
          title={t("list.delete")}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </motion.li>
  );
}
