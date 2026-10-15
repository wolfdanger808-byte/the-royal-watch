'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { Watch, OrderStatus, Coupon } from '@/lib/types';
import {
  ShieldCheck,
  TrendingUp,
  Package,
  Users,
  MessageSquare,
  Plus,
  Trash2,
  Edit,
  RotateCcw,
  Tag,
  Check,
  X,
  Clock,
  DollarSign
} from 'lucide-react';

export default function AdminDashboard() {
  const {
    watches,
    addWatch,
    updateWatch,
    deleteWatch,
    resetWatches,
    orders,
    updateOrderStatus,
    inquiries,
    updateInquiryStatus,
    coupons,
    addCoupon,
    deleteCoupon,
    formatPrice,
    setActiveView,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'inquiries' | 'coupons'>('overview');

  // Product Add / Edit Modal state
  const [editingWatch, setEditingWatch] = useState<Watch | null>(null);
  const [isAddingWatch, setIsAddingWatch] = useState(false);

  // Form State for Watch creation/editing
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('The Royal Atelier');
  const [formRef, setFormRef] = useState('');
  const [formCollection, setFormCollection] = useState<any>('luxury');
  const [formPrice, setFormPrice] = useState(25000);
  const [formOriginalPrice, setFormOriginalPrice] = useState(27000);
  const [formMovement, setFormMovement] = useState<any>('Automatic');
  const [formCaseSize, setFormCaseSize] = useState('41mm');
  const [formCaseMaterial, setFormCaseMaterial] = useState('18K Rose Gold');
  const [formDialColor, setFormDialColor] = useState('Obsidian Black');
  const [formStrap, setFormStrap] = useState('Alligator Leather');
  const [formStock, setFormStock] = useState(3);
  const [formDesc, setFormDesc] = useState('');

  // Coupon form
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPercent, setNewCouponPercent] = useState(10);
  const [newCouponMin, setNewCouponMin] = useState(1000);

  // Statistics
  const totalRevenueUSD = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const activeWatchesCount = watches.length;
  const unreadInquiriesCount = inquiries.filter((i) => i.status === 'unread').length;

  const handleOpenAddModal = () => {
    setIsAddingWatch(true);
    setEditingWatch(null);
    setFormName('');
    setFormBrand('The Royal Atelier');
    setFormRef(`TRW-${Math.floor(1000 + Math.random() * 9000)}`);
    setFormCollection('luxury');
    setFormPrice(24500);
    setFormOriginalPrice(26000);
    setFormMovement('Automatic');
    setFormCaseSize('41mm');
    setFormCaseMaterial('18K Rose Gold');
    setFormDialColor('Obsidian Black');
    setFormStrap('Alligator Leather');
    setFormStock(2);
    setFormDesc('Bespoke handcrafted Swiss timepiece assembled in the private royal atelier.');
  };

  const handleOpenEditModal = (w: Watch) => {
    setEditingWatch(w);
    setIsAddingWatch(true);
    setFormName(w.name);
    setFormBrand(w.brand);
    setFormRef(w.referenceNumber);
    setFormCollection(w.collection);
    setFormPrice(w.price);
    setFormOriginalPrice(w.originalPrice || w.price);
    setFormMovement(w.movement);
    setFormCaseSize(w.caseSize);
    setFormCaseMaterial(w.caseMaterial);
    setFormDialColor(w.dialColor);
    setFormStrap(w.strapMaterial);
    setFormStock(w.stock);
    setFormDesc(w.description);
  };

  const handleSaveWatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formRef.trim()) return;

    if (editingWatch) {
      updateWatch({
        ...editingWatch,
        name: formName,
        brand: formBrand,
        referenceNumber: formRef,
        collection: formCollection,
        price: Number(formPrice),
        originalPrice: Number(formOriginalPrice),
        movement: formMovement,
        caseSize: formCaseSize,
        caseMaterial: formCaseMaterial,
        dialColor: formDialColor,
        strapMaterial: formStrap,
        stock: Number(formStock),
        description: formDesc
      });
    } else {
      const newWatch: Watch = {
        id: `watch-${Date.now()}`,
        name: formName,
        brand: formBrand,
        referenceNumber: formRef,
        collection: formCollection,
        price: Number(formPrice),
        originalPrice: Number(formOriginalPrice),
        rating: 5.0,
        reviewCount: 1,
        image: '/images/royal_hero.jpg',
        gallery: ['/images/royal_hero.jpg', '/images/craftsmanship.jpg'],
        movement: formMovement,
        caseSize: formCaseSize,
        caseMaterial: formCaseMaterial,
        dialColor: formDialColor,
        strapMaterial: formStrap,
        waterResistance: '50m / 5 ATM',
        crystal: 'Curved Sapphire Crystal',
        warranty: '5-Year International Royal Warranty',
        stock: Number(formStock),
        description: formDesc,
        craftsmanshipDetails: 'Certified Swiss chronometry testing standards applied.'
      };
      addWatch(newWatch);
    }

    setIsAddingWatch(false);
    setEditingWatch(null);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    addCoupon({
      code: newCouponCode.trim().toUpperCase(),
      discountType: 'percent',
      discountValue: Number(newCouponPercent),
      minSpend: Number(newCouponMin),
      description: `${newCouponPercent}% Concierge Privilege on $${newCouponMin}+`
    });
    setNewCouponCode('');
  };

  return (
    <div className="bg-[#090a0c] text-stone-100 min-h-screen py-10 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-800 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>DIRECTOR CONSOLE</span>
            </div>
            <h1 className="font-royal text-3xl font-bold text-white tracking-tight">
              Boutique Operations & Management
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('shop')}
              className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs font-semibold rounded-sm border border-stone-800 transition-colors"
            >
              View Public Boutique
            </button>
            <button
              onClick={resetWatches}
              className="px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white text-xs font-medium rounded-sm border border-stone-800 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Catalog</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-stone-800 gap-2 mb-8 overflow-x-auto text-xs">
          {[
            { id: 'overview', label: 'Overview Metrics' },
            { id: 'products', label: `Inventory Management (${watches.length})` },
            { id: 'orders', label: `Consignments & Orders (${orders.length})` },
            { id: 'inquiries', label: `Client Inquiries (${unreadInquiriesCount} new)` },
            { id: 'coupons', label: `Privilege Vouchers (${coupons.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-amber-400 text-amber-400 bg-stone-950'
                  : 'border-transparent text-stone-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-stone-950 p-6 rounded-sm border border-stone-800">
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block mb-1">
                  Total Order Volume
                </span>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400">
                  {formatPrice(totalRevenueUSD)}
                </div>
                <span className="text-[11px] text-stone-500 mt-2 block">
                  Cumulative consignment sales
                </span>
              </div>

              <div className="bg-stone-950 p-6 rounded-sm border border-stone-800">
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block mb-1">
                  Total Consignments
                </span>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white">
                  {totalOrdersCount} Orders
                </div>
                <span className="text-[11px] text-emerald-400 mt-2 block">
                  100% Verified Swiss Provenance
                </span>
              </div>

              <div className="bg-stone-950 p-6 rounded-sm border border-stone-800">
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block mb-1">
                  Active Vault Inventory
                </span>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-white">
                  {activeWatchesCount} Timepieces
                </div>
                <span className="text-[11px] text-stone-500 mt-2 block">
                  Across 8 curated collections
                </span>
              </div>

              <div className="bg-stone-950 p-6 rounded-sm border border-stone-800">
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block mb-1">
                  Pending Client Inquiries
                </span>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400">
                  {unreadInquiriesCount} Inquiries
                </div>
                <span className="text-[11px] text-stone-500 mt-2 block">
                  Direct concierge inquiries
                </span>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="bg-stone-950 border border-stone-800 rounded-sm p-6 space-y-4">
              <h3 className="font-royal text-lg font-bold text-white">
                Recent Consignments & Tracking
              </h3>
              <div className="divide-y divide-stone-900 text-xs">
                {orders.slice(0, 5).map((ord) => (
                  <div key={ord.id} className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-white block">{ord.customerName}</span>
                      <span className="text-stone-500 font-mono text-[11px]">
                        Ref: {ord.id} · {ord.trackingNumber} · {ord.createdAt}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold text-amber-400 block">
                        {formatPrice(ord.total)}
                      </span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-stone-900 border border-stone-800 text-stone-300 rounded">
                        {ord.orderStatus.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. PRODUCTS INVENTORY TAB */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-stone-400">
                Manage the public watch catalog, pricing, available stock, and specifications.
              </p>
              <button
                onClick={handleOpenAddModal}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Timepiece</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-stone-950 border border-stone-800 rounded-sm overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-300">
                <thead className="bg-stone-900/80 text-[11px] uppercase tracking-wider text-stone-400 border-b border-stone-800">
                  <tr>
                    <th className="p-4">Timepiece</th>
                    <th className="p-4">Brand & Ref</th>
                    <th className="p-4">Movement</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Vault Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-900">
                  {watches.map((w) => (
                    <tr key={w.id} className="hover:bg-stone-900/40">
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={w.image}
                          alt={w.name}
                          className="w-10 h-10 object-cover rounded bg-stone-800 shrink-0"
                        />
                        <span className="font-semibold text-white truncate max-w-[200px]">
                          {w.name}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="text-amber-400 font-medium">{w.brand}</div>
                        <div className="text-stone-500 font-mono text-[11px]">{w.referenceNumber}</div>
                      </td>
                      <td className="p-4 text-stone-400">{w.movement}</td>
                      <td className="p-4 font-mono font-bold text-amber-400">
                        {formatPrice(w.price)}
                      </td>
                      <td className="p-4">
                        <span
                          className={`font-mono font-bold ${
                            w.stock <= 2 ? 'text-amber-400' : 'text-emerald-400'
                          }`}
                        >
                          {w.stock} in Vault
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEditModal(w)}
                          className="p-1.5 text-stone-400 hover:text-white rounded bg-stone-900"
                          aria-label="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteWatch(w.id)}
                          className="p-1.5 text-stone-400 hover:text-red-400 rounded bg-stone-900"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <p className="text-xs text-stone-400">
              Manage client orders, review payment methods, and update consignment tracking status.
            </p>

            <div className="bg-stone-950 border border-stone-800 rounded-sm divide-y divide-stone-900">
              {orders.map((ord) => (
                <div key={ord.id} className="p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-stone-800 gap-3">
                    <div>
                      <span className="font-mono text-sm font-bold text-amber-400 block">
                        Order #{ord.id} · Tracking: {ord.trackingNumber}
                      </span>
                      <span className="text-xs text-stone-400">
                        Patron: <strong className="text-white">{ord.customerName}</strong> ({ord.email} · {ord.phone})
                      </span>
                    </div>

                    {/* Status Changer Dropdown */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-stone-400">Status:</span>
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                        className="bg-stone-900 border border-stone-800 text-xs text-amber-400 font-semibold px-3 py-1.5 rounded focus:outline-none"
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="vault_verification">Vault Verification</option>
                        <option value="chronometric_test">Chronometric Test</option>
                        <option value="armored_dispatch">Armored Dispatch</option>
                        <option value="in_transit">In Transit</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  {/* Address & Payment Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-400">
                    <div>
                      <span className="text-stone-500 uppercase font-semibold block mb-1">
                        Shipping Address
                      </span>
                      <div>{ord.shippingAddress.street}</div>
                      <div>
                        {ord.shippingAddress.city}, {ord.shippingAddress.state} {ord.shippingAddress.postalCode}
                      </div>
                      <div>{ord.shippingAddress.country}</div>
                    </div>

                    <div>
                      <span className="text-stone-500 uppercase font-semibold block mb-1">
                        Payment & Notes
                      </span>
                      <div className="capitalize text-stone-200">
                        Method: {ord.paymentMethod.replace('_', ' ')} ({ord.paymentStatus})
                      </div>
                      <div className="text-stone-400">
                        Total Amount: <span className="font-mono font-bold text-amber-400">{formatPrice(ord.total)}</span>
                      </div>
                      {ord.notes && <div className="text-stone-500 mt-1 italic">&ldquo;{ord.notes}&rdquo;</div>}
                    </div>
                  </div>

                  {/* Order items */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {ord.items.map((it, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-1 bg-stone-900 border border-stone-800 rounded text-stone-300"
                      >
                        {it.watchName} ({it.brand}) × {it.quantity}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. INQUIRIES TAB */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            <p className="text-xs text-stone-400">
              Review and respond to client inquiries and private viewing requests submitted via the Contact Us form.
            </p>

            <div className="bg-stone-950 border border-stone-800 rounded-sm divide-y divide-stone-900">
              {inquiries.map((inq) => (
                <div key={inq.id} className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white text-sm">{inq.subject}</h4>
                      <div className="text-xs text-stone-400">
                        From: <strong className="text-stone-200">{inq.name}</strong> ({inq.email} {inq.phone ? `· ${inq.phone}` : ''})
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-semibold ${
                          inq.status === 'unread'
                            ? 'bg-amber-950 text-amber-400 border border-amber-500/40'
                            : 'bg-stone-900 text-stone-400 border border-stone-800'
                        }`}
                      >
                        {inq.status}
                      </span>
                      {inq.status === 'unread' && (
                        <button
                          onClick={() => updateInquiryStatus(inq.id, 'replied')}
                          className="px-2.5 py-1 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs rounded hover:bg-emerald-900 transition-colors"
                        >
                          Mark Replied
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-stone-300 bg-stone-900/60 p-3 rounded border border-stone-800 leading-relaxed">
                    &ldquo;{inq.message}&rdquo;
                  </p>

                  <div className="text-[11px] text-stone-500">
                    Received: {inq.createdAt}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. COUPONS TAB */}
        {activeTab === 'coupons' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left: Add coupon form */}
              <div className="bg-stone-950 p-6 border border-stone-800 rounded-sm space-y-4">
                <h3 className="font-royal text-base font-bold text-white flex items-center gap-2">
                  <Tag className="w-4 h-4 text-amber-400" />
                  <span>Create Privilege Voucher</span>
                </h3>

                <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-stone-400 mb-1">Coupon Code *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. VIP2026"
                      value={newCouponCode}
                      onChange={(e) => setNewCouponCode(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2 uppercase font-mono rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Discount (%) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="50"
                      value={newCouponPercent}
                      onChange={(e) => setNewCouponPercent(Number(e.target.value))}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2 font-mono rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Min Spend (USD) *</label>
                    <input
                      type="number"
                      required
                      min="100"
                      value={newCouponMin}
                      onChange={(e) => setNewCouponMin(Number(e.target.value))}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2 font-mono rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-sm transition-colors cursor-pointer mt-2"
                  >
                    Activate Privilege Code
                  </button>
                </form>
              </div>

              {/* Right: Active coupons list (2 cols) */}
              <div className="md:col-span-2 bg-stone-950 border border-stone-800 rounded-sm p-6 space-y-4">
                <h3 className="font-royal text-base font-bold text-white">
                  Active Concierge Promotion Vouchers
                </h3>

                <div className="space-y-3">
                  {coupons.map((c) => (
                    <div
                      key={c.code}
                      className="p-4 bg-stone-900/60 border border-stone-800 rounded-sm flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-mono text-sm font-bold text-amber-400 block">
                          {c.code}
                        </span>
                        <span className="text-stone-300 block">{c.description}</span>
                        <span className="text-stone-500 text-[11px]">
                          Min Spend: ${c.minSpend.toLocaleString()}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteCoupon(c.code)}
                        className="p-1.5 text-stone-500 hover:text-red-400 transition-colors"
                        aria-label="Delete coupon"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Add / Edit Modal */}
        {isAddingWatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#0e0f13] border border-stone-800 rounded-sm max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <h3 className="font-royal text-xl font-bold text-white">
                  {editingWatch ? 'Edit Timepiece Specifications' : 'Add New Vault Timepiece'}
                </h3>
                <button
                  onClick={() => setIsAddingWatch(false)}
                  className="text-stone-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveWatch} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-400 mb-1">Timepiece Model Name *</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Manufacture Brand *</label>
                    <input
                      type="text"
                      required
                      value={formBrand}
                      onChange={(e) => setFormBrand(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Reference Number *</label>
                    <input
                      type="text"
                      required
                      value={formRef}
                      onChange={(e) => setFormRef(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 font-mono rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Collection</label>
                    <select
                      value={formCollection}
                      onChange={(e) => setFormCollection(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                    >
                      <option value="luxury">Haute Horlogerie / Tourbillons</option>
                      <option value="chronograph">Chronograph</option>
                      <option value="sports">Sports & Divers</option>
                      <option value="dress">Classic Dress</option>
                      <option value="automatic">Automatic</option>
                      <option value="womens">Women&apos;s Jewelry</option>
                      <option value="mens">Men&apos;s Luxury</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Price (USD) *</label>
                    <input
                      type="number"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(Number(e.target.value))}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 font-mono rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Vault Stock Available *</label>
                    <input
                      type="number"
                      required
                      value={formStock}
                      onChange={(e) => setFormStock(Number(e.target.value))}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 font-mono rounded-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Movement Type</label>
                    <select
                      value={formMovement}
                      onChange={(e) => setFormMovement(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                    >
                      <option value="Automatic">Automatic</option>
                      <option value="Manual Mechanical">Manual Mechanical</option>
                      <option value="High-Precision Quartz">High-Precision Quartz</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-400 mb-1">Case Metallurgy</label>
                    <input
                      type="text"
                      value={formCaseMaterial}
                      onChange={(e) => setFormCaseMaterial(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-stone-400 mb-1">Description & Provenance</label>
                    <textarea
                      rows={3}
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 text-stone-100 p-2.5 rounded-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => setIsAddingWatch(false)}
                    className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold uppercase rounded-sm cursor-pointer"
                  >
                    Save Timepiece
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
