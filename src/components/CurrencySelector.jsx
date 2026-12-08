import React, { useId } from 'react';
import { Globe } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

export default function CurrencySelector({ transparent = false, compact = false, className = '' }) {
  const { currency, currencyOptions, setCurrency, countryName } = useCurrency();
  const selectId = useId();

  return (
    <label
      htmlFor={selectId}
      className={`inline-flex items-center gap-1.5 rounded-sm border transition-colors ${
        compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1.5 text-xs'
      } ${
        transparent
          ? 'border-white/30 bg-black/25 text-white hover:border-white/50'
          : 'border-navy-900/15 bg-white/90 text-navy-950 hover:border-navy-900/35'
      } ${className}`}
      title={countryName ? `Detected location: ${countryName}` : 'Display currency'}
    >
      <Globe className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
      <select
        id={selectId}
        name="currency"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        aria-label="Select display currency"
        className={`bg-transparent font-mono uppercase tracking-wider focus:outline-none cursor-pointer ${
          transparent ? 'text-white [&>option]:text-navy-950 [&>option]:bg-white' : 'text-navy-950'
        }`}
      >
        {currencyOptions.map((opt) => (
          <option key={opt.code} value={opt.code}>
            {compact ? opt.code : `${opt.code} — ${opt.name}`}
          </option>
        ))}
      </select>
    </label>
  );
}
