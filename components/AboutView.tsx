'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { ShieldCheck, Award, Sparkles, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutView() {
  const { setActiveView } = useStore();

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-16 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Hero Section of Story */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold bg-amber-950/40 border border-amber-500/20 px-3.5 py-1.5 rounded-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HERITAGE OF HIGH HOROLOGY</span>
          </div>

          <h1 className="font-royal text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Curators of Precision. Guardians of Provenance.
          </h1>

          <p className="text-base text-stone-300 font-light leading-relaxed">
            THE ROYAL WATCH was established with a singular devotion: to bridge discerning patrons with the zenith of Swiss Haute Horlogerie through uncompromised provenance, rigorous laboratory testing, and sovereign concierge care.
          </p>
        </div>

        {/* 2-Column Story Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative border border-stone-800 rounded-sm overflow-hidden shadow-2xl">
              <img
                src="/images/craftsmanship.jpg"
                alt="Master Swiss watchmaker at work"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-stone-900/90 backdrop-blur-md border border-stone-800 rounded-sm">
                <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400 block font-semibold">
                  Independent Horology Laboratory
                </span>
                <span className="text-xs text-stone-300">
                  Every escapement, bridge, and gear train is physically verified on Swiss Witschi chronometric acoustic instruments.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold">
              OUR MISSION & VALUES
            </div>

            <h2 className="font-royal text-3xl font-bold text-white tracking-tight">
              Every Second Deserves Royalty.
            </h2>

            <p className="text-sm text-stone-300 leading-relaxed font-light">
              In an era of fleeting trends, a mechanical timepiece remains one of the few physical manifestations of eternal human ingenuity. It stores time not through silicon, but through coiled springs, ruby jewels, and balances oscillating in harmonic balance.
            </p>

            <div className="space-y-4 pt-2 text-xs">
              <div className="flex items-start gap-3 p-4 bg-stone-950 border border-stone-800 rounded-sm">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-white text-sm">Absolute Provenance & Non-Compromise</h3>
                  <p className="text-stone-400 mt-1 leading-relaxed">
                    We never speculate. Every allocation is sourced directly through verified authorized partners, official European boutiques, and vetted private collections with complete archival records.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-stone-950 border border-stone-800 rounded-sm">
                <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-white text-sm">Chronometric Calibration Guarantee</h3>
                  <p className="text-stone-400 mt-1 leading-relaxed">
                    Before any timepiece leaves our vault, it undergoes a 72-hour power reserve and amplitude test, ensuring timekeeping within chronometer tolerances (-1/+2 seconds per day).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-stone-950 border border-stone-800 rounded-sm">
                <Compass className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-white text-sm">Sovereign White-Glove Handover</h3>
                  <p className="text-stone-400 mt-1 leading-relaxed">
                    Armored high-security transit ensures confidential delivery to your home, office, or private viewing salon in Zurich, Geneva, Dubai, and Karachi.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  setActiveView('shop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>Explore the Royal Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
