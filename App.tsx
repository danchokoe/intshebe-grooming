import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import BrandStory from './components/BrandStory';
import Team from './components/Team';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AiAdvisor from './components/AiAdvisor';
import Preloader from './components/Preloader';
import Checkout from './components/Checkout';
import AdminPanel from './components/AdminPanel';
import Support from './components/Support';
import ShippingReturns from './components/ShippingReturns';
import FAQ from './components/FAQ';
import TrackOrder from './components/TrackOrder';
import ContactUs from './components/ContactUs';
import PrivacyPolicy from './components/PrivacyPolicy';
import { CartProvider } from './context/CartContext';

type View = 'home' | 'checkout' | 'admin' | 'support' | 'shipping' | 'faq' | 'track' | 'contact' | 'privacy';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<View>('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Check URL for admin access
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin') {
      setCurrentView('admin');
    }
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'checkout':
        return <Checkout onBack={() => setCurrentView('home')} />;
      case 'admin':
        return <AdminPanel />;
      case 'support':
        return (
          <>
            <Navbar onAdminClick={() => setCurrentView('admin')} />
            <Support />
            <Footer onNavigate={setCurrentView} />
          </>
        );
      case 'shipping':
        return (
          <>
            <Navbar onAdminClick={() => setCurrentView('admin')} />
            <ShippingReturns />
            <Footer onNavigate={setCurrentView} />
          </>
        );
      case 'faq':
        return (
          <>
            <Navbar onAdminClick={() => setCurrentView('admin')} />
            <FAQ />
            <Footer onNavigate={setCurrentView} />
          </>
        );
      case 'track':
        return (
          <>
            <Navbar onAdminClick={() => setCurrentView('admin')} />
            <TrackOrder />
            <Footer onNavigate={setCurrentView} />
          </>
        );
      case 'contact':
        return (
          <>
            <Navbar onAdminClick={() => setCurrentView('admin')} />
            <ContactUs />
            <Footer onNavigate={setCurrentView} />
          </>
        );
      case 'privacy':
        return (
          <>
            <Navbar onAdminClick={() => setCurrentView('admin')} />
            <PrivacyPolicy />
            <Footer onNavigate={setCurrentView} />
          </>
        );
      default:
        return (
          <>
            <Navbar onAdminClick={() => setCurrentView('admin')} />
            <CartDrawer onCheckout={() => setCurrentView('checkout')} />
            
            <main className="animate-fadeIn">
              <Hero />
              <ProductList />
              <BrandStory />
              <Team />
            </main>
            
            <Footer onNavigate={setCurrentView} />
            <AiAdvisor />
          </>
        );
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-gold-500 selection:text-black">
        {loading ? <Preloader /> : renderView()}
      </div>
    </CartProvider>
  );
};

export default App;