'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import {
  User,
  ShieldCheck,
  Package,
  MapPin,
  LogOut,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  Clock
} from 'lucide-react';

export default function AccountView() {
  const {
    user,
    isAdmin,
    login,
    register,
    logout,
    orders,
    formatPrice,
    setActiveView,
    showToast
  } = useStore();

  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please provide a valid client email address.');
      return;
    }

    if (isLoginTab) {
      login(email, name || undefined, false);
    } else {
      if (!name) {
        showToast('Please provide your full patron name.');
        return;
      }
      register(name, email, phone);
    }
  };

  const handleDemoAdmin = () => {
    login('director@theroyalwatch.com', 'Boutique Director', true);
    setActiveView('admin');
  };

  const handleDemoPatron = () => {
    login('t.mansoor@royalholding.ae', 'H.E. Tariq Al-Mansoor', false);
  };

  // If NOT logged in, show Auth form
  if (!user) {
    return (
      <div className="bg-[#090a0c] text-stone-100 min-h-screen py-16 border-b border-stone-800">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <div className="bg-stone-950 border border-stone-800 p-8 rounded-sm shadow-2xl">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-sm bg-stone-900 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto mb-3">
                <User className="w-6 h-6" />
              </div>
              <h1 className="font-royal text-2xl font-bold text-white tracking-wider">
                {isLoginTab ? 'Royal Patron Sign In' : 'Register Patron Account'}
              </h1>
              <p className="text-xs text-stone-400 mt-1">
                Access your private horology vault allocations and insured consignment records.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-stone-800 mb-6 text-xs">
              <button
                type="button"
                onClick={() => setIsLoginTab(true)}
                className={`flex-1 py-2.5 font-semibold text-center border-b-2 transition-colors ${
                  isLoginTab
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-stone-500 hover:text-stone-300'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setIsLoginTab(false)}
                className={`flex-1 py-2.5 font-semibold text-center border-b-2 transition-colors ${
                  !isLoginTab
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-stone-500 hover:text-stone-300'
                }`}
              >
                New Patron
              </button>
            </div>

            {/* Auth Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs">
              {!isLoginTab && (
                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Al-Mansoor"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                  />
                </div>
              )}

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
                  className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                />
              </div>

              {!isLoginTab && (
                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                    Contact / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03453329653"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none font-mono"
                  />
                </div>
              )}

              <div>
                <label className="block text-stone-400 uppercase tracking-wider mb-1 font-medium">
                  Private Key / Password *
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10 mt-2"
              >
                <span>{isLoginTab ? 'Enter Royal Portal' : 'Create Patron Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Access Buttons */}
            <div className="mt-8 pt-6 border-t border-stone-800 space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 block text-center mb-2">
                One-Click Quick Evaluation Access
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDemoPatron}
                  className="px-3 py-2 bg-stone-900 hover:bg-stone-800 text-stone-300 text-[11px] rounded border border-stone-800 text-center transition-colors"
                >
                  Patron Demo
                </button>
                <button
                  type="button"
                  onClick={handleDemoAdmin}
                  className="px-3 py-2 bg-amber-950/40 hover:bg-amber-950/60 text-amber-300 text-[11px] rounded border border-amber-500/30 text-center transition-colors flex items-center justify-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Demo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LOGGED IN VIEW
  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-12 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Profile Header */}
        <div className="bg-stone-950 border border-stone-800 p-6 sm:p-8 rounded-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-stone-900 border border-amber-500/40 text-amber-400 flex items-center justify-center text-xl font-royal font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-royal text-2xl font-bold text-white">{user.name}</h1>
                {isAdmin && (
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-amber-500 text-stone-950 font-bold rounded-sm">
                    Director Access
                  </span>
                )}
              </div>
              <div className="text-xs text-stone-400 font-mono mt-0.5">
                {user.email} · Patron Since {user.joinedDate}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && (
              <button
                onClick={() => setActiveView('admin')}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Console</span>
              </button>
            )}
            <button
              onClick={logout}
              className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs font-semibold rounded-sm border border-stone-800 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Account Details & Order History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Saved Addresses & Profile (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-stone-950 border border-stone-800 p-6 rounded-sm text-xs space-y-4">
              <h2 className="font-royal text-base font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Verified Delivery Addresses</span>
              </h2>

              {user.savedAddresses && user.savedAddresses.length > 0 ? (
                user.savedAddresses.map((addr) => (
                  <div key={addr.id} className="p-3 bg-stone-900 border border-stone-800 rounded-sm">
                    <span className="font-semibold text-amber-400 block mb-1">{addr.label}</span>
                    <div className="text-stone-300">{addr.street}</div>
                    <div className="text-stone-400">
                      {addr.city}, {addr.state} {addr.postalCode}
                    </div>
                    <div className="text-stone-500">{addr.country}</div>
                  </div>
                ))
              ) : (
                <div className="text-stone-500">No saved address yet.</div>
              )}
            </div>

            {/* Concierge Desk */}
            <div className="bg-stone-950 border border-stone-800 p-6 rounded-sm text-xs space-y-3">
              <h2 className="font-royal text-base font-bold text-white">Your Horology Specialist</h2>
              <p className="text-stone-400 leading-relaxed">
                As a registered patron, you have priority access to private viewing suites in Zurich, Geneva, Dubai, and Karachi.
              </p>
              <button
                onClick={() => setActiveView('contact')}
                className="text-amber-400 hover:text-amber-300 font-semibold inline-block"
              >
                Schedule Private Viewing →
              </button>
            </div>
          </div>

          {/* Right: Order History (8 cols) */}
          <div className="lg:col-span-8 bg-stone-950 border border-stone-800 p-6 sm:p-8 rounded-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-stone-800">
              <h2 className="font-royal text-xl font-bold text-white flex items-center gap-2">
                <Package className="w-5 h-5 text-amber-400" />
                <span>Acquisition & Consignment History</span>
              </h2>
              <span className="text-xs text-stone-500 font-mono">
                {orders.length} Consignments Recorded
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-10 space-y-3 text-stone-400 text-xs">
                <p>You have not completed any acquisitions yet.</p>
                <button
                  onClick={() => setActiveView('shop')}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase rounded-sm"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-5 bg-stone-900/60 border border-stone-800 rounded-sm text-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-800">
                      <div>
                        <span className="font-mono font-bold text-white block">
                          Order #{ord.id}
                        </span>
                        <span className="text-stone-500 text-[11px]">
                          Logged on {ord.createdAt} · Tracking: <strong className="text-amber-400 font-mono">{ord.trackingNumber}</strong>
                        </span>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] uppercase font-mono px-2.5 py-1 bg-amber-950/50 border border-amber-500/30 text-amber-400 font-semibold rounded-sm inline-block">
                          {ord.orderStatus.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-2">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img
                              src={it.image}
                              alt={it.watchName}
                              className="w-10 h-10 object-cover rounded bg-stone-800"
                            />
                            <div>
                              <span className="font-medium text-white block">{it.watchName}</span>
                              <span className="text-[11px] text-stone-500">{it.brand} · Qty: {it.quantity}</span>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-amber-400">
                            {formatPrice(it.price * it.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between">
                      <div className="text-stone-400">
                        Total Amount: <span className="font-mono font-bold text-white">{formatPrice(ord.total)}</span>
                      </div>
                      <button
                        onClick={() => setActiveView('order-tracking')}
                        className="text-amber-400 hover:text-amber-300 font-medium inline-flex items-center gap-1"
                      >
                        <span>Live Tracking</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
