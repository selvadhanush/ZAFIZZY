import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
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
import RecentOrderPopup from './components/RecentOrderPopup';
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
  const bgRef = useRef(null);

  useEffect(() => {
    const onHash = () => {
      setAudience(parseRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const el = bgRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const maxShift = window.innerHeight * 0.11;
      const yOffset = (0.5 - progress) * 2 * maxShift;
      el.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [audience]);

  return (
    <div className="relative min-h-screen text-navy-900 selection:bg-navy-900 selection:text-white flex flex-col font-sans">
      <BrandPreloader />

      {/* Parallax Site Background (BG.webp) */}
      <div
        ref={bgRef}
        className="fixed -top-[12vh] left-0 w-full h-[124vh] pointer-events-none bg-cover bg-center bg-no-repeat z-0 transform-gpu"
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

      <RecentOrderPopup />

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
