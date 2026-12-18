import { PRODUCTS } from '../data/products';

export const POPUP_MIN_INTERVAL_MS = 20000;
export const POPUP_MAX_INTERVAL_MS = 30000;
export const POPUP_VISIBLE_MS = 6000;

export const INDIAN_BUYER_NAMES = [
  'Faheem',
  'Arjun',
  'Ayesha',
  'Karthik',
  'Zoya',
  'Rohan',
  'Imran',
  'Sneha',
  'Salman',
  'Priya',
  'Tariq',
  'Vikram',
  'Nadia',
  'Aditya',
  'Farhan',
  'Meera',
];

export const INDIAN_CITIES = [
  'Chennai',
  'Hyderabad',
  'Bengaluru',
  'Mumbai',
  'Pondicherry',
  'Delhi',
  'Kochi',
  'Pune',
  'Coimbatore',
  'Lucknow',
  'Ahmedabad',
  'Kolkata',
];

export const ORDER_QUANTITIES = [
  '1 bottle',
  '2 bottles',
  '1 bottle (50ml)',
  '2 bottles (6ml)',
];

export const ORDER_RATINGS = [4, 4.5, 5];

export const RECENT_TIMES = [
  'Just now',
  '2 mins ago',
  '4 mins ago',
  '6 mins ago',
  '9 mins ago',
];

function pickOne(list, randomFn) {
  const r = Math.min(0.999999, Math.max(0, Number(randomFn()) || 0));
  return list[Math.floor(r * list.length)];
}

/**
 * Generates a randomized interval between 20 and 30 seconds for recurring popups.
 */
export function getNextPopupDelayMs(randomFn = Math.random) {
  const r = Math.min(0.999999, Math.max(0, Number(randomFn()) || 0));
  return Math.round(
    POPUP_MIN_INTERVAL_MS + r * (POPUP_MAX_INTERVAL_MS - POPUP_MIN_INTERVAL_MS)
  );
}

/**
 * Produces a randomized recent-order social-proof entry using diverse Indian names and cities.
 */
export function pickRandomRecentOrder({
  productNames = PRODUCTS.map((p) => p.name),
  randomFn = Math.random,
  prevSignature = '',
} = {}) {
  const safeProducts =
    Array.isArray(productNames) && productNames.length > 0 ? productNames : ['AL-ZAF'];

  let candidate = null;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const buyerName = pickOne(INDIAN_BUYER_NAMES, randomFn);
    const city = pickOne(INDIAN_CITIES, randomFn);
    const productName = pickOne(safeProducts, randomFn);
    const signature = `${buyerName}|${city}|${productName}`;
    const rating = pickOne(ORDER_RATINGS, randomFn);

    candidate = {
      buyerName,
      city,
      productName,
      quantity: pickOne(ORDER_QUANTITIES, randomFn),
      rating,
      ratingLabel: `${Number.isInteger(rating) ? `${rating}.0` : rating} / 5`,
      timeAgo: pickOne(RECENT_TIMES, randomFn),
      badge: 'Verified Buyer',
      signature,
    };

    if (signature !== prevSignature) break;
  }

  return candidate;
}
