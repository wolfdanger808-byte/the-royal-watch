'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { WatchCollection } from '@/lib/types';
import { ArrowUpRight } from 'lucide-react';

interface CollectionItem {
  id: WatchCollection;
  title: string;
  subtitle: string;
  image: string;
  count: string;
}

const COLLECTIONS: CollectionItem[] = [
  {
    id: 'mens',
    title: "Men's Horology",
    subtitle: 'Commanding case dimensions, chronographs & technical calibres.',
    image: '/images/mens_chrono.jpg',
    count: '24 Timepieces'
  },
  {
    id: 'womens',
    title: "Women's High Jewelry",
    subtitle: 'Natural mother-of-pearl, diamond pavé bezels & rose gold bracelets.',
    image: '/images/womens_luxury.jpg',
    count: '16 Timepieces'
  },
  {
    id: 'luxury',
    title: 'Haute Horlogerie & Tourbillons',
    subtitle: 'Complicated movements, skeleton dials & grand complications.',
    image: '/images/royal_hero.jpg',
    count: '12 Vault Pieces'
  },
  {
    id: 'chronograph',
    title: 'Precision Chronographs',
    subtitle: 'Column-wheel timing, tachymeter scales & racing heritage.',
    image: '/images/mens_chrono.jpg',
    count: '18 Timepieces'
  },
  {
    id: 'dress',
    title: 'Classic Dress Watches',
    subtitle: 'Ultra-thin profiles, blued hands & genuine alligator leather.',
    image: '/images/classic_dress.jpg',
    count: '14 Timepieces'
  },
  {
    id: 'sports',
    title: 'Sports & Diver Instruments',
    subtitle: '300M water resistance, ceramic bezels & paramagnetic hairsprings.',
    image: '/images/sports_diver.jpg',
    count: '20 Timepieces'
  },
  {
    id: 'automatic',
    title: 'Automatic Calibres',
    subtitle: 'Self-winding oscillating rotors with extended power reserves.',
    image: '/images/classic_dress.jpg',
    count: '28 Timepieces'
  },
  {
    id: 'limited',
    title: 'Limited Sovereign Editions',
    subtitle: 'Strictly numbered allocations and rare historical executions.',
    image: '/images/craftsmanship.jpg',
    count: '8 Allocations'
  }
];

export default function FeaturedCollections() {
  const { navigateToCollection } = useStore();

  return (
    <section className="py-20 bg-[#090a0c] border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
              CURATED HOROLOGY
            </div>
            <h2 className="font-royal text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Featured Collections
            </h2>
          </div>
          <p className="text-sm text-stone-400 max-w-md">
            Explore dedicated repertoires crafted by the world&apos;s most revered manufactures, calibrated for excellence and distinction.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col) => (
            <div
              key={col.id}
              onClick={() => navigateToCollection(col.id)}
              className="group relative bg-stone-950 border border-stone-800 hover:border-amber-500/50 rounded-sm overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Image with Scrim */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                <span className="absolute top-3 right-3 text-[10px] tracking-wider uppercase font-mono px-2 py-1 bg-stone-900/80 backdrop-blur-md border border-stone-800 text-stone-300 rounded-sm">
                  {col.count}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-royal text-lg font-semibold text-white group-hover:text-amber-400 transition-colors flex items-center justify-between">
                    <span>{col.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>
                  <p className="text-xs text-stone-400 mt-2 line-clamp-2 leading-relaxed">
                    {col.subtitle}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-stone-900 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-widest text-amber-500 font-semibold group-hover:text-amber-300 transition-colors">
                    Shop Collection
                  </span>
                  <span className="text-stone-600 group-hover:text-amber-400 text-xs">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
