'use client';

import React from 'react';
import { StoreProvider, useStore } from '@/lib/store';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedCollections from '@/components/FeaturedCollections';
import BestsellingSection from '@/components/BestsellingSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import BrandShowcase from '@/components/BrandShowcase';
import PromotionalBanner from '@/components/PromotionalBanner';
import TestimonialsSection from '@/components/TestimonialsSection';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import ProductDetailView from '@/components/ProductDetailView';
import ShopCatalogView from '@/components/ShopCatalogView';
import CheckoutView from '@/components/CheckoutView';
import OrderConfirmationView from '@/components/OrderConfirmationView';
import OrderTrackingView from '@/components/OrderTrackingView';
import WishlistView from '@/components/WishlistView';
import AccountView from '@/components/AccountView';
import AdminDashboard from '@/components/AdminDashboard';
import AboutView from '@/components/AboutView';
import ContactView from '@/components/ContactView';
import FAQView from '@/components/FAQView';
import PolicyView from '@/components/PolicyModal';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ToastNotification from '@/components/ToastNotification';

function AppContent() {
  const { activeView } = useStore();

  const renderActiveView = () => {
    switch (activeView) {
      case 'shop':
        return <ShopCatalogView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'checkout':
      case 'cart':
        return <CheckoutView />;
      case 'order-confirmation':
        return <OrderConfirmationView />;
      case 'order-tracking':
        return <OrderTrackingView />;
      case 'wishlist':
        return <WishlistView />;
      case 'account':
        return <AccountView />;
      case 'admin':
        return <AdminDashboard />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'faq':
        return <FAQView />;
      case 'shipping-policy':
      case 'returns-policy':
      case 'privacy-policy':
      case 'terms-policy':
        return <PolicyView />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            <FeaturedCollections />
            <BestsellingSection />
            <WhyChooseUs />
            <BrandShowcase />
            <PromotionalBanner />
            <TestimonialsSection />
            <NewsletterSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090a0c] selection:bg-amber-500/30 selection:text-amber-200">
      <Navbar />
      <main className="flex-1">{renderActiveView()}</main>
      <Footer />

      {/* Global Overlays & Modals */}
      <CartDrawer />
      <QuickViewModal />
      <FloatingWhatsApp />
      <ToastNotification />
    </div>
  );
}

export default function Home() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
