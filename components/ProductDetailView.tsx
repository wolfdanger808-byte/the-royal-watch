'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingBag,
  Zap,
  Heart,
  ChevronRight,
  Sparkles,
  ArrowLeft,
  Share2
} from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductDetailView() {
  const {
    selectedWatchId,
    watches,
    formatPrice,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setActiveView,
    navigateToProduct,
    showToast
  } = useStore();

  const watch = watches.find((w) => w.id === selectedWatchId) || watches[0];
  const [selectedImage, setSelectedImage] = useState<string>(watch?.image || '');
  const [quantity, setQuantity] = useState(1);
  const [selectedStrap, setSelectedStrap] = useState(watch?.strapMaterial || '');

  if (!watch) return null;

  const wishlisted = isWishlisted(watch.id);
  const hasDiscount = watch.originalPrice && watch.originalPrice > watch.price;
  const currentImage = selectedImage || watch.image;

  // Related watches from same collection or brand
  const relatedWatches = watches
    .filter((w) => w.id !== watch.id && (w.collection === watch.collection || w.brand === watch.brand))
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(watch, quantity, selectedStrap);
    setActiveView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Watch reference link copied to clipboard.');
    }
  };

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-stone-400 mb-8">
          <button
            onClick={() => setActiveView('home')}
            className="hover:text-amber-400 transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
          <button
            onClick={() => setActiveView('shop')}
            className="hover:text-amber-400 transition-colors"
          >
            Catalog
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
          <span className="text-amber-400 truncate max-w-[200px]">{watch.brand}</span>
          <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
          <span className="text-stone-300 truncate max-w-[200px]">{watch.name}</span>
        </div>

        {/* Back button */}
        <button
          onClick={() => setActiveView('shop')}
          className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalog</span>
        </button>

        {/* Main Product Layout (Sticky Left Gallery + Contiguous Purchase Module Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Main Image Showcase */}
            <div className="relative aspect-[4/3] bg-stone-950 border border-stone-800 rounded-sm overflow-hidden shadow-2xl">
              <img
                src={currentImage}
                alt={watch.name}
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {watch.isLimitedEdition && (
                  <span className="text-xs uppercase font-mono tracking-widest px-3 py-1 bg-stone-900/90 border border-amber-500/50 text-amber-400 font-semibold rounded-sm backdrop-blur-md">
                    Limited Allocation
                  </span>
                )}
                <span className="text-xs uppercase font-mono tracking-widest px-3 py-1 bg-stone-900/90 text-stone-300 border border-stone-800 rounded-sm backdrop-blur-md">
                  Ref: {watch.referenceNumber}
                </span>
              </div>

              {/* Share & Wishlist overlay */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={handleShare}
                  aria-label="Share timepiece"
                  className="w-9 h-9 rounded-sm bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white backdrop-blur-md flex items-center justify-center transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(watch.id)}
                  aria-label="Save to Wishlist"
                  className={`w-9 h-9 rounded-sm backdrop-blur-md flex items-center justify-center transition-colors ${
                    wishlisted
                      ? 'bg-amber-500 text-stone-950'
                      : 'bg-stone-900/80 text-stone-300 hover:text-amber-400 hover:bg-stone-800'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {watch.gallery && watch.gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {watch.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-24 h-20 rounded-sm overflow-hidden border shrink-0 transition-all ${
                      currentImage === img
                        ? 'border-amber-400 ring-1 ring-amber-400'
                        : 'border-stone-800 hover:border-stone-600 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${watch.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Horological Craftsmanship Accordion / Details */}
            <div className="pt-8 border-t border-stone-800 space-y-4">
              <h3 className="font-royal text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Horological Integrity & Atelier Notes</span>
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed font-light">
                {watch.craftsmanshipDetails}
              </p>
            </div>
          </div>

          {/* Right Contiguous Purchase Module (5 cols) */}
          <div className="lg:col-span-5 bg-stone-950 p-6 sm:p-8 border border-stone-800 rounded-sm space-y-6 lg:sticky lg:top-28">
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-amber-500 font-semibold mb-2">
                <span>{watch.brand}</span>
                <span>{watch.movement}</span>
              </div>

              <h1 className="font-royal text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {watch.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3 text-xs text-stone-400">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="font-semibold text-stone-200">{watch.rating.toFixed(1)}</span>
                <span>({watch.reviewCount} verified client reviews)</span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-emerald-400 font-medium">In Vault</span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="pt-4 border-t border-stone-900">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-extrabold text-amber-400">
                  {formatPrice(watch.price)}
                </span>
                {hasDiscount && (
                  <span className="font-mono text-base text-stone-500 line-through">
                    {formatPrice(watch.originalPrice!)}
                  </span>
                )}
              </div>
              <div className="text-xs text-stone-400 mt-1">
                Prices inclusive of international customs duty, insurance, and certification fees.
              </div>
            </div>

            {/* Availability */}
            <div className="p-3 bg-stone-900/60 border border-stone-800 rounded-sm flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-stone-200 font-medium">
                  {watch.stock <= 2
                    ? `Rare Vault Allocation — Only ${watch.stock} Remaining`
                    : 'Available in Vault — Dispatches within 24 Hours'}
                </span>
              </div>
            </div>

            {/* Strap / Bracelet Selection */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium">
                Strap Configuration:
              </label>
              <div className="p-2.5 bg-stone-900 border border-stone-800 rounded-sm text-xs text-stone-200">
                {watch.strapMaterial}
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-800 bg-stone-900 rounded-sm text-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-2.5 text-stone-400 hover:text-white"
                  >
                    -
                  </button>
                  <span className="px-4 py-2.5 font-mono font-bold text-white text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(watch.stock, quantity + 1))}
                    className="px-3.5 py-2.5 text-stone-400 hover:text-white"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(watch, quantity, selectedStrap)}
                  className="flex-1 py-3 bg-stone-900 hover:bg-stone-800 text-stone-100 border border-amber-500/40 hover:border-amber-400 font-bold text-xs uppercase tracking-widest rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-400" />
                  <span>Add to Royal Cart</span>
                </button>
              </div>

              {/* Buy Now Direct Button */}
              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-stone-950" />
                <span>Buy Now with White-Glove Dispatch</span>
              </button>
            </div>

            {/* Trust Assurances */}
            <div className="space-y-3 pt-4 border-t border-stone-900 text-xs text-stone-400">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-stone-200 block">5-Year Royal Warranty</span>
                  <span>Covers movement accuracy, water-resistance seals, and chronometer rate.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-stone-200 block">Insured Armored Courier</span>
                  <span>Complimentary on allocations over $5,000. Hand-delivered to your door.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <RotateCcw className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-stone-200 block">14-Day Vault Return Policy</span>
                  <span>100% full refund guarantee if security seals remain intact.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Horological Specifications Table */}
        <div className="mt-16 pt-12 border-t border-stone-800">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-royal text-2xl font-bold text-white mb-6 text-center">
              Technical Horology Specifications
            </h2>

            <div className="bg-stone-950 border border-stone-800 rounded-sm divide-y divide-stone-900 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Model Reference</span>
                <span className="sm:col-span-2 text-stone-200 font-mono font-semibold">
                  {watch.referenceNumber}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Manufacture / Brand</span>
                <span className="sm:col-span-2 text-amber-400 font-medium">
                  {watch.brand}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Movement Calibre</span>
                <span className="sm:col-span-2 text-stone-200">
                  {watch.movement} (Swiss-Engineered escapement)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Case Diameter & Thickness</span>
                <span className="sm:col-span-2 text-stone-200">
                  {watch.caseSize} diameter
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Case Metallurgy</span>
                <span className="sm:col-span-2 text-stone-200">
                  {watch.caseMaterial}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Dial Finish</span>
                <span className="sm:col-span-2 text-stone-200">
                  {watch.dialColor}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Strap / Clasp</span>
                <span className="sm:col-span-2 text-stone-200">
                  {watch.strapMaterial}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Water Resistance</span>
                <span className="sm:col-span-2 text-stone-200">
                  {watch.waterResistance}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Crystal</span>
                <span className="sm:col-span-2 text-stone-200">
                  {watch.crystal}
                </span>
              </div>
              {watch.powerReserve && (
                <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                  <span className="text-stone-400 font-medium">Power Reserve</span>
                  <span className="sm:col-span-2 text-stone-200 font-mono">
                    {watch.powerReserve}
                  </span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-3 p-4">
                <span className="text-stone-400 font-medium">Warranty Certificate</span>
                <span className="sm:col-span-2 text-emerald-400 font-medium">
                  {watch.warranty}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Timepieces */}
        {relatedWatches.length > 0 && (
          <div className="mt-20 pt-12 border-t border-stone-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold block">
                  HOROLOGICAL AFFINITIES
                </span>
                <h3 className="font-royal text-2xl font-bold text-white">
                  Related Timepieces from the Vault
                </h3>
              </div>
              <button
                onClick={() => setActiveView('shop')}
                className="text-xs text-amber-400 hover:text-amber-300 transition-colors"
              >
                View Full Catalog →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedWatches.map((rel) => (
                <ProductCard key={rel.id} watch={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
