'use client';

import React, { useState, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { WatchCollection, WatchMovement } from '@/lib/types';
import ProductCard from './ProductCard';
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCcw,
  Star,
  ShoppingBag,
  Heart
} from 'lucide-react';

export default function ShopCatalogView() {
  const {
    watches,
    selectedCollectionFilter,
    setSelectedCollectionFilter,
    selectedBrandFilter,
    setSelectedBrandFilter,
    formatPrice,
    addToCart,
    navigateToProduct,
    toggleWishlist,
    isWishlisted
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovement, setSelectedMovement] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(80000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Extract unique brands from current catalog
  const availableBrands = useMemo(() => {
    return Array.from(new Set(watches.map((w) => w.brand))).sort();
  }, [watches]);

  // Filtering logic
  const filteredWatches = useMemo(() => {
    return watches
      .filter((w) => {
        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            w.name.toLowerCase().includes(q) ||
            w.brand.toLowerCase().includes(q) ||
            w.referenceNumber.toLowerCase().includes(q) ||
            w.movement.toLowerCase().includes(q);
          if (!matches) return false;
        }

        // Collection
        if (selectedCollectionFilter && w.collection !== selectedCollectionFilter) {
          return false;
        }

        // Brand
        if (selectedBrandFilter && w.brand !== selectedBrandFilter) {
          return false;
        }

        // Movement
        if (selectedMovement !== 'all' && w.movement !== selectedMovement) {
          return false;
        }

        // Price
        if (w.price > maxPrice) {
          return false;
        }

        // Stock
        if (inStockOnly && w.stock <= 0) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return 0; // featured default
      });
  }, [
    watches,
    searchQuery,
    selectedCollectionFilter,
    selectedBrandFilter,
    selectedMovement,
    maxPrice,
    inStockOnly,
    sortBy
  ]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCollectionFilter(null);
    setSelectedBrandFilter(null);
    setSelectedMovement('all');
    setMaxPrice(80000);
    setInStockOnly(false);
    setSortBy('featured');
  };

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-10 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Catalog Banner */}
        <div className="mb-10 text-center sm:text-left border-b border-stone-800 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
              SWISS MASTER HOROLOGY
            </div>
            <h1 className="font-royal text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Boutique Watch Catalog
            </h1>
            <p className="text-xs text-stone-400 mt-2 max-w-xl">
              Authentic Swiss timepieces, complicated mechanical calibres, and rare collector editions preserved in climate-controlled vaults.
            </p>
          </div>

          <div className="flex items-center gap-3 self-center sm:self-auto text-xs font-mono text-stone-400">
            <span>Showing {filteredWatches.length} of {watches.length} Allocations</span>
          </div>
        </div>

        {/* Main Grid: Filters Sidebar + Catalog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Left Filter Sidebar (1 col) */}
          <aside className="bg-stone-950 p-6 border border-stone-800 rounded-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800">
              <span className="font-royal text-sm font-bold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                <span>Refine Catalog</span>
              </span>
              <button
                onClick={handleResetFilters}
                className="text-[11px] text-stone-500 hover:text-amber-400 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium">
                Search Model / Ref
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="e.g. Tourbillon, Submariner..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-xs text-stone-100 rounded-sm pl-9 pr-3 py-2.5 focus:outline-none"
                />
              </div>
            </div>

            {/* Collection Filter */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium">
                Collection
              </label>
              <div className="space-y-1 text-xs">
                <button
                  onClick={() => setSelectedCollectionFilter(null)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-sm transition-colors ${
                    !selectedCollectionFilter
                      ? 'bg-amber-500/20 text-amber-300 font-semibold border-l-2 border-amber-400'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  All Collections
                </button>
                {(
                  [
                    { id: 'luxury', label: 'Haute Horlogerie & Tourbillons' },
                    { id: 'chronograph', label: 'Chronographs' },
                    { id: 'sports', label: 'Sports & Divers' },
                    { id: 'dress', label: 'Classic Dress' },
                    { id: 'automatic', label: 'Automatic' },
                    { id: 'womens', label: "Women's Jewelry" },
                    { id: 'mens', label: "Men's Luxury" }
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCollectionFilter(c.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-sm transition-colors ${
                      selectedCollectionFilter === c.id
                        ? 'bg-amber-500/20 text-amber-300 font-semibold border-l-2 border-amber-400'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium">
                Manufacture Brand
              </label>
              <div className="space-y-1 text-xs max-h-48 overflow-y-auto pr-1">
                <button
                  onClick={() => setSelectedBrandFilter(null)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-sm transition-colors ${
                    !selectedBrandFilter
                      ? 'bg-amber-500/20 text-amber-300 font-semibold border-l-2 border-amber-400'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  All Brands
                </button>
                {availableBrands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrandFilter(b)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-sm transition-colors ${
                      selectedBrandFilter === b
                        ? 'bg-amber-500/20 text-amber-300 font-semibold border-l-2 border-amber-400'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Movement Type */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium">
                Movement Calibre
              </label>
              <div className="space-y-1 text-xs">
                {[
                  { id: 'all', label: 'All Movements' },
                  { id: 'Automatic', label: 'Automatic Self-Winding' },
                  { id: 'Manual Mechanical', label: 'Manual Mechanical' },
                  { id: 'High-Precision Quartz', label: 'High-Precision Quartz' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMovement(m.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-sm transition-colors ${
                      selectedMovement === m.id
                        ? 'bg-amber-500/20 text-amber-300 font-semibold border-l-2 border-amber-400'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price Slider */}
            <div>
              <div className="flex justify-between text-xs text-stone-400 mb-2">
                <span className="uppercase tracking-wider font-medium">Max Price</span>
                <span className="font-mono text-amber-400 font-bold">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="80000"
                step="2500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-amber-500 bg-stone-900 cursor-pointer"
              />
            </div>

            {/* In-Stock Toggle */}
            <div className="pt-2 border-t border-stone-800">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-stone-300">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="rounded border-stone-800 text-amber-500 focus:ring-0 bg-stone-900"
                />
                <span>Vault Stock Available Only</span>
              </label>
            </div>
          </aside>

          {/* Right Product Grid Area (3 cols) */}
          <main className="lg:col-span-3 space-y-6">
            {/* Control Bar: Sorting + View Mode */}
            <div className="bg-stone-950 p-4 border border-stone-800 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-xs text-stone-400 uppercase tracking-wider font-medium">
                  Sort By:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-stone-900 border border-stone-800 text-xs text-stone-200 px-3 py-2 rounded-sm focus:outline-none focus:border-amber-500"
                >
                  <option value="featured">Vault Spotlight (Featured)</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Client Rating</option>
                  <option value="newest">Newest Allocations</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-1 bg-stone-900 p-1 rounded-sm border border-stone-800 self-end sm:self-auto">
                <button
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-sm transition-colors ${
                    viewMode === 'grid' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-1.5 rounded-sm transition-colors ${
                    viewMode === 'list' ? 'bg-stone-800 text-amber-400' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Empty State */}
            {filteredWatches.length === 0 ? (
              <div className="bg-stone-950 border border-stone-800 p-12 text-center rounded-sm space-y-4">
                <p className="font-royal text-xl text-white">No Timepieces Match Your Selected Criteria</p>
                <p className="text-xs text-stone-400 max-w-md mx-auto">
                  Try adjusting your price range, clearing brand filters, or resetting your search query to see all vault inventory.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              /* Grid Layout */
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredWatches.map((watch) => (
                  <ProductCard key={watch.id} watch={watch} />
                ))}
              </div>
            ) : (
              /* List Layout */
              <div className="space-y-4">
                {filteredWatches.map((watch) => {
                  const wishlisted = isWishlisted(watch.id);
                  return (
                    <div
                      key={watch.id}
                      className="bg-stone-950 border border-stone-800 hover:border-amber-500/40 p-4 sm:p-5 rounded-sm flex flex-col sm:flex-row gap-6 items-center justify-between transition-all"
                    >
                      <div className="flex items-center gap-4 w-full sm:w-auto">
                        <img
                          src={watch.image}
                          alt={watch.name}
                          className="w-24 h-24 object-cover rounded-sm border border-stone-800 shrink-0 cursor-pointer"
                          onClick={() => navigateToProduct(watch.id)}
                        />
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 font-semibold block">
                            {watch.brand}
                          </span>
                          <h3
                            onClick={() => navigateToProduct(watch.id)}
                            className="font-royal text-lg font-bold text-white hover:text-amber-400 cursor-pointer transition-colors"
                          >
                            {watch.name}
                          </h3>
                          <p className="text-xs text-stone-400 mt-1 line-clamp-1 max-w-md">
                            {watch.description}
                          </p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-stone-400">
                            <span>{watch.movement}</span>
                            <span>·</span>
                            <span>{watch.caseSize}</span>
                            <span>·</span>
                            <span className="text-emerald-400">In Stock ({watch.stock})</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-900 gap-3">
                        <div className="text-right">
                          <span className="font-mono text-xl font-bold text-amber-400 block">
                            {formatPrice(watch.price)}
                          </span>
                          {watch.originalPrice && (
                            <span className="font-mono text-xs text-stone-500 line-through">
                              {formatPrice(watch.originalPrice)}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleWishlist(watch.id)}
                            className={`p-2 rounded-sm border transition-colors ${
                              wishlisted
                                ? 'bg-amber-500 border-amber-500 text-stone-950'
                                : 'border-stone-800 bg-stone-900 text-stone-300 hover:text-amber-400'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => addToCart(watch, 1)}
                            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
