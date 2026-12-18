import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { StarRating } from './PatronReviews';
import {
  POPUP_VISIBLE_MS,
  getNextPopupDelayMs,
  pickRandomRecentOrder,
} from '../utils/socialProof';

const DISMISS_KEY = 'zafizzy_social_proof_dismissed';
const INITIAL_DELAY_MS = 3500;

function isInitiallyDismissed() {
  if (typeof sessionStorage === 'undefined') return false;
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

export default function RecentOrderPopup() {
  const { drawerOpen } = useCart();
  const [dismissed, setDismissed] = useState(isInitiallyDismissed);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [raiseForHeroCta, setRaiseForHeroCta] = useState(false);
  const [order, setOrder] = useState(() => pickRandomRecentOrder());
  const lastSigRef = useRef(order.signature);

  useEffect(() => {
    const syncMobileHeroClearance = () => {
      const hero = document.getElementById('experience');
      if (!hero || window.innerWidth >= 768) {
        setRaiseForHeroCta(false);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setRaiseForHeroCta(rect.top <= window.innerHeight && rect.bottom > window.innerHeight * 0.35);
    };
    syncMobileHeroClearance();
    window.addEventListener('scroll', syncMobileHeroClearance, { passive: true });
    window.addEventListener('resize', syncMobileHeroClearance);
    window.addEventListener('hashchange', syncMobileHeroClearance);
    return () => {
      window.removeEventListener('scroll', syncMobileHeroClearance);
      window.removeEventListener('resize', syncMobileHeroClearance);
      window.removeEventListener('hashchange', syncMobileHeroClearance);
    };
  }, []);

  useEffect(() => {
    if (dismissed || drawerOpen) {
      setVisible(false);
      return undefined;
    }

    let showTimer = 0;
    let hideTimer = 0;
    let cancelled = false;

    const triggerCycle = (delayMs) => {
      showTimer = window.setTimeout(() => {
        if (cancelled) return;
        const next = pickRandomRecentOrder({ prevSignature: lastSigRef.current });
        lastSigRef.current = next.signature;
        setOrder(next);
        setVisible(true);

        hideTimer = window.setTimeout(() => {
          if (cancelled) return;
          setVisible(false);
          triggerCycle(getNextPopupDelayMs());
        }, POPUP_VISIBLE_MS);
      }, delayMs);
    };

    triggerCycle(INITIAL_DELAY_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [dismissed, drawerOpen]);

  const handleDismiss = () => {
    setVisible(false);
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage failures.
    }
  };

  if (dismissed || drawerOpen) return null;

  const shown = visible || hovered;

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="Recent customer order"
      onMouseEnter={() => {
        if (visible) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      className={`fixed left-3 sm:left-5 z-40 w-[calc(100vw-1.5rem)] max-w-[336px] transition-[transform,opacity,bottom] duration-500 ease-out ${
        raiseForHeroCta ? 'bottom-20 md:bottom-4' : 'bottom-4'
      } ${
        shown
          ? 'translate-x-0 opacity-100 pointer-events-auto'
          : '-translate-x-[120%] opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border border-navy-900/15 rounded-sm shadow-luxury p-3 sm:p-3.5 flex items-start gap-3">
        <img
          src="/products/al-zaf-mellow.webp"
          alt={order.productName}
          width={44}
          height={44}
          className="w-11 h-11 rounded-sm object-cover bg-black shrink-0 border border-navy-900/10"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-1.5 py-0.5 bg-navy-950 text-white text-[9px] font-mono uppercase tracking-wider rounded-sm">
                Flash Order
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-800 font-medium">
                <ShieldCheck className="w-3 h-3 shrink-0" />
                {order.badge}
              </span>
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss recent order notification"
              className="min-w-[28px] min-h-[28px] -mr-1 -mt-1 flex items-center justify-center rounded-sm text-navy-muted hover:text-navy-950 hover:bg-ivory-warm transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-navy-900 leading-snug">
            <strong className="font-semibold text-navy-950">{order.buyerName}</strong> from{' '}
            <strong className="font-semibold text-navy-950">{order.city}</strong> ordered{' '}
            <span className="font-medium">{order.quantity}</span> of{' '}
            <a
              href="#/collection/both"
              className="font-semibold text-navy-950 underline decoration-navy-900/30 hover:decoration-navy-950"
            >
              {order.productName}
            </a>
          </p>

          <div className="mt-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <StarRating rating={order.rating} idPrefix="flash-order" showValue={false} />
              <span className="text-[10px] font-mono font-semibold text-navy-900/75">
                {order.ratingLabel}
              </span>
            </div>
            <span className="text-[10px] font-mono text-navy-muted shrink-0">
              {order.timeAgo}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
