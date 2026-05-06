import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import clsx from "clsx";
import { Card } from "../ui/Card";
import { AnimatedNumber } from "../ui/AnimatedNumber";
import { useApp } from "../../context/AppContext";
import { formatMoney } from "../../utils/currency";
import type { AnalyticsResult } from "../../hooks/useAnalytics";

export function MonthComparisonCard({ analytics }: { analytics: AnalyticsResult }) {
  const { settings, t } = useApp();
  const display = settings.displayCurrency;
  const delta = analytics.monthDeltaPct;

  let trendLabel = t("chart.same_as_last");
  let icon = <Minus className="h-4 w-4" />;
  let toneClass = "text-slate-500 dark:text-slate-400";

  if (delta !== null) {
    if (delta > 0.5) {
      trendLabel = t("chart.up_from_last");
      icon = <ArrowUp className="h-4 w-4" />;
      toneClass = "text-red-600 dark:text-red-400";
    } else if (delta < -0.5) {
      trendLabel = t("chart.down_from_last");
      icon = <ArrowDown className="h-4 w-4" />;
      toneClass = "text-emerald-600 dark:text-emerald-400";
    }
  }

  return (
    <Card className="p-5">
      <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        {t("chart.month_compare")}
      </h3>
      <div className="mt-3 flex items-baseline gap-3">
        <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          <AnimatedNumber
            value={analytics.totalExpenseMonth}
            format={(n) => formatMoney(n, display)}
          />
        </p>
        {delta !== null && (
          <span
            className={clsx(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
              toneClass,
              delta > 0.5 && "bg-red-100 dark:bg-red-900/30",
              delta < -0.5 && "bg-emerald-100 dark:bg-emerald-900/30",
              delta >= -0.5 && delta <= 0.5 && "bg-slate-100 dark:bg-slate-800"
            )}
          >
            {icon}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>
      <p className={clsx("mt-2 text-xs", toneClass)}>{trendLabel}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-slate-400">
            {t("chart.this_month")}
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {formatMoney(analytics.totalExpenseMonth, display)}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-slate-400">
            {t("chart.last_month")}
          </p>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
            {formatMoney(analytics.prevMonthExpense, display)}
          </p>
        </div>
      </div>
    </Card>
  );
}
