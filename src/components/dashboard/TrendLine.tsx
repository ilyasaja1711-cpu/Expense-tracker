import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TrendingUp } from "lucide-react";
import { Card } from "../ui/Card";
import { useApp } from "../../context/AppContext";
import { formatMoney } from "../../utils/currency";
import type { AnalyticsResult } from "../../hooks/useAnalytics";

export function TrendLine({ analytics }: { analytics: AnalyticsResult }) {
  const { settings, t } = useApp();
  const display = settings.displayCurrency;
  const hasData = analytics.trend30.some((d) => d.expense > 0);

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center">
            <TrendingUp className="h-4 w-4" />
          </span>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t("chart.trend_title")}
          </h3>
        </div>
      </div>
      {!hasData ? (
        <div className="h-48 flex items-center justify-center text-sm text-slate-400">
          {t("chart.no_data")}
        </div>
      ) : (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.trend30} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="label"
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                interval={5}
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
                labelStyle={{ color: "#cbd5e1", fontWeight: 600, marginBottom: 4 }}
                formatter={(v: number) => [formatMoney(v, display), t("stats.expense")]}
              />
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#trendFill)"
                animationDuration={600}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
