import clsx from "clsx";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export type TabItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  count?: number;
};

export function Tabs({
  items,
  active,
  onChange,
  className,
}: {
  items: TabItem[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={clsx(
        "inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl",
        className
      )}
    >
      {items.map((it) => {
        const isActive = active === it.id;
        return (
          <button
            key={it.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(it.id)}
            className={clsx(
              "relative px-4 h-9 rounded-lg text-sm font-medium",
              "transition-colors flex items-center gap-2",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
              isActive
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="tabs-active-pill"
                className="absolute inset-0 rounded-lg bg-white dark:bg-slate-900 shadow"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {it.icon}
              {it.label}
              {typeof it.count === "number" && (
                <span
                  className={clsx(
                    "rounded-full px-1.5 text-[10px] font-semibold",
                    isActive
                      ? "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                      : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                  )}
                >
                  {it.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
