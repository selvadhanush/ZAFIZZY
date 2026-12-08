import React, { useRef, useState, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROFILE_COPY, SIGNATURE_COLLECTIONS } from '../data/brandData';

/**
 * Our Signature Collections — 5 quality tiers from ZAFIZZY Perfumery- Profile-2.pdf
 * Prev/next buttons, pagination dots, keyboard arrows, and touch swipe.
 */
export default function PerfumeCollectionShowcase() {
  const count = SIGNATURE_COLLECTIONS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  const goTo = useCallback((i) => setActiveIndex(((i % count) + count) % count), [count]);
  const prev = () => goTo(activeIndex - 1);
  const next = () => goTo(activeIndex + 1);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  };
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
  };

  return (
    <section
      id="curated-editions"
      className="relative w-full py-16 sm:py-24 bg-ivory-warm/30 border-t border-b border-navy-900/10"
    >
      <div
        className="absolute inset-0 bg-brand-pattern opacity-[0.035] pointer-events-none bg-center bg-cover"
        aria-hidden="true"
      />

      <div className="w-full flex flex-col gap-6 sm:gap-8 px-3 sm:px-6 md:px-12 relative z-10">
        {/* Top Section Header */}
        <div className="max-w-4xl mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4">
          <div>
            <div className="flex items-center gap-2 sm:gap-2.5 mb-1 sm:mb-2">
              <span className="w-6 sm:w-8 h-[1.5px] bg-navy-950/60" />
              <span className="text-[10px] sm:text-xs tracking-widest-xl sm:tracking-widest-2xl uppercase font-semibold font-mono text-navy-950">
                01.5 // OUR SIGNATURE COLLECTIONS
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-3xl md:text-4xl text-navy-950 font-normal leading-tight">
              Five Signature Quality Tiers
            </h2>
            <p className="text-xs sm:text-sm text-navy-900/75 mt-1 max-w-xl">
              {PROFILE_COPY.manufacturingSummary}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <div className="flex sm:hidden items-center gap-1">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous collection tier mobile"
                  className="w-8 h-8 rounded-full bg-navy-950 text-white flex items-center justify-center shadow-sm hover:bg-navy-800 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next collection tier mobile"
                  className="w-8 h-8 rounded-full bg-navy-950 text-white flex items-center justify-center shadow-sm hover:bg-navy-800 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-navy-950 bg-white/80 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded border border-navy-900/10 shadow-sm">
                <span className="font-semibold text-navy-950">0{activeIndex + 1}</span>
                <span className="text-navy-950/40">/</span>
                <span className="text-navy-950/60">0{count}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {SIGNATURE_COLLECTIONS.map((tier, idx) => (
                <button
                  type="button"
                  key={tier.id}
                  onClick={() => goTo(idx)}
                  aria-label={`Show ${tier.name}`}
                  className={`h-1.5 rounded-full transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300 ${
                    activeIndex === idx ? 'w-6 bg-navy-950' : 'w-1.5 bg-navy-950/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div
          className="relative w-full max-w-4xl mx-auto"
          role="region"
          aria-roledescription="carousel"
          aria-label="ZAFIZZY Signature Quality Collections"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="overflow-hidden rounded-sm h-[500px] sm:h-[460px] max-h-[80vh]">
            <div
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {SIGNATURE_COLLECTIONS.map((tier, idx) => (
                <div
                  key={tier.id}
                  aria-hidden={idx !== activeIndex}
                  className="w-full h-full shrink-0 bg-white/95 rounded-sm border border-navy-900/10 shadow-luxury p-4 sm:p-6 md:p-10 flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-10 overflow-hidden"
                >
                  {/* Visual Column */}
                  <div className="w-full md:w-5/12 h-28 sm:h-40 md:h-full relative flex items-center justify-center bg-gradient-to-b from-ivory-warm/60 to-mist-blue/20 rounded border border-navy-900/5 p-2 sm:p-4 overflow-hidden group shrink-0">
                    <img
                      decoding="async"
                      src={tier.image}
                      alt={tier.name}
                      className="max-h-full max-w-full object-contain filter drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white/90 rounded text-[9px] sm:text-[10px] font-mono font-semibold tracking-wider uppercase text-navy-950 border border-navy-900/10 shadow-sm">
                      {tier.blendProfile}
                    </div>
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-navy-950 text-white rounded text-[9px] sm:text-[10px] font-mono tracking-wider uppercase shadow-sm">
                      {tier.availability}
                    </div>
                  </div>

                  {/* Details Column */}
                  <div className="w-full md:w-7/12 flex flex-col justify-between h-full overflow-y-auto md:overflow-visible pr-1 md:pr-0">
                    <div>
                      <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                        <span className="text-[10px] sm:text-[11px] font-mono tracking-widest-xl uppercase text-navy-950/70 font-semibold">
                          {tier.editionNumber} // {tier.tag}
                        </span>
                        <div className="w-4 h-4 flex items-center justify-center text-navy-950/50">
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                          </svg>
                        </div>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-navy-950 font-normal leading-tight mb-1">
                        {tier.name}
                      </h3>

                      <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-navy-950/60 mb-3">
                        {tier.subtitle}
                      </p>

                      <p className="text-navy-900 text-xs sm:text-sm font-normal leading-relaxed mb-4">
                        {tier.story}
                      </p>

                      <div className="mb-4">
                        <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-navy-950/50 block mb-1.5">
                          COLLECTION ATTRIBUTES
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {tier.highlights.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-ivory-warm/60 border border-navy-900/10 rounded-sm text-[10px] sm:text-[11px] font-sans text-navy-900"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-navy-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="grid grid-cols-3 gap-2 sm:gap-3 text-[9px] sm:text-[10px] font-mono text-navy-950/70">
                        {tier.specs.map((spec) => (
                          <div key={spec.label}>
                            <div className="text-[8px] sm:text-[9px] uppercase tracking-wider text-navy-950/40">
                              {spec.label}
                            </div>
                            <div className="font-medium text-navy-950 truncate">{spec.val}</div>
                          </div>
                        ))}
                      </div>

                      <a
                        href="#/collection/both"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-navy-950 text-white text-[11px] sm:text-xs font-mono uppercase tracking-wider rounded-sm hover:bg-navy-800 transition-colors shadow-sm shrink-0 w-full sm:w-auto"
                      >
                        <span>Browse Collection</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous collection tier"
            className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-navy-950 text-white items-center justify-center shadow-lg hover:bg-navy-800 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next collection tier"
            className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-navy-950 text-white items-center justify-center shadow-lg hover:bg-navy-800 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto w-full flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-navy-950/50 pt-1.5 sm:pt-2 border-t border-navy-900/10">
          <span>HIGH · ULTRA-HIGH · PREMIUM · ULTRA-PREMIUM · ABSOLUTE</span>
          <span className="hidden sm:inline tracking-wider">SWIPE OR USE ARROWS TO BROWSE</span>
        </div>
      </div>
    </section>
  );
}
