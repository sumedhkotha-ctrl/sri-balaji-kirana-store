"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, ShoppingBasket, Sparkles, Tag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatINR, getCategoryFallbackImage } from "@/lib/utils";
import type { Product } from "@/types/database";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { settings, addToCart, updateQuantity, getItemQuantity } = useStore();
  const shouldReduceMotion = useReducedMotion();
  const cartQty = getItemQuantity(product.id);
  const isAvailable = product.is_available && product.stock_quantity > 0;
  const isLowStock =
    isAvailable && product.stock_quantity <= Math.max(product.min_stock_level, 5);
  const hasDiscount =
    product.compare_at_price !== null &&
    product.compare_at_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.compare_at_price! - product.price) /
          product.compare_at_price!) *
          100
      )
    : 0;

  const imageSrc =
    product.image_url && product.image_url.trim().length > 0
      ? product.image_url
      : getCategoryFallbackImage(product.category?.slug ?? product.category?.name);

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -5,
              rotateX: 2,
              rotateY: -2,
              transition: { type: "spring", stiffness: 280, damping: 22 },
            }
      }
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{ transformPerspective: 1000 }}
      className={cn(
        "group card-3d flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-xl",
        !isAvailable && "opacity-85"
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#faf6ec] to-[#f1e6ca]">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={cn(
            "object-cover transition-transform duration-500 ease-out group-hover:scale-108",
            !isAvailable && "grayscale-[35%]"
          )}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.is_special_offer && (
            <Badge variant="spice" className="shadow-sm">
              <Tag className="h-3 w-3" />
              {hasDiscount && discountPercent > 0
                ? `${discountPercent}% OFF`
                : "Special Offer"}
            </Badge>
          )}
          {product.is_featured && !product.is_special_offer && (
            <Badge variant="gold" className="shadow-sm">
              <Sparkles className="h-3 w-3 text-[#92400e]" />
              Popular
            </Badge>
          )}
        </div>

        {/* Availability Pill */}
        <div className="absolute right-3 top-3">
          {!isAvailable ? (
            <Badge variant="destructive" className="shadow-sm">
              Out of Stock
            </Badge>
          ) : isLowStock ? (
            <Badge variant="warning" className="shadow-sm">
              Only {product.stock_quantity} left
            </Badge>
          ) : (
            <Badge variant="success" className="shadow-sm">
              In Stock
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#b45309]">
            {product.category?.name ?? "Groceries"}
          </span>
          <span className="font-numeric shrink-0 rounded-md border border-[#e4dcc8] bg-[#faf6ec] px-2 py-0.5 text-[11px] font-semibold text-[#14452f]">
            {product.unit}
          </span>
        </div>

        <h3 className="font-serif text-[17px] font-bold text-[#14452f] line-clamp-2 leading-snug tracking-tight">
          {product.name}
        </h3>

        {product.description && (
          <p className="mt-1.5 text-xs leading-relaxed text-[#5c635e] line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="mt-auto pt-4 flex items-end justify-between gap-2 border-t border-[#f2ece0]">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-numeric text-lg font-bold text-[#14452f]">
                {formatINR(product.price)}
              </span>
              {hasDiscount && (
                <span className="font-numeric text-xs text-[#7c827d] line-through">
                  {formatINR(product.compare_at_price!)}
                </span>
              )}
            </div>
            <p className="text-[11px] font-medium text-[#5c635e]">
              per {product.unit}
            </p>
          </div>

          {!settings.is_online ? (
            <Button size="sm" variant="secondary" disabled className="text-xs">
              Store Offline
            </Button>
          ) : !isAvailable ? (
            <Button size="sm" variant="outline" disabled className="text-xs">
              Unavailable
            </Button>
          ) : cartQty > 0 ? (
            <div className="inline-flex items-center rounded-xl border border-[#14452f] bg-[#f5edd6]/60 p-0.5">
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => updateQuantity(product.id, cartQty - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#14452f] hover:bg-white transition cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center text-sm font-bold text-[#14452f]">
                {cartQty}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.name}`}
                disabled={cartQty >= product.stock_quantity}
                onClick={() => updateQuantity(product.id, cartQty + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#14452f] hover:bg-white transition disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={() => addToCart(product, 1)}
              className="rounded-xl"
            >
              <ShoppingBasket className="h-4 w-4" />
              Add
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
