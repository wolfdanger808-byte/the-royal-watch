'use client';

import React, { useState } from 'react';
import { useStore, AppView } from '@/lib/store';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  ShieldCheck,
  Menu,
  X,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

export default function Navbar() {
  const {
    activeView,
    setActiveView,
    cart,
    wishlist,
    setCartDrawerOpen,
    currency,
    setCurrency,
    isAdmin,
    user,
    watches,
    navigateToProduct
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const searchResults = searchQuery.trim()
    ? watches.filter(
        (w) =>
          w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.referenceNumber.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleNav = (view: AppView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Privilege Bar */}
      <div className="bg-[#050607] border-b border-stone-900 text-[11px] py-1.5 px-4 text-stone-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-semibold tracking-wider">THE ROYAL PRIVILEGE</span>
            <span className="text-stone-600 hidden sm:inline">·</span>
            <span className="hidden sm:inline">Complimentary Armored Courier on Orders over $5,000</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Currency Switcher */}
            <div className="flex items-center gap-1 bg-stone-900/80 px-2 py-0.5 rounded border border-stone-800">
              <span className="text-[10px] text-stone-400">CURRENCY:</span>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-1.5 py-0.5 text-[11px] font-medium rounded transition-colors ${
                  currency === 'USD'
                    ? 'text-amber-400 font-bold bg-stone-800'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                USD ($)
              </button>
              <span className="text-stone-600">/</span>
              <button
                onClick={() => setCurrency('PKR')}
                className={`px-1.5 py-0.5 text-[11px] font-medium rounded transition-colors ${
                  currency === 'PKR'
                    ? 'text-amber-400 font-bold bg-stone-800'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                PKR (₨)
              </button>
            </div>

            {/* Quick Admin Toggle / Indicator */}
            {isAdmin && (
              <button
                onClick={() => handleNav('admin')}
                className="hidden md:flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Console</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#090a0c]/95 backdrop-blur-md border-b border-stone-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6">
          {/* Brand Wordmark & Royal Insignia */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left group shrink-0"
          >
            {/* Royal Crown & Watch Dial Insignia */}
            <div className="w-10 h-10 rounded-sm bg-stone-900 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:border-amber-400 transition-colors">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 fill-none stroke-current stroke-[1.5]"
              >
                {/* Crown tips */}
                <path d="M4 17h16M5 17L3 9l5 4 4-7 4 7 5-4-2 8" />
                {/* Watch dial circle */}
                <circle cx="12" cy="13" r="3.2" strokeWidth="1.2" />
                {/* Hands */}
                <path d="M12 11.2v1.8l1.2 0.8" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="font-royal text-lg sm:text-xl font-bold tracking-widest text-amber-400 block leading-tight">
                THE ROYAL WATCH
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-stone-400 font-light block">
                Swiss Horology & Agency
              </span>
            </div>
          </button>

          {/* Center Navigation Links (Clean single-line prose) */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-wide">
            <button
              onClick={() => handleNav('home')}
              className={`transition-colors whitespace-nowrap hover:text-amber-400 ${
                activeView === 'home' ? 'text-amber-400 font-semibold' : 'text-stone-300'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNav('shop')}
              className={`transition-colors whitespace-nowrap hover:text-amber-400 ${
                activeView === 'shop' ? 'text-amber-400 font-semibold' : 'text-stone-300'
              }`}
            >
              Shop Watches
            </button>
            <button
              onClick={() => handleNav('shop')}
              className="text-stone-300 hover:text-amber-400 transition-colors whitespace-nowrap"
            >
              Collections
            </button>
            <button
              onClick={() => handleNav('about')}
              className={`transition-colors whitespace-nowrap hover:text-amber-400 ${
                activeView === 'about' ? 'text-amber-400 font-semibold' : 'text-stone-300'
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => handleNav('order-tracking')}
              className={`transition-colors whitespace-nowrap hover:text-amber-400 ${
                activeView === 'order-tracking' ? 'text-amber-400 font-semibold' : 'text-stone-300'
              }`}
            >
              Track Order
            </button>
            <button
              onClick={() => handleNav('contact')}
              className={`transition-colors whitespace-nowrap hover:text-amber-400 ${
                activeView === 'contact' ? 'text-amber-400 font-semibold' : 'text-stone-300'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search watches"
              className="text-stone-300 hover:text-amber-400 p-1.5 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <button
              onClick={() => handleNav('wishlist')}
              aria-label="View Wishlist"
              className="relative text-stone-300 hover:text-amber-400 p-1.5 transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Open Cart"
              className="relative text-stone-300 hover:text-amber-400 p-1.5 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-stone-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Account / Admin */}
            <button
              onClick={() => handleNav('account')}
              aria-label="Customer Account"
              className="hidden sm:flex items-center gap-1.5 text-stone-300 hover:text-amber-400 p-1.5 transition-colors"
            >
              <User className="w-5 h-5" />
              <span className="text-xs font-medium max-w-[90px] truncate">
                {user ? user.name.split(' ')[0] : 'Sign In'}
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-stone-300 hover:text-amber-400 p-1.5"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Overlay Drawer */}
        {searchOpen && (
          <div className="border-t border-stone-800 bg-[#0c0d10] px-4 py-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="max-w-3xl mx-auto">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-amber-400 absolute left-3" />
                <input
                  type="text"
                  placeholder="Search by model, brand (Rolex, Patek, Omega...), or reference number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 rounded pl-10 pr-10 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 text-stone-500 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Instant Search Results */}
              {searchQuery && (
                <div className="mt-3 bg-stone-950 border border-stone-800 rounded max-h-72 overflow-y-auto divide-y divide-stone-900">
                  {searchResults.length === 0 ? (
                    <div className="p-4 text-center text-xs text-stone-400">
                      No matching timepieces found in the royal vault for &quot;{searchQuery}&quot;.
                    </div>
                  ) : (
                    searchResults.map((watch) => (
                      <div
                        key={watch.id}
                        onClick={() => {
                          navigateToProduct(watch.id);
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="p-3 flex items-center justify-between hover:bg-stone-900 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={watch.image}
                            alt={watch.name}
                            className="w-10 h-10 object-cover rounded bg-stone-800 border border-stone-800"
                          />
                          <div>
                            <div className="text-xs uppercase tracking-wider text-amber-500 font-medium">
                              {watch.brand}
                            </div>
                            <div className="text-sm font-semibold text-stone-100">
                              {watch.name}
                            </div>
                            <div className="text-[11px] text-stone-500">
                              Ref: {watch.referenceNumber} · {watch.movement}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-semibold text-amber-400 font-mono">
                            ${watch.price.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0c0d10] border-t border-stone-800 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4">
            <nav className="flex flex-col space-y-3 text-base">
              <button
                onClick={() => handleNav('home')}
                className="text-left text-stone-200 hover:text-amber-400 py-1"
              >
                Home
              </button>
              <button
                onClick={() => handleNav('shop')}
                className="text-left text-stone-200 hover:text-amber-400 py-1"
              >
                Shop All Watches
              </button>
              <button
                onClick={() => handleNav('about')}
                className="text-left text-stone-200 hover:text-amber-400 py-1"
              >
                About Our Atelier
              </button>
              <button
                onClick={() => handleNav('order-tracking')}
                className="text-left text-stone-200 hover:text-amber-400 py-1"
              >
                Track Your Shipment
              </button>
              <button
                onClick={() => handleNav('contact')}
                className="text-left text-stone-200 hover:text-amber-400 py-1"
              >
                Contact Concierge
              </button>
              <button
                onClick={() => handleNav('account')}
                className="text-left text-stone-200 hover:text-amber-400 py-1"
              >
                {user ? `Account (${user.name})` : 'Login / Register'}
              </button>
              {isAdmin && (
                <button
                  onClick={() => handleNav('admin')}
                  className="text-left text-amber-400 font-semibold py-1 flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin Dashboard
                </button>
              )}
            </nav>

            <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
              <span className="text-xs text-stone-400">Currency</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrency('USD')}
                  className={`px-3 py-1 text-xs rounded ${
                    currency === 'USD' ? 'bg-amber-500 text-stone-950 font-bold' : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  USD ($)
                </button>
                <button
                  onClick={() => setCurrency('PKR')}
                  className={`px-3 py-1 text-xs rounded ${
                    currency === 'PKR' ? 'bg-amber-500 text-stone-950 font-bold' : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  PKR (₨)
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
