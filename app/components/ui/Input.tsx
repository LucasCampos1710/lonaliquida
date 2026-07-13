import type { InputHTMLAttributes, ReactNode } from "react";

export function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink-900">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-sm font-medium text-brand-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Input(
  props: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }
) {
  const { hasError, className = "", ...rest } = props;
  return (
    <input
      {...rest}
      className={`rounded-xl border bg-white px-4 py-3 text-ink-950 outline-none transition placeholder:text-ink-950/40 focus:border-brand-blue-500 ${
        hasError ? "border-brand-red-500" : "border-mist-200"
      } ${className}`}
    />
  );
}
