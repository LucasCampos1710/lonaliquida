import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-blue-500 text-white hover:bg-brand-blue-600 shadow-[0_10px_30px_-10px_rgba(47,107,255,0.6)]",
  secondary:
    "bg-brand-red-500 text-white hover:bg-brand-red-600 shadow-[0_10px_30px_-10px_rgba(232,55,27,0.6)]",
  ghost:
    "bg-transparent text-ink-950 border border-ink-950/15 hover:border-ink-950/40",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    />
  );
}
