'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { Sparkles } from 'lucide-react';

export default function ToastNotification() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-[#0f1014] text-white border border-amber-500/40 px-5 py-3 rounded-sm shadow-2xl backdrop-blur-md flex items-center gap-3 text-xs max-w-md">
        <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
        <span className="font-medium text-stone-200">{toastMessage}</span>
      </div>
    </div>
  );
}
