import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Sliders, Leaf } from 'lucide-react';
import { BRAND_IDENTITY, GLOBAL_PILLARS, PROFILE_COPY } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = [Globe, Sliders, Leaf];

export default function FragranceWorld() {
  const sectionRef = useRef(null);
  const imageFrameRef = useRef(null);
  const narrativeColRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        imageFrameRef.current,
        { scale: 0.94, opacity: 0.85 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: imageFrameRef.current,
            start: 'top 92%',
            end: 'center 50%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        narrativeColRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: narrativeColRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="world"
      ref={sectionRef}
      className="relative py-14 sm:py-20 md:py-28 bg-navy-950 text-white overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-brand-pattern opacity-[0.06] pointer-events-none bg-cover bg-center"
        aria-hidden="true"
      />
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-navy-800/40 rounded-full blur-3xl transform-gpu pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-16">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="w-6 h-px bg-mist-blue/40" />
            <span className="text-[10px] sm:text-[11px] tracking-widest-xl sm:tracking-widest-2xl uppercase font-semibold text-mist-blue">
              04 // INTERNATIONAL PRESENCE
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-light leading-tight">
            Global Fragrance Reach
          </h2>
          <p className="text-mist-blue/75 text-xs sm:text-base md:text-lg font-light mt-3 sm:mt-4 leading-relaxed">
            With a strong presence in the global market, our fragrance oils have become synonymous with sophistication and quality across borders.
          </p>
        </div>

        {/* Window Card */}
        <div className="relative mb-12 sm:mb-20 overflow-hidden">
          <div
            ref={imageFrameRef}
            className="relative w-full min-h-[400px] sm:min-h-[480px] md:min-h-[540px] flex items-center justify-center overflow-hidden shadow-2xl border border-white/10 rounded"
          >
            <img
              decoding="async"
              src={BRAND_IDENTITY.assets.fragranceWorld}
              alt="ZÄFIZZY Global Fragrance Craft — Natural botanicals and formulation excellence"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/35 to-navy-950/40 pointer-events-none" />

            <div className="relative z-10 max-w-xl mx-3 sm:mx-auto bg-white/95 text-navy-900 p-5 sm:p-8 md:p-10 rounded-sm shadow-2xl border border-white/40 text-center">
              <div className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-3 sm:mb-4 flex items-center justify-center text-navy-900">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </div>

              <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest-xl sm:tracking-widest-2xl text-navy-muted block mb-1.5 sm:mb-2">
                NATURAL BLENDING · WORLDWIDE EXPORT
              </span>

              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-navy-900 font-light mb-2.5 sm:mb-4">
                Artistry, Discipline &amp; Perfection
              </h3>

              <p className="text-navy-muted text-xs sm:text-sm font-light leading-relaxed max-w-md mx-auto mb-4 sm:mb-6">
                {PROFILE_COPY.formulasNote}
              </p>

              <div className="flex items-center justify-center gap-3 sm:gap-4 text-[9px] sm:text-[10px] font-mono text-navy-900/60 uppercase">
                <span>PONDICHERRY LAB</span>
                <span className="w-1 h-1 rounded-full bg-navy-900/40" />
                <span>BESPOKE &amp; BULK</span>
                <span className="w-1 h-1 rounded-full bg-navy-900/40" />
                <span>GLOBAL EXPORT</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Narrative Columns */}
        <div ref={narrativeColRef} className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 md:gap-12">
          {GLOBAL_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Globe;
            return (
              <div key={pillar.title} className="p-6 rounded border border-white/5 bg-white/[0.02]">
                <div className="flex items-center gap-2 text-mist-blue text-xs font-mono mb-3">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{pillar.eyebrow}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-light mb-3">
                  {pillar.title}
                </h3>
                <p className="text-mist-blue/75 text-xs sm:text-sm font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
