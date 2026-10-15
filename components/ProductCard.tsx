'use client';

import React from 'react';
import { Watch } from '@/lib/types';
import { useStore } from '@/lib/store';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';

interface ProductCardProps {
  watch: Watch;
}

export default function ProductCard({ watch }: ProductCardProps) {
  const {
    formatPrice,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigateToProduct,
    setQuickViewWatch
  } = useStore();

  const wishlisted = isWishlisted(watch.id);
  const hasDiscount = watch.originalPrice && watch.originalPrice > watch.price;

  return (
    <div className="group relative bg-stone-950 border border-stone-800 hover:border-amber-500/40 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5">
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900 cursor-pointer" onClick={() => navigateToProduct(watch.id)}>
        <img
          src={watch.image}
          alt={watch.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent pointer-events-none" />

        {/* Availability / Tag Indicator (Discrete text, no pill badges) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 pointer-events-none">
          {watch.isLimitedEdition && (
            <span className="text-[10px] tracking-widest uppercase font-mono px-2 py-0.5 bg-stone-900/90 border border-amber-500/40 text-amber-400 font-semibold rounded-sm">
              Limited Allocation
            </span>
          )}
          {hasDiscount && (
            <span className="text-[10px] tracking-widest uppercase font-mono px-2 py-0.5 bg-amber-600/90 text-white font-semibold rounded-sm">
              Privilege Offer
            </span>
          )}
        </div>

        {/* Action Buttons Top Right */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(watch.id);
            }}
            aria-label={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            className={`w-8 h-8 rounded-sm backdrop-blur-md flex items-center justify-center transition-all ${
              wishlisted
                ? 'bg-amber-500 text-stone-950'
                : 'bg-stone-900/80 text-stone-300 hover:text-amber-400 hover:bg-stone-900'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-stone-950' : ''}`} />
          </button>

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewWatch(watch);
            }}
            aria-label="Quick inspect"
            className="w-8 h-8 rounded-sm bg-stone-900/80 hover:bg-stone-900 text-stone-300 hover:text-amber-400 backdrop-blur-md flex items-center justify-center transition-all"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          {/* Brand & Reference */}
          <div className="flex items-center justify-between text-[11px] text-stone-400 uppercase tracking-widest mb-1.5">
            <span className="text-amber-500 font-semibold">{watch.brand}</span>
            <span className="font-mono text-stone-500">{watch.movement}</span>
          </div>

          {/* Watch Title */}
          <h3
            onClick={() => navigateToProduct(watch.id)}
            className="font-royal text-base font-semibold text-white hover:text-amber-400 transition-colors cursor-pointer line-clamp-1"
          >
            {watch.name}
          </h3>

          {/* Specs Snippet */}
          <div className="text-xs text-stone-400 mt-1 flex items-center gap-2">
            <span>{watch.caseSize}</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span className="truncate max-w-[140px]">{watch.caseMaterial}</span>
          </div>

          {/* Genuine Rating & Review Count */}
          <div className="flex items-center gap-1.5 mt-2.5 text-xs text-stone-400">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-semibold text-stone-200">{watch.rating.toFixed(1)}</span>
            <span className="text-stone-500">({watch.reviewCount} verified)</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span className="text-[11px] text-stone-400">
              {watch.stock <= 2 ? (
                <span className="text-amber-400 font-medium">Only {watch.stock} in Vault</span>
              ) : (
                <span className="text-stone-400">In Stock</span>
              )}
            </span>
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="mt-5 pt-4 border-t border-stone-900 flex items-center justify-between gap-3">
          <div>
            <div className="font-mono text-base font-bold text-amber-400">
              {formatPrice(watch.price)}
            </div>
            {hasDiscount && (
              <div className="font-mono text-xs text-stone-500 line-through">
                {formatPrice(watch.originalPrice!)}
              </div>
            )}
          </div>

          <button
            onClick={() => addToCart(watch, 1)}
            className="px-3.5 py-2 bg-stone-900 hover:bg-amber-500 text-stone-200 hover:text-stone-950 border border-stone-800 hover:border-amber-500 text-xs font-semibold tracking-wider uppercase rounded-sm transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
