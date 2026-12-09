import type { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function Button({ loading, children, disabled, ...props }: Props) {
  return (
    <button
      disabled={disabled || loading}
      className="w-full rounded-lg bg-primary py-3 font-semibold text-white transition hover:bg-secondary disabled:cursor-not-allowed disabled:bg-slate-300"
      {...props}
    >
      {loading ? "Cargando..." : children}
    </button>
  );
}