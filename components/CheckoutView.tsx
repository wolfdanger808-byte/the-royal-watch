'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { PaymentMethod } from '@/lib/types';
import {
  ShieldCheck,
  Lock,
  Truck,
  CreditCard,
  Building2,
  Banknote,
  ArrowRight,
  ArrowLeft,
  Check
} from 'lucide-react';

export default function CheckoutView() {
  const {
    cart,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTotal,
    appliedCoupon,
    formatPrice,
    currency,
    createOrder,
    setActiveView,
    user,
    showToast
  } = useStore();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '03453329653');
  const [street, setStreet] = useState('Khayaban-e-Shamsheer, DHA Phase 5');
  const [city, setCity] = useState('Karachi');
  const [state, setState] = useState('Sindh');
  const [postalCode, setPostalCode] = useState('75500');
  const [country, setCountry] = useState('Pakistan');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  // Simulated card fields
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('739');
  const [cardholderName, setCardholderName] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#090a0c] text-stone-100 flex items-center justify-center p-6">
        <div className="bg-stone-950 p-8 border border-stone-800 rounded-sm text-center max-w-md space-y-4">
          <h2 className="font-royal text-2xl font-bold text-white">Your Royal Cart is Empty</h2>
          <p className="text-xs text-stone-400">
            Please select at least one certified timepiece from our catalog before proceeding to checkout.
          </p>
          <button
            onClick={() => setActiveView('shop')}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
          >
            Explore Catalog
          </button>
        </div>
      </div>
    );
  }

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !email || !phone || !street || !city) {
      showToast('Please fill all required customer and delivery address fields.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const created = createOrder({
        customerName,
        email,
        phone,
        shippingAddress: {
          street,
          city,
          state,
          postalCode,
          country
        },
        paymentMethod,
        notes
      });

      setIsSubmitting(false);
      setActiveView('order-confirmation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-10 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-1">
              SECURE VAULT CHECKOUT
            </div>
            <h1 className="font-royal text-3xl font-bold text-white tracking-tight">
              Acquisition & White-Glove Dispatch
            </h1>
          </div>
          <button
            onClick={() => setActiveView('shop')}
            className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form: Client Info + Shipping + Payment Method (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Client Details */}
            <div className="bg-stone-950 p-6 sm:p-8 border border-stone-800 rounded-sm space-y-4">
              <h2 className="font-royal text-lg font-bold text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-mono font-bold">
                  1
                </span>
                <span>Client Identification</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tariq Al-Mansoor"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    Private Email Address *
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

                <div className="sm:col-span-2">
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    Direct Contact / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03453329653 or +92 345 3329653"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none font-mono"
                  />
                  <span className="text-[11px] text-stone-500 mt-1 block">
                    Required for courier security token verification prior to delivery.
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Armored Delivery Address */}
            <div className="bg-stone-950 p-6 sm:p-8 border border-stone-800 rounded-sm space-y-4">
              <h2 className="font-royal text-lg font-bold text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-mono font-bold">
                  2
                </span>
                <span>Armored Delivery Address</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    Street Address & Suite / Villa *
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="House 14, Main Boulevard, DHA"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Karachi / Lahore / Dubai..."
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    State / Province
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Sindh / Punjab / Capital"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="75500"
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    Country *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                  >
                    <option value="Pakistan">Pakistan (Domestic Priority)</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="Switzerland">Switzerland</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                    <option value="Saudi Arabia">Saudi Arabia</option>
                    <option value="Qatar">Qatar</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-stone-400 uppercase tracking-wider mb-1.5 font-medium">
                    Special Concierge Instructions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specific delivery hours, security gate clearance instructions, or bespoke wrist sizing..."
                    className="w-full bg-stone-900 border border-stone-800 focus:border-amber-500 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 3. Payment Method */}
            <div className="bg-stone-950 p-6 sm:p-8 border border-stone-800 rounded-sm space-y-5">
              <h2 className="font-royal text-lg font-bold text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-mono font-bold">
                  3
                </span>
                <span>Payment Method</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Credit Card */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-sm border text-left flex flex-col justify-between transition-all ${
                    paymentMethod === 'card'
                      ? 'border-amber-400 bg-amber-950/20 text-white'
                      : 'border-stone-800 bg-stone-900 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-amber-400 mb-2" />
                  <div>
                    <span className="font-semibold text-xs text-white block">Encrypted Card</span>
                    <span className="text-[10px] text-stone-400">Visa, MC, Amex (256-bit)</span>
                  </div>
                </button>

                {/* Bank Wire */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank_wire')}
                  className={`p-4 rounded-sm border text-left flex flex-col justify-between transition-all ${
                    paymentMethod === 'bank_wire'
                      ? 'border-amber-400 bg-amber-950/20 text-white'
                      : 'border-stone-800 bg-stone-900 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-amber-400 mb-2" />
                  <div>
                    <span className="font-semibold text-xs text-white block">Direct Bank Wire</span>
                    <span className="text-[10px] text-stone-400">IBAN Interbank Wire</span>
                  </div>
                </button>

                {/* Cash on Delivery */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-sm border text-left flex flex-col justify-between transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-amber-400 bg-amber-950/20 text-white'
                      : 'border-stone-800 bg-stone-900 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-amber-400 mb-2" />
                  <div>
                    <span className="font-semibold text-xs text-white block">Cash on Delivery</span>
                    <span className="text-[10px] text-stone-400">Domestic PK Delivery</span>
                  </div>
                </button>
              </div>

              {/* Dynamic Payment Method Explanations */}
              {paymentMethod === 'card' && (
                <div className="p-4 bg-stone-900/60 border border-stone-800 rounded-sm space-y-3 text-xs">
                  <div className="flex items-center justify-between text-stone-400">
                    <span className="font-medium text-stone-200">Simulated 3D-Secure Card Interface</span>
                    <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> PCI Compliant
                    </span>
                  </div>
                  <div>
                    <label className="block text-stone-400 text-[11px] mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 text-stone-200 p-2 font-mono rounded-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-400 text-[11px] mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 text-stone-200 p-2 font-mono rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-400 text-[11px] mb-1">CVC Code</label>
                      <input
                        type="password"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 text-stone-200 p-2 font-mono rounded-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'bank_wire' && (
                <div className="p-4 bg-stone-900/60 border border-stone-800 rounded-sm space-y-2 text-xs text-stone-300">
                  <p className="font-semibold text-amber-400">Direct High-Value Interbank Wire Details:</p>
                  <p>
                    Upon order submission, you will receive our verified Swiss UBS AG / Standard Chartered bank account credentials with custom reference code. Timepiece will be reserved immediately in our vault.
                  </p>
                  <div className="p-2.5 bg-stone-950 border border-stone-900 rounded font-mono text-[11px] space-y-1 text-stone-400">
                    <div>Beneficiary: THE ROYAL WATCH HOROLOGY LTD</div>
                    <div>IBAN: PK36SCBL0000001123456789</div>
                    <div>Bank: Standard Chartered Bank Pakistan / UBS Geneva</div>
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-4 bg-stone-900/60 border border-stone-800 rounded-sm space-y-2 text-xs text-stone-300">
                  <p className="font-semibold text-amber-400">Domestic Cash on Delivery Protocol:</p>
                  <p>
                    Available for verified domestic addresses in Karachi, Lahore, Islamabad, and Rawalpindi. Our concierge will contact you by telephone within 2 business hours to verify identification prior to armored courier handover.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Summary: Itemized Order Breakdown (5 cols) */}
          <div className="lg:col-span-5 bg-stone-950 p-6 sm:p-8 border border-stone-800 rounded-sm space-y-6 lg:sticky lg:top-28">
            <h2 className="font-royal text-lg font-bold text-white tracking-wider pb-3 border-b border-stone-800">
              Acquisition Summary ({cart.reduce((n, i) => n + i.quantity, 0)})
            </h2>

            {/* Items */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.watch.id} className="flex items-center gap-3 text-xs">
                  <img
                    src={item.watch.image}
                    alt={item.watch.name}
                    className="w-12 h-12 object-cover rounded-sm border border-stone-800 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-amber-500 font-mono uppercase block truncate">
                      {item.watch.brand}
                    </span>
                    <h4 className="text-white font-medium truncate">{item.watch.name}</h4>
                    <span className="text-stone-500 text-[11px]">Qty: {item.quantity}</span>
                  </div>
                  <div className="text-right font-mono font-bold text-amber-400">
                    {formatPrice(item.watch.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 pt-4 border-t border-stone-800 text-xs text-stone-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-stone-200">{formatPrice(cartSubtotal)}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-amber-400">
                  <span>Privilege Code ({appliedCoupon?.code})</span>
                  <span className="font-mono">-{formatPrice(cartDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Armored Courier & Transit Insurance</span>
                <span className="font-mono text-stone-200">
                  {cartShipping === 0 ? 'Complimentary' : formatPrice(cartShipping)}
                </span>
              </div>
              <div className="pt-3 border-t border-stone-800 flex justify-between text-lg font-bold text-white">
                <span>Total Due</span>
                <span className="font-mono text-amber-400">{formatPrice(cartTotal)}</span>
              </div>
              <span className="text-[11px] text-stone-500 block">
                Currency: {currency} ({currency === 'PKR' ? 'Pakistani Rupee' : 'US Dollar'})
              </span>
            </div>

            {/* Submit Order Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Generating Vault Dispatch...</span>
              ) : (
                <>
                  <span>CONFIRM & PLACE ORDER</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Trust Assurances */}
            <div className="pt-4 border-t border-stone-900 space-y-2 text-[11px] text-stone-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Certificate of Authenticity with physical Swiss Witschi rate sheet</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>White-glove armored handover with direct identification sign-off</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
