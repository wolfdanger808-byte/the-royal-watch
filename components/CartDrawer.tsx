'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

export default function CartDrawer() {
  const {
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    formatPrice,
    setActiveView
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; error: boolean } | null>(null);

  if (!cartDrawerOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;
    const res = applyCoupon(couponCode);
    setCouponMsg({ text: res.message, error: !res.success });
    if (res.success) setCouponCode('');
  };

  const handleProceedCheckout = () => {
    setCartDrawerOpen(false);
    setActiveView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0a0b0e] border-l border-stone-800 text-stone-100 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="font-royal text-lg font-bold text-white tracking-wider">
                Royal Vault Cart ({cart.reduce((n, i) => n + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={() => setCartDrawerOpen(false)}
              className="p-1.5 text-stone-400 hover:text-white rounded-full hover:bg-stone-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-stone-900 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-royal text-lg font-semibold text-white">Your Cart is Empty</h3>
                <p className="text-xs text-stone-400 max-w-xs leading-relaxed">
                  You have not reserved any timepieces from our vault yet. Explore our curated Swiss collections to begin.
                </p>
                <button
                  onClick={() => {
                    setCartDrawerOpen(false);
                    setActiveView('shop');
                  }}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.watch.id} className="pt-4 first:pt-0 flex gap-4">
                  <img
                    src={item.watch.image}
                    alt={item.watch.name}
                    className="w-20 h-20 object-cover rounded-sm border border-stone-800 bg-stone-900 shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500">
                          {item.watch.brand}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.watch.id)}
                          className="text-stone-500 hover:text-red-400 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <h4 className="text-sm font-semibold text-stone-100 line-clamp-1">
                        {item.watch.name}
                      </h4>
                      <p className="text-[11px] text-stone-500">
                        {item.selectedStrap || item.watch.movement}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-stone-800 bg-stone-900 rounded-sm text-xs">
                        <button
                          onClick={() => updateQuantity(item.watch.id, item.quantity - 1)}
                          className="px-2 py-1 text-stone-400 hover:text-white"
                        >
                          -
                        </button>
                        <span className="px-2 py-1 font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.watch.id, item.quantity + 1)}
                          className="px-2 py-1 text-stone-400 hover:text-white"
                        >
                          +
                        </button>
                      </div>

                      <div className="font-mono text-sm font-bold text-amber-400">
                        {formatPrice(item.watch.price * item.quantity)}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-stone-800 bg-stone-950/90 space-y-4">
              {/* Promo Code Field */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-amber-950/30 border border-amber-500/30 px-3 py-2 rounded-sm text-xs text-amber-300">
                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        Privilege <strong>{appliedCoupon.code}</strong> applied (-
                        {appliedCoupon.discountType === 'percent'
                          ? `${appliedCoupon.discountValue}%`
                          : formatPrice(appliedCoupon.discountValue)}
                        )
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-stone-400 hover:text-white text-xs underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Concierge Code (e.g. ROYAL10)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-stone-900 border border-stone-800 focus:border-amber-500 text-xs px-3 py-2 rounded-sm text-stone-100 placeholder-stone-500 focus:outline-none uppercase"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-sm transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponMsg && (
                  <p className={`text-[11px] mt-1.5 ${couponMsg.error ? 'text-red-400' : 'text-emerald-400'}`}>
                    {couponMsg.text}
                  </p>
                )}
              </div>

              {/* Subtotal Calculations */}
              <div className="space-y-1.5 text-xs text-stone-400">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-stone-200">{formatPrice(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-amber-400">
                    <span>Privilege Discount</span>
                    <span className="font-mono">-{formatPrice(cartDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Armored Courier & Insurance</span>
                  <span className="font-mono text-stone-200">
                    {cartShipping === 0 ? 'Complimentary' : formatPrice(cartShipping)}
                  </span>
                </div>
                <div className="pt-2 border-t border-stone-800 flex justify-between text-base font-bold text-white">
                  <span>Total Due</span>
                  <span className="font-mono text-amber-400">{formatPrice(cartTotal)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <button
                onClick={handleProceedCheckout}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 cursor-pointer"
              >
                <span>Proceed to Royal Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-stone-500 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Includes Certified Chronometry Documentation & Insurance</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
