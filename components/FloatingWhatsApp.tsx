'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const text = encodeURIComponent(
      'Greetings, I am inquiring with the concierge at THE ROYAL WATCH regarding timepiece allocation and private viewings.'
    );
    window.open(`https://wa.me/923453329653?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={handleClick}
        aria-label="Direct WhatsApp Concierge"
        className="group relative flex items-center gap-3 bg-stone-900/90 hover:bg-stone-900 text-stone-100 border border-amber-500/40 hover:border-amber-400 p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl backdrop-blur-md transition-all duration-300 hover:scale-105 cursor-pointer"
      >
        {/* WhatsApp Icon with gold ring */}
        <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md">
          <MessageSquare className="w-4 h-4 fill-white" />
        </div>

        <div className="hidden sm:block text-left pr-1">
          <span className="text-[10px] text-amber-400 font-mono font-semibold uppercase block leading-none">
            Direct Concierge
          </span>
          <span className="text-xs font-semibold text-white tracking-wide block mt-0.5">
            WhatsApp Live
          </span>
        </div>
      </button>
    </div>
  );
}
