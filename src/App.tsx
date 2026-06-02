/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { ShopCatalog } from './components/ShopCatalog';
import { ProductDetailView } from './components/ProductDetailView';
import { CartView } from './components/CartView';
import { CheckoutForm } from './components/CheckoutForm';
import { CustomerProfileDashboard } from './components/CustomerProfileDashboard';
import { AdminPanel } from './components/AdminPanel';
import {
  AboutUs,
  FAQ,
  BlogSection,
  TermsConditions,
  PrivacyPolicy,
  ReturnRefunds
} from './components/StaticPages';
import { seedDatabaseIfNeeded } from './data/dbHelper';

const MainAppLayout: React.FC = () => {
  const { currentSection } = useApp();

  // Seed baseline Firestore records on startup
  useEffect(() => {
    seedDatabaseIfNeeded()
      .then(() => console.log('Database verification and seeding completed successfully.'))
      .catch((err) => console.error('Database seeding error:', err));
  }, []);

  // Dispatch Page Render
  const renderActivePage = () => {
    switch (currentSection) {
      case 'home':
        return <Home />;
      case 'shop':
        return <ShopCatalog />;
      case 'product':
        return <ProductDetailView />;
      case 'cart':
        return <CartView />;
      case 'checkout':
        return <CheckoutForm />;
      case 'profile':
        return <CustomerProfileDashboard />;
      case 'admin':
        return <AdminPanel />;
      case 'about':
        return <AboutUs />;
      case 'faq':
        return <FAQ />;
      case 'blog':
        return <BlogSection />;
      case 'terms':
        return <TermsConditions />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'refunds':
        return <ReturnRefunds />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-amber-955/30 selection:bg-amber-900/30 selection:text-amber-200">
      
      {/* Global Interactive Header */}
      <Header />

      {/* Primary Dynamic Main Content Stage */}
      <main className="flex-1 bg-zinc-950 relative">
        {renderActivePage()}
      </main>

      {/* Global Site Footer */}
      <Footer />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppLayout />
    </AppProvider>
  );
}
