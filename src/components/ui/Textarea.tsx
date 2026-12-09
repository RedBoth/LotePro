import type { TextareaHTMLAttributes } from "react";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function Textarea({ label, id, ...props }: Props) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <textarea
        id={id}
        rows={3}
        className="w-full rounded-lg border border-slate-300 p-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
        {...props}
      />
    </div>
  );
}