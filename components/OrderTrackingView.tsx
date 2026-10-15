'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { OrderStatus } from '@/lib/types';
import {
  Search,
  ShieldCheck,
  Truck,
  PackageCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Building2
} from 'lucide-react';

const TRACKING_STAGES: Array<{ id: OrderStatus; label: string; desc: string }> = [
  {
    id: 'confirmed',
    label: 'Order Logged',
    desc: 'Acquisition registered in Swiss security ledger.'
  },
  {
    id: 'vault_verification',
    label: 'Vault Authenticity Inspection',
    desc: 'Microscopic inspection of serial engravings, movement bridges, and Geneva seal.'
  },
  {
    id: 'chronometric_test',
    label: 'Chronometric Rate Calibration',
    desc: 'Witschi digital timing machine rate testing (-1/+2 sec/day) and pressure testing.'
  },
  {
    id: 'armored_dispatch',
    label: 'Armored Courier Transit',
    desc: 'Sealed in tamper-evident vault container, handed to Malca-Amit / Ferrari Group logistics.'
  },
  {
    id: 'in_transit',
    label: 'Regional Delivery Hub',
    desc: 'Cleared customs and assigned to white-glove security escort for destination handover.'
  },
  {
    id: 'delivered',
    label: 'White-Glove Handover Completed',
    desc: 'Timepiece delivered directly into patron custody with physical certificate sign-off.'
  }
];

export default function OrderTrackingView() {
  const { getOrderByIdOrTracking, orders, formatPrice, latestOrder } = useStore();

  const [query, setQuery] = useState(latestOrder?.trackingNumber || (orders[0]?.trackingNumber || 'TRW-98210-CHRONO'));
  const [activeOrder, setActiveOrder] = useState(() => {
    return latestOrder || orders[0];
  });
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!query.trim()) return;

    const found = getOrderByIdOrTracking(query);
    if (found) {
      setActiveOrder(found);
    } else {
      setErrorMsg('No order found with tracking token, reference ID, or client email.');
    }
  };

  // Determine stage progress
  const getStageIndex = (status: OrderStatus) => {
    const stageMap: Record<OrderStatus, number> = {
      confirmed: 0,
      vault_verification: 1,
      chronometric_test: 2,
      armored_dispatch: 3,
      in_transit: 4,
      delivered: 5,
      cancelled: -1
    };
    return stageMap[status] ?? 1;
  };

  const currentStageIndex = activeOrder ? getStageIndex(activeOrder.orderStatus) : 1;

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-12 border-b border-stone-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-2">
            HIGH-SECURITY CONCIERGE TRACKING
          </div>
          <h1 className="font-royal text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Track Armored Consignment
          </h1>
          <p className="text-xs text-stone-400 mt-2">
            Monitor the real-time Swiss chronometry testing and white-glove armored transit of your acquired timepieces.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-10 max-w-xl mx-auto flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Enter Tracking Token (e.g. TRW-2026-...) or Order ID..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 focus:border-amber-500 text-stone-100 text-xs px-9 py-3 rounded-sm focus:outline-none font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer shrink-0"
          >
            Track Status
          </button>
        </form>

        {errorMsg && (
          <div className="mb-8 p-4 bg-red-950/30 border border-red-500/30 rounded-sm text-center text-xs text-red-300 flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Active Order Card */}
        {activeOrder && (
          <div className="space-y-8">
            {/* Top Overview */}
            <div className="bg-stone-950 border border-stone-800 rounded-sm p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-800 gap-4">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block mb-1">
                    Tracking Token
                  </span>
                  <div className="font-mono text-xl font-bold text-amber-400">
                    {activeOrder.trackingNumber}
                  </div>
                  <div className="text-xs text-stone-400 mt-1">
                    Acquisition Ref: {activeOrder.id} · Logged: {activeOrder.createdAt}
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] uppercase font-mono px-3 py-1 bg-amber-950/40 border border-amber-500/40 text-amber-400 font-semibold rounded-sm inline-block">
                    {activeOrder.orderStatus.replace('_', ' ').toUpperCase()}
                  </span>
                  <div className="text-xs text-stone-400 mt-1.5">
                    Carrier: Malca-Amit High Security Armored Logistics
                  </div>
                </div>
              </div>

              {/* Multi-step Visual Progress Timeline */}
              <div className="pt-8">
                <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-800">
                  {TRACKING_STAGES.map((stage, idx) => {
                    const isCompleted = idx < currentStageIndex;
                    const isCurrent = idx === currentStageIndex;

                    return (
                      <div key={stage.id} className="relative group">
                        {/* Dot indicator */}
                        <div
                          className={`absolute -left-6 sm:-left-8 top-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                            isCompleted
                              ? 'bg-emerald-500 text-stone-950 ring-4 ring-emerald-500/20'
                              : isCurrent
                              ? 'bg-amber-400 text-stone-950 ring-4 ring-amber-400/30'
                              : 'bg-stone-800 text-stone-500 border border-stone-700'
                          }`}
                        >
                          {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                        </div>

                        {/* Text */}
                        <div>
                          <div className="flex items-center gap-3">
                            <h4
                              className={`text-sm font-semibold ${
                                isCurrent
                                  ? 'text-amber-400 font-bold'
                                  : isCompleted
                                  ? 'text-white'
                                  : 'text-stone-400'
                              }`}
                            >
                              {stage.label}
                            </h4>
                            {isCurrent && (
                              <span className="text-[10px] font-mono text-amber-400 px-2 py-0.5 bg-amber-950/50 rounded border border-amber-500/30">
                                Current Stage
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                            {stage.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Consignment Items & Destination */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Destination */}
              <div className="bg-stone-950 border border-stone-800 p-6 rounded-sm text-xs space-y-3">
                <h3 className="font-royal text-sm font-bold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Secure Delivery Destination</span>
                </h3>
                <div className="text-stone-200 font-semibold">{activeOrder.customerName}</div>
                <div className="text-stone-400">
                  {activeOrder.shippingAddress.street}<br />
                  {activeOrder.shippingAddress.city}, {activeOrder.shippingAddress.state} {activeOrder.shippingAddress.postalCode}<br />
                  {activeOrder.shippingAddress.country}
                </div>
                <div className="text-stone-400 font-mono pt-1">
                  Contact: {activeOrder.phone}
                </div>
              </div>

              {/* Items */}
              <div className="bg-stone-950 border border-stone-800 p-6 rounded-sm text-xs space-y-3">
                <h3 className="font-royal text-sm font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Vault Allocation Items</span>
                </h3>

                <div className="space-y-2">
                  {activeOrder.items.map((it, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-stone-900/60 rounded border border-stone-800/80">
                      <div className="flex items-center gap-2.5">
                        <img src={it.image} alt={it.watchName} className="w-8 h-8 object-cover rounded bg-stone-800" />
                        <div>
                          <div className="font-semibold text-white truncate max-w-[170px]">{it.watchName}</div>
                          <div className="text-[10px] text-amber-500 uppercase">{it.brand} (Qty: {it.quantity})</div>
                        </div>
                      </div>
                      <div className="font-mono font-bold text-amber-400">
                        {formatPrice(it.price * it.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
