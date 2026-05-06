import clsx from "clsx";
import { useApp } from "../../context/AppContext";

export function LanguageToggle() {
  const { settings, updateSettings } = useApp();
  const lang = settings.language;
  return (
    <div
      className={clsx(
        "h-10 inline-flex items-center rounded-xl border p-0.5 text-sm font-semibold",
        "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
      )}
      role="group"
      aria-label="Language"
    >
      <button
        onClick={() => updateSettings({ language: "id" })}
        className={clsx(
          "h-8 px-2.5 rounded-lg transition-colors",
          lang === "id"
            ? "bg-brand-500 text-white shadow"
            : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
        )}
        aria-pressed={lang === "id"}
      >
        ID
      </button>
      <button
        onClick={() => updateSettings({ language: "en" })}
        className={clsx(
          "h-8 px-2.5 rounded-lg transition-colors",
          lang === "en"
            ? "bg-brand-500 text-white shadow"
            : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
        )}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
