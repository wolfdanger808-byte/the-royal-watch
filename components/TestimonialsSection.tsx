'use client';

import React from 'react';
import { VERIFIED_TESTIMONIALS } from '@/lib/data';
import { Star, CheckCircle2, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-[#070809] border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
            CLIENT EXPERIENCES
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Client Testimonials & Acquisitions
          </h2>
          <p className="text-xs text-stone-400 mt-2">
            Verified collector appraisals and acquisition feedback across our private clientele.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VERIFIED_TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-stone-950 p-6 sm:p-8 rounded-sm border border-stone-800/80 flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-amber-500/20 absolute top-6 right-6 pointer-events-none" />

              <div>
                {/* Rating */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-stone-300 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Attribution */}
              <div className="pt-4 border-t border-stone-900">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-white">{t.name}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-label="Verified Client" />
                </div>
                <div className="text-xs text-stone-400 mt-0.5">
                  {t.role} · {t.location}
                </div>
                <div className="text-[11px] text-amber-500/90 font-mono mt-1">
                  Acquired: {t.watchAcquired} ({t.date})
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
