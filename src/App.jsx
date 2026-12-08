import React, { useState, useEffect, lazy, Suspense } from 'react';
import BrandPreloader from './components/BrandPreloader';
import Navbar from './components/Navbar';
import PerfumeExperience from './components/3d/PerfumeExperience';
import BrandPhilosophy from './components/BrandPhilosophy';
import PerfumeCollectionShowcase from './components/PerfumeCollectionShowcase';
import SignatureFragrance from './components/SignatureFragrance';
import PoemDuoComparison from './components/PoemDuoComparison';
import FragranceWorld from './components/FragranceWorld';
import PatronReviews from './components/PatronReviews';
import AtelierConsultationBanner from './components/AtelierConsultationBanner';
import ClosingBrandStatement from './components/ClosingBrandStatement';
import ProductsPage from './components/ProductsPage';
import AboutPage from './components/AboutPage';
import { CurrencyProvider } from './context/CurrencyContext';
import { CartProvider, useCart } from './context/CartContext';

const OrderDrawer = lazy(() => import('./components/OrderDrawer'));

// Tiny hash router: "#/collection/him|her|both" shows the products page, "#/about" shows About, anything else is Home.
const parseRoute = () => {
  if (window.location.hash === '#/about') return 'about';
  const m = window.location.hash.match(/^#\/collection(?:\/(him|her|both))?/);
  return m ? m[1] || 'both' : null;
};

function AppShell() {
  const [audience, setAudience] = useState(parseRoute);
  const { drawerOpen, openInquiry } = useCart();

  useEffect(() => {
    const onHash = () => {
      setAudience(parseRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className="relative min-h-screen text-navy-900 selection:bg-navy-900 selection:text-white flex flex-col font-sans">
      <BrandPreloader />

      {/* Fixed Site Background (BG.webp) */}
      <div
        className="fixed inset-0 w-full h-full pointer-events-none bg-cover bg-center bg-no-repeat z-0 transform-gpu"
        style={{
          backgroundImage: "url('/assets/BG.webp')",
          willChange: 'transform',
        }}
        aria-hidden="true"
      />

      <Navbar
        isHome={!audience}
        onOpenConcierge={(topic) => openInquiry(topic)}
      />

      {audience ? (
        <main id="main-content" className="relative z-10 flex-grow">
          {audience === 'about' ? (
            <AboutPage onOpenConcierge={(topic) => openInquiry(topic)} />
          ) : (
            <ProductsPage audience={audience} />
          )}
        </main>
      ) : (
        <main id="main-content" className="relative z-10 flex-grow">
          <section id="experience" className="relative w-full">
            <PerfumeExperience />
          </section>

          <BrandPhilosophy />

          <PerfumeCollectionShowcase />

          <SignatureFragrance />

          <PoemDuoComparison />

          <FragranceWorld />

          <PatronReviews />

          <AtelierConsultationBanner onOpenConcierge={(topic) => openInquiry(topic)} />
        </main>
      )}

      <ClosingBrandStatement onOpenConcierge={(topic) => openInquiry(topic)} />

      {drawerOpen && (
        <Suspense fallback={null}>
          <OrderDrawer />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </CurrencyProvider>
  );
}
