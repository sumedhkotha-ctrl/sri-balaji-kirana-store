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
    <div className="space-y-16 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#d4a017]/30 bg-[radial-gradient(ellipse_at_top_left,_rgba(212,160,23,0.16),_transparent_52%),radial-gradient(ellipse_at_bottom_right,_rgba(20,69,47,0.12),_transparent_55%),linear-gradient(135deg,#faf6ec_0%,#fffdf8_52%,#f3e9cc_100%)]">
        {/* Subtle 3D Ambient Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#d4a017]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#14452f]/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          {/* Left Copy & Devotional Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="gold" className="px-3 py-1 text-xs shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Traditional Trust • Modern Convenience
              </Badge>
              <Badge
                variant={settings.is_online ? "success" : "destructive"}
                className="px-3 py-1 text-xs shadow-xs"
              >
                {settings.is_online
                  ? "Open for WhatsApp Orders"
                  : "Currently Offline"}
              </Badge>
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-3xl font-extrabold tracking-tight text-[#14452f] sm:text-5xl leading-[1.12]">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-[#14452f] via-[#1b5e40] to-[#926c0c] bg-clip-text text-transparent">
                  {settings.shop_name}
                </span>
              </h1>
              <p className="text-base sm:text-xl font-bold tracking-tight text-[#b45309]">
                {settings.tagline}
              </p>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#4b524d]">
                {settings.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button asChild size="lg" className="rounded-xl px-7">
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="rounded-xl"
              >
                <Link href="/categories">Browse Categories</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="whatsapp"
                className="rounded-xl"
              >
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#d4a017]/25 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-[#14452f] font-semibold">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#fef3c7] border border-[#d4a017]/40 text-[#92400e]">
                  <BadgeCheck className="h-4 w-4" />
                </span>
                <span>Handpicked Grains & Dals</span>
              </div>
              <div className="flex items-center gap-2 text-[#14452f] font-semibold">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ccfbf1] border border-[#0d9488]/30 text-[#115e59]">
                  <Truck className="h-4 w-4" />
                </span>
                <span>Local Delivery & Pickup</span>
              </div>
              <div className="flex items-center gap-2 text-[#14452f] font-semibold col-span-2 sm:col-span-1">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ffedd5] border border-[#ea580c]/30 text-[#9a3412]">
                  <Clock className="h-4 w-4" />
                </span>
                <span>{settings.opening_hours_label}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Devotional Branding + 3D Grocery Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 perspective-stage flex flex-col items-center gap-4"
          >
            <Tilt3DCard
              maxTilt={5}
              className="relative w-full overflow-hidden rounded-3xl border-2 border-[#d4a017]/60 bg-gradient-to-b from-white to-[#fcf7eb] p-3 shadow-[0_22px_50px_-15px_rgba(20,69,47,0.28),0_10px_24px_-10px_rgba(212,160,23,0.28)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#e4dcc8]">
                <Image
                  src="/images/hero-kirana.jpg"
                  alt="Authentic Indian grocery spices, grains, and staples at Sri Balaji Kirana"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2c1d]/85 via-[#14452f]/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f3cf68]">
                      Fresh Everyday Essentials
                    </p>
                    <p className="font-serif text-base font-bold tracking-wide">
                      {products.length > 0
                        ? `${products.length}+ Quality Grocery Items`
                        : "Quality Neighbourhood Groceries"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl border border-[#d4a017]/40 bg-gradient-to-r from-[#fffdf7] via-[#faf3df] to-[#f5edd6] p-3 shadow-inner">
                <BalajiBranding
                  shopName={settings.shop_name}
                  tagline="Blessed Neighbourhood Service"
                  imageUrl={settings.balaji_image_url || settings.logo_url}
                  variant="header"
                />
                <span className="hidden sm:inline-block rounded-xl bg-gradient-to-r from-[#14452f] to-[#0f3624] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3cf68] shadow-xs border border-[#d4a017]/30">
                  Om Namo Venkatesaya
                </span>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#926c0c]">
              Shop by Aisle
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#14452f]">
              Featured Grocery Categories
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
          >
            View All {categories.length} Categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {featuredCategories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d9ceb4] bg-white p-10 text-center text-sm text-[#5c635e]">
            Categories will appear here once added in the Admin Dashboard or seeded in Supabase.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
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
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#926c0c]">
              Customer Favourites
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#14452f]">
              Popular Kirana Staples
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
          >
            Browse All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {displayPopular.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d9ceb4] bg-white p-10 text-center text-sm text-[#5c635e]">
            No products found yet. Add grocery items from the Admin Dashboard.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {displayPopular.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 4. SPECIAL OFFERS SECTION */}
      {specialOfferProducts.length > 0 && (
        <section className="bg-[#f5edd6]/70 border-y border-[#e4dcc8] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <Badge variant="gold" className="mb-2">
                  <Tag className="h-3.5 w-3.5" />
                  Savings & Value Packs
                </Badge>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14452f]">
                  Special Offers Today
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
              >
                See All Deals
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {specialOfferProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. NEWLY ADDED PRODUCTS */}
      {newlyAddedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#926c0c]">
                Fresh Arrivals
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#14452f]">
                Newly Added to Our Shelves
              </h2>
            </div>
            <Link
              href="/products?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452f] hover:text-[#926c0c]"
            >
              View Newest
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newlyAddedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 6. HOW ORDERING WORKS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="card-3d rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b45309]">
              Neighborhood Grocery Shopping
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14452f]">
              How Ordering Works
            </h2>
            <p className="text-sm text-[#5c635e]">
              Simple, fast, and made for how our neighborhood actually shops.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="card-3d rounded-3xl p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b45309]">
              Our Promise
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#14452f]">
              Why Neighbourhood Families Trust {settings.shop_name}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="card-3d-dark grid grid-cols-1 gap-6 overflow-hidden rounded-3xl p-8 sm:p-10 text-[#faf6ec] lg:grid-cols-12 lg:items-center">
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
