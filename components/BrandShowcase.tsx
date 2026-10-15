'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { LUXURY_BRANDS } from '@/lib/data';
import { ShieldAlert } from 'lucide-react';

export default function BrandShowcase() {
  const { navigateToBrand } = useStore();

  return (
    <section className="py-20 bg-[#090a0c] border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
              MASTERS OF HAUTE HORLOGERIE
            </div>
            <h2 className="font-royal text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Prestige Brand Showcase
            </h2>
          </div>
          <p className="text-xs text-stone-400 max-w-md">
            Click any manufacture to inspect certified new-in-box and verified pre-owned allocations currently secured in our vaults.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {LUXURY_BRANDS.map((brand) => (
            <div
              key={brand.name}
              onClick={() => navigateToBrand(brand.name)}
              className="bg-stone-950 p-6 rounded-sm border border-stone-800/80 hover:border-amber-500/50 hover:bg-stone-900/60 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] text-stone-500 uppercase tracking-widest font-mono block mb-2">
                  {brand.origin}
                </span>
                <h3 className="font-royal text-base sm:text-lg font-bold text-stone-200 group-hover:text-amber-400 transition-colors tracking-wider">
                  {brand.logoText}
                </h3>
                <p className="text-[11px] text-stone-400 mt-2 line-clamp-1">
                  {brand.specialty}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-900 flex items-center justify-between text-[11px] text-amber-500/80 group-hover:text-amber-400">
                <span>View Inventory</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Legal Transparency Disclaimer */}
        <div className="mt-8 p-4 bg-stone-950/60 border border-stone-900 rounded-sm flex items-start gap-3 text-stone-400 text-xs">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-stone-300">Provenance & Integrity Notice:</strong> THE ROYAL WATCH is an independent luxury horology agency and certified pre-owned specialist. All brand names, trademarks, and emblems remain the sole property of their respective manufacturers. Timepieces are authenticated by certified master horologists and accompanied by our 5-Year Royal Warranty.
          </p>
        </div>
      </div>
    </section>
  );
}
