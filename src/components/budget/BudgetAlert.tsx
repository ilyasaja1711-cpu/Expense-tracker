import { AlertTriangle, AlertOctagon } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { useApp } from "../../context/AppContext";
import { translateCategory } from "../../data/categories";
import { formatMoney } from "../../utils/currency";
import type { BudgetStatus } from "../../hooks/useBudgetStatus";

export function BudgetAlert({ statuses }: { statuses: BudgetStatus[] }) {
  const { settings, t } = useApp();
  const display = settings.displayCurrency;
  const alerts = statuses.filter((s) => s.state !== "ok");
  if (alerts.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      {alerts.map((s) => (
        <motion.div
          key={s.category}
          layout
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={clsx(
            "flex items-center gap-3 p-3 rounded-xl border",
            s.state === "over"
              ? "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800/60 animate-shake"
              : "bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800/60"
          )}
        >
          <span
            className={clsx(
              "h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0",
              s.state === "over"
                ? "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300"
                : "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300"
            )}
          >
            {s.state === "over" ? (
              <AlertOctagon className="h-5 w-5" />
            ) : (
              <AlertTriangle className="h-5 w-5" />
            )}
          </span>
          <div className="flex-1 min-w-0">
            <p
              className={clsx(
                "text-sm font-semibold",
                s.state === "over"
                  ? "text-red-700 dark:text-red-300"
                  : "text-amber-700 dark:text-amber-300"
              )}
            >
              {translateCategory(s.category, "expense", settings.language)} ·{" "}
              {s.state === "over" ? t("budget.alert_over") : t("budget.alert_warning")}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {formatMoney(s.spent, display)} / {formatMoney(s.limit, display)} ({s.percent.toFixed(0)}%)
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
