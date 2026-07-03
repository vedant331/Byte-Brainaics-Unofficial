import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "border-line bg-paper-100 text-ink-800",
        brand: "border-brand/20 bg-brand-50 text-brand-700",
        signal: "border-signal/20 bg-signal-50 text-signal-600",
        amber: "border-amber/30 bg-amber/10 text-amber",
        danger: "border-danger/20 bg-danger/10 text-danger",
        ink: "border-ink-700 bg-ink text-white",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
