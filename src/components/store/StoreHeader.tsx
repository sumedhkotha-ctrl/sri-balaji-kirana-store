"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  Search,
  ShoppingCart,
  X,
  Clock,
  Sparkles,
} from "lucide-react";
import { BalajiBranding } from "@/components/brand/BalajiBranding";
import { useStore } from "@/components/providers/StoreProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "All Products" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function StoreHeader() {
  const { settings, totalCartItems } = useStore();
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setMobileMenuOpen(false);
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white shadow-xs">
      {/* Top Announcement & Store Hours Strip */}
      <div className="bg-gradient-to-r from-[#0d3322] via-[#14452f] to-[#0f3d2e] text-[#faf6ec] text-xs border-b border-[#d4a017]/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d4a017]/20 border border-[#d4a017]/40">
              <Sparkles className="h-3 w-3 text-[#f3cf68]" />
            </span>
            <p className="truncate font-medium tracking-wide text-[#faf6ec]">
              {settings.announcement_active && settings.announcement_text
                ? settings.announcement_text
                : `${settings.shop_name} — ${settings.tagline}`}
            </p>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#f5edd6] border border-white/10">
              <Clock className="h-3 w-3 text-[#f3cf68]" />
              {settings.opening_hours_label}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 py-2.5 sm:px-6 sm:py-3">
        <Link
          href="/"
          className="min-w-0 flex-1 lg:flex-initial lg:shrink-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14452f]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <BalajiBranding
            shopName={settings.shop_name}
            tagline="Bhudevi Hills, Jagadgirigutta"
            imageUrl={settings.balaji_image_url || settings.logo_url}
            variant="header"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#f5edd6] text-[#14452f]"
                    : "text-[#1f2421] hover:bg-[#faf6ec] hover:text-[#14452f]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex flex-1 max-w-xs items-center relative"
        >
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#5c635e]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rice, dal, oil, spices..."
            aria-label="Search groceries"
            className="h-10 w-full rounded-xl border border-[#d9ceb4] bg-[#faf6ec]/70 pl-9 pr-3 text-sm text-[#1f2421] placeholder:text-[#7c827d] focus:bg-white focus:border-[#14452f] focus:outline-none focus:ring-2 focus:ring-[#14452f]/20"
          />
        </form>

        {/* Right Actions: Availability Status + Cart + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <span
            title={
              settings.is_online
                ? "Store is accepting online WhatsApp orders"
                : settings.offline_message
            }
            className={cn(
              "hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border",
              settings.is_online
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-red-50 text-red-700 border-red-200"
            )}
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                settings.is_online ? "bg-emerald-500 animate-pulse" : "bg-red-500"
              )}
            />
            {settings.is_online ? "Accepting Orders" : "Store Offline"}
          </span>

          <Link
            href="/cart"
            aria-label={`Shopping cart with ${totalCartItems} items`}
            className="relative inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-b from-[#1a593c] to-[#113b28] border border-[#0b291b] px-2.5 py-2 sm:px-3.5 text-sm font-semibold text-[#faf6ec] shadow-[0_3px_0_0_#0b291b,0_6px_14px_-4px_rgba(20,69,47,0.35)] transition hover:from-[#1f6746] hover:to-[#14452f] active:translate-y-[1.5px] active:shadow-[0_1px_0_0_#0b291b]"
          >
            <ShoppingCart className="h-4 w-4 text-[#f3cf68]" />
            <span className="hidden sm:inline">Cart</span>
            <span className="font-numeric inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-b from-[#f3cf68] to-[#d4a017] px-1.5 text-xs font-bold text-[#1f2421] shadow-xs">
              {totalCartItems}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#e4dcc8] bg-[#faf6ec] text-[#14452f] active:scale-95 transition"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Persistent Mobile Search Bar (Always visible on phones for quick ordering) */}
      <div className="md:hidden border-t border-[#f2ece0] bg-[#fffdf8] px-3 py-2">
        <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5c635e]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rice, dal, oil, spices..."
              aria-label="Search groceries"
              className="h-9 w-full rounded-xl border border-[#d9ceb4] bg-white pl-9 pr-3 text-sm text-[#1f2421] placeholder:text-[#7c827d] focus:border-[#14452f] focus:outline-none focus:ring-2 focus:ring-[#14452f]/15"
            />
          </div>
          <button
            type="submit"
            className="h-9 shrink-0 rounded-xl bg-[#14452f] px-3.5 text-xs font-bold text-[#faf6ec] active:scale-95 transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#e4dcc8] bg-[#fffdf8] px-4 py-3.5 space-y-3 shadow-lg">

          <div className="flex items-center justify-between rounded-xl bg-[#f5edd6]/70 px-3 py-2 text-xs">
            <span className="font-semibold text-[#14452f]">Store Status</span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 font-semibold",
                settings.is_online ? "text-emerald-700" : "text-red-700"
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  settings.is_online ? "bg-emerald-500" : "bg-red-500"
                )}
              />
              {settings.is_online ? "Online • Accepting Orders" : "Offline"}
            </span>
          </div>

          <nav className="grid grid-cols-1 gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-[#14452f] text-[#faf6ec]"
                      : "text-[#1f2421] hover:bg-[#f5edd6]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
