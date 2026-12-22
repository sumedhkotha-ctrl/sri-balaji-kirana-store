"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.25 }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-[#e4dcc8] bg-white shadow-xs transition-all hover:shadow-md hover:border-[#d4a017]/60",
        !isAvailable && "opacity-85"
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden bg-[#faf6ec]">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className={cn(
            "object-cover transition-transform duration-300 group-hover:scale-105",
            !isAvailable && "grayscale-[35%]"
          )}
        />

        {/* Badges */}
        <div className="absolute left-2 top-2 sm:left-3 sm:top-3 flex flex-col sm:flex-row flex-wrap gap-1 sm:gap-1.5">
          {(product.is_special_offer || (hasDiscount && discountPercent > 0)) && (
            <Badge
              variant="gold"
              className="px-1.5 py-0.5 text-[10px] sm:px-2.5 sm:text-xs shadow-xs"
            >
              <Tag className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              {hasDiscount && discountPercent > 0
                ? `${discountPercent}% OFF`
                : "Offer"}
            </Badge>
          )}
          {product.is_featured && (
            <Badge
              variant="default"
              className="hidden sm:inline-flex shadow-xs"
            >
              <Sparkles className="h-3 w-3 text-[#e5c158]" />
              Best Seller
            </Badge>
          )}
        </div>

        {/* Availability Pill */}
        <div className="absolute right-2 top-2 sm:right-3 sm:top-3">
          {!isAvailable ? (
            <Badge
              variant="destructive"
              className="px-1.5 py-0.5 text-[10px] sm:px-2.5 sm:text-xs shadow-xs"
            >
              Out of Stock
            </Badge>
          ) : isLowStock ? (
            <Badge
              variant="warning"
              className="px-1.5 py-0.5 text-[10px] sm:px-2.5 sm:text-xs shadow-xs"
            >
              {product.stock_quantity} left
            </Badge>
          ) : (
            <Badge
              variant="success"
              className="hidden sm:inline-flex shadow-xs"
            >
              In Stock
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <div className="mb-1 flex items-center justify-between gap-1.5">
          <span className="truncate text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#6b5a2b]">
            {product.category?.name ?? "Groceries"}
          </span>
          <span className="shrink-0 rounded-md bg-[#f5edd6] px-1.5 py-0.5 text-[10px] sm:px-2 sm:text-xs font-semibold text-[#14452f]">
            {product.unit}
          </span>
        </div>

        <h3 className="text-[13px] sm:text-base font-bold text-[#1f2421] line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {product.description && (
          <p className="mt-1 hidden sm:line-clamp-2 text-xs text-[#5c635e]">
            {product.description}
          </p>
        )}

        <div className="mt-auto pt-2.5 sm:pt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-t border-[#f2ece0]">
          <div>
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="font-numeric text-base sm:text-lg font-extrabold text-[#14452f]">
                {formatINR(product.price)}
              </span>
              {hasDiscount && (
                <span className="font-numeric text-[11px] sm:text-xs text-[#7c827d] line-through">
                  {formatINR(product.compare_at_price!)}
                </span>
              )}
            </div>
            <p className="text-[10px] sm:text-[11px] text-[#5c635e]">
              per {product.unit}
            </p>
          </div>

          {!settings.is_online ? (
            <Button
              size="sm"
              variant="secondary"
              disabled
              className="w-full sm:w-auto text-xs"
            >
              Offline
            </Button>
          ) : !isAvailable ? (
            <Button
              size="sm"
              variant="outline"
              disabled
              className="w-full sm:w-auto text-xs"
            >
              Unavailable
            </Button>
          ) : cartQty > 0 ? (
            <div className="inline-flex w-full sm:w-auto items-center justify-between sm:justify-center rounded-xl border border-[#14452f] bg-[#f5edd6]/60 p-0.5">
              <button
                type="button"
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => updateQuantity(product.id, cartQty - 1)}
                className="flex h-8 w-9 sm:w-8 items-center justify-center rounded-lg text-[#14452f] hover:bg-white active:scale-95 transition cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-numeric min-w-7 text-center text-sm font-bold text-[#14452f]">
                {cartQty}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${product.name}`}
                disabled={cartQty >= product.stock_quantity}
                onClick={() => updateQuantity(product.id, cartQty + 1)}
                className="flex h-8 w-9 sm:w-8 items-center justify-center rounded-lg text-[#14452f] hover:bg-white active:scale-95 transition disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={() => addToCart(product, 1)}
              className="w-full sm:w-auto rounded-xl active:scale-95 transition"
            >
              <ShoppingBasket className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Add
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
