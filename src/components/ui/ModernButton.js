import React from "react";

const baseClasses =
  "inline-flex items-center justify-center rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed";

const variants = {
  primary:
    "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-400 text-white hover:from-violet-600 hover:to-rose-500 shadow-md hover:shadow-lg",
  landingPrimary:
    "bg-violet-600 text-white hover:bg-violet-700 shadow-md hover:shadow-lg",
  secondary:
    "bg-slate-900 text-white hover:bg-slate-800 shadow-sm hover:shadow-md",
  outline:
    "bg-white text-slate-800 border border-slate-300 hover:border-violet-400 hover:text-violet-600 hover:bg-violet-50",
  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm md:text-base",
};

export default function ModernButton({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  children,
  ...rest
}) {
  const variantClasses = variants[variant] || variants.primary;
  const sizeClasses = sizes[size] || sizes.md;

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

