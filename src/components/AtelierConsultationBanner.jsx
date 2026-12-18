import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles, MessageCircle, MapPin } from 'lucide-react';
import { BRAND_IDENTITY, PROFILE_COPY } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

export default function AtelierConsultationBanner({ onOpenConcierge }) {
  const bannerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        bannerRef.current,
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 92%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative py-12 sm:py-16 md:py-24 bg-white/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div
          ref={bannerRef}
          className="relative rounded-sm overflow-hidden border border-navy-900/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column */}
          <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[280px] lg:min-h-[380px] bg-navy-950 flex flex-col justify-between p-6 sm:p-8 md:p-10 text-white overflow-hidden">
            <img
              decoding="async"
              src={BRAND_IDENTITY.assets.fragranceWorld}
              alt="ZÄFIZZY Botanical Formulation"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/40 pointer-events-none" />

            <div className="relative z-10 flex items-center gap-2 text-mist-blue text-[11px] sm:text-xs font-mono uppercase tracking-widest mb-4 sm:mb-0">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CUSTOM &amp; BULK ORDERS</span>
            </div>

            <div className="relative z-10">
              <span className="text-[9px] sm:text-[10px] font-mono uppercase text-mist-blue/70 block mb-1">
                BESPOKE FORMULATION &amp; PRIVATE LABEL
              </span>
              <p className="font-serif text-xl sm:text-2xl md:text-3xl font-light text-white leading-snug">
                "{PROFILE_COPY.invitationQuote}"
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 bg-navy-900 text-white p-6 sm:p-10 md:p-14 flex flex-col justify-between relative">
            <div
              className="absolute inset-0 bg-brand-pattern opacity-10 pointer-events-none bg-cover bg-center"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <span className="w-6 h-px bg-mist-blue/40" />
                <span className="text-[10px] sm:text-[11px] tracking-widest-xl sm:tracking-widest-2xl uppercase font-semibold text-mist-blue">
                  06 // DIRECT WHATSAPP CONCIERGE
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-light text-white leading-tight mb-3 sm:mb-4">
                {PROFILE_COPY.contactHeadline}
              </h2>

              <p className="text-mist-blue/85 text-xs sm:text-sm font-light leading-relaxed max-w-xl mb-4">
                {PROFILE_COPY.contactBody}
              </p>
              <p className="text-mist-blue/70 text-xs font-light leading-relaxed max-w-xl mb-6 sm:mb-8">
                {PROFILE_COPY.bulkNote}
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[10px] sm:text-[11px] font-mono text-mist-blue/80 mb-8 sm:mb-10">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-mist-blue" />
                  <span>PONDICHERRY // WORLDWIDE EXPORT</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-mist-blue" />
                  <span>{BRAND_IDENTITY.contact.displayPhone}</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenConcierge('Bespoke Formulation / Bulk Order')}
                className="btn-luxury-shimmer inline-flex items-center justify-center gap-3 bg-white text-navy-900 text-xs uppercase tracking-widest-xl px-7 py-3.5 sm:px-8 sm:py-4 rounded-sm hover:bg-ivory-warm transition-[color,background-color,border-color,box-shadow,opacity,transform] font-medium shadow-luxury w-full sm:w-auto"
              >
                <span>Open Order &amp; Inquiry Desk</span>
                <ArrowUpRight className="w-4 h-4 text-navy-900" />
              </button>

              <a
                href={BRAND_IDENTITY.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white text-xs font-mono uppercase tracking-wider px-5 py-3.5 rounded-sm hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Direct</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
