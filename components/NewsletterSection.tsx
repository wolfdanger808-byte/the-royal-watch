'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Mail, Check, ArrowRight, ShieldCheck } from 'lucide-react';

export default function NewsletterSection() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please provide a valid client email address.');
      return;
    }
    setSubmitted(true);
    showToast('Welcome to The Royal Circle. Use voucher code ROYAL10 at checkout for 10% off.');
  };

  return (
    <section className="py-20 bg-[#090a0c] border-b border-stone-800 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-3">
          <Mail className="w-3.5 h-3.5" />
          <span>PRIVATE HOROLOGY DISPATCHES</span>
        </div>

        <h2 className="font-royal text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          A ROYAL EXPERIENCE, DELIVERED.
        </h2>

        <p className="text-sm text-stone-400 max-w-xl mx-auto leading-relaxed mb-8">
          Join our private clientele to receive confidential allocation alerts, rare vintage consignments, and bespoke invitations prior to public disclosure.
        </p>

        {submitted ? (
          <div className="p-6 bg-stone-950 border border-amber-500/40 rounded-sm max-w-md mx-auto text-center space-y-2">
            <div className="w-10 h-10 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-royal text-lg font-bold text-white">Privilege Membership Confirmed</h3>
            <p className="text-xs text-stone-300">
              We have dispatched your welcome dispatch. Apply concierge code{' '}
              <span className="font-mono font-bold text-amber-400">ROYAL10</span> for 10% off your initial acquisition.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                placeholder="Enter your private email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-stone-950 border border-stone-800 focus:border-amber-500 text-stone-100 placeholder-stone-500 px-4 py-3 rounded-sm text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer shrink-0 flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-stone-500 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              <span>Discreet privacy assured. Unsubscribe at any time with one click.</span>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
