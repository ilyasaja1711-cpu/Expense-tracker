import { Search, RotateCcw, Download } from "lucide-react";
import { Card } from "../ui/Card";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import { useApp } from "../../context/AppContext";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, translateCategory } from "../../data/categories";
import type { TxType } from "../../types";
import type { FilterState, SortKey } from "../../types";

type Props = {
  filter: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  onExport: () => void;
  count: number;
};

export function FilterBar({ filter, onChange, onReset, onExport, count }: Props) {
  const { settings, t } = useApp();
  const lang = settings.language;
  const set = <K extends keyof FilterState>(k: K, v: FilterState[K]) =>
    onChange({ ...filter, [k]: v });

  const incomeSet = new Set<string>(INCOME_CATEGORIES);
  const allCategories = Array.from(new Set<string>([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]));
  const categoryType = (c: string): TxType => (incomeSet.has(c) ? "income" : "expense");

  return (
    <Card className="p-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5">
          <Input
            iconLeft={<Search className="h-4 w-4" />}
            placeholder={t("filter.search")}
            value={filter.search}
            onChange={(e) => set("search", e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <Select value={filter.type} onChange={(e) => set("type", e.target.value as FilterState["type"])}>
            <option value="all">{t("filter.type_all")}</option>
            <option value="income">{t("form.income")}</option>
            <option value="expense">{t("form.expense")}</option>
          </Select>
        </div>
        <div className="md:col-span-2">
          <Select
            value={filter.categories[0] ?? ""}
            onChange={(e) => set("categories", e.target.value ? [e.target.value] : [])}
          >
            <option value="">{t("filter.category_all")}</option>
            {allCategories.map((c) => (
              <option key={c} value={c}>
                {translateCategory(c, categoryType(c), lang)}
              </option>
            ))}
          </Select>
        </div>
        <div className="md:col-span-3">
          <Select value={filter.sort} onChange={(e) => set("sort", e.target.value as SortKey)}>
            <option value="date_desc">{t("filter.sort_date_desc")}</option>
            <option value="date_asc">{t("filter.sort_date_asc")}</option>
            <option value="amount_desc">{t("filter.sort_amount_desc")}</option>
            <option value="amount_asc">{t("filter.sort_amount_asc")}</option>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-3">
          <Input
            label={t("filter.from")}
            type="date"
            value={filter.dateFrom ?? ""}
            onChange={(e) => set("dateFrom", e.target.value || null)}
          />
        </div>
        <div className="md:col-span-3">
          <Input
            label={t("filter.to")}
            type="date"
            value={filter.dateTo ?? ""}
            onChange={(e) => set("dateTo", e.target.value || null)}
          />
        </div>
        <div className="md:col-span-6 flex items-end gap-2 justify-end">
          <span className="text-xs text-slate-500 dark:text-slate-400 mr-auto">
            {t("filter.results", { count })}
          </span>
          <Button variant="ghost" size="md" onClick={onReset} iconLeft={<RotateCcw className="h-4 w-4" />}>
            {t("filter.reset")}
          </Button>
          <Button variant="secondary" size="md" onClick={onExport} iconLeft={<Download className="h-4 w-4" />}>
            {t("filter.export")}
          </Button>
        </div>
      </div>
    </Card>
  );
}
