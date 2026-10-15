'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { X, Star, ShoppingBag, ShieldCheck, ArrowRight, Heart } from 'lucide-react';

export default function QuickViewModal() {
  const {
    quickViewWatch,
    setQuickViewWatch,
    formatPrice,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigateToProduct
  } = useStore();

  const [quantity, setQuantity] = useState(1);

  if (!quickViewWatch) return null;

  const wishlisted = isWishlisted(quickViewWatch.id);
  const hasDiscount = quickViewWatch.originalPrice && quickViewWatch.originalPrice > quickViewWatch.price;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl bg-[#0e0f13] border border-stone-800 rounded-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewWatch(null)}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Image */}
          <div className="relative aspect-square md:aspect-auto bg-stone-950 overflow-hidden">
            <img
              src={quickViewWatch.image}
              alt={quickViewWatch.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f13]/80 via-transparent to-transparent md:hidden" />
          </div>

          {/* Right Content */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-amber-500 font-semibold font-mono">
                  {quickViewWatch.brand}
                </span>
                <span className="text-xs text-stone-500 font-mono">
                  Ref: {quickViewWatch.referenceNumber}
                </span>
              </div>

              <h3 className="font-royal text-xl sm:text-2xl font-bold text-white">
                {quickViewWatch.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 text-xs text-stone-400">
                <div className="flex text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <span className="font-semibold text-stone-200">{quickViewWatch.rating.toFixed(1)}</span>
                <span>({quickViewWatch.reviewCount} reviews)</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400 font-medium">Verified Authentic</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="font-mono text-2xl font-bold text-amber-400">
                  {formatPrice(quickViewWatch.price)}
                </span>
                {hasDiscount && (
                  <span className="font-mono text-sm text-stone-500 line-through">
                    {formatPrice(quickViewWatch.originalPrice!)}
                  </span>
                )}
              </div>

              <p className="text-xs text-stone-300 line-clamp-3 leading-relaxed">
                {quickViewWatch.description}
              </p>

              {/* Key Specs Pill */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-800 text-[11px]">
                <div>
                  <span className="text-stone-500 block">Movement:</span>
                  <span className="text-stone-200 font-medium">{quickViewWatch.movement}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">Case Diameter:</span>
                  <span className="text-stone-200 font-medium">{quickViewWatch.caseSize}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">Material:</span>
                  <span className="text-stone-200 font-medium truncate block">{quickViewWatch.caseMaterial}</span>
                </div>
                <div>
                  <span className="text-stone-500 block">Water Resistance:</span>
                  <span className="text-stone-200 font-medium">{quickViewWatch.waterResistance}</span>
                </div>
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-3 pt-3 border-t border-stone-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-800 bg-stone-900 rounded-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-stone-400 hover:text-white"
                  >
                    -
                  </button>
                  <span className="px-3 py-2 text-xs font-mono font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(quickViewWatch.stock, quantity + 1))}
                    className="px-3 py-2 text-stone-400 hover:text-white"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(quickViewWatch, quantity);
                    setQuickViewWatch(null);
                  }}
                  className="flex-1 py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Royal Cart</span>
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewWatch.id)}
                  aria-label="Wishlist"
                  className={`p-2.5 border rounded-sm transition-colors ${
                    wishlisted
                      ? 'bg-amber-500 border-amber-500 text-stone-950'
                      : 'border-stone-800 bg-stone-900 text-stone-300 hover:text-amber-400'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => {
                  navigateToProduct(quickViewWatch.id);
                  setQuickViewWatch(null);
                }}
                className="w-full text-center text-xs text-stone-400 hover:text-amber-400 transition-colors flex items-center justify-center gap-1 pt-1"
              >
                <span>View Full Specifications & Provenance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
