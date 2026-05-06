import { Wallet } from "lucide-react";
import { CurrencySwitcher } from "../header/CurrencySwitcher";
import { LanguageToggle } from "../header/LanguageToggle";
import { ThemeToggle } from "../header/ThemeToggle";
import { useApp } from "../../context/AppContext";

export function Header() {
  const { t } = useApp();
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/60 dark:border-slate-800/60 backdrop-blur-md bg-white/70 dark:bg-slate-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
        <div className="flex items-center gap-2.5 mr-auto">
          <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-emerald-400 text-white flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Wallet className="h-5 w-5" />
          </span>
          <div className="hidden sm:block">
            <h1 className="text-base font-bold tracking-tight gradient-text leading-none">
              {t("app.title")}
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
              {t("app.tagline")}
            </p>
          </div>
        </div>
        <LanguageToggle />
        <CurrencySwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
