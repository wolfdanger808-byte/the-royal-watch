'use client';

import React from 'react';
import { ShieldCheck, Sparkles, Lock, Truck, Headphones, RotateCcw } from 'lucide-react';

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Authenticity Verification',
    description:
      'Every timepiece undergoes microscopic verification of serial engravings, movement bridge finishing, and casing metallurgy against Swiss manufacture records.'
  },
  {
    icon: Sparkles,
    title: 'Quality-Assured Timepieces',
    description:
      'Rigorous testing on Swiss digital timing machines to ensure chronometric rate accuracy (-1/+2 sec/day) and full pressure water-resistance integrity.'
  },
  {
    icon: Lock,
    title: 'Secure Payment Options',
    description:
      'Bank wire with IBAN verification, 256-bit encrypted card processing, and Cash on Delivery with phone confirmation for domestic deliveries in Pakistan.'
  },
  {
    icon: Truck,
    title: 'White-Glove Armored Transit',
    description:
      'High-security tamper-sealed vault shipments with 100% full marine replacement insurance and direct in-person handover.'
  },
  {
    icon: Headphones,
    title: 'Personal Horology Concierge',
    description:
      'Direct WhatsApp and telephone access to our dedicated horologists for allocation advice, bespoke sizing, and servicing guidance.'
  },
  {
    icon: RotateCcw,
    title: '14-Day Vault Return Policy',
    description:
      'Complete peace of mind. Return your unworn timepiece with security tags intact within 14 days for a full refund or exchange.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-[#070809] border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
            THE ROYAL STANDARD
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Why Choose THE ROYAL WATCH?
          </h2>
          <p className="text-sm text-stone-400 mt-3 leading-relaxed">
            Our unwavering commitment to horological integrity, discreet service, and absolute provenance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-stone-950 p-6 rounded-sm border border-stone-800/80 hover:border-amber-500/40 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-sm bg-stone-900 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-royal text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
