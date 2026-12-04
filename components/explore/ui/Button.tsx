import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  selected?: boolean;
}

export default function Button({
  children,
  selected = false,
  disabled = false,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "flex items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

  const variantStyles = selected
    ? "border-(--primary) bg-(--primary) text-black"
    : "border-neutral-600 bg-neutral-900 text-neutral-300 hover:border-(--primary) hover:text-(--primary)";

  return (
    <button
      type="button"
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
