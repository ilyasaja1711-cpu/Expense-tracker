import { ArrowDownRight, ArrowUpRight, Wallet, Coins } from "lucide-react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Card } from "../ui/Card";
import { AnimatedNumber } from "../ui/AnimatedNumber";
import { useApp } from "../../context/AppContext";
import { formatMoney } from "../../utils/currency";
import type { AnalyticsResult } from "../../hooks/useAnalytics";
import type { ReactNode } from "react";

function StatCard({
  title,
  value,
  icon,
  tone,
  delay,
  display,
}: {
  title: string;
  value: number;
  icon: ReactNode;
  tone: "income" | "expense" | "balance" | "balance_total";
  delay: number;
  display: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
    >
      <Card variant="glass" className="p-5 relative overflow-hidden">
        <div
          className={clsx(
            "absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-30",
            tone === "income" && "bg-emerald-400",
            tone === "expense" && "bg-red-400",
            tone === "balance" && "bg-brand-400",
            tone === "balance_total" && "bg-sky-400"
          )}
        />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {title}
            </p>
            <p
              className={clsx(
                "mt-2 text-2xl font-bold leading-tight tracking-tight",
                tone === "income" && "text-emerald-600 dark:text-emerald-400",
                tone === "expense" && "text-red-600 dark:text-red-400",
                tone === "balance" &&
                  (value >= 0
                    ? "text-brand-600 dark:text-brand-400"
                    : "text-red-600 dark:text-red-400"),
                tone === "balance_total" &&
                  (value >= 0
                    ? "text-slate-900 dark:text-slate-100"
                    : "text-red-600 dark:text-red-400")
              )}
            >
              <AnimatedNumber value={value} format={(n) => formatMoney(n, display)} />
            </p>
          </div>
          <div
            className={clsx(
              "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0",
              tone === "income" &&
                "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300",
              tone === "expense" &&
                "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300",
              tone === "balance" &&
                "bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300",
              tone === "balance_total" &&
                "bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300"
            )}
          >
            {icon}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export function StatsCards({ analytics }: { analytics: AnalyticsResult }) {
  const { settings, t } = useApp();
  const display = settings.displayCurrency;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title={`${t("stats.income")} · ${t("stats.this_month")}`}
        value={analytics.totalIncomeMonth}
        icon={<ArrowUpRight className="h-5 w-5" />}
        tone="income"
        delay={0}
        display={display}
      />
      <StatCard
        title={`${t("stats.expense")} · ${t("stats.this_month")}`}
        value={analytics.totalExpenseMonth}
        icon={<ArrowDownRight className="h-5 w-5" />}
        tone="expense"
        delay={0.05}
        display={display}
      />
      <StatCard
        title={t("stats.balance")}
        value={analytics.balanceMonth}
        icon={<Wallet className="h-5 w-5" />}
        tone="balance"
        delay={0.1}
        display={display}
      />
      <StatCard
        title={t("stats.balance_total")}
        value={analytics.balanceAll}
        icon={<Coins className="h-5 w-5" />}
        tone="balance_total"
        delay={0.15}
        display={display}
      />
    </div>
  );
}
