import clsx from "clsx";
import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
  iconLeft?: ReactNode;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, iconLeft, hint, className, id, ...rest },
  ref
) {
  const inputId = id ?? rest.name;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {iconLeft && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {iconLeft}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            "w-full h-10 rounded-xl border bg-white dark:bg-slate-900",
            "border-slate-200 dark:border-slate-700",
            "text-slate-900 dark:text-slate-100 placeholder:text-slate-400",
            "px-3 text-sm",
            "transition-colors focus:outline-none",
            "focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20",
            iconLeft && "pl-9",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            className
          )}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <p
          className={clsx(
            "mt-1 text-xs",
            error ? "text-red-500" : "text-slate-500 dark:text-slate-400"
          )}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
});
