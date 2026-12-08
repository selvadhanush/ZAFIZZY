export const BASE_CURRENCY = 'INR';

export const CURRENCY_STORAGE_KEY = 'zafizzy_currency_override';
export const GEO_CACHE_KEY = 'zafizzy_geo_cache_v1';
export const FX_CACHE_KEY = 'zafizzy_fx_cache_v1';

export const POPULAR_CURRENCIES = [
  'INR',
  'USD',
  'SGD',
  'AED',
  'SAR',
  'MYR',
  'GBP',
  'EUR',
  'CAD',
  'AUD',
  'QAR',
  'KWD',
];

// Baseline fallback rates relative to 1 INR (used only when live FX API is unavailable).
export const FALLBACK_RATES = {
  INR: 1,
  USD: 0.0118,
  SGD: 0.0159,
  AED: 0.0433,
  SAR: 0.0442,
  QAR: 0.043,
  KWD: 0.00362,
  BHD: 0.00445,
  OMR: 0.00454,
  MYR: 0.0525,
  GBP: 0.0093,
  EUR: 0.011,
  CAD: 0.0165,
  AUD: 0.0182,
  JPY: 1.8,
};

const STATIC_CURRENCY_NAMES = {
  INR: 'Indian Rupee',
  USD: 'US Dollar',
  SGD: 'Singapore Dollar',
  AED: 'UAE Dirham',
  SAR: 'Saudi Riyal',
  QAR: 'Qatari Riyal',
  KWD: 'Kuwaiti Dinar',
  BHD: 'Bahraini Dinar',
  OMR: 'Omani Rial',
  MYR: 'Malaysian Ringgit',
  GBP: 'British Pound',
  EUR: 'Euro',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  JPY: 'Japanese Yen',
};

const SYMBOL_OVERRIDES = {
  SGD: 'S$',
  CAD: 'CA$',
  AUD: 'A$',
};

export const COUNTRY_TO_CURRENCY = {
  IN: 'INR',
  US: 'USD',
  SG: 'SGD',
  AE: 'AED',
  SA: 'SAR',
  QA: 'QAR',
  KW: 'KWD',
  BH: 'BHD',
  OM: 'OMR',
  MY: 'MYR',
  GB: 'GBP',
  UK: 'GBP',
  CA: 'CAD',
  AU: 'AUD',
  JP: 'JPY',
  FR: 'EUR',
  DE: 'EUR',
  IT: 'EUR',
  ES: 'EUR',
  NL: 'EUR',
  BE: 'EUR',
  AT: 'EUR',
  IE: 'EUR',
  PT: 'EUR',
  FI: 'EUR',
  GR: 'EUR',
};

const TIMEZONE_TO_CURRENCY = {
  'Asia/Kolkata': { currency: 'INR', countryCode: 'IN', countryName: 'India' },
  'Asia/Calcutta': { currency: 'INR', countryCode: 'IN', countryName: 'India' },
  'Asia/Singapore': { currency: 'SGD', countryCode: 'SG', countryName: 'Singapore' },
  'Asia/Dubai': { currency: 'AED', countryCode: 'AE', countryName: 'United Arab Emirates' },
  'Asia/Riyadh': { currency: 'SAR', countryCode: 'SA', countryName: 'Saudi Arabia' },
  'Asia/Qatar': { currency: 'QAR', countryCode: 'QA', countryName: 'Qatar' },
  'Asia/Kuwait': { currency: 'KWD', countryCode: 'KW', countryName: 'Kuwait' },
  'Asia/Bahrain': { currency: 'BHD', countryCode: 'BH', countryName: 'Bahrain' },
  'Asia/Muscat': { currency: 'OMR', countryCode: 'OM', countryName: 'Oman' },
  'Asia/Kuala_Lumpur': { currency: 'MYR', countryCode: 'MY', countryName: 'Malaysia' },
  'Asia/Tokyo': { currency: 'JPY', countryCode: 'JP', countryName: 'Japan' },
  'Europe/London': { currency: 'GBP', countryCode: 'GB', countryName: 'United Kingdom' },
  'Europe/Paris': { currency: 'EUR', countryCode: 'FR', countryName: 'France' },
  'Europe/Berlin': { currency: 'EUR', countryCode: 'DE', countryName: 'Germany' },
  'Europe/Rome': { currency: 'EUR', countryCode: 'IT', countryName: 'Italy' },
  'Europe/Madrid': { currency: 'EUR', countryCode: 'ES', countryName: 'Spain' },
  'Europe/Amsterdam': { currency: 'EUR', countryCode: 'NL', countryName: 'Netherlands' },
  'America/New_York': { currency: 'USD', countryCode: 'US', countryName: 'United States' },
  'America/Chicago': { currency: 'USD', countryCode: 'US', countryName: 'United States' },
  'America/Denver': { currency: 'USD', countryCode: 'US', countryName: 'United States' },
  'America/Los_Angeles': { currency: 'USD', countryCode: 'US', countryName: 'United States' },
  'America/Toronto': { currency: 'CAD', countryCode: 'CA', countryName: 'Canada' },
  'America/Vancouver': { currency: 'CAD', countryCode: 'CA', countryName: 'Canada' },
  'Australia/Sydney': { currency: 'AUD', countryCode: 'AU', countryName: 'Australia' },
  'Australia/Melbourne': { currency: 'AUD', countryCode: 'AU', countryName: 'Australia' },
};

/**
 * Checks whether a value is a 3-letter uppercase ISO 4217 currency code.
 */
export function isValidCurrencyCode(code) {
  return typeof code === 'string' && /^[A-Z]{3}$/.test(code);
}

/**
 * Validates untrusted exchange-rate maps and merges them onto static fallbacks.
 */
export function sanitizeRates(rawRates) {
  const clean = { ...FALLBACK_RATES };
  if (rawRates && typeof rawRates === 'object') {
    for (const [code, rate] of Object.entries(rawRates)) {
      if (isValidCurrencyCode(code) && typeof rate === 'number' && Number.isFinite(rate) && rate > 0) {
        clean[code] = rate;
      }
    }
  }
  clean[BASE_CURRENCY] = 1;
  return clean;
}

/**
 * Returns the standard decimal precision for an ISO currency code.
 */
export function getCurrencyDecimals(currencyCode) {
  try {
    const resolved = new Intl.NumberFormat('en', {
      style: 'currency',
      currency: currencyCode,
    }).resolvedOptions();
    return Number.isInteger(resolved.maximumFractionDigits) ? resolved.maximumFractionDigits : 2;
  } catch {
    return 2;
  }
}

/**
 * Rounds an amount to the target currency's standard decimal places.
 */
export function roundCurrencyAmount(amount, currencyCode) {
  const decimals = getCurrencyDecimals(currencyCode);
  const factor = 10 ** decimals;
  return Math.round((Number(amount) + Number.EPSILON) * factor) / factor;
}

/**
 * Converts an amount from INR base currency to the target currency.
 */
export function convertAmount(amountInBase, targetCurrency, rates = FALLBACK_RATES) {
  const baseValue = Number(amountInBase);
  if (!Number.isFinite(baseValue) || baseValue < 0) return 0;
  const code = isValidCurrencyCode(targetCurrency) ? targetCurrency : BASE_CURRENCY;
  const rate =
    rates && typeof rates[code] === 'number' && Number.isFinite(rates[code]) && rates[code] > 0
      ? rates[code]
      : FALLBACK_RATES[code] || 1;
  return roundCurrencyAmount(baseValue * rate, code);
}

/**
 * Formats an already-converted amount using localized symbols (matching S$ for SGD).
 */
export function formatCurrency(amount, currencyCode = BASE_CURRENCY) {
  const code = isValidCurrencyCode(currencyCode) ? currencyCode : BASE_CURRENCY;
  const value = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  const decimals = getCurrencyDecimals(code);

  if (SYMBOL_OVERRIDES[code]) {
    const num = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
    return `${SYMBOL_OVERRIDES[code]}${num}`;
  }

  const locale = code === 'INR' ? 'en-IN' : 'en-US';
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
  } catch {
    return `${code} ${value.toFixed(decimals)}`;
  }
}

/**
 * Resolves a human-readable currency name (e.g. "Singapore Dollar").
 */
export function getCurrencyName(currencyCode = BASE_CURRENCY) {
  const code = isValidCurrencyCode(currencyCode) ? currencyCode : BASE_CURRENCY;
  if (STATIC_CURRENCY_NAMES[code]) return STATIC_CURRENCY_NAMES[code];
  try {
    const dn = new Intl.DisplayNames(['en'], { type: 'currency' });
    return dn.of(code) || code;
  } catch {
    return code;
  }
}

/**
 * Infers a fallback currency and country from timezone and locale without network calls.
 */
export function detectFallbackCurrency({ timeZone, locale } = {}) {
  const tz =
    timeZone ??
    (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '');

  if (tz && TIMEZONE_TO_CURRENCY[tz]) {
    return { ...TIMEZONE_TO_CURRENCY[tz], source: 'timezone' };
  }

  const loc = locale ?? (typeof navigator !== 'undefined' ? navigator.language : '');
  if (typeof loc === 'string') {
    const match = loc.match(/[-_]([A-Za-z]{2})\b/);
    if (match) {
      const countryCode = match[1].toUpperCase();
      const currency = COUNTRY_TO_CURRENCY[countryCode];
      if (currency) {
        return { currency, countryCode, countryName: '', source: 'locale' };
      }
    }
  }

  return { currency: BASE_CURRENCY, countryCode: 'IN', countryName: 'India', source: 'default' };
}

function readJsonStorage(storage, key) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJsonStorage(storage, key, value) {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing write failures.
  }
}

async function fetchJsonWithTimeout(fetchImpl, url, timeoutMs) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetchImpl(url, controller ? { signal: controller.signal } : undefined);
    if (!res || !res.ok) throw new Error(`HTTP ${res ? res.status : 'unknown'}`);
    return await res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Detects user country and preferred currency:
 * 1) Saved manual currency override
 * 2) Cached IP geolocation
 * 3) Live IP lookup (ipapi.co)
 * 4) Synchronous timezone / locale fallback
 */
export async function detectUserLocationAndCurrency({
  fetchImpl = typeof fetch !== 'undefined' ? fetch : null,
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
  timeoutMs = 2500,
  geoCacheTtlMs = 6 * 3600 * 1000,
  now = Date.now(),
  fallbackHints,
} = {}) {
  const cachedGeo = readJsonStorage(storage, GEO_CACHE_KEY);
  const override = storage ? storage.getItem(CURRENCY_STORAGE_KEY) : null;
  if (isValidCurrencyCode(override)) {
    const fb = detectFallbackCurrency(fallbackHints);
    return {
      currency: override,
      countryCode: cachedGeo?.countryCode || fb.countryCode,
      countryName: cachedGeo?.countryName || fb.countryName,
      source: 'manual',
    };
  }

  if (
    cachedGeo &&
    typeof cachedGeo.timestamp === 'number' &&
    now - cachedGeo.timestamp < geoCacheTtlMs &&
    isValidCurrencyCode(cachedGeo.currency)
  ) {
    return {
      currency: cachedGeo.currency,
      countryCode: cachedGeo.countryCode || '',
      countryName: cachedGeo.countryName || '',
      source: 'cache',
    };
  }

  if (fetchImpl) {
    try {
      const data = await fetchJsonWithTimeout(fetchImpl, 'https://ipapi.co/json/', timeoutMs);
      const countryCode =
        typeof data?.country_code === 'string' && /^[A-Za-z]{2}$/.test(data.country_code)
          ? data.country_code.toUpperCase()
          : '';
      const countryName =
        typeof data?.country_name === 'string' ? data.country_name.slice(0, 80).trim() : '';
      const rawCur = typeof data?.currency === 'string' ? data.currency.toUpperCase() : '';
      const resolvedCur = isValidCurrencyCode(rawCur)
        ? rawCur
        : COUNTRY_TO_CURRENCY[countryCode] || BASE_CURRENCY;

      const result = {
        currency: resolvedCur,
        countryCode,
        countryName,
        source: 'ip',
      };
      writeJsonStorage(storage, GEO_CACHE_KEY, { ...result, timestamp: now });
      return result;
    } catch {
      // Fall back cleanly to timezone / locale detection.
    }
  }

  return detectFallbackCurrency(fallbackHints);
}

/**
 * Fetches live INR exchange rates with 12h caching and static fallback.
 */
export async function fetchExchangeRates({
  baseCurrency = BASE_CURRENCY,
  fetchImpl = typeof fetch !== 'undefined' ? fetch : null,
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
  cacheTtlMs = 12 * 3600 * 1000,
  timeoutMs = 3000,
  now = Date.now(),
} = {}) {
  const cached = readJsonStorage(storage, FX_CACHE_KEY);
  if (
    cached &&
    cached.base === baseCurrency &&
    typeof cached.timestamp === 'number' &&
    now - cached.timestamp < cacheTtlMs &&
    cached.rates
  ) {
    return {
      rates: sanitizeRates(cached.rates),
      source: 'cache',
      updatedAt: cached.timestamp,
    };
  }

  if (fetchImpl) {
    try {
      const data = await fetchJsonWithTimeout(
        fetchImpl,
        `https://open.er-api.com/v6/latest/${encodeURIComponent(baseCurrency)}`,
        timeoutMs
      );
      if (data?.result === 'success' && data?.rates && typeof data.rates === 'object') {
        const rates = sanitizeRates(data.rates);
        writeJsonStorage(storage, FX_CACHE_KEY, {
          base: baseCurrency,
          rates,
          timestamp: now,
        });
        return { rates, source: 'live', updatedAt: now };
      }
    } catch {
      // Fall back to static rates below.
    }
  }

  return {
    rates: { ...FALLBACK_RATES },
    source: 'fallback',
    updatedAt: null,
  };
}
