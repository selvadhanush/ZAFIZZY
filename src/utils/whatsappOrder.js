import {
  BASE_CURRENCY,
  formatCurrency,
  getCurrencyName,
  roundCurrencyAmount,
} from './currency';

const DIVIDER = '---------------------------------------';
const DEFAULT_GREETING = 'ZAFIZZY Perfumers & Perfumery';

/**
 * Strips control characters, collapses excessive spacing, and limits field length.
 */
export function sanitizeField(value, maxLen = 200) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/**
 * Validates customer delivery fields required by order_message.txt.
 */
export function validateCustomerDetails(customer = {}) {
  const errors = {};
  const name = sanitizeField(customer.name, 100);
  const phone = sanitizeField(customer.phone, 30);
  const country = sanitizeField(customer.country, 80);
  const city = sanitizeField(customer.city, 80);
  const address = sanitizeField(customer.address, 300);
  const pincode = sanitizeField(customer.pincode, 20);

  if (name.length < 2) errors.name = 'Please enter your full name.';
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number with country code.';
  }
  if (country.length < 2) errors.country = 'Please enter your country.';
  if (city.length < 2) errors.city = 'Please enter your city.';
  if (address.length < 5) errors.address = 'Please enter your delivery address.';
  if (pincode.length < 3) errors.pincode = 'Please enter a valid postal / pin code.';

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    clean: { name, phone, country, city, address, pincode },
  };
}

/**
 * Builds the WhatsApp order message matching ZAFIZZY/asset/order_message.txt.
 */
export function buildOrderMessage({
  greetingName = DEFAULT_GREETING,
  items = [],
  currencyCode = BASE_CURRENCY,
  currencyName = getCurrencyName(currencyCode),
  formatAmount = (val) => formatCurrency(val, currencyCode),
  customer = {},
} = {}) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Cannot build WhatsApp order message without at least one item.');
  }

  const cleanCustomer = {
    name: sanitizeField(customer.name, 100),
    phone: sanitizeField(customer.phone, 30),
    country: sanitizeField(customer.country, 80),
    city: sanitizeField(customer.city, 80),
    address: sanitizeField(customer.address, 300),
    pincode: sanitizeField(customer.pincode, 20),
  };

  let total = 0;
  const itemBlocks = items.map((item, idx) => {
    const qty = Math.max(1, Math.floor(Number(item.qty) || 1));
    const unitPrice = roundCurrencyAmount(Number(item.unitPrice) || 0, currencyCode);
    const lineTotal = roundCurrencyAmount(unitPrice * qty, currencyCode);
    total = roundCurrencyAmount(total + lineTotal, currencyCode);

    const itemName = sanitizeField(item.name, 120);
    const variantLabel = sanitizeField(item.variantLabel, 80);
    const title = variantLabel ? `${itemName} (${variantLabel})` : itemName;

    return [
      `${idx + 1}. ${title}`,
      `   Qty: ${qty}`,
      `   Unit Price (${currencyCode}): ${formatAmount(unitPrice)}`,
      `   Line Total: ${formatAmount(lineTotal)}`,
    ].join('\n');
  });

  return [
    `Hello ${sanitizeField(greetingName, 100)} 👋`,
    '',
    'I would like to place an order.',
    '',
    DIVIDER,
    '🛍️ ORDER DETAILS:',
    DIVIDER,
    itemBlocks.join('\n\n'),
    '',
    DIVIDER,
    '💰 ORDER SUMMARY:',
    `* Currency: ${currencyCode} (${currencyName})`,
    `* Total Amount: ${formatAmount(total)}`,
    DIVIDER,
    '📌 Note: Prices shown are approximate based on exchange rates. Final price will be confirmed via WhatsApp.',
    DIVIDER,
    '',
    '👤 CUSTOMER DETAILS:',
    `* Name: ${cleanCustomer.name}`,
    `* Phone: ${cleanCustomer.phone}`,
    `* Country: ${cleanCustomer.country}`,
    `* City: ${cleanCustomer.city}`,
    `* Delivery Address: ${cleanCustomer.address}`,
    `* Pincode: ${cleanCustomer.pincode}`,
    '',
    'Thank you! 🌿',
  ].join('\n');
}

/**
 * Builds a WhatsApp message for general bespoke / wholesale consultations.
 */
export function buildInquiryMessage({
  greetingName = DEFAULT_GREETING,
  name = '',
  phone = '',
  country = '',
  interest = '',
  notes = '',
} = {}) {
  return [
    `Hello ${sanitizeField(greetingName, 100)} 👋`,
    '',
    'I would like to make a fragrance inquiry.',
    '',
    DIVIDER,
    '📋 INQUIRY DETAILS:',
    DIVIDER,
    `* Name: ${sanitizeField(name, 100)}`,
    `* Phone: ${sanitizeField(phone, 30)}`,
    `* Country: ${sanitizeField(country, 80)}`,
    `* Interest: ${sanitizeField(interest, 120)}`,
    notes ? `* Notes: ${sanitizeField(notes, 400)}` : null,
    '',
    'Thank you! 🌿',
  ]
    .filter((line) => line !== null)
    .join('\n');
}

/**
 * Builds a safe https://wa.me/<digits>?text=... URL for launching WhatsApp.
 */
export function buildWhatsAppUrl(ownerPhone, message) {
  const digits = String(ownerPhone || '').replace(/\D/g, '');
  if (!digits) {
    throw new Error('Owner WhatsApp phone number is required.');
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(String(message || ''))}`;
}
