import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import clsx from "clsx";
import { useApp } from "../../context/AppContext";

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={clsx(
              "pointer-events-auto flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg border min-w-[260px] max-w-md",
              "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
            )}
          >
            <span
              className={clsx(
                "flex-shrink-0",
                t.kind === "success" && "text-emerald-500",
                t.kind === "error" && "text-red-500",
                t.kind === "info" && "text-sky-500"
              )}
            >
              {t.kind === "success" ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : t.kind === "error" ? (
                <AlertCircle className="h-5 w-5" />
              ) : (
                <Info className="h-5 w-5" />
              )}
            </span>
            <p className="text-sm text-slate-800 dark:text-slate-200 flex-1">{t.message}</p>
            <button
              onClick={() => dismissToast(t.id)}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
