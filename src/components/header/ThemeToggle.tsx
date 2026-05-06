import { Moon, Sun } from "lucide-react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

export function ThemeToggle() {
  const { settings, updateSettings, t } = useApp();
  const isDark = settings.theme === "dark";
  return (
    <button
      onClick={() => updateSettings({ theme: isDark ? "light" : "dark" })}
      className={clsx(
        "h-10 w-10 rounded-xl border flex items-center justify-center",
        "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700",
        "text-slate-700 dark:text-slate-200",
        "hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      )}
      aria-label={isDark ? t("theme.light") : t("theme.dark")}
      title={isDark ? t("theme.light") : t("theme.dark")}
    >
      <motion.span
        key={isDark ? "moon" : "sun"}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </motion.span>
    </button>
  );
}
