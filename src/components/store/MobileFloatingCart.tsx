"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatINR } from "@/lib/utils";

export function MobileFloatingCart() {
  const { totalCartItems, cartTotalAmount, settings } = useStore();
  const pathname = usePathname();

  if (totalCartItems === 0 || pathname === "/cart") {
    return null;
  }

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 md:hidden pb-[env(safe-area-inset-bottom)]">
      <Link
        href="/cart"
        className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#14452f] via-[#185238] to-[#0f3624] px-3.5 py-2.5 text-[#faf6ec] shadow-[0_14px_30px_-8px_rgba(11,44,29,0.7),0_4px_12px_-2px_rgba(212,160,23,0.35)] ring-2 ring-[#d4a017]/70 active:scale-[0.99] transition"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#f3cf68] to-[#d4a017] text-[#1f2421] shadow-sm">
            <ShoppingCart className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#f3cf68] leading-tight">
              <span className="font-numeric">{totalCartItems}</span>{" "}
              {totalCartItems === 1 ? "item" : "items"} in cart
            </p>
            <p className="font-numeric text-sm font-bold leading-tight">
              {formatINR(cartTotalAmount)}
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#f3cf68] px-3.5 py-2 text-xs font-extrabold text-[#14452f] shadow-xs">
          {settings.is_online ? "View Cart" : "Review Cart"}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </div>
  );
}
