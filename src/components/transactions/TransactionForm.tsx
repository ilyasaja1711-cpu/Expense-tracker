import { useEffect, useState } from "react";
import { ArrowDownCircle, ArrowUpCircle, Plus, Save, X } from "lucide-react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import { useApp } from "../../context/AppContext";
import { CURRENCIES } from "../../data/currencies";
import { getCategories, translateCategory } from "../../data/categories";
import { todayISO } from "../../utils/date";
import { convert, netBalanceInCurrency, parseAmount, roundMoney } from "../../utils/currency";
import type { NewTransaction } from "../../hooks/useTransactions";
import type { Transaction, TxType } from "../../types";

type Props = {
  editing: Transaction | null;
  onCancel: () => void;
  onSubmitted?: () => void;
};

type Errors = Partial<Record<"description" | "amount" | "category" | "date", string>>;

const EXPENSE_TOLERANCE = 0.005;

export function TransactionForm({ editing, onCancel, onSubmitted }: Props) {
  const { settings, transactions, rates, addTransaction, updateTransaction, pushToast, t } = useApp();

  const [type, setType] = useState<TxType>("expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState(settings.baseCurrency);
  const [category, setCategory] = useState<string>("");
  const [date, setDate] = useState(todayISO());
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (editing) {
      setType(editing.type);
      setDescription(editing.description);
      setAmount(String(editing.amount));
      setCurrency(editing.currency);
      setCategory(editing.category);
      setDate(editing.date);
      setErrors({});
    } else {
      setType("expense");
      setDescription("");
      setAmount("");
      setCurrency(settings.baseCurrency);
      setCategory("");
      setDate(todayISO());
      setErrors({});
    }
  }, [editing, settings.baseCurrency]);

  useEffect(() => {
    const cats = getCategories(type);
    if (!cats.includes(category)) {
      setCategory(cats[0] ?? "");
    }
  }, [type, category]);

  const validate = (): boolean => {
    const next: Errors = {};
    if (!description.trim()) next.description = t("form.required");
    const parsed = parseAmount(amount);
    if (parsed <= 0) next.amount = t("form.invalid_amount");
    if (!category) next.category = t("form.required");
    if (!date) next.date = t("form.required");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const data: NewTransaction = {
      type,
      description: description.trim(),
      amount: parseAmount(amount),
      currency,
      category,
      date,
    };

    if (data.type === "expense") {
      const display = settings.displayCurrency;
      const available = netBalanceInCurrency(
        transactions,
        display,
        rates,
        editing?.id ?? null
      );
      const expenseInDisplay = roundMoney(
        convert(data.amount, data.currency, display, rates),
        display
      );
      if (available + EXPENSE_TOLERANCE < expenseInDisplay) {
        const msg = t("form.insufficient_balance");
        pushToast("error", msg);
        setErrors({ amount: msg });
        return;
      }
    }

    if (editing) {
      updateTransaction(editing.id, data);
      pushToast("success", t("toast.updated"));
    } else {
      addTransaction(data);
      pushToast("success", t("toast.added"));
      setDescription("");
      setAmount("");
    }
    onSubmitted?.();
  };

  const isEdit = !!editing;
  const titleKey = isEdit
    ? type === "income"
      ? "form.edit_income"
      : "form.edit_expense"
    : type === "income"
    ? "form.add_income"
    : "form.add_expense";

  return (
    <Card variant="glass" className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{t(titleKey)}</h2>
        {isEdit && (
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            aria-label={t("form.cancel")}
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl relative">
          {(["income", "expense"] as TxType[]).map((opt) => {
            const active = type === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setType(opt);
                  setErrors((prev) => {
                    if (!prev.amount) return prev;
                    const next = { ...prev };
                    delete next.amount;
                    return next;
                  });
                }}

                className={clsx(
                  "relative h-10 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold",
                  "transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                  active
                    ? "text-white"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="form-type-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className={clsx(
                      "absolute inset-0 rounded-lg shadow-md",
                      opt === "income"
                        ? "bg-gradient-to-r from-emerald-500 to-brand-500"
                        : "bg-gradient-to-r from-red-500 to-rose-500"
                    )}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {opt === "income" ? (
                    <ArrowUpCircle className="h-4 w-4" />
                  ) : (
                    <ArrowDownCircle className="h-4 w-4" />
                  )}
                  {opt === "income" ? t("form.income") : t("form.expense")}
                </span>
              </button>
            );
          })}
        </div>

        <Input
          label={t("form.description")}
          placeholder={t("form.description_placeholder")}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          error={errors.description}
          name="description"
        />

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <Input
              label={t("form.amount")}
              type="text"
              inputMode="decimal"
              placeholder="0"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setErrors((prev) => {
                  if (!prev.amount) return prev;
                  const next = { ...prev };
                  delete next.amount;
                  return next;
                });
              }}
              error={errors.amount}
              name="amount"
            />
          </div>
          <Select
            label={t("form.currency")}
            value={currency}
            onChange={(e) => {
              setCurrency(e.target.value);
              setErrors((prev) => {
                if (!prev.amount) return prev;
                const next = { ...prev };
                delete next.amount;
                return next;
              });
            }}
            name="currency"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.code}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select
            label={t("form.category")}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            error={errors.category}
            name="category"
          >
            {getCategories(type).map((c) => (
              <option key={c} value={c}>
                {translateCategory(c, type, settings.language)}
              </option>
            ))}
          </Select>
          <Input
            label={t("form.date")}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            error={errors.date}
            name="date"
          />
        </div>

        <div className="flex gap-2 pt-1">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            iconLeft={isEdit ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          >
            {isEdit ? t("form.save") : t("form.add")}
          </Button>
          {isEdit && (
            <Button type="button" variant="ghost" onClick={onCancel}>
              {t("form.cancel")}
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
