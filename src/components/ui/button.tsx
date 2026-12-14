import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold tracking-tight transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14452f] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-[#1a593c] to-[#113b28] text-[#faf6ec] border border-[#0b291b] shadow-[0_4px_0_0_#0b291b,0_8px_16px_-4px_rgba(20,69,47,0.35)] hover:from-[#1f6746] hover:to-[#14452f] active:translate-y-[2px] active:shadow-[0_2px_0_0_#0b291b]",
        accent:
          "bg-gradient-to-b from-[#e5b324] to-[#c9930e] text-[#1f2421] border border-[#a17406] shadow-[0_4px_0_0_#926805,0_8px_16px_-4px_rgba(212,160,23,0.4)] hover:from-[#ecc03c] hover:to-[#d4a017] active:translate-y-[2px] active:shadow-[0_2px_0_0_#926805]",
        secondary:
          "bg-gradient-to-b from-[#fcf7eb] to-[#efe3c2] text-[#14452f] border border-[#d9ceb4] shadow-[0_3px_0_0_#d4c5a3,0_6px_12px_-4px_rgba(146,108,12,0.18)] hover:from-[#fffdf7] hover:to-[#f5edd6] active:translate-y-[1.5px] active:shadow-[0_1px_0_0_#d4c5a3]",
        outline:
          "border border-[#14452f]/30 bg-white/90 text-[#14452f] shadow-xs hover:bg-[#faf6ec] hover:border-[#14452f]/50 active:translate-y-[1px]",
        ghost: "text-[#1f2421] hover:bg-[#f5edd6]/80",
        destructive:
          "bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white border border-[#991b1b] shadow-[0_4px_0_0_#991b1b,0_8px_16px_-4px_rgba(220,38,38,0.35)] hover:from-[#f87171] hover:to-[#dc2626] active:translate-y-[2px] active:shadow-[0_2px_0_0_#991b1b]",
        whatsapp:
          "bg-gradient-to-b from-[#16a34a] to-[#15803d] text-white border border-[#14532d] shadow-[0_4px_0_0_#14532d,0_8px_16px_-4px_rgba(21,128,61,0.35)] hover:from-[#22c55e] hover:to-[#16a34a] active:translate-y-[2px] active:shadow-[0_2px_0_0_#14532d]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-6 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
