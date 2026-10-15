'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { CheckCircle2, Printer, ArrowRight, ShieldCheck, Truck, PackageCheck } from 'lucide-react';

export default function OrderConfirmationView() {
  const { latestOrder, formatPrice, setActiveView } = useStore();

  if (!latestOrder) {
    return (
      <div className="min-h-screen bg-[#090a0c] text-stone-100 flex items-center justify-center p-6">
        <div className="bg-stone-950 p-8 border border-stone-800 rounded-sm text-center max-w-md space-y-4">
          <h2 className="font-royal text-2xl font-bold text-white">No Recent Order Found</h2>
          <p className="text-xs text-stone-400">
            You can view your historical acquisitions in your Royal Account or track by reference number.
          </p>
          <button
            onClick={() => setActiveView('order-tracking')}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
          >
            Track Existing Order
          </button>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-12 border-b border-stone-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Top Celebration Box */}
        <div className="bg-stone-950 border border-stone-800 rounded-sm p-8 sm:p-10 text-center space-y-4 mb-8 relative overflow-hidden">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-2">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold">
            ROYAL ACQUISITION CONFIRMED
          </div>

          <h1 className="font-royal text-3xl sm:text-4xl font-extrabold text-white">
            Thank You, {latestOrder.customerName}
          </h1>

          <p className="text-sm text-stone-300 max-w-lg mx-auto leading-relaxed">
            Your high horology acquisition has been received and logged into our Swiss Vault security ledger. Our master horologists are now initiating chronometric verification.
          </p>

          {/* Tracking Number Box */}
          <div className="inline-block bg-stone-900 border border-amber-500/30 p-4 rounded-sm text-center mt-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block mb-1">
              Tracking & Dispatch Token
            </span>
            <span className="font-mono text-xl font-bold text-amber-400 tracking-wider">
              {latestOrder.trackingNumber}
            </span>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setActiveView('order-tracking')}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Track Armored Dispatch</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handlePrint}
              className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice Receipt</span>
            </button>
          </div>
        </div>

        {/* Invoice Receipt Breakdown */}
        <div className="bg-stone-950 border border-stone-800 rounded-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-stone-800">
            <div>
              <span className="font-royal text-lg font-bold text-white block">
                Official Acquisition Invoice
              </span>
              <span className="text-xs text-stone-500 font-mono">
                Order ID: {latestOrder.id} · Date: {latestOrder.createdAt}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-mono px-2.5 py-1 bg-amber-950/40 border border-amber-500/40 text-amber-400 font-semibold rounded-sm">
                Status: Vault Verification
              </span>
            </div>
          </div>

          {/* Delivery & Payment details grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-stone-300">
            <div>
              <span className="text-stone-500 uppercase tracking-wider block mb-1 font-semibold">
                Client & Destination
              </span>
              <div className="font-medium text-white">{latestOrder.customerName}</div>
              <div>{latestOrder.shippingAddress.street}</div>
              <div>
                {latestOrder.shippingAddress.city}, {latestOrder.shippingAddress.state} {latestOrder.shippingAddress.postalCode}
              </div>
              <div>{latestOrder.shippingAddress.country}</div>
              <div className="text-stone-400 font-mono mt-1">{latestOrder.phone}</div>
            </div>

            <div>
              <span className="text-stone-500 uppercase tracking-wider block mb-1 font-semibold">
                Payment & Shipping Protocol
              </span>
              <div className="capitalize text-white">
                Method: {latestOrder.paymentMethod.replace('_', ' ')}
              </div>
              <div className="text-stone-400">
                Payment Status: <span className="text-emerald-400 font-semibold capitalize">{latestOrder.paymentStatus.replace('_', ' ')}</span>
              </div>
              <div className="text-stone-400 mt-2">
                Estimated Delivery: {latestOrder.estimatedDelivery}
              </div>
            </div>
          </div>

          {/* Itemized watches */}
          <div className="pt-4 border-t border-stone-800 space-y-3">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold block mb-2">
              Timepieces In This Consignment
            </span>

            {latestOrder.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-stone-900/60 border border-stone-800 rounded-sm text-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.watchName}
                    className="w-12 h-12 object-cover rounded-sm border border-stone-800 shrink-0"
                  />
                  <div>
                    <span className="text-[10px] text-amber-500 font-mono uppercase block">
                      {item.brand}
                    </span>
                    <span className="font-semibold text-white block">{item.watchName}</span>
                    <span className="text-stone-400">Qty: {item.quantity}</span>
                  </div>
                </div>

                <div className="font-mono text-sm font-bold text-amber-400">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="pt-4 border-t border-stone-800 space-y-1.5 text-xs text-stone-400">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-stone-200">{formatPrice(latestOrder.subtotal)}</span>
            </div>
            {latestOrder.discount > 0 && (
              <div className="flex justify-between text-amber-400">
                <span>Privilege Voucher Discount</span>
                <span className="font-mono">-{formatPrice(latestOrder.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>White-Glove Armored Courier</span>
              <span className="font-mono text-stone-200">
                {latestOrder.shippingFee === 0 ? 'Complimentary' : formatPrice(latestOrder.shippingFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-stone-800 flex justify-between text-base font-bold text-white">
              <span>Total Paid / Payable</span>
              <span className="font-mono text-amber-400">{formatPrice(latestOrder.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
