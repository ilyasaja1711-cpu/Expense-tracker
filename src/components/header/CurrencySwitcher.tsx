import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { useApp } from "../../context/AppContext";
import { CURRENCIES, getCurrency, searchCurrencies } from "../../data/currencies";

export function CurrencySwitcher() {
  const { settings, updateSettings, t } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const current = getCurrency(settings.displayCurrency);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  const list = useMemo(() => searchCurrencies(query), [query]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={clsx(
          "h-10 px-3 rounded-xl border flex items-center gap-2",
          "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700",
          "text-sm font-medium text-slate-700 dark:text-slate-200",
          "hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span>{current.code}</span>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-slate-400 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className={clsx(
              "absolute right-0 mt-2 w-80 rounded-2xl shadow-2xl z-30",
              "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800",
              "overflow-hidden"
            )}
          >
            <div className="p-2 border-b border-slate-100 dark:border-slate-800">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("currency.search")}
                  className={clsx(
                    "w-full h-9 pl-9 pr-3 rounded-lg text-sm",
                    "bg-slate-50 dark:bg-slate-800",
                    "border border-transparent focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20",
                    "focus:outline-none text-slate-900 dark:text-slate-100",
                    "placeholder:text-slate-400"
                  )}
                />
              </div>
              <p className="mt-1.5 px-1 text-[10px] uppercase tracking-wider text-slate-400">
                {t("currency.display")} · {CURRENCIES.length} {t("nav.transactions").toLowerCase()}
              </p>
            </div>
            <div className="max-h-72 overflow-y-auto scroll-thin">
              {list.length === 0 ? (
                <p className="p-6 text-center text-sm text-slate-400">No results</p>
              ) : (
                list.map((c) => {
                  const isActive = c.code === settings.displayCurrency;
                  return (
                    <button
                      key={c.code}
                      onClick={() => {
                        updateSettings({ displayCurrency: c.code });
                        setOpen(false);
                      }}
                      className={clsx(
                        "w-full flex items-center gap-3 px-3 py-2.5 text-left",
                        "hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors",
                        isActive && "bg-brand-50 dark:bg-brand-900/20"
                      )}
                    >
                      <span className="text-xl leading-none">{c.flag}</span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {c.name}
                        </span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {c.code} · {c.symbol}
                        </span>
                      </span>
                      {isActive && <Check className="h-4 w-4 text-brand-500" />}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
