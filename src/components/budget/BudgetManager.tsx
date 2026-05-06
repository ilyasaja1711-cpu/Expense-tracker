import { useEffect, useMemo, useState } from "react";
import { Plus, Save, Trash2, Pencil } from "lucide-react";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { useApp } from "../../context/AppContext";
import { EXPENSE_CATEGORIES, translateCategory } from "../../data/categories";
import { getCurrency } from "../../data/currencies";
import { convert, formatMoney, parseAmount, roundMoney } from "../../utils/currency";
import type { Rates } from "../../types";

export function BudgetManager() {
  const { settings, rates, setBudget, removeBudget, pushToast, t } = useApp();
  const baseCurrency = settings.baseCurrency;
  const displayCurrency = settings.displayCurrency;
  const displayInfo = getCurrency(displayCurrency);

  const taken = useMemo(() => new Set(settings.budgets.map((b) => b.category)), [settings.budgets]);
  const available = EXPENSE_CATEGORIES.filter((c) => !taken.has(c));

  const [category, setCategory] = useState<string>(() => available[0] ?? "");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (available.length === 0) return;
    if (!available.some((c) => c === category)) {
      setCategory(available[0] ?? "");
    }
  }, [available, category]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedDisplay = parseAmount(amount);
    if (!category || parsedDisplay <= 0) {
      pushToast("error", t("toast.error"));
      return;
    }
    const inBase = roundMoney(
      convert(parsedDisplay, displayCurrency, baseCurrency, rates),
      baseCurrency
    );
    if (inBase <= 0) {
      pushToast("error", t("toast.error"));
      return;
    }
    setBudget({ category, amount: inBase });
    pushToast("success", t("toast.budget_set"));
    setAmount("");
    setCategory(available.filter((c) => c !== category)[0] ?? "");
  };

  return (
    <Card className="p-5">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("budget.set")}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {t("budget.subtitle")}
        </p>
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5">
          <Select
            label={t("form.category")}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={available.length === 0}
          >
            {available.length === 0 ? (
              <option value="">—</option>
            ) : (
              available.map((c) => (
                <option key={c} value={c}>
                  {translateCategory(c, "expense", settings.language)}
                </option>
              ))
            )}
          </Select>
        </div>
        <div className="md:col-span-5">
          <Input
            label={`${t("budget.input_amount")} (${displayInfo.code})`}
            type="text"
            inputMode="decimal"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            iconLeft={<span className="text-xs font-semibold">{displayInfo.symbol}</span>}
          />
          {baseCurrency !== displayCurrency && (
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {t("currency.display")}: {displayInfo.code} · {t("currency.base")}:{" "}
              {getCurrency(baseCurrency).code}
            </p>
          )}
        </div>
        <div className="md:col-span-2 flex items-end">
          <Button
            type="submit"
            fullWidth
            disabled={available.length === 0}
            iconLeft={<Plus className="h-4 w-4" />}
          >
            {t("form.add")}
          </Button>
        </div>
      </form>

      {settings.budgets.length > 0 && (
        <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-3">
            {t("budget.title")}
          </p>
          <ul className="space-y-2">
            {settings.budgets.map((b) => (
              <li
                key={b.category}
                className="flex items-center gap-3 p-2 pl-3 rounded-lg bg-slate-50 dark:bg-slate-800/60"
              >
                <Badge tone="info">
                  {translateCategory(b.category, "expense", settings.language)}
                </Badge>
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 num-tabular flex-1">
                  {formatMoney(
                    roundMoney(
                      convert(b.amount, baseCurrency, displayCurrency, rates),
                      displayCurrency
                    ),
                    displayCurrency
                  )}
                </span>
                <BudgetCurrencyEditor
                  amountInBase={b.amount}
                  baseCurrency={baseCurrency}
                  displayCurrency={displayCurrency}
                  rates={rates}
                  onSave={(newBase) => {
                    setBudget({ category: b.category, amount: newBase });
                    pushToast("success", t("toast.budget_set"));
                  }}
                />
                <button
                  onClick={() => {
                    removeBudget(b.category);
                    pushToast("info", t("toast.budget_removed"));
                  }}
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  aria-label={t("budget.remove")}
                  title={t("budget.remove")}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

function BudgetCurrencyEditor({
  amountInBase,
  baseCurrency,
  displayCurrency,
  rates,
  onSave,
}: {
  amountInBase: number;
  baseCurrency: string;
  displayCurrency: string;
  rates: Rates;
  onSave: (amountInBase: number) => void;
}) {
  const { t } = useApp();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");

  const displayAmount = useMemo(
    () =>
      roundMoney(
        convert(amountInBase, baseCurrency, displayCurrency, rates),
        displayCurrency
      ),
    [amountInBase, baseCurrency, displayCurrency, rates]
  );

  useEffect(() => {
    if (!editing) {
      setValue(String(displayAmount));
    }
  }, [displayAmount, editing]);

  if (!editing) {
    return (
      <button
        type="button"
        onClick={() => {
          setValue(String(displayAmount));
          setEditing(true);
        }}
        className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors"
        aria-label={t("budget.update")}
        title={t("budget.update")}
      >
        <Pencil className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <input
        autoFocus
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-8 w-28 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 text-sm focus:outline-none focus:border-brand-500 num-tabular"
      />
      <button
        type="button"
        onClick={() => {
          const parsedDisplay = parseAmount(value);
          if (parsedDisplay <= 0) {
            setEditing(false);
            return;
          }
          const newBase = roundMoney(
            convert(parsedDisplay, displayCurrency, baseCurrency, rates),
            baseCurrency
          );
          if (newBase > 0) onSave(newBase);
          setEditing(false);
        }}
        className="h-8 w-8 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
        aria-label={t("form.save")}
      >
        <Save className="h-4 w-4" />
      </button>
      <span className="text-[10px] text-slate-400">{displayCurrency}</span>
    </div>
  );
}
