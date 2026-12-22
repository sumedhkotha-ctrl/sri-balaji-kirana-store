"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import { BalajiBranding } from "@/components/brand/BalajiBranding";
import { useStore } from "@/components/providers/StoreProvider";
import { HeroVideoBackground } from "@/components/store/HeroVideoBackground";
import { ProductCard } from "@/components/store/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tilt3DCard } from "@/components/ui/Tilt3DCard";
import { buildWhatsAppUrl } from "@/lib/utils";

export function HomePageContent() {
  const { settings, categories, products } = useStore();

  const featuredCategories = categories.slice(0, 8);
  const popularProducts = products
    .filter((p) => p.is_featured)
    .slice(0, 8);
  const displayPopular =
    popularProducts.length > 0 ? popularProducts : products.slice(0, 8);

  const newlyAddedProducts = [...products]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .slice(0, 4);

  const specialOfferProducts = products
    .filter(
      (p) =>
        p.is_special_offer ||
        (p.compare_at_price !== null && p.compare_at_price > p.price)
    )
    .slice(0, 4);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.shop_name}! I would like to enquire about groceries.`
  );

  return (
    <div className="space-y-10 sm:space-y-16 pb-16 sm:pb-20">
      {/* 1. HERO SECTION (Full-bleed video background with text overlay) */}
      <section className="relative flex min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] items-center overflow-hidden bg-[#143628] text-white">
        {/* Background Video */}
        <HeroVideoBackground
          videoSrc="/videos/hero-grocery.mp4"
          posterSrc="/images/hero-kirana.jpg"
        />
        {/* Dark Organic Olive Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#143628]/90 via-[#143628]/80 to-[#143628]/95 sm:bg-gradient-to-r sm:from-[#143628]/95 sm:via-[#182c22]/80 sm:to-[#143628]/25"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-9 sm:px-6 sm:py-14 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-xl space-y-4 sm:space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#143628]/75 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#f3cf68]" />
              <span>Your Neighborhood Kirana Store</span>
            </div>

            <h1 className="font-serif text-[28px] sm:text-5xl font-bold tracking-tight text-white leading-[1.15] sm:leading-[1.12]">
              Your Everyday Groceries, Delivered to Your Door
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#e5e7eb]">
              <strong className="text-white">{settings.shop_name}</strong> —{" "}
              {settings.tagline}
            </p>

            <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/45 px-3.5 py-2 text-[11px] sm:text-xs font-bold tracking-wide text-white">
              <Truck className="h-4 w-4 shrink-0 text-[#f3cf68]" />
              <span>FREE DELIVERY ON ORDERS ABOVE ₹499/-</span>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto rounded-xl bg-[#1B4332] px-4 sm:px-6 text-white hover:bg-[#143628] border border-white/15"
              >
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="whatsapp"
                className="w-full sm:w-auto rounded-xl px-4 sm:px-6"
              >
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
            </div>

            <div className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-black/45 px-4 py-2.5 text-xs text-white/90">
              <BadgeCheck className="h-4 w-4 text-[#f3cf68]" />
              <div>
                <p className="text-[11px] text-white/70">Everyday Essentials</p>
                <p className="font-bold text-white">
                  {products.length} products across {categories.length} categories
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-3 mb-5 sm:mb-8">
          <div>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#926c0c]">
              Shop by Aisle
            </p>
            <h2 className="mt-0.5 sm:mt-1 font-serif text-xl sm:text-3xl font-bold text-[#14452f]">
              Featured Categories
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center gap-1 text-xs sm:text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {featuredCategories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d9ceb4] bg-white p-10 text-center text-sm text-[#5c635e]">
            Categories will appear here once added in the Admin Dashboard or seeded in Supabase.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 md:grid-cols-4">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${encodeURIComponent(cat.slug)}`}
                className="group card-3d flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#f5edd6] to-[#eadcb7]">
                  <Image
                    src={cat.image_url || "/images/hero-kirana.jpg"}
                    alt={cat.name}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition duration-500 ease-out group-hover:scale-108"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14452f]/30 via-transparent to-transparent" />
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5 bg-gradient-to-r from-white to-[#faf6ec]/70">
                  <h3 className="font-serif text-[15px] font-bold text-[#14452f] line-clamp-1">
                    {cat.name}
                  </h3>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f5edd6] text-[#926c0c] transition-all group-hover:bg-[#14452f] group-hover:text-[#f3cf68]">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 3. POPULAR PRODUCTS */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="flex items-end justify-between gap-3 mb-5 sm:mb-8">
          <div>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#926c0c]">
              Customer Favourites
            </p>
            <h2 className="mt-0.5 sm:mt-1 font-serif text-xl sm:text-3xl font-bold text-[#14452f]">
              Popular Kirana Staples
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-1 text-xs sm:text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
          >
            Browse All
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {displayPopular.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d9ceb4] bg-white p-10 text-center text-sm text-[#5c635e]">
            No products found yet. Add grocery items from the Admin Dashboard.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {displayPopular.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 4. SPECIAL OFFERS SECTION */}
      {specialOfferProducts.length > 0 && (
        <section className="bg-[#f5edd6]/70 border-y border-[#e4dcc8] py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-3 sm:px-6">
            <div className="flex items-end justify-between gap-3 mb-5 sm:mb-8">
              <div>
                <Badge variant="gold" className="mb-1.5 sm:mb-2">
                  <Tag className="h-3.5 w-3.5" />
                  Savings & Value Packs
                </Badge>
                <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#14452f]">
                  Special Offers Today
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-1 text-xs sm:text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
              >
                See All Deals
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {specialOfferProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. NEWLY ADDED PRODUCTS */}
      {newlyAddedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="flex items-end justify-between gap-3 mb-5 sm:mb-8">
            <div>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#926c0c]">
                Fresh Arrivals
              </p>
              <h2 className="mt-0.5 sm:mt-1 font-serif text-xl sm:text-3xl font-bold text-[#14452f]">
                Newly Added
              </h2>
            </div>
            <Link
              href="/products?sort=newest"
              className="inline-flex shrink-0 items-center gap-1 text-xs sm:text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
            >
              View Newest
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newlyAddedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 6. HOW ORDERING WORKS */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="card-3d rounded-3xl p-5 sm:p-12 space-y-6 sm:space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-1.5 sm:space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b45309]">
              Neighborhood Grocery Shopping
            </p>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#14452f]">
              How Ordering Works
            </h2>
            <p className="text-xs sm:text-sm text-[#5c635e]">
              Simple, fast, and made for how our neighborhood actually shops.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            <div className="card-3d rounded-2xl p-6 space-y-3 bg-gradient-to-b from-[#fffdf8] to-[#faf6ec]">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#14452f] to-[#0d3322] text-[#f3cf68] shadow-md">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <span className="font-numeric text-xs font-bold text-[#926c0c] bg-[#fef3c7] px-2.5 py-1 rounded-full border border-[#d4a017]/30">
                  01
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#14452f]">Easy Ordering</h3>
              <p className="text-sm leading-relaxed text-[#5c635e]">
                Choose your groceries online or order through WhatsApp.
              </p>
            </div>

            <div className="card-3d rounded-2xl p-6 space-y-3 bg-gradient-to-b from-[#fffdf8] to-[#f4faf8]">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0f766e] to-[#115e59] text-[#ccfbf1] shadow-md">
                  <Truck className="h-5 w-5" />
                </div>
                <span className="font-numeric text-xs font-bold text-[#115e59] bg-[#ccfbf1] px-2.5 py-1 rounded-full border border-[#0d9488]/30">
                  02
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#14452f]">Convenient Delivery</h3>
              <p className="text-sm leading-relaxed text-[#5c635e]">
                Get your essentials delivered to your doorstep.
              </p>
            </div>

            <div className="card-3d rounded-2xl p-6 space-y-3 bg-gradient-to-b from-[#fffdf8] to-[#fff7ed]">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#c2410c] to-[#9a3412] text-[#ffedd5] shadow-md">
                  <BadgeCheck className="h-5 w-5" />
                </div>
                <span className="font-numeric text-xs font-bold text-[#9a3412] bg-[#ffedd5] px-2.5 py-1 rounded-full border border-[#ea580c]/30">
                  03
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#14452f]">Free Delivery</h3>
              <p className="text-sm leading-relaxed text-[#5c635e]">
                Free delivery on orders above{" "}
                <span className="font-numeric font-bold text-[#14452f]">₹499/-</span>.
              </p>
            </div>

            <div className="card-3d rounded-2xl p-6 space-y-3 bg-gradient-to-b from-[#fffdf8] to-[#fef9eb]">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#b45309] to-[#92400e] text-[#fef3c7] shadow-md">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="font-numeric text-xs font-bold text-[#92400e] bg-[#fef3c7] px-2.5 py-1 rounded-full border border-[#d4a017]/30">
                  04
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#14452f]">Local & Trusted</h3>
              <p className="text-sm leading-relaxed text-[#5c635e]">
                Serving customers around Bhudevi Hills, Jagadgirigutta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="card-3d rounded-3xl p-5 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b45309]">
              Our Promise
            </p>
            <h2 className="mt-1 font-serif text-xl sm:text-3xl font-bold text-[#14452f]">
              Why Neighbourhood Families Trust {settings.shop_name}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Clean & Authentic Quality",
                desc: "Every grain, pulse, and spice is sourced from trusted suppliers and checked for purity.",
                iconTone: "from-[#14452f] to-[#0f3624] text-[#f3cf68]",
              },
              {
                icon: Tag,
                title: "Honest Kirana Pricing",
                desc: "Transparent Indian Rupee pricing with zero hidden platform charges or inflated markups.",
                iconTone: "from-[#b45309] to-[#92400e] text-[#fef3c7]",
              },
              {
                icon: MessageCircle,
                title: "Direct WhatsApp Ordering",
                desc: "Build your grocery list online and send it straight to our owner on WhatsApp in one tap.",
                iconTone: "from-[#0f766e] to-[#115e59] text-[#ccfbf1]",
              },
              {
                icon: HeartHandshake,
                title: "Personal Neighbourhood Care",
                desc: "Choose home delivery or quick store pickup with friendly local service in Bhudevi Hills.",
                iconTone: "from-[#c2410c] to-[#9a3412] text-[#ffedd5]",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="card-3d rounded-2xl p-6 space-y-3 bg-gradient-to-b from-white to-[#faf6ec]/80"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconTone} shadow-md`}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#14452f]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5c635e]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT & WHATSAPP INFO */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="card-3d-dark grid grid-cols-1 gap-5 sm:gap-6 overflow-hidden rounded-3xl p-6 sm:p-10 text-[#faf6ec] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-4">
            <Badge variant="gold">Visit or Order Today</Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Need Monthly Groceries or Quick Home Delivery?
            </h2>
            <p className="text-sm sm:text-base text-[#e4dcc8] max-w-2xl">
              Add items to your cart and send your list directly to our store WhatsApp
              number, or visit us in person during store hours.
            </p>
            <div className="flex flex-wrap gap-5 pt-2 text-sm text-[#f5edd6]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#e5c158]" />
                {settings.address}
              </span>
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#e5c158]" />
                {settings.contact_number}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#d4a017] px-6 text-sm font-bold text-[#1f2421] shadow-sm transition hover:bg-[#e5b842]"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              <Link href="/contact">View Store Details</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
