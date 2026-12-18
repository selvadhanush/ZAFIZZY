import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Copy,
  Check,
  ExternalLink,
  Info,
  AlertCircle,
} from 'lucide-react';
import { BRAND_IDENTITY } from '../data/brandData';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { computeCartTotals } from '../utils/cartHelpers';
import {
  buildInquiryMessage,
  buildOrderMessage,
  buildWhatsAppUrl,
  validateCustomerDetails,
} from '../utils/whatsappOrder';
import CurrencySelector from './CurrencySelector';

export default function OrderDrawer() {
  const {
    items,
    itemCount,
    drawerOpen,
    drawerMode,
    inquiryTopic,
    setDrawerMode,
    updateQty,
    removeItem,
    clearCart,
    closeDrawer,
  } = useCart();

  const {
    currency,
    currencyName,
    countryName,
    rates,
    formatConverted,
  } = useCurrency();

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    country: countryName || '',
    city: '',
    address: '',
    pincode: '',
  });
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    phone: '',
    country: countryName || '',
    interest: inquiryTopic || 'Bespoke Fragrance Formulation',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [preparedOrder, setPreparedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  // Sync detected country into blank country field without overwriting user edits.
  useEffect(() => {
    if (countryName) {
      setCustomer((prev) => (prev.country ? prev : { ...prev, country: countryName }));
      setInquiryForm((prev) => (prev.country ? prev : { ...prev, country: countryName }));
    }
  }, [countryName]);

  useEffect(() => {
    if (inquiryTopic) {
      setInquiryForm((prev) => ({ ...prev, interest: inquiryTopic }));
    }
  }, [inquiryTopic]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen, closeDrawer]);

  const totals = useMemo(
    () => computeCartTotals(items, currency, rates),
    [items, currency, rates]
  );

  if (!drawerOpen) return null;

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validation = validateCustomerDetails(customer);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const message = buildOrderMessage({
      greetingName: BRAND_IDENTITY.contact.greetingName,
      items: totals.lines,
      currencyCode: currency,
      currencyName,
      formatAmount: formatConverted,
      customer: validation.clean,
    });
    const url = buildWhatsAppUrl(BRAND_IDENTITY.contact.whatsappNumber, message);
    setPreparedOrder({ url, message, type: 'order' });
    setCopied(false);

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!inquiryForm.name.trim() || inquiryForm.name.trim().length < 2) {
      nextErrors.inqName = 'Please enter your name.';
    }
    if (inquiryForm.phone.replace(/\D/g, '').length < 7) {
      nextErrors.inqPhone = 'Please enter a valid phone number.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const message = buildInquiryMessage({
      greetingName: BRAND_IDENTITY.contact.greetingName,
      ...inquiryForm,
    });
    const url = buildWhatsAppUrl(BRAND_IDENTITY.contact.whatsappNumber, message);
    setPreparedOrder({ url, message, type: 'inquiry' });
    setCopied(false);

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!preparedOrder?.message || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(preparedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard write unavailable in non-secure contexts.
    }
  };

  const browseCollection = () => {
    closeDrawer();
    window.location.hash = '#/collection/both';
  };

  const drawerMarkup = (
    <div
      className="fixed inset-0 z-[70] bg-navy-950/70 backdrop-blur-sm flex justify-end transition-opacity duration-300"
      onClick={closeDrawer}
    >
      <div
        className="w-full max-w-lg bg-white h-full shadow-2xl p-5 sm:p-8 flex flex-col justify-between overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="ZAFIZZY Order Cart and WhatsApp Desk"
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-navy-900/10">
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-navy-muted block">
                ZÄFIZZY WHATSAPP DESK · {BRAND_IDENTITY.contact.displayPhone}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-navy-900 font-light mt-1">
                {drawerMode === 'order' ? 'Your Fragrance Order' : 'Private & Bulk Inquiry'}
              </h3>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-navy-900 hover:text-navy-muted transition-colors"
              aria-label="Close order drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Tabs + Currency */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-navy-900/10">
            <div className="inline-flex rounded-sm border border-navy-900/15 p-0.5 bg-ivory-warm/40">
              <button
                type="button"
                onClick={() => {
                  setPreparedOrder(null);
                  setErrors({});
                  setDrawerMode('order');
                }}
                className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider rounded-sm transition-colors flex items-center gap-1.5 ${
                  drawerMode === 'order'
                    ? 'bg-navy-950 text-white'
                    : 'text-navy-900 hover:bg-white/80'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Order Cart ({itemCount})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreparedOrder(null);
                  setErrors({});
                  setDrawerMode('inquiry');
                }}
                className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider rounded-sm transition-colors ${
                  drawerMode === 'inquiry'
                    ? 'bg-navy-950 text-white'
                    : 'text-navy-900 hover:bg-white/80'
                }`}
              >
                General Inquiry
              </button>
            </div>

            <CurrencySelector compact />
          </div>

          {/* Prepared WhatsApp Confirmation View */}
          {preparedOrder ? (
            <div className="py-8 space-y-5">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-navy-950 text-white flex items-center justify-center mx-auto">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-2xl text-navy-950">WhatsApp Ready</h4>
                <p className="text-xs sm:text-sm text-navy-muted max-w-sm mx-auto leading-relaxed">
                  Your formatted message for{' '}
                  <strong className="text-navy-950">{BRAND_IDENTITY.contact.displayPhone}</strong>{' '}
                  is ready. If WhatsApp did not open automatically, click below.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={preparedOrder.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-navy-950 text-white text-xs font-mono uppercase tracking-wider rounded-sm hover:bg-navy-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 border border-navy-900/20 text-navy-950 text-xs font-mono uppercase tracking-wider rounded-sm hover:bg-ivory-warm/50 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>

              <pre className="p-3.5 bg-ivory-warm/50 border border-navy-900/10 rounded-sm text-[11px] font-mono text-navy-900 whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed">
                {preparedOrder.message}
              </pre>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setPreparedOrder(null)}
                  className="text-xs font-mono uppercase tracking-wider text-navy-900 hover:underline"
                >
                  ← Edit Details
                </button>
                {preparedOrder.type === 'order' && items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setPreparedOrder(null);
                      closeDrawer();
                    }}
                    className="text-xs font-mono uppercase tracking-wider text-navy-muted hover:text-navy-950"
                  >
                    Clear Cart &amp; Close
                  </button>
                )}
              </div>
            </div>
          ) : drawerMode === 'order' ? (
            items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <ShoppingBag className="w-10 h-10 text-navy-900/30 mx-auto" />
                <h4 className="font-serif text-2xl text-navy-950 font-normal">
                  Your Order Bag Is Empty
                </h4>
                <p className="text-xs sm:text-sm text-navy-muted max-w-xs mx-auto leading-relaxed">
                  Select fragrances and preferred bottle sizes from our collection to prepare a WhatsApp order.
                </p>
                <button
                  type="button"
                  onClick={browseCollection}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-navy-950 text-white text-xs font-mono uppercase tracking-widest rounded-sm hover:bg-navy-800 transition-colors"
                >
                  Browse Collection →
                </button>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="mt-5 space-y-5" noValidate>
                {/* Line Items */}
                <div className="space-y-3">
                  {totals.lines.map((line) => (
                    <div
                      key={line.key}
                      className="p-3 bg-ivory-warm/40 border border-navy-900/10 rounded-sm flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-serif text-base text-navy-950 leading-snug truncate">
                          {line.name}
                        </div>
                        <div className="text-[11px] font-mono text-navy-muted">
                          {line.variantLabel} · {formatConverted(line.unitPrice)} each
                        </div>
                        <div className="mt-2 inline-flex items-center border border-navy-900/15 bg-white rounded-sm">
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, line.qty - 1)}
                            aria-label={`Decrease quantity for ${line.name}`}
                            className="p-1.5 text-navy-950 hover:bg-ivory-warm transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-mono text-navy-950">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(line.key, line.qty + 1)}
                            aria-label={`Increase quantity for ${line.name}`}
                            className="p-1.5 text-navy-950 hover:bg-ivory-warm transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right shrink-0 flex flex-col items-end justify-between gap-2">
                        <div className="flex items-baseline gap-1.5">
                          {line.hasDiscount && (
                            <span className="text-[10px] font-mono text-navy-muted line-through">
                              {formatConverted(line.retailLineTotal)}
                            </span>
                          )}
                          <span className="text-xs font-mono font-semibold text-navy-950">
                            {formatConverted(line.lineTotal)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(line.key)}
                          aria-label={`Remove ${line.name}`}
                          className="p-1 text-navy-muted hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="p-3.5 bg-navy-950 text-white rounded-sm space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-mist-blue">
                    <span>
                      Currency: {currency} ({currencyName})
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-base font-serif">
                    <span>Estimated Total</span>
                    <div className="flex items-baseline gap-2">
                      {totals.retailTotal > totals.total && (
                        <span className="text-xs font-mono text-white/60 line-through">
                          {formatConverted(totals.retailTotal)}
                        </span>
                      )}
                      <span className="font-mono font-semibold">
                        {formatConverted(totals.total)}
                      </span>
                    </div>
                  </div>
                  <p className="text-[10px] text-white/75 flex items-start gap-1.5 leading-relaxed pt-1 border-t border-white/15">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-mist-blue" />
                    <span>
                      Prices shown are approximate based on exchange rate. Final price will be confirmed via WhatsApp.
                    </span>
                  </p>
                </div>

                {/* Customer Details */}
                <div className="space-y-3 pt-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-navy-950 font-semibold block">
                    Customer Delivery Details
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="order-name" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                        Full Name *
                      </label>
                      <input
                        id="order-name"
                        name="name"
                        type="text"
                        value={customer.name}
                        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3 py-2 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                      />
                      {errors.name && (
                        <p className="text-[10px] text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="order-phone" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                        Phone (with code) *
                      </label>
                      <input
                        id="order-phone"
                        name="phone"
                        type="tel"
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                      />
                      {errors.phone && (
                        <p className="text-[10px] text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="order-country" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                        Country *
                      </label>
                      <input
                        id="order-country"
                        name="country"
                        type="text"
                        value={customer.country}
                        onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                        placeholder="India"
                        className="w-full px-3 py-2 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                      />
                      {errors.country && (
                        <p className="text-[10px] text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.country}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="order-city" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                        City *
                      </label>
                      <input
                        id="order-city"
                        name="city"
                        type="text"
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        placeholder="City"
                        className="w-full px-3 py-2 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                      />
                      {errors.city && (
                        <p className="text-[10px] text-red-700 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="order-address" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                      Delivery Address *
                    </label>
                    <textarea
                      id="order-address"
                      name="address"
                      rows={2}
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      placeholder="Street, building, area, landmark..."
                      className="w-full px-3 py-2 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950 resize-none"
                    />
                    {errors.address && (
                      <p className="text-[10px] text-red-700 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-pincode" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                      Pincode / Postal Code *
                    </label>
                    <input
                      id="order-pincode"
                      name="pincode"
                      type="text"
                      value={customer.pincode}
                      onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                      placeholder="e.g. 603210"
                      className="w-full px-3 py-2 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                    />
                    {errors.pincode && (
                      <p className="text-[10px] text-red-700 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.pincode}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn-luxury-shimmer py-3.5 bg-navy-950 text-white text-xs font-mono uppercase tracking-widest rounded-sm hover:bg-navy-800 transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm &amp; Order via WhatsApp</span>
                </button>
              </form>
            )
          ) : (
            <form onSubmit={handleInquirySubmit} className="mt-5 space-y-4" noValidate>
              <p className="text-xs text-navy-muted leading-relaxed">
                Send a direct WhatsApp message to ZAFIZZY for bespoke formulations, custom branding, bulk manufacturing (5 kg standard MOQ), or fragrance recommendations.
              </p>

              <div>
                <label htmlFor="inq-name" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                  Full Name *
                </label>
                <input
                  id="inq-name"
                  name="inquiryName"
                  type="text"
                  value={inquiryForm.name}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-3 py-2.5 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                />
                {errors.inqName && (
                  <p className="text-[10px] text-red-700 mt-1">{errors.inqName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="inq-phone" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    name="inquiryPhone"
                    type="tel"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                    placeholder="+91..."
                    className="w-full px-3 py-2.5 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                  />
                  {errors.inqPhone && (
                    <p className="text-[10px] text-red-700 mt-1">{errors.inqPhone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-country" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                    Country
                  </label>
                  <input
                    id="inq-country"
                    name="inquiryCountry"
                    type="text"
                    value={inquiryForm.country}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, country: e.target.value })}
                    placeholder="Country"
                    className="w-full px-3 py-2.5 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-topic" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                  Inquiry Topic
                </label>
                <select
                  id="inq-topic"
                  name="inquiryTopic"
                  value={inquiryForm.interest}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, interest: e.target.value })}
                  className="w-full px-3 py-2.5 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950"
                >
                  <option>Bespoke Fragrance Formulation</option>
                  <option>Private-Label / White-Label Manufacturing</option>
                  <option>Bulk / Wholesale Order (5 kg MOQ)</option>
                  <option>Collection &amp; Pricing Assistance</option>
                  {inquiryTopic &&
                    ![
                      'Bespoke Fragrance Formulation',
                      'Private-Label / White-Label Manufacturing',
                      'Bulk / Wholesale Order (5 kg MOQ)',
                      'Collection & Pricing Assistance',
                    ].includes(inquiryTopic) && <option>{inquiryTopic}</option>}
                </select>
              </div>

              <div>
                <label htmlFor="inq-notes" className="block text-[10px] uppercase tracking-wider text-navy-900 font-medium mb-1">
                  Notes or Fragrance Preferences
                </label>
                <textarea
                  id="inq-notes"
                  name="inquiryNotes"
                  rows={3}
                  value={inquiryForm.notes}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, notes: e.target.value })}
                  placeholder="Quality grade, notes, bottle quantity, or bulk requirements..."
                  className="w-full px-3 py-2.5 border border-navy-900/20 rounded-sm text-xs text-navy-950 bg-ivory-light focus:outline-none focus:border-navy-950 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-luxury-shimmer py-3.5 bg-navy-950 text-white text-xs font-mono uppercase tracking-widest rounded-sm hover:bg-navy-800 transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Inquiry via WhatsApp</span>
              </button>
            </form>
          )}
        </div>

        <div className="pt-5 mt-6 border-t border-navy-900/10 text-[10px] text-navy-muted flex items-center justify-between font-mono">
          <span>DIRECT WHATSAPP ORDERING</span>
          <span>{BRAND_IDENTITY.contact.displayPhone}</span>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(drawerMarkup, document.body) : drawerMarkup;
}
