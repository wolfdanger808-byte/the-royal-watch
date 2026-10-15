'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { Heart, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';

export default function WishlistView() {
  const {
    wishlist,
    watches,
    toggleWishlist,
    addToCart,
    formatPrice,
    setActiveView,
    navigateToProduct
  } = useStore();

  const wishlistedWatches = watches.filter((w) => wishlist.includes(w.id));

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-12 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-1">
              PATRON RESERVES
            </div>
            <h1 className="font-royal text-3xl font-bold text-white tracking-tight">
              Curated Wishlist ({wishlistedWatches.length})
            </h1>
          </div>
          <button
            onClick={() => setActiveView('shop')}
            className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Catalog</span>
          </button>
        </div>

        {wishlistedWatches.length === 0 ? (
          <div className="bg-stone-950 border border-stone-800 p-12 text-center rounded-sm space-y-4 max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-500 mx-auto">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-royal text-xl font-bold text-white">Your Wishlist is Empty</h3>
            <p className="text-xs text-stone-400 leading-relaxed">
              Explore our boutique catalog and tap the heart icon on any timepiece to save it for private inspection.
            </p>
            <button
              onClick={() => setActiveView('shop')}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
            >
              Explore Timepieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedWatches.map((watch) => (
              <div
                key={watch.id}
                className="bg-stone-950 border border-stone-800 hover:border-amber-500/40 rounded-sm overflow-hidden flex flex-col justify-between transition-all"
              >
                <div
                  className="relative aspect-[4/3] bg-stone-900 overflow-hidden cursor-pointer"
                  onClick={() => navigateToProduct(watch.id)}
                >
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(watch.id);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-stone-900/80 hover:bg-red-500/80 text-white flex items-center justify-center transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 font-semibold block mb-1">
                      {watch.brand}
                    </span>
                    <h3
                      onClick={() => navigateToProduct(watch.id)}
                      className="font-royal text-base font-semibold text-white hover:text-amber-400 transition-colors cursor-pointer line-clamp-1"
                    >
                      {watch.name}
                    </h3>
                    <div className="text-xs text-stone-400 mt-1">
                      {watch.movement} · {watch.caseSize}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-900 flex items-center justify-between">
                    <span className="font-mono text-base font-bold text-amber-400">
                      {formatPrice(watch.price)}
                    </span>
                    <button
                      onClick={() => addToCart(watch, 1)}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
