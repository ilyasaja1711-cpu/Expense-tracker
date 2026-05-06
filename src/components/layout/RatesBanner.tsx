import { Loader2, RefreshCw, WifiOff } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

function timeAgo(ts: number, lang: "id" | "en"): string {
  if (!ts) return lang === "id" ? "tidak diketahui" : "unknown";
  const ms = Date.now() - ts;
  const min = Math.floor(ms / 60000);
  if (min < 1) return lang === "id" ? "baru saja" : "just now";
  if (min < 60) return lang === "id" ? `${min} menit lalu` : `${min} min ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return lang === "id" ? `${hr} jam lalu` : `${hr}h ago`;
  const d = Math.floor(hr / 24);
  return lang === "id" ? `${d} hari lalu` : `${d}d ago`;
}

export function RatesBanner() {
  const { rates, ratesLoading, ratesError, ratesStale, refreshRates, settings, t } = useApp();

  if (!ratesLoading && !ratesError && !ratesStale) {
    return (
      <p className="text-[11px] text-slate-400 text-right">
        {t("rates.last_updated", { time: timeAgo(rates.fetchedAt, settings.language) })}
      </p>
    );
  }

  if (ratesLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
      >
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
        {t("rates.fetching")}
      </motion.div>
    );
  }

  if (ratesError) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-200"
      >
        <WifiOff className="h-3.5 w-3.5" />
        <span className="flex-1">{t("rates.offline")}</span>
        <button
          onClick={refreshRates}
          className="inline-flex items-center gap-1 font-semibold hover:underline"
        >
          <RefreshCw className="h-3 w-3" />
          {t("rates.retry")}
        </button>
      </motion.div>
    );
  }

  return null;
}
