'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { ArrowRight } from 'lucide-react';

export default function PromotionalBanner() {
  const { setActiveView } = useStore();

  return (
    <section className="relative overflow-hidden py-24 border-b border-stone-800">
      {/* Background atelier craftsmanship image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/craftsmanship.jpg"
          alt="Swiss horology atelier"
          className="w-full h-full object-cover object-center filter brightness-40 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090a0c] via-[#090a0c]/85 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-xl space-y-6">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold">
            THE ROYAL SIGNATURE
          </div>

          <h2 className="font-royal text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            ELEVATE EVERY SECOND.
          </h2>

          <p className="text-base text-stone-300 font-light leading-relaxed">
            Find the perfect timepiece for every occasion, from everyday sophistication to unforgettable celebrations. Our specialists coordinate private viewings and insured home delivery worldwide.
          </p>

          <div className="pt-2">
            <button
              onClick={() => {
                setActiveView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-lg shadow-amber-500/20 inline-flex items-center gap-2 group cursor-pointer"
            >
              <span>SHOP THE COLLECTION</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
