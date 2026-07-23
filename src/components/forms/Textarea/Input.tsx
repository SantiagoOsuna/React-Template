import type { InputProps } from "./types";

export default function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-medium text-slate-700">{label}</label>
      )}

      <textarea
        className={`
          rounded-xl
          border
          border-slate-300
          px-4
          py-2
          outline-none
          transition
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-200
          ${className}
        `}
        {...props}
      />

      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
