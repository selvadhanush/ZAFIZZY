import { describe, it, expect, vi } from 'vitest';
import {
  BASE_CURRENCY,
  CURRENCY_STORAGE_KEY,
  FALLBACK_RATES,
  FX_CACHE_KEY,
  GEO_CACHE_KEY,
  convertAmount,
  detectFallbackCurrency,
  detectUserLocationAndCurrency,
  fetchExchangeRates,
  formatCurrency,
  getCurrencyName,
  sanitizeRates,
} from '../currency';

function createMemoryStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
}

describe('currency utilities', () => {
  it('defaults base currency to INR and sanitizes untrusted rate payloads', () => {
    expect(BASE_CURRENCY).toBe('INR');

    const clean = sanitizeRates({
      SGD: 0.016,
      USD: -5,
      BAD: 'NaN',
      INVALID_CODE: 2,
      INR: 99, // must remain locked to 1
    });

    expect(clean.SGD).toBe(0.016);
    expect(clean.USD).toBe(FALLBACK_RATES.USD);
    expect(clean.INVALID_CODE).toBeUndefined();
    expect(clean.INR).toBe(1);
  });

  it('converts INR base prices and formats currencies cleanly', () => {
    const rates = { ...FALLBACK_RATES, SGD: 0.016, KWD: 0.0036 };
    expect(convertAmount(2390, 'SGD', rates)).toBe(38.24);
    expect(convertAmount(2450, 'INR', rates)).toBe(2450);

    expect(formatCurrency(38.24, 'SGD')).toBe('S$38.24');
    expect(formatCurrency(2450, 'INR')).toBe('₹2,450.00');
    expect(formatCurrency(12.5, 'KWD')).toMatch(/12\.500/);
    expect(getCurrencyName('SGD')).toBe('Singapore Dollar');
    expect(getCurrencyName('INR')).toBe('Indian Rupee');
  });

  it('detects fallback currency from timezone or locale when network is unavailable', () => {
    expect(detectFallbackCurrency({ timeZone: 'Asia/Singapore', locale: 'en-US' })).toMatchObject({
      currency: 'SGD',
      countryCode: 'SG',
      source: 'timezone',
    });

    expect(detectFallbackCurrency({ timeZone: 'Unknown/Zone', locale: 'en-AE' })).toMatchObject({
      currency: 'AED',
      countryCode: 'AE',
      source: 'locale',
    });

    expect(detectFallbackCurrency({ timeZone: '', locale: '' })).toMatchObject({
      currency: 'INR',
      countryCode: 'IN',
      source: 'default',
    });
  });

  it('prefers manual override over IP geolocation and caches live IP geolocation', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        country_code: 'SG',
        country_name: 'Singapore',
        currency: 'SGD',
      }),
    });

    const storage = createMemoryStorage();
    const detected = await detectUserLocationAndCurrency({
      fetchImpl: fetchMock,
      storage,
      now: 1000,
    });
    expect(detected).toEqual({
      currency: 'SGD',
      countryCode: 'SG',
      countryName: 'Singapore',
      source: 'ip',
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Cached result should avoid another network fetch
    const cached = await detectUserLocationAndCurrency({
      fetchImpl: fetchMock,
      storage,
      now: 2000,
    });
    expect(cached.source).toBe('cache');
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Manual override takes precedence
    storage.setItem(CURRENCY_STORAGE_KEY, 'AED');
    const manual = await detectUserLocationAndCurrency({
      fetchImpl: fetchMock,
      storage,
      now: 3000,
    });
    expect(manual.currency).toBe('AED');
    expect(manual.countryName).toBe('Singapore');
    expect(manual.source).toBe('manual');
  });

  it('falls back cleanly when IP lookup fails', async () => {
    const fetchFail = vi.fn().mockRejectedValue(new Error('network error'));
    const res = await detectUserLocationAndCurrency({
      fetchImpl: fetchFail,
      storage: createMemoryStorage(),
      fallbackHints: { timeZone: 'Asia/Dubai', locale: 'en-AE' },
    });
    expect(res.currency).toBe('AED');
    expect(res.countryCode).toBe('AE');
  });

  it('fetches, caches, and validates live FX rates with static fallback', async () => {
    const storage = createMemoryStorage();
    const fetchOk = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        result: 'success',
        rates: { INR: 1, SGD: 0.0158, USD: 0.0119 },
      }),
    });

    const live = await fetchExchangeRates({
      fetchImpl: fetchOk,
      storage,
      now: 10_000,
    });
    expect(live.source).toBe('live');
    expect(live.rates.SGD).toBe(0.0158);
    expect(JSON.parse(storage.getItem(FX_CACHE_KEY)).rates.USD).toBe(0.0119);

    // Within TTL uses cache
    const cached = await fetchExchangeRates({
      fetchImpl: fetchOk,
      storage,
      now: 20_000,
    });
    expect(cached.source).toBe('cache');
    expect(fetchOk).toHaveBeenCalledTimes(1);

    // Expired TTL + network failure uses static fallback
    const expiredFail = await fetchExchangeRates({
      fetchImpl: vi.fn().mockRejectedValue(new Error('offline')),
      storage: createMemoryStorage({
        [GEO_CACHE_KEY]: '{}',
      }),
      now: 999_999_999,
    });
    expect(expiredFail.source).toBe('fallback');
    expect(expiredFail.rates.SGD).toBe(FALLBACK_RATES.SGD);
  });
});
