import React from 'react';
import { ArrowUpRight, MessageCircle, MapPin, Phone } from 'lucide-react';
import { BRAND_IDENTITY, PROFILE_COPY } from '../data/brandData';

export default function ClosingBrandStatement({ onOpenConcierge }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-white/75 pt-14 sm:pt-20 md:pt-24 pb-12 sm:pb-16 border-t border-navy-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Closing Composition */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <div className="flex flex-col items-center justify-center mb-6 sm:mb-8">
            <img
              decoding="async"
              src={BRAND_IDENTITY.assets.logo}
              alt="ZÄFIZZY Brand Logo — Perfumers & Perfumery"
              className="h-12 sm:h-20 md:h-24 w-auto object-contain transition-transform duration-500 hover:scale-105"
            />
            <img
              decoding="async"
              src={BRAND_IDENTITY.assets.bismillah}
              alt="Bismillah ir-Rahman ir-Rahim"
              className="h-3 sm:h-4 md:h-5 w-auto object-contain mt-2 sm:mt-3 opacity-90"
            />
          </div>

          <p className="font-serif text-xl sm:text-3xl md:text-4xl text-navy-900 font-light leading-snug mb-6 sm:mb-8">
            "{PROFILE_COPY.invitationQuote}"
          </p>

          <p className="text-navy-muted text-xs sm:text-sm md:text-base font-light max-w-xl mx-auto mb-8 sm:mb-10">
            {PROFILE_COPY.contactBody}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onOpenConcierge()}
              className="btn-luxury-shimmer inline-flex items-center justify-center gap-3 bg-navy-900 text-white text-xs uppercase tracking-widest-xl px-7 py-3.5 sm:px-8 sm:py-4 rounded-sm hover:bg-navy-800 transition-[color,background-color,border-color,box-shadow,opacity,transform] shadow-luxury hover:shadow-luxury-hover w-full sm:w-auto"
            >
              <span>Order &amp; Inquiry Desk</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="#/about"
              className="inline-flex items-center justify-center gap-2 border border-navy-900/20 text-navy-900 text-xs uppercase tracking-widest px-6 py-3.5 sm:py-4 rounded-sm hover:bg-navy-900/5 transition-colors w-full sm:w-auto"
            >
              <span>About ZAFIZZY</span>
            </a>
          </div>
        </div>

        <div className="w-full h-px bg-navy-900/10 mb-10 sm:mb-12" />

        {/* Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-xs">
          {/* Column 1 */}
          <div className="space-y-3">
            <span className="font-mono text-[11px] tracking-widest uppercase text-navy-900 font-semibold block">
              HOUSE OF ZÄFIZZY
            </span>
            <p className="text-navy-muted leading-relaxed font-light">
              Independent fragrance formulation lab crafting natural-blended fragrance oils and perfumes across five quality collections.
            </p>
            <div className="text-[11px] font-mono text-navy-900/70">
              {BRAND_IDENTITY.tagline}
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-2">
            <span className="font-mono text-[11px] tracking-widest uppercase text-navy-900 font-semibold block mb-3">
              EXPLORE
            </span>
            <ul className="space-y-2 text-navy-muted">
              <li>
                <a href="#/collection/both" className="hover:text-navy-900 transition-colors">
                  All Fragrances
                </a>
              </li>
              <li>
                <a href="#/collection/him" className="hover:text-navy-900 transition-colors">
                  Collection For Him
                </a>
              </li>
              <li>
                <a href="#/collection/her" className="hover:text-navy-900 transition-colors">
                  Collection For Her
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-navy-900 transition-colors">
                  Patron Reviews
                </a>
              </li>
              <li>
                <a href="#/about" className="hover:text-navy-900 transition-colors">
                  About ZAFIZZY
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Verified Contact */}
          <div className="space-y-2">
            <span className="font-mono text-[11px] tracking-widest uppercase text-navy-900 font-semibold block mb-3">
              DIRECT CONTACT
            </span>
            <ul className="space-y-2.5 text-navy-muted font-light">
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-navy-900 shrink-0" />
                <span>{BRAND_IDENTITY.location}</span>
              </li>
              <li>
                <a
                  href={BRAND_IDENTITY.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-navy-900 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-navy-900 shrink-0" />
                  <span>WhatsApp: {BRAND_IDENTITY.contact.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_IDENTITY.contact.telHref}
                  className="flex items-center gap-1.5 hover:text-navy-900 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-navy-900 shrink-0" />
                  <span>Call: {BRAND_IDENTITY.contact.displayPhone}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col justify-between items-start md:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[11px] uppercase tracking-widest text-navy-900 hover:text-navy-muted transition-colors py-2 flex items-center gap-2 group"
            >
              <span>Return to Top</span>
              <span className="transition-transform group-hover:-translate-y-1">↑</span>
            </button>

            <div className="text-left md:text-right mt-6 md:mt-0 text-[11px] text-navy-muted/70 font-mono">
              <div>{BRAND_IDENTITY.motto}</div>
              <div>
                © {new Date().getFullYear()} {BRAND_IDENTITY.name}. ALL RIGHTS RESERVED.
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
