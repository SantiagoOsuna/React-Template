import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white hover:bg-blue-700",

        secondary: "bg-slate-600 text-white hover:bg-slate-700",

        danger: "bg-red-600 text-white hover:bg-red-700",

        outline: "border border-slate-300 bg-white hover:bg-slate-100",

        ghost: "hover:bg-slate-100",
      },

      size: {
        sm: "h-9 px-3",

        md: "h-10 px-4",

        lg: "h-12 px-6",
      },
    },

    defaultVariants: {
      variant: "primary",

      size: "md",
    },
  },
);
