'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import ProductCard from './ProductCard';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';

export default function BestsellingSection() {
  const { watches, setActiveView } = useStore();
  const [activeTab, setActiveTab] = useState<'all' | 'chronograph' | 'luxury' | 'sports' | 'automatic'>('all');

  const filteredWatches = watches.filter((w) => {
    if (activeTab === 'all') return true;
    return w.collection === activeTab;
  });

  return (
    <section className="py-20 bg-[#090a0c] border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
              ACQUISITION ESSENTIALS
            </div>
            <h2 className="font-royal text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Bestselling Timepieces
            </h2>
          </div>

          {/* Interactive filter tabs (functional buttons with handlers) */}
          <div className="flex items-center flex-wrap gap-1 p-1 bg-stone-950 border border-stone-800 rounded-sm">
            {(
              [
                { id: 'all', label: 'All Calibres' },
                { id: 'luxury', label: 'Tourbillons' },
                { id: 'chronograph', label: 'Chronographs' },
                { id: 'sports', label: 'Sports & Diver' },
                { id: 'automatic', label: 'Automatic' }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-stone-950 font-bold'
                    : 'text-stone-400 hover:text-stone-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredWatches.slice(0, 8).map((watch) => (
            <ProductCard key={watch.id} watch={watch} />
          ))}
        </div>

        {/* Bottom CTA to Full Catalog */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              setActiveView('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-amber-400 border border-amber-500/30 hover:border-amber-400 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all cursor-pointer group"
          >
            <span>Explore All Vault Allocations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
