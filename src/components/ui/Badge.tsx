import clsx from "clsx";
import type { ReactNode } from "react";

type Tone = "neutral" | "income" | "expense" | "warning" | "info";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
        tone === "neutral" &&
          "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
        tone === "income" &&
          "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
        tone === "expense" &&
          "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
        tone === "warning" &&
          "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
        tone === "info" &&
          "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
        className
      )}
    >
      {children}
    </span>
  );
}
