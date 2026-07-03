import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-150 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white shadow-[0_1px_0_rgba(255,255,255,0.15)_inset,0_8px_24px_-10px_rgba(99,91,255,0.6)] hover:bg-brand-600 active:translate-y-px",
        secondary:
          "bg-ink text-white hover:bg-ink-800 active:translate-y-px",
        outline:
          "border border-line bg-paper text-ink hover:bg-paper-100 hover:border-ink-700/20",
        ghost: "text-ink hover:bg-paper-100",
        signal:
          "bg-signal text-white hover:bg-signal-600 active:translate-y-px",
        danger:
          "bg-danger text-white hover:brightness-95 active:translate-y-px",
        link: "text-brand-600 underline-offset-4 hover:underline px-0",
      },
      size: {
        sm: "h-9 px-3.5 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { buttonVariants };
