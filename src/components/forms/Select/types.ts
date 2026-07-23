import type { SelectHTMLAttributes } from "react";

export interface InputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}
