import { Trophy } from "lucide-react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { useApp } from "../../context/AppContext";
import { convert, formatMoney } from "../../utils/currency";
import { formatDateShort } from "../../utils/date";
import { translateCategory } from "../../data/categories";
import type { AnalyticsResult } from "../../hooks/useAnalytics";

export function TopExpenses({ analytics }: { analytics: AnalyticsResult }) {
  const { settings, rates, t } = useApp();
  const display = settings.displayCurrency;

  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="h-8 w-8 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 flex items-center justify-center">
          <Trophy className="h-4 w-4" />
        </span>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("chart.top_expenses")}
        </h3>
      </div>
      {analytics.topExpenses.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">{t("chart.no_data")}</p>
      ) : (
        <ol className="space-y-2.5">
          {analytics.topExpenses.map((tx, idx) => {
            const eq = convert(tx.amount, tx.currency, display, rates);
            return (
              <li
                key={tx.id}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="h-7 w-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {tx.description}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge tone="neutral">
                      {translateCategory(tx.category, "expense", settings.language)}
                    </Badge>
                    <span className="text-xs text-slate-400">
                      {formatDateShort(tx.date, settings.language)}
                    </span>
                  </div>
                </div>
                <span className="text-sm font-semibold text-red-600 dark:text-red-400 num-tabular flex-shrink-0">
                  {formatMoney(eq, display)}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
}
