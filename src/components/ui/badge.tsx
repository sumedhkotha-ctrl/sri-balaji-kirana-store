import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-[#14452f] to-[#1c5e40] text-[#faf6ec] border border-[#0f3624]",
        secondary: "bg-gradient-to-r from-[#f8f1dc] to-[#efe3c2] text-[#14452f] border border-[#dfd2b0]",
        gold: "bg-gradient-to-r from-[#fef3c7] to-[#fde68a] text-[#78350f] border border-[#d4a017]/60",
        spice: "bg-gradient-to-r from-[#ffedd5] to-[#fed7aa] text-[#9a3412] border border-[#ea580c]/40",
        teal: "bg-gradient-to-r from-[#ccfbf1] to-[#99f6e4] text-[#115e59] border border-[#0d9488]/40",
        success: "bg-gradient-to-r from-[#dcfce7] to-[#bbf7d0] text-[#166534] border border-emerald-300",
        warning: "bg-gradient-to-r from-[#fef3c7] to-[#fde68a] text-[#92400e] border border-amber-300",
        destructive: "bg-gradient-to-r from-[#fee2e2] to-[#fecaca] text-[#991b1b] border border-red-300",
        outline: "border border-[#e4dcc8] text-[#5c635e] bg-white/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
