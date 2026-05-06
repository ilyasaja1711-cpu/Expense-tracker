import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieIcon } from "lucide-react";
import { Card } from "../ui/Card";
import { useApp } from "../../context/AppContext";
import { formatMoney } from "../../utils/currency";
import { translateCategory } from "../../data/categories";
import type { AnalyticsResult } from "../../hooks/useAnalytics";

export function CategoryPie({ analytics }: { analytics: AnalyticsResult }) {
  const { settings, t } = useApp();
  const display = settings.displayCurrency;
  const data = analytics.categoryBreakdown;
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="h-8 w-8 rounded-lg bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 flex items-center justify-center">
          <PieIcon className="h-4 w-4" />
        </span>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("chart.category_breakdown")}
        </h3>
      </div>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-sm text-slate-400">
          {t("chart.no_data")}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  animationDuration={600}
                >
                  {data.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,23,42,0.95)",
                    border: "1px solid #334155",
                    borderRadius: 12,
                    color: "white",
                    fontSize: 12,
                  }}
                  formatter={(v: number, name) => [
                    formatMoney(v, display),
                    translateCategory(String(name), "expense", settings.language),
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="space-y-1.5 max-h-48 overflow-y-auto scroll-thin pr-1">
            {data.map((d) => {
              const pct = total > 0 ? (d.value / total) * 100 : 0;
              return (
                <li key={d.name} className="flex items-center gap-2 text-sm">
                  <span
                    className="h-3 w-3 rounded-sm flex-shrink-0"
                    style={{ background: d.color }}
                  />
                  <span className="flex-1 min-w-0 truncate text-slate-700 dark:text-slate-300">
                    {translateCategory(d.name, "expense", settings.language)}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 num-tabular">
                    {pct.toFixed(0)}%
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Card>
  );
}
