import clsx from "clsx";
import { motion } from "framer-motion";
import { Card } from "../ui/Card";
import { ProgressBar } from "../ui/ProgressBar";
import { useApp } from "../../context/AppContext";
import { formatMoney } from "../../utils/currency";
import { translateCategory, CATEGORY_COLORS } from "../../data/categories";
import type { BudgetStatus } from "../../hooks/useBudgetStatus";

export function BudgetProgress({ status }: { status: BudgetStatus }) {
  const { settings, t } = useApp();
  const display = settings.displayCurrency;
  const overflow = status.spent - status.limit;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full flex-shrink-0"
              style={{ background: CATEGORY_COLORS[status.category] ?? "#94a3b8" }}
            />
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {translateCategory(status.category, "expense", settings.language)}
            </h4>
          </div>
          <span
            className={clsx(
              "text-xs font-semibold num-tabular px-2 py-0.5 rounded-full",
              status.state === "ok" &&
                "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
              status.state === "warning" &&
                "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
              status.state === "over" &&
                "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
            )}
          >
            {status.percent.toFixed(0)}%
          </span>
        </div>
        <ProgressBar value={status.spent} max={status.limit || 1} state={status.state} />
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            <span className="block text-[10px] uppercase tracking-wider">
              {t("budget.spent")}
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 num-tabular">
              {formatMoney(status.spent, display)}
            </span>
          </span>
          <span className="text-slate-500 dark:text-slate-400 text-right">
            <span className="block text-[10px] uppercase tracking-wider">
              {status.state === "over" ? t("budget.over_by") : t("budget.remaining")}
            </span>
            <span
              className={clsx(
                "text-sm font-semibold num-tabular",
                status.state === "over"
                  ? "text-red-600 dark:text-red-400"
                  : "text-emerald-600 dark:text-emerald-400"
              )}
            >
              {formatMoney(status.state === "over" ? overflow : status.remaining, display)}
            </span>
          </span>
        </div>
      </Card>
    </motion.div>
  );
}
