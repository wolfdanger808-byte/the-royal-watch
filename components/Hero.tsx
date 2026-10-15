'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { Shield, Sparkles, Award, ArrowRight, Clock } from 'lucide-react';

export default function Hero() {
  const { setActiveView, navigateToProduct } = useStore();

  return (
    <section className="relative overflow-hidden bg-[#090a0c] pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-stone-800">
      {/* Subtle Golden Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-amber-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Copy (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400/90 font-medium bg-amber-950/40 border border-amber-500/20 px-3.5 py-1.5 rounded-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Haute Horlogerie & Curated Swiss Allocations</span>
            </div>

            <h1 className="font-royal text-4xl sm:text-5xl lg:text-6xl text-white font-extrabold tracking-tight leading-[1.1] text-balance">
              TIMELESS ELEGANCE.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 block mt-1">
                ROYAL PRECISION.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Discover exceptional timepieces that define your style, ambition, and legacy. Every Second Deserves Royalty.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => {
                  setActiveView('shop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  setActiveView('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 bg-stone-900 hover:bg-stone-800 text-stone-200 hover:text-white border border-stone-700/80 font-semibold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer"
              >
                DISCOVER OUR STORY
              </button>
            </div>

            {/* Trust Markers Bar */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-stone-800/80 text-left">
              <div>
                <div className="text-xs font-semibold text-stone-200 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  <span>100% Certified</span>
                </div>
                <div className="text-[11px] text-stone-400 mt-0.5">
                  Multi-point Swiss inspection
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-stone-200 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>5-Year Warranty</span>
                </div>
                <div className="text-[11px] text-stone-400 mt-0.5">
                  Full chronometric guarantee
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <div className="text-xs font-semibold text-stone-200 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>White-Glove Delivery</span>
                </div>
                <div className="text-[11px] text-stone-400 mt-0.5">
                  Armored transit & insured
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Showcase Watch Image (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none group">
              {/* Outer decorative gold bezel frame */}
              <div className="absolute -inset-1 rounded-sm bg-gradient-to-b from-amber-500/30 via-stone-800 to-transparent blur-sm group-hover:from-amber-400/40 transition-all duration-500" />

              <div className="relative bg-stone-950 border border-stone-800 rounded-sm overflow-hidden shadow-2xl">
                <img
                  src="/images/royal_hero.jpg"
                  alt="Sovereign Grand Tourbillon"
                  className="w-full h-[400px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Scrim overlay with badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Direct Action Badge on Image */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-stone-900/90 backdrop-blur-md border border-stone-800 rounded-sm flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-amber-400 block font-semibold">
                      Spotlight Allocation
                    </span>
                    <h2 className="text-sm font-semibold text-white truncate max-w-[200px]">
                      Sovereign Grand Tourbillon
                    </h2>
                    <span className="text-xs text-stone-400 font-mono">18K Solid Gold · Hand-Finished</span>
                  </div>

                  <button
                    onClick={() => navigateToProduct('trw-skeleton-tourbillon')}
                    className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-[11px] tracking-wider uppercase rounded-sm transition-colors cursor-pointer shrink-0"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
