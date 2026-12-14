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
    <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
      <Link
        href="/cart"
        className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#14452f] via-[#185238] to-[#0f3624] px-4 py-3 text-[#faf6ec] shadow-[0_14px_30px_-8px_rgba(11,44,29,0.65),0_4px_12px_-2px_rgba(212,160,23,0.3)] ring-2 ring-[#d4a017]/60"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-[#f3cf68] to-[#d4a017] text-[#1f2421] shadow-sm">
            <ShoppingCart className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#f3cf68]">
              <span className="font-numeric">{totalCartItems}</span>{" "}
              {totalCartItems === 1 ? "item" : "items"} in cart
            </p>
            <p className="font-numeric text-sm font-bold">{formatINR(cartTotalAmount)}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-semibold">
          {settings.is_online ? "View Cart" : "Review Cart"}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </div>
  );
}
