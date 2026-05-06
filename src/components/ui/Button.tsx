import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
}

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium " +
  "transition-all duration-150 active:scale-[0.97] " +
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-brand-500 to-emerald-500 text-white shadow-md shadow-brand-500/20 " +
    "hover:shadow-lg hover:shadow-brand-500/30 hover:from-brand-600 hover:to-emerald-600 " +
    "focus-visible:ring-brand-500",
  secondary:
    "bg-slate-100 text-slate-900 hover:bg-slate-200 " +
    "dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 " +
    "focus-visible:ring-slate-400",
  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100 " +
    "dark:text-slate-300 dark:hover:bg-slate-800 " +
    "focus-visible:ring-slate-400",
  danger:
    "bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/20 " +
    "focus-visible:ring-red-500",
  success:
    "bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-500/20 " +
    "focus-visible:ring-emerald-500",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  fullWidth,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
