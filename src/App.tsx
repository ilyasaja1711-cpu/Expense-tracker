import { useMemo, useState } from "react";
import { LayoutDashboard, ListTree, PiggyBank } from "lucide-react";
import { AppProvider, useApp } from "./context/AppContext";
import { Header } from "./components/layout/Header";
import { RatesBanner } from "./components/layout/RatesBanner";
import { ToastContainer } from "./components/ui/Toast";
import { Tabs } from "./components/ui/Tabs";
import { Modal } from "./components/ui/Modal";
import { Button } from "./components/ui/Button";
import { StatsCards } from "./components/dashboard/StatsCards";
import { TrendLine } from "./components/dashboard/TrendLine";
import { MonthComparisonCard } from "./components/dashboard/MonthComparisonCard";
import { TopExpenses } from "./components/dashboard/TopExpenses";
import { CategoryPie } from "./components/dashboard/CategoryPie";
import { IncomeExpenseBar } from "./components/dashboard/IncomeExpenseBar";
import { TransactionForm } from "./components/transactions/TransactionForm";
import { TransactionList } from "./components/transactions/TransactionList";
import { FilterBar } from "./components/transactions/FilterBar";
import { BudgetAlert } from "./components/budget/BudgetAlert";
import { BudgetManager } from "./components/budget/BudgetManager";
import { BudgetProgress } from "./components/budget/BudgetProgress";
import { useAnalytics } from "./hooks/useAnalytics";
import { useBudgetStatus } from "./hooks/useBudgetStatus";
import { useFiltered } from "./hooks/useFiltered";
import { CATEGORY_COLORS } from "./data/categories";
import { downloadCSV, transactionsToCSV } from "./utils/csv";
import type { FilterState, Transaction } from "./types";

const initialFilter: FilterState = {
  search: "",
  type: "all",
  categories: [],
  dateFrom: null,
  dateTo: null,
  sort: "date_desc",
};

function AppShell() {
  const {
    settings,
    transactions,
    rates,
    removeTransaction,
    pushToast,
    t,
  } = useApp();

  const [tab, setTab] = useState<"transactions" | "budget">("transactions");
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);
  const [filter, setFilter] = useState<FilterState>(initialFilter);

  const analytics = useAnalytics(
    transactions,
    settings.displayCurrency,
    rates,
    settings.language,
    CATEGORY_COLORS
  );
  const budgetStatuses = useBudgetStatus(
    transactions,
    settings.budgets,
    settings.baseCurrency,
    settings.displayCurrency,
    rates
  );
  const filtered = useFiltered(transactions, filter, settings.displayCurrency, rates);

  const incomeCount = useMemo(
    () => transactions.filter((x) => x.type === "income").length,
    [transactions]
  );
  const expenseCount = transactions.length - incomeCount;

  const handleExport = () => {
    if (filtered.length === 0) {
      pushToast("info", t("toast.error"));
      return;
    }
    const csv = transactionsToCSV(filtered, settings.displayCurrency, rates);
    const ts = new Date().toISOString().slice(0, 10);
    downloadCSV(`finance-tracker-${ts}.csv`, csv);
    pushToast("success", t("toast.exported"));
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    removeTransaction(deleteTarget.id);
    if (editing?.id === deleteTarget.id) setEditing(null);
    pushToast("success", t("toast.deleted"));
    setDeleteTarget(null);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <RatesBanner />

        <BudgetAlert statuses={budgetStatuses} />

        <StatsCards analytics={analytics} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <TrendLine analytics={analytics} />
          </div>
          <MonthComparisonCard analytics={analytics} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <CategoryPie analytics={analytics} />
          <TopExpenses analytics={analytics} />
        </div>

        <IncomeExpenseBar analytics={analytics} />

        <div className="flex items-center justify-between gap-3 pt-2">
          <Tabs
            items={[
              {
                id: "transactions",
                label: t("nav.transactions"),
                icon: <ListTree className="h-4 w-4" />,
                count: transactions.length,
              },
              {
                id: "budget",
                label: t("nav.budget"),
                icon: <PiggyBank className="h-4 w-4" />,
                count: settings.budgets.length,
              },
            ]}
            active={tab}
            onChange={(id) => setTab(id as "transactions" | "budget")}
          />
          <span className="hidden sm:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <LayoutDashboard className="h-3.5 w-3.5" />
            {incomeCount} {t("stats.income").toLowerCase()} · {expenseCount}{" "}
            {t("stats.expense").toLowerCase()}
          </span>
        </div>

        {tab === "transactions" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-1 lg:sticky lg:top-20 lg:self-start">
              <TransactionForm
                editing={editing}
                onCancel={() => setEditing(null)}
                onSubmitted={() => setEditing(null)}
              />
            </div>
            <div className="lg:col-span-2 space-y-4">
              <FilterBar
                filter={filter}
                onChange={setFilter}
                onReset={() => setFilter(initialFilter)}
                onExport={handleExport}
                count={filtered.length}
              />
              <TransactionList
                transactions={filtered}
                onEdit={(tx) => {
                  setEditing(tx);
                  if (typeof window !== "undefined") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                onDelete={(tx) => setDeleteTarget(tx)}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-1">
              <BudgetManager />
            </div>
            <div className="lg:col-span-2">
              {budgetStatuses.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-10 text-center">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t("budget.no_budgets")}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {budgetStatuses.map((s) => (
                    <BudgetProgress key={s.category} status={s} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        <footer className="pt-8 pb-4 text-center text-xs text-slate-400">
          <p>
            <span className="gradient-text font-semibold">{t("app.title")}</span> · Multi-currency
            finance tracker · localStorage powered
          </p>
        </footer>
      </main>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title={t("list.delete_confirm_title")}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
              {t("form.cancel")}
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              {t("list.confirm_delete")}
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t("list.delete_confirm_message")}
        </p>
        {deleteTarget && (
          <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
            "{deleteTarget.description}"
          </p>
        )}
      </Modal>

      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
