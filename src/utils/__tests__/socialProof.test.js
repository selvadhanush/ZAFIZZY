import { describe, it, expect } from 'vitest';
import {
  INDIAN_BUYER_NAMES,
  INDIAN_CITIES,
  ORDER_RATINGS,
  POPUP_MAX_INTERVAL_MS,
  POPUP_MIN_INTERVAL_MS,
  getNextPopupDelayMs,
  pickRandomRecentOrder,
} from '../socialProof';

describe('socialProof utilities', () => {
  it('generates popup delays strictly within the 20s to 30s window', () => {
    expect(getNextPopupDelayMs(() => 0)).toBe(POPUP_MIN_INTERVAL_MS);
    expect(getNextPopupDelayMs(() => 0.999999)).toBe(POPUP_MAX_INTERVAL_MS);
    const mid = getNextPopupDelayMs(() => 0.5);
    expect(mid).toBeGreaterThanOrEqual(20000);
    expect(mid).toBeLessThanOrEqual(30000);
  });

  it('cycles diverse Indian names (including Faheem), cities, quantities, and ratings', () => {
    expect(INDIAN_BUYER_NAMES).toContain('Faheem');
    expect(INDIAN_BUYER_NAMES).toContain('Arjun');
    expect(INDIAN_CITIES).toContain('Chennai');
    expect(INDIAN_CITIES).toContain('Hyderabad');
    expect(ORDER_RATINGS).toEqual([4, 4.5, 5]);

    const first = pickRandomRecentOrder({ randomFn: () => 0 });
    expect(first.buyerName).toBe('Faheem');
    expect(first.city).toBe('Chennai');
    expect(first.badge).toBe('Verified Buyer');
    expect(first.ratingLabel).toBe('4.0 / 5');

    let i = 0;
    const seq = [0, 0, 0, 0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5];
    const next = pickRandomRecentOrder({
      prevSignature: first.signature,
      randomFn: () => seq[i++] ?? 0.5,
    });
    expect(next.signature).not.toBe(first.signature);
    expect(next.ratingLabel).toBe('4.5 / 5');
  });
});
