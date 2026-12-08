import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { BRAND_IDENTITY, PROFILE_COPY, WHY_CHOOSE_PILLARS } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

export default function BrandPhilosophy() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 92%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const cards = cardsRef.current.filter(Boolean);
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsContainerRef.current || sectionRef.current,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-14 sm:py-20 md:py-28 bg-ivory-warm/40 overflow-hidden border-t border-b border-navy-900/10"
    >
      <div
        className="absolute inset-0 bg-brand-pattern opacity-[0.04] pointer-events-none bg-center bg-cover"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-14 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
              <span className="w-8 h-[1.5px] bg-navy-950/60" />
              <span className="text-[10px] sm:text-xs tracking-widest-xl sm:tracking-widest-2xl uppercase font-semibold font-mono text-navy-950">
                01 // WHY CHOOSE ZAFIZZY
              </span>
            </div>
            <h2
              ref={headlineRef}
              className="font-serif text-2xl sm:text-4xl md:text-5xl text-navy-950 font-normal max-w-3xl leading-[1.18] sm:leading-[1.15]"
            >
              {PROFILE_COPY.headline}
            </h2>
            <p className="text-navy-900/80 text-sm sm:text-base font-normal leading-relaxed max-w-3xl mt-3">
              {PROFILE_COPY.welcome}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-navy-900/15 rounded-sm text-xs font-mono text-navy-950 shrink-0 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-navy-950 shrink-0" />
            <span>37,000+ Formulas &amp; Growing</span>
          </div>
        </div>

        {/* 5 Value Pillars from Profile PDF */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 mt-6 sm:mt-10"
        >
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              ref={(el) => (cardsRef.current[idx] = el)}
              className={`will-change-transform relative p-6 sm:p-8 bg-white/95 border border-navy-900/10 rounded-sm hover:border-navy-900/30 transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300 group shadow-sm hover:shadow-luxury flex flex-col justify-between ${
                idx === 3 ? 'lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs tracking-widest text-navy-950/60 font-semibold">
                    {pillar.number}
                  </span>
                  <div className="w-5 h-5 flex items-center justify-center text-navy-900/40 group-hover:text-navy-950 transition-colors">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                    </svg>
                  </div>
                </div>

                <p className="text-[11px] tracking-widest-xl uppercase text-navy-950/70 font-mono font-semibold mb-1.5">
                  {pillar.subtitle}
                </p>

                <h3 className="font-serif text-2xl text-navy-950 font-medium mb-3 group-hover:text-black transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-navy-900 text-sm font-normal leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-navy-900/10 flex items-center justify-between text-[11px] text-navy-900/60 font-mono">
                <span>ZÄFIZZY PERFUMERS</span>
                <span>NATURAL BLENDING</span>
              </div>
            </div>
          ))}

          {/* 6th Grid Card: 37K+ Formulas Highlight */}
          <div className="relative p-6 sm:p-8 bg-navy-950 text-white rounded-sm shadow-luxury flex flex-col justify-between overflow-hidden">
            <div className="absolute right-0 top-0 w-48 h-full bg-brand-pattern opacity-10 bg-cover bg-right pointer-events-none" />
            <div className="relative z-10">
              <span className="text-[10px] uppercase tracking-widest-xl text-mist-blue font-mono block mb-3">
                WITH GRACE OF ALLAAH (SWT)
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-3">
                37,000+ Formulas
              </h3>
              <p className="text-white/80 text-sm leading-relaxed">
                {PROFILE_COPY.formulasNote}
              </p>
            </div>
            <div className="relative z-10 mt-6 pt-3.5 border-t border-white/15 flex items-center justify-between text-[11px] font-mono text-mist-blue">
              <span>{BRAND_IDENTITY.tagline}</span>
              <a href="#/about" className="underline hover:text-white transition-colors">
                Our Story →
              </a>
            </div>
          </div>
        </div>

        {/* Brand Invitation Callout */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-12 bg-navy-900 text-white rounded-sm relative overflow-hidden shadow-luxury">
          <div className="absolute right-0 top-0 w-96 h-full bg-brand-pattern opacity-10 bg-cover bg-right pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <span className="text-[10px] uppercase tracking-widest-xl sm:tracking-widest-2xl text-mist-blue font-semibold block mb-2 sm:mb-3">
              HOUSE OF {BRAND_IDENTITY.name}
            </span>
            <p className="font-serif text-lg sm:text-2xl md:text-3xl font-light italic leading-relaxed text-ivory-warm">
              "{PROFILE_COPY.invitationQuote}"
            </p>
            <div className="mt-4 sm:mt-6 flex items-center gap-3">
              <div className="w-6 h-px bg-mist-blue/40" />
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-mist-blue/80">
                {BRAND_IDENTITY.displayName} — {BRAND_IDENTITY.motto}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
