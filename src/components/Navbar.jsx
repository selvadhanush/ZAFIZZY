import React, { useLayoutEffect, useState } from 'react';
import { Ellipsis, X, MessageCircle, ShoppingBag } from 'lucide-react';
import { BRAND_IDENTITY } from '../data/brandData';
import { useCart } from '../context/CartContext';
import CurrencySelector from './CurrencySelector';

export default function Navbar({ isHome, onOpenConcierge }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroActive, setHeroActive] = useState(isHome);
  const [darkSectionActive, setDarkSectionActive] = useState(false);
  const { itemCount, openCart } = useCart();

  useLayoutEffect(() => {
    const updateNavbarTone = () => {
      const hero = document.getElementById('experience');
      const world = document.getElementById('world');
      const navSampleY = 32;
      // Match the hero ScrollTrigger's end: 'bottom bottom'.
      setHeroActive(Boolean(isHome && hero && hero.getBoundingClientRect().bottom > window.innerHeight));
      if (isHome && world) {
        const wr = world.getBoundingClientRect();
        setDarkSectionActive(wr.top <= navSampleY && wr.bottom >= navSampleY);
      } else {
        setDarkSectionActive(false);
      }
    };
    window.addEventListener('scroll', updateNavbarTone, { passive: true });
    window.addEventListener('resize', updateNavbarTone);
    updateNavbarTone();
    return () => {
      window.removeEventListener('scroll', updateNavbarTone);
      window.removeEventListener('resize', updateNavbarTone);
    };
  }, [isHome]);

  const transparent = isHome && heroActive && !mobileMenuOpen;
  const lightInk = (transparent || (darkSectionActive && !mobileMenuOpen));
  const navLinks = [
    { label: 'Home', href: '#top' },
    {
      label: 'Collection',
      children: [
        { label: 'For Him', route: '#/collection/him' },
        { label: 'For Her', route: '#/collection/her' },
        { label: 'For Both', route: '#/collection/both' },
      ],
    },
    { label: 'Contact', action: 'contact' },
    { label: 'About Us', route: '#/about' },
  ];

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (link.action === 'contact') {
      if (onOpenConcierge) onOpenConcierge();
      return;
    }
    if (link.route) {
      window.location.hash = link.route;
      return;
    }
    const onSubRoute = window.location.hash.startsWith('#/');
    const go = () => {
      if (link.href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(link.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    };
    if (onSubRoute) {
      history.pushState(null, '', window.location.pathname + window.location.search);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      setTimeout(go, 150);
    } else {
      go();
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 border-b py-3 transition-colors duration-300 ${
          transparent
            ? 'bg-transparent border-transparent shadow-none'
            : darkSectionActive && !mobileMenuOpen
            ? 'bg-navy-950/35 backdrop-blur-md border-white/15 shadow-sm'
            : 'bg-white/30 backdrop-blur-md border-black/10 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
          {/* Brand identity */}
          <a
            href="#"
            className={`justify-self-start group focus:outline-none focus-visible:ring-2 ${
              lightInk ? 'focus-visible:ring-white' : 'focus-visible:ring-navy-900'
            }`}
            aria-label="ZÄFIZZY Home"
          >
            <img
              src={BRAND_IDENTITY.assets.logo}
              alt="ZÄFIZZY Perfumers & Perfumery"
              className={`h-7 sm:h-9 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                lightInk
                  ? 'brightness-0 invert drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
                  : 'drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]'
              }`}
            />
          </a>

          <img
            src={BRAND_IDENTITY.assets.bismillah}
            alt="Bismillah ir-Rahman ir-Rahim"
            className={`w-[38vw] sm:w-[44vw] max-w-[300px] h-auto object-contain ${
              lightInk
                ? 'brightness-0 invert drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
                : 'drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]'
            }`}
          />

          {/* Currency, Cart & Navigation Menu */}
          <div className="justify-self-end flex items-center gap-0.5 sm:gap-2">
            <div className="hidden md:block">
              <CurrencySelector transparent={lightInk} compact />
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openCart();
              }}
              aria-label={`Open order cart (${itemCount} items)`}
              className={`relative min-h-[44px] min-w-[40px] sm:min-w-[44px] flex items-center justify-center p-1.5 sm:p-2 focus:outline-none ${
                lightInk
                  ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]'
                  : 'text-black drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)]'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span
                  className={`absolute top-1.5 right-0.5 sm:right-1 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-mono font-bold flex items-center justify-center ${
                    lightInk ? 'bg-white text-navy-950' : 'bg-navy-950 text-white'
                  }`}
                >
                  {itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`min-h-[44px] min-w-[40px] sm:min-w-[44px] flex items-center justify-center p-1.5 sm:p-2 focus:outline-none ${
                lightInk
                  ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]'
                  : 'text-black drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)]'
              }`}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="navigation-drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Ellipsis className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation drawer */}
      <div
        id="navigation-drawer"
        className={`fixed inset-0 z-40 bg-navy-950/15 transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 w-5/6 max-w-sm h-full bg-gradient-to-b from-white/85 to-white/65 backdrop-blur-2xl backdrop-saturate-150 border-l border-white/60 shadow-[0_8px_40px_rgba(10,22,43,0.25),inset_1px_0_0_rgba(255,255,255,0.8)] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-black/10">
              <div className="flex items-center">
                <img
                  src={BRAND_IDENTITY.assets.logo}
                  alt="ZÄFIZZY Logo"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center p-1 text-black"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-5 pb-4 border-b border-black/10 flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-black/70">
                Currency
              </span>
              <CurrencySelector compact />
            </div>

            <nav className="mt-6 flex flex-col gap-6" aria-label="Main navigation">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} className="border-b border-black/10">
                    <span className="text-sm uppercase tracking-widest-xl text-black font-semibold py-2 block">
                      {link.label}
                    </span>
                    <div className="flex flex-col pl-4 pb-2">
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.route || child.href}
                          onClick={(e) => handleNavClick(e, child)}
                          className="text-xs uppercase tracking-widest text-black py-2 hover:text-black/60 transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    key={link.label}
                    href={link.route || link.href || '#'}
                    onClick={(e) => handleNavClick(e, link)}
                    className="text-sm uppercase tracking-widest-xl text-black font-semibold py-2 border-b border-black/10 hover:text-black/60 transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                  </a>
                )
              )}
            </nav>
          </div>

          <div className="space-y-3 pt-6 border-t border-black/10">
            <a
              href={BRAND_IDENTITY.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 text-xs uppercase tracking-widest border border-black/30 text-black flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Direct
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openCart();
              }}
              className="w-full py-3 text-xs uppercase tracking-widest bg-navy-900 text-white flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              Order Cart ({itemCount})
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
