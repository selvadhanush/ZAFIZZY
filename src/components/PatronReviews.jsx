import React, { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { PATRON_REVIEWS } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

const STAR_PATH =
  'M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z';

export function StarRating({ rating = 5, idPrefix = 'star', showValue = true }) {
  const numeric = Math.max(0, Math.min(5, Number(rating) || 0));

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`${numeric} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((index) => {
        const fillType =
          numeric >= index ? 'full' : numeric >= index - 0.5 ? 'half' : 'empty';
        const gradId = `${idPrefix}-${index}`;

        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            className="w-3.5 h-3.5 shrink-0"
            aria-hidden="true"
          >
            {fillType === 'half' && (
              <defs>
                <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="50%" stopColor="#101E38" />
                  <stop offset="50%" stopColor="#CBD5E1" />
                </linearGradient>
              </defs>
            )}
            <path
              d={STAR_PATH}
              fill={
                fillType === 'full'
                  ? '#101E38'
                  : fillType === 'half'
                  ? `url(#${gradId})`
                  : '#CBD5E1'
              }
            />
          </svg>
        );
      })}
      {showValue && (
        <span className="ml-1.5 text-[11px] font-mono font-semibold text-navy-900/75">
          {Number.isInteger(numeric) ? `${numeric}.0` : numeric}
        </span>
      )}
    </div>
  );
}

export default function PatronReviews() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const syncScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncScrollButtons();
    window.addEventListener('resize', syncScrollButtons);
    return () => window.removeEventListener('resize', syncScrollButtons);
  }, [syncScrollButtons]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion || !trackRef.current) return;

      gsap.fromTo(
        trackRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(400, Math.max(280, el.clientWidth * 0.75));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative py-14 sm:py-20 md:py-28 bg-ivory-warm/30 border-t border-b border-navy-900/10 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-brand-pattern opacity-[0.035] pointer-events-none bg-cover bg-center"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Section Header + Horizontal Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
              <span className="w-6 h-px bg-navy-900/40" />
              <span className="text-[10px] sm:text-[11px] tracking-widest-xl sm:tracking-widest-2xl uppercase font-semibold text-navy-muted">
                05 // PATRON REVIEWS
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-navy-900 font-light mb-2 sm:mb-3">
              Voices of Our Patrons
            </h2>
            <p className="text-navy-muted text-xs sm:text-base font-light">
              Experiences shared by customers and fragrance enthusiasts across India.
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-navy-900/60">
              {PATRON_REVIEWS.length} Reviews · Scroll →
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                disabled={!canScrollLeft}
                aria-label="Scroll reviews left"
                className="w-10 h-10 rounded-full border border-navy-900/20 bg-white/90 text-navy-950 flex items-center justify-center hover:bg-navy-950 hover:text-white transition-colors disabled:opacity-35 disabled:pointer-events-none shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                disabled={!canScrollRight}
                aria-label="Scroll reviews right"
                className="w-10 h-10 rounded-full border border-navy-900/20 bg-white/90 text-navy-950 flex items-center justify-center hover:bg-navy-950 hover:text-white transition-colors disabled:opacity-35 disabled:pointer-events-none shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Review Cards */}
        <div
          ref={trackRef}
          onScroll={syncScrollButtons}
          tabIndex={0}
          aria-label="Customer reviews carousel"
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-950"
        >
          {PATRON_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="w-[84vw] sm:w-[350px] md:w-[380px] shrink-0 snap-start bg-white p-5 sm:p-7 rounded-sm border border-navy-900/10 shadow-luxury hover:shadow-luxury-hover transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-300 flex flex-col justify-between hover:border-navy-900/30"
            >
              <div>
                <div className="mb-4 sm:mb-5">
                  <StarRating rating={review.rating} idPrefix={`review-${review.id}`} />
                </div>

                <p className="font-serif text-base sm:text-lg text-navy-900 font-light italic leading-relaxed mb-5">
                  "{review.quote}"
                </p>
              </div>

              <div className="pt-5 border-t border-navy-900/5">
                <div className="font-serif text-base text-navy-900 font-medium">
                  {review.author}
                </div>
                <div className="text-[11px] text-navy-muted font-light mb-1.5">
                  {review.title}
                </div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-navy-900/70 tracking-wider">
                  <ShieldCheck className="w-3 h-3 text-navy-800" />
                  <span>{review.verified}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
