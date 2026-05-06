import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "glass" | "solid";
  hover?: boolean;
}

export function Card({
  children,
  variant = "default",
  hover = false,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      {...rest}
      className={clsx(
        "rounded-2xl",
        variant === "default" &&
          "bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800",
        variant === "glass" && "glass",
        variant === "solid" && "bg-slate-50 dark:bg-slate-900",
        hover && "transition-shadow hover:shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
}
