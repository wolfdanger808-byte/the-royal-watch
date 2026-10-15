'use client';

import React, { useState } from 'react';
import { FAQ_ITEMS } from '@/lib/data';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function FAQView() {
  const { setActiveView } = useStore();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-16 border-b border-stone-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h1 className="font-royal text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Authentication & Acquisition Guidance
          </h1>
          <p className="text-xs text-stone-400 mt-2">
            Essential information regarding verification, international shipping, warranty, and payment protocols.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-stone-950 border border-stone-800 rounded-sm overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-stone-900/40 transition-colors"
                >
                  <span className="font-royal text-base sm:text-lg font-bold text-white flex items-center gap-3">
                    <span className="text-amber-400 text-xs font-mono font-bold">
                      0{idx + 1}.
                    </span>
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-stone-300 border-t border-stone-900 leading-relaxed font-light">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions */}
        <div className="mt-16 bg-stone-950 border border-stone-800 p-8 rounded-sm text-center space-y-4">
          <h3 className="font-royal text-xl font-bold text-white">Have a Specific Horological Query?</h3>
          <p className="text-xs text-stone-400 max-w-md mx-auto">
            Our concierge team is available 24/7 to assist with serial verification, wrist sizing, and custom delivery arrangements.
          </p>
          <button
            onClick={() => setActiveView('contact')}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
          >
            Speak with a Horologist
          </button>
        </div>
      </div>
    </div>
  );
}
