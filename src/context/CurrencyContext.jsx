import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  BASE_CURRENCY,
  CURRENCY_STORAGE_KEY,
  FALLBACK_RATES,
  POPULAR_CURRENCIES,
  convertAmount,
  detectFallbackCurrency,
  detectUserLocationAndCurrency,
  fetchExchangeRates,
  formatCurrency,
  getCurrencyName,
  isValidCurrencyCode,
} from '../utils/currency';

const CurrencyContext = createContext(null);

function getInitialCurrencyState() {
  const storage = typeof localStorage !== 'undefined' ? localStorage : null;
  const override = storage ? storage.getItem(CURRENCY_STORAGE_KEY) : null;
  const fb = detectFallbackCurrency();
  return {
    currency: isValidCurrencyCode(override) ? override : fb.currency,
    countryCode: fb.countryCode || 'IN',
    countryName: fb.countryName || '',
    source: isValidCurrencyCode(override) ? 'manual' : fb.source,
  };
}

export function CurrencyProvider({ children }) {
  const [geo, setGeo] = useState(getInitialCurrencyState);
  const [fx, setFx] = useState({
    rates: { ...FALLBACK_RATES },
    source: 'fallback',
    updatedAt: null,
  });

  useEffect(() => {
    let active = true;

    detectUserLocationAndCurrency().then((detected) => {
      if (!active || !detected) return;
      setGeo(detected);
    });

    fetchExchangeRates({ baseCurrency: BASE_CURRENCY }).then((res) => {
      if (!active || !res) return;
      setFx(res);
    });

    return () => {
      active = false;
    };
  }, []);

  const setCurrency = useCallback((nextCode) => {
    if (!isValidCurrencyCode(nextCode)) return;
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, nextCode);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
    setGeo((prev) => ({
      ...prev,
      currency: nextCode,
      source: 'manual',
    }));
  }, []);

  const currencyOptions = useMemo(() => {
    const list = new Set(POPULAR_CURRENCIES);
    if (isValidCurrencyCode(geo.currency)) {
      list.add(geo.currency);
    }
    return Array.from(list).map((code) => ({
      code,
      name: getCurrencyName(code),
    }));
  }, [geo.currency]);

  const convertFromInr = useCallback(
    (amountInr) => convertAmount(amountInr, geo.currency, fx.rates),
    [geo.currency, fx.rates]
  );

  const formatConverted = useCallback(
    (amount) => formatCurrency(amount, geo.currency),
    [geo.currency]
  );

  const formatPriceFromInr = useCallback(
    (amountInr) => formatCurrency(convertAmount(amountInr, geo.currency, fx.rates), geo.currency),
    [geo.currency, fx.rates]
  );

  const value = useMemo(
    () => ({
      baseCurrency: BASE_CURRENCY,
      currency: geo.currency,
      currencyName: getCurrencyName(geo.currency),
      countryCode: geo.countryCode,
      countryName: geo.countryName,
      detectionSource: geo.source,
      rates: fx.rates,
      ratesSource: fx.source,
      currencyOptions,
      setCurrency,
      convertFromInr,
      formatConverted,
      formatPriceFromInr,
    }),
    [
      geo,
      fx,
      currencyOptions,
      setCurrency,
      convertFromInr,
      formatConverted,
      formatPriceFromInr,
    ]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}
