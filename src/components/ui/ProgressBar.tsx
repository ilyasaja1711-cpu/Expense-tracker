import clsx from "clsx";
import { motion } from "framer-motion";

export function ProgressBar({
  value,
  max = 100,
  state = "ok",
  className,
}: {
  value: number;
  max?: number;
  state?: "ok" | "warning" | "over";
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      className={clsx(
        "h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden",
        className
      )}
    >
      <motion.div
        className={clsx(
          "h-full rounded-full",
          state === "ok" && "bg-gradient-to-r from-emerald-400 to-brand-500",
          state === "warning" && "bg-gradient-to-r from-amber-400 to-orange-500",
          state === "over" && "bg-gradient-to-r from-red-400 to-rose-500"
        )}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </div>
  );
}
