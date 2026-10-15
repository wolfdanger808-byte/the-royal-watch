'use client';

import React from 'react';
import { useStore, AppView } from '@/lib/store';
import { ShieldCheck, Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const { setActiveView, login, isAdmin } = useStore();

  const handleNav = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050607] text-stone-400 border-t border-stone-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-stone-900 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-none stroke-current stroke-[1.5]"
                >
                  <path d="M4 17h16M5 17L3 9l5 4 4-7 4 7 5-4-2 8" />
                  <circle cx="12" cy="13" r="3" strokeWidth="1.2" />
                  <path d="M12 11.5v1.5l1 0.7" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-royal text-lg font-bold tracking-widest text-white">
                THE ROYAL WATCH
              </span>
            </div>

            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              The premier horology agency and certified luxury watch boutique. Curating the world&apos;s most prestigious timepieces with verified provenance, multi-point chronometric testing, and white-glove armored delivery worldwide.
            </p>

            <div className="text-[11px] text-amber-500/90 font-medium">
              &ldquo;Every Second Deserves Royalty.&rdquo;
            </div>

            {/* Quick Contact Snippet */}
            <div className="pt-2 space-y-1.5 text-[11px] text-stone-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>concierge@theroyalwatch.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>+92 345 3329653 (03453329653) / +41 22 819 9000 (Geneva)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Mon – Sat: 10:00 AM – 8:00 PM (PKT/CET)</span>
              </div>
            </div>
          </div>

          {/* Catalog & Collections */}
          <div className="space-y-3">
            <h4 className="font-royal text-sm font-semibold text-white tracking-wider">
              Timepieces
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('shop')}
                  className="hover:text-amber-400 transition-colors"
                >
                  All Watches
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Men&apos;s Horology
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Women&apos;s Diamond Pave
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Skeleton Tourbillons
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('shop')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Sports & Divers (300M)
                </button>
              </li>
            </ul>
          </div>

          {/* Client Concierge & Tracking */}
          <div className="space-y-3">
            <h4 className="font-royal text-sm font-semibold text-white tracking-wider">
              Client Concierge
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('order-tracking')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Track Armored Shipment
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Private Viewing Request
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('faq')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Verification & FAQs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('account')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Royal Patron Account
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Our Horology Heritage
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="space-y-3">
            <h4 className="font-royal text-sm font-semibold text-white tracking-wider">
              Policies & Store
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('shipping-policy')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Shipping & Delivery Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('returns-policy')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Return & Refund Guarantee
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('privacy-policy')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Privacy & Client Data
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('terms-policy')}
                  className="hover:text-amber-400 transition-colors"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (!isAdmin) {
                      login('admin@theroyalwatch.com', 'Boutique Director', true);
                    }
                    handleNav('admin');
                  }}
                  className="text-amber-500 hover:text-amber-400 transition-colors font-medium flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Dashboard</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <div>
            © {new Date().getFullYear()} THE ROYAL WATCH. All Rights Reserved. Swiss Certified Horology.
          </div>

          {/* Payment & Security Logos / Badges */}
          <div className="flex items-center gap-4 text-stone-400">
            <span>Cash on Delivery (PK)</span>
            <span aria-hidden="true">·</span>
            <span>Direct Bank Wire (IBAN)</span>
            <span aria-hidden="true">·</span>
            <span>256-Bit Encrypted Card Payment</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
