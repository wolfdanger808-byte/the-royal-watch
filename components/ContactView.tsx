'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function ContactView() {
  const { submitInquiry, showToast } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Private Viewing Request');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast('Please complete all required fields.');
      return;
    }

    submitInquiry({
      name,
      email,
      phone,
      subject,
      message
    });

    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      'Hello, I would like to inquire regarding a luxury timepiece allocation at THE ROYAL WATCH.'
    );
    window.open(`https://wa.me/923453329653?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-16 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
            PRIVATE CONCIERGE & SALONS
          </div>
          <h1 className="font-royal text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact THE ROYAL WATCH
          </h1>
          <p className="text-xs text-stone-400 mt-2 leading-relaxed">
            Whether arranging a private viewing, commissioning a rare complication, or inquiring about an existing order, our horology directors are at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Form (7 cols) */}
          <div className="lg:col-span-7 bg-stone-950 p-6 sm:p-10 border border-stone-800 rounded-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-royal text-2xl font-bold text-white">Inquiry Received</h3>
                <p className="text-xs text-stone-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-amber-400">{name}</strong>. A dedicated horology director has been assigned to your inquiry and will reach out via email or telephone within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs font-semibold rounded-sm border border-stone-800"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tariq Al-Mansoor"
                      className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-3 rounded-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@luxuryholding.com"
                      className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-3 rounded-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 345 3329653"
                      className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-3 font-mono rounded-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-3 rounded-sm focus:outline-none"
                    >
                      <option value="Private Viewing Request">Private Viewing Appointment</option>
                      <option value="Timepiece Commission">Rare Complication Commission</option>
                      <option value="Authenticity & Verification">Authenticity & Inspection Query</option>
                      <option value="Armored Delivery Status">Armored Delivery Status</option>
                      <option value="Corporate / Royal Gifting">Corporate & Royal Gifting</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                    Message / Timepiece Inquired *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide details regarding the specific reference or collection you wish to inspect..."
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-3 rounded-sm focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
                >
                  <Mail className="w-4 h-4" />
                  <span>Submit Inquiry to Concierge</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Contact Info & Direct WhatsApp (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct WhatsApp Callout */}
            <div className="bg-stone-950 p-6 border border-amber-500/30 rounded-sm space-y-3">
              <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400 block font-semibold">
                Instant Horologist Response
              </span>
              <h3 className="font-royal text-xl font-bold text-white">
                Live WhatsApp Concierge
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                Connect directly with our master watchmakers for real-time video loupe examinations, serial verification, and immediate reservations.
              </p>
              <button
                onClick={handleWhatsApp}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat via WhatsApp (03453329653)</span>
              </button>
            </div>

            {/* Salons & Hours */}
            <div className="bg-stone-950 p-6 border border-stone-800 rounded-sm space-y-4 text-xs">
              <h3 className="font-royal text-base font-bold text-white">
                Private Viewing Salons
              </h3>

              <div className="space-y-3 divide-y divide-stone-900 text-stone-300">
                <div className="pt-2 first:pt-0">
                  <div className="font-semibold text-amber-400">Geneva Custodial Vault</div>
                  <div className="text-stone-400">Rue du Rhône 42, 1204 Genève, Switzerland</div>
                </div>

                <div className="pt-2">
                  <div className="font-semibold text-amber-400">Karachi Private Salon</div>
                  <div className="text-stone-400">Clifton Marine Drive, Block 4, Karachi, Pakistan</div>
                </div>

                <div className="pt-2">
                  <div className="font-semibold text-amber-400">Dubai DIFC Vault Suite</div>
                  <div className="text-stone-400">Gate Precinct Building 3, DIFC, Dubai, UAE</div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-900 space-y-1 text-stone-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Mon – Sat: 10:00 AM – 8:00 PM (By Prior Appointment)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  <span>concierge@theroyalwatch.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
