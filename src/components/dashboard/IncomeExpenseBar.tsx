import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BarChart3 } from "lucide-react";
import { Card } from "../ui/Card";
import { useApp } from "../../context/AppContext";
import { formatMoney } from "../../utils/currency";
import type { AnalyticsResult } from "../../hooks/useAnalytics";

export function IncomeExpenseBar({ analytics }: { analytics: AnalyticsResult }) {
  const { settings, t } = useApp();
  const display = settings.displayCurrency;
  const data = analytics.monthlySeries;
  const hasData = data.some((d) => d.income > 0 || d.expense > 0);

  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="h-8 w-8 rounded-lg bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 flex items-center justify-center">
          <BarChart3 className="h-4 w-4" />
        </span>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("chart.income_vs_expense")}
        </h3>
      </div>
      {!hasData ? (
        <div className="h-56 flex items-center justify-center text-sm text-slate-400">
          {t("chart.no_data")}
        </div>
      ) : (
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} className="dark:opacity-20" />
              <XAxis
                dataKey="month"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) =>
                  formatMoney(v, display, { compact: true }).replace(/\s/g, "")
                }
              />
              <Tooltip
                contentStyle={{
                  background: "rgba(15,23,42,0.95)",
                  border: "1px solid #334155",
                  borderRadius: 12,
                  color: "white",
                  fontSize: 12,
                }}
                cursor={{ fill: "rgba(148, 163, 184, 0.1)" }}
                formatter={(v: number, name) => [
                  formatMoney(v, display),
                  name === "income" ? t("stats.income") : t("stats.expense"),
                ]}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                formatter={(name) => (name === "income" ? t("stats.income") : t("stats.expense"))}
              />
              <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} animationDuration={500} />
              <Bar dataKey="expense" fill="#ef4444" radius={[6, 6, 0, 0]} animationDuration={500} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
