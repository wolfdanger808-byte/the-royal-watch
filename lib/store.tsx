'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Watch,
  CartItem,
  Order,
  OrderStatus,
  CustomerUser,
  Inquiry,
  Coupon,
  WatchCollection
} from './types';
import {
  INITIAL_WATCHES,
  INITIAL_COUPONS,
  INITIAL_INQUIRIES
} from './data';

export type AppView =
  | 'home'
  | 'shop'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'order-tracking'
  | 'about'
  | 'contact'
  | 'faq'
  | 'account'
  | 'wishlist'
  | 'admin'
  | 'shipping-policy'
  | 'returns-policy'
  | 'privacy-policy'
  | 'terms-policy';

export type Currency = 'USD' | 'PKR';
const USD_TO_PKR_RATE = 278;

interface StoreContextType {
  // Navigation
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  selectedWatchId: string | null;
  setSelectedWatchId: (id: string | null) => void;
  selectedCollectionFilter: WatchCollection | null;
  setSelectedCollectionFilter: (coll: WatchCollection | null) => void;
  selectedBrandFilter: string | null;
  setSelectedBrandFilter: (brand: string | null) => void;
  navigateToProduct: (watchId: string) => void;
  navigateToCollection: (collection: WatchCollection) => void;
  navigateToBrand: (brand: string) => void;

  // Currency
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (amountInUSD: number) => string;
  convertPrice: (amountInUSD: number) => number;

  // Products
  watches: Watch[];
  addWatch: (watch: Watch) => void;
  updateWatch: (watch: Watch) => void;
  deleteWatch: (id: string) => void;
  resetWatches: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (watch: Watch, qty?: number, strap?: string) => void;
  removeFromCart: (watchId: string) => void;
  updateQuantity: (watchId: string, quantity: number) => void;
  clearCart: () => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartShipping: number;
  cartTotal: number;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (watchId: string) => void;
  isWishlisted: (watchId: string) => boolean;

  // Orders
  orders: Order[];
  createOrder: (orderPayload: {
    customerName: string;
    email: string;
    phone: string;
    shippingAddress: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
    paymentMethod: 'cod' | 'bank_wire' | 'card';
    notes?: string;
  }) => Order;
  latestOrder: Order | null;
  getOrderByIdOrTracking: (query: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Inquiries
  inquiries: Inquiry[];
  submitInquiry: (data: { name: string; email: string; phone?: string; subject: string; message: string }) => void;
  updateInquiryStatus: (id: string, status: 'unread' | 'replied' | 'archived') => void;

  // Coupons
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;

  // Auth / User
  user: CustomerUser | null;
  isAdmin: boolean;
  login: (email: string, name?: string, asAdmin?: boolean) => void;
  logout: () => void;
  register: (name: string, email: string, phone?: string) => void;

  // Quick View
  quickViewWatch: Watch | null;
  setQuickViewWatch: (watch: Watch | null) => void;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

const STORAGE_KEYS = {
  WATCHES: 'trw_watches_v1',
  CART: 'trw_cart_v1',
  WISHLIST: 'trw_wishlist_v1',
  ORDERS: 'trw_orders_v1',
  USER: 'trw_user_v1',
  CURRENCY: 'trw_currency_v1',
  INQUIRIES: 'trw_inquiries_v1',
  COUPONS: 'trw_coupons_v1'
};

const DEFAULT_DEMO_ORDER: Order = {
  id: 'TRW-98210',
  customerName: 'H.E. Tariq Al-Mansoor',
  email: 't.mansoor@royalholding.ae',
  phone: '+971 50 123 4567',
  shippingAddress: {
    street: 'Emirates Hills Villa 42',
    city: 'Dubai',
    state: 'Dubai',
    postalCode: '00000',
    country: 'United Arab Emirates'
  },
  items: [
    {
      watchId: 'trw-skeleton-tourbillon',
      watchName: 'Sovereign Grand Tourbillon',
      brand: 'The Royal Atelier',
      price: 48500,
      quantity: 1,
      image: '/images/royal_hero.jpg'
    }
  ],
  subtotal: 48500,
  discount: 4850,
  shippingFee: 0,
  total: 43650,
  currency: 'USD',
  paymentMethod: 'bank_wire',
  paymentStatus: 'paid',
  orderStatus: 'chronometric_test',
  createdAt: '2026-10-14 09:30',
  trackingNumber: 'TRW-98210-CHRONO',
  estimatedDelivery: 'Oct 19, 2026',
  notes: 'Secure armored delivery with Geneva Seal certificate'
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Navigation state
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedWatchId, setSelectedWatchId] = useState<string | null>(null);
  const [selectedCollectionFilter, setSelectedCollectionFilter] = useState<WatchCollection | null>(null);
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string | null>(null);

  // Currency
  const [currency, setCurrencyState] = useState<Currency>(() => {
    if (typeof window === 'undefined') return 'USD';
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENCY);
      return saved === 'PKR' ? 'PKR' : 'USD';
    } catch {
      return 'USD';
    }
  });

  // Watches Catalog
  const [watches, setWatches] = useState<Watch[]>(() => {
    if (typeof window === 'undefined') return INITIAL_WATCHES;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WATCHES);
      return saved ? JSON.parse(saved) : INITIAL_WATCHES;
    } catch {
      return INITIAL_WATCHES;
    }
  });

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Wishlist
  const [wishlist, setWishlist] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window === 'undefined') return [DEFAULT_DEMO_ORDER];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [DEFAULT_DEMO_ORDER];
    } catch {
      return [DEFAULT_DEMO_ORDER];
    }
  });
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  // Inquiries
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    if (typeof window === 'undefined') return INITIAL_INQUIRIES;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
    } catch {
      return INITIAL_INQUIRIES;
    }
  });

  // Coupons
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    if (typeof window === 'undefined') return INITIAL_COUPONS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COUPONS);
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });

  // Auth
  const [user, setUser] = useState<CustomerUser | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.user || null;
      }
      return null;
    } catch {
      return null;
    }
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.isAdmin || false;
      }
      return false;
    } catch {
      return false;
    }
  });

  // Modals & Feedback
  const [quickViewWatch, setQuickViewWatch] = useState<Watch | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem(STORAGE_KEYS.CURRENCY, c);
  };

  const convertPrice = (usd: number): number => {
    return currency === 'PKR' ? Math.round(usd * USD_TO_PKR_RATE) : usd;
  };

  const formatPrice = (usd: number): string => {
    if (currency === 'PKR') {
      const pkr = Math.round(usd * USD_TO_PKR_RATE);
      return `₨ ${pkr.toLocaleString('en-PK')}`;
    }
    return `$${usd.toLocaleString('en-US')}`;
  };

  // Navigation helpers
  const navigateToProduct = (watchId: string) => {
    setSelectedWatchId(watchId);
    setActiveView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCollection = (collection: WatchCollection) => {
    setSelectedCollectionFilter(collection);
    setSelectedBrandFilter(null);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBrand = (brand: string) => {
    setSelectedBrandFilter(brand);
    setSelectedCollectionFilter(null);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const addToCart = (watch: Watch, qty = 1, strap?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.watch.id === watch.id);
      let updated: CartItem[];
      if (existing) {
        updated = prev.map((item) =>
          item.watch.id === watch.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        updated = [...prev, { watch, quantity: qty, selectedStrap: strap || watch.strapMaterial }];
      }
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(updated));
      return updated;
    });
    showToast(`Added ${watch.name} to your Royal Cart`);
    setCartDrawerOpen(true);
  };

  const removeFromCart = (watchId: string) => {
    setCart((prev) => {
      const updated = prev.filter((item) => item.watch.id !== watchId);
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(updated));
      return updated;
    });
  };

  const updateQuantity = (watchId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(watchId);
      return;
    }
    setCart((prev) => {
      const updated = prev.map((item) =>
        item.watch.id === watchId ? { ...item, quantity } : item
      );
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(updated));
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    localStorage.removeItem(STORAGE_KEYS.CART);
  };

  // Calculations
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.watch.price * item.quantity,
    0
  );

  let cartDiscount = 0;
  if (appliedCoupon && cartSubtotal >= appliedCoupon.minSpend) {
    if (appliedCoupon.discountType === 'percent') {
      cartDiscount = Math.round((cartSubtotal * appliedCoupon.discountValue) / 100);
    } else {
      cartDiscount = appliedCoupon.discountValue;
    }
  }

  const cartShipping = cartSubtotal === 0 ? 0 : cartSubtotal >= 5000 ? 0 : 150;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartShipping);

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === cleanCode);
    if (!found) {
      return { success: false, message: 'Invalid or expired concierge promotion code.' };
    }
    if (cartSubtotal < found.minSpend) {
      return {
        success: false,
        message: `Promotion requires a minimum order value of ${formatPrice(found.minSpend)}.`
      };
    }
    setAppliedCoupon(found);
    return { success: true, message: `Privilege code ${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Wishlist operations
  const toggleWishlist = (watchId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(watchId);
      const updated = exists
        ? prev.filter((id) => id !== watchId)
        : [...prev, watchId];
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(updated));
      showToast(exists ? 'Removed from your Wishlist' : 'Saved to your Wishlist');
      return updated;
    });
  };

  const isWishlisted = (watchId: string) => wishlist.includes(watchId);

  // Orders
  const createOrder = (orderPayload: {
    customerName: string;
    email: string;
    phone: string;
    shippingAddress: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
    paymentMethod: 'cod' | 'bank_wire' | 'card';
    notes?: string;
  }): Order => {
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const trackingNumber = `TRW-2026-${randomSuffix}`;
    const id = `ORD-${randomSuffix}`;

    const newOrder: Order = {
      id,
      customerName: orderPayload.customerName,
      email: orderPayload.email,
      phone: orderPayload.phone,
      shippingAddress: orderPayload.shippingAddress,
      items: cart.map((item) => ({
        watchId: item.watch.id,
        watchName: item.watch.name,
        brand: item.watch.brand,
        price: item.watch.price,
        quantity: item.quantity,
        image: item.watch.image
      })),
      subtotal: cartSubtotal,
      discount: cartDiscount,
      shippingFee: cartShipping,
      total: cartTotal,
      currency,
      paymentMethod: orderPayload.paymentMethod,
      paymentStatus:
        orderPayload.paymentMethod === 'card'
          ? 'paid'
          : orderPayload.paymentMethod === 'cod'
          ? 'pending_cod'
          : 'pending_verification',
      orderStatus: 'vault_verification',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      trackingNumber,
      estimatedDelivery: '3 - 5 Business Days (Armored White-Glove Transit)',
      notes: orderPayload.notes
    };

    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
      return updated;
    });

    setLatestOrder(newOrder);
    clearCart();
    return newOrder;
  };

  const getOrderByIdOrTracking = (query: string): Order | undefined => {
    const q = query.trim().toUpperCase();
    return orders.find(
      (o) =>
        o.id.toUpperCase() === q ||
        o.trackingNumber.toUpperCase() === q ||
        o.email.toUpperCase() === q
    );
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => {
      const updated = prev.map((o) => (o.id === orderId ? { ...o, orderStatus: status } : o));
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
      return updated;
    });
    showToast(`Order status updated to ${status.replace('_', ' ').toUpperCase()}`);
  };

  // Catalog admin actions
  const addWatch = (watch: Watch) => {
    setWatches((prev) => {
      const updated = [watch, ...prev];
      localStorage.setItem(STORAGE_KEYS.WATCHES, JSON.stringify(updated));
      return updated;
    });
    showToast(`Timepiece "${watch.name}" added to boutique catalog`);
  };

  const updateWatch = (watch: Watch) => {
    setWatches((prev) => {
      const updated = prev.map((w) => (w.id === watch.id ? watch : w));
      localStorage.setItem(STORAGE_KEYS.WATCHES, JSON.stringify(updated));
      return updated;
    });
    showToast(`Timepiece "${watch.name}" updated successfully`);
  };

  const deleteWatch = (id: string) => {
    setWatches((prev) => {
      const updated = prev.filter((w) => w.id !== id);
      localStorage.setItem(STORAGE_KEYS.WATCHES, JSON.stringify(updated));
      return updated;
    });
    showToast('Timepiece removed from catalog');
  };

  const resetWatches = () => {
    setWatches(INITIAL_WATCHES);
    localStorage.removeItem(STORAGE_KEYS.WATCHES);
    showToast('Catalog restored to master inventory');
  };

  // Inquiry actions
  const submitInquiry = (data: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  }) => {
    const newInq: Inquiry = {
      id: `inq-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      status: 'unread',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setInquiries((prev) => {
      const updated = [newInq, ...prev];
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
      return updated;
    });
    showToast('Concierge inquiry submitted. A horology specialist will contact you.');
  };

  const updateInquiryStatus = (id: string, status: 'unread' | 'replied' | 'archived') => {
    setInquiries((prev) => {
      const updated = prev.map((i) => (i.id === id ? { ...i, status } : i));
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
      return updated;
    });
    showToast(`Inquiry marked as ${status}`);
  };

  // Coupon admin actions
  const addCoupon = (coupon: Coupon) => {
    setCoupons((prev) => {
      const updated = [coupon, ...prev.filter((c) => c.code !== coupon.code)];
      localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(updated));
      return updated;
    });
    showToast(`Coupon ${coupon.code} active`);
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => {
      const updated = prev.filter((c) => c.code !== code);
      localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(updated));
      return updated;
    });
    showToast(`Coupon ${code} removed`);
  };

  // Auth actions
  const login = (email: string, name?: string, asAdmin = false) => {
    const clientUser: CustomerUser = {
      id: `usr-${Date.now()}`,
      name: name || email.split('@')[0],
      email,
      joinedDate: 'October 2026',
      savedAddresses: [
        {
          id: 'addr-1',
          label: 'Primary Residence',
          street: 'Block 4, Clifton Marine Drive',
          city: 'Karachi',
          state: 'Sindh',
          postalCode: '75600',
          country: 'Pakistan'
        }
      ]
    };
    setUser(clientUser);
    setIsAdmin(asAdmin);
    localStorage.setItem(
      STORAGE_KEYS.USER,
      JSON.stringify({ user: clientUser, isAdmin: asAdmin })
    );
    showToast(asAdmin ? 'Authenticated with Royal Admin Privileges' : `Welcome, ${clientUser.name}`);
  };

  const register = (name: string, email: string, phone?: string) => {
    const clientUser: CustomerUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      joinedDate: 'October 2026',
      savedAddresses: []
    };
    setUser(clientUser);
    setIsAdmin(false);
    localStorage.setItem(
      STORAGE_KEYS.USER,
      JSON.stringify({ user: clientUser, isAdmin: false })
    );
    showToast(`Royal Patron account registered for ${name}`);
  };

  const logout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem(STORAGE_KEYS.USER);
    showToast('Signed out of Royal Account');
  };

  return (
    <StoreContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedWatchId,
        setSelectedWatchId,
        selectedCollectionFilter,
        setSelectedCollectionFilter,
        selectedBrandFilter,
        setSelectedBrandFilter,
        navigateToProduct,
        navigateToCollection,
        navigateToBrand,
        currency,
        setCurrency,
        formatPrice,
        convertPrice,
        watches,
        addWatch,
        updateWatch,
        deleteWatch,
        resetWatches,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartDrawerOpen,
        setCartDrawerOpen,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        cartSubtotal,
        cartDiscount,
        cartShipping,
        cartTotal,
        wishlist,
        toggleWishlist,
        isWishlisted,
        orders,
        createOrder,
        latestOrder,
        getOrderByIdOrTracking,
        updateOrderStatus,
        inquiries,
        submitInquiry,
        updateInquiryStatus,
        coupons,
        addCoupon,
        deleteCoupon,
        user,
        isAdmin,
        login,
        logout,
        register,
        quickViewWatch,
        setQuickViewWatch,
        toastMessage,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
