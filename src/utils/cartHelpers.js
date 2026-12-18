import { convertAmount, roundCurrencyAmount } from './currency';

/**
 * Creates a deterministic composite cart key for a product + variant pair.
 */
export function makeCartKey(productId, variantId) {
  return `${productId}::${variantId}`;
}

/**
 * Computes retail vs discounted INR pricing and savings percentage for a variant.
 */
export function getVariantDiscountInfo(variant) {
  const saleInr = Number(variant?.basePriceInr) || 0;
  const retailInr = Number(variant?.retailPriceInr) || 0;
  const hasDiscount = retailInr > saleInr && saleInr > 0;
  const discountPercent = hasDiscount
    ? Math.round(((retailInr - saleInr) / retailInr) * 100)
    : 0;

  return {
    saleInr,
    retailInr: hasDiscount ? retailInr : saleInr,
    hasDiscount,
    discountPercent,
  };
}

/**
 * Adds a product variant to the cart or increments quantity if already present.
 */
export function addCartItem(items, product, variant, qty = 1) {
  const addQty = Math.max(1, Math.floor(Number(qty) || 1));
  const key = makeCartKey(product.id, variant.id);
  const existing = items.find((item) => item.key === key);
  const { saleInr, retailInr } = getVariantDiscountInfo(variant);

  if (existing) {
    return items.map((item) =>
      item.key === key ? { ...item, qty: item.qty + addQty } : item
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      name: product.name,
      image: product.image,
      variantId: variant.id,
      variantLabel: variant.label,
      basePriceInr: saleInr,
      retailPriceInr: retailInr,
      qty: addQty,
    },
  ];
}

/**
 * Updates an item's quantity; removes the item if quantity falls below 1.
 */
export function updateCartQty(items, key, qty) {
  const nextQty = Math.floor(Number(qty) || 0);
  if (nextQty <= 0) {
    return items.filter((item) => item.key !== key);
  }
  return items.map((item) => (item.key === key ? { ...item, qty: nextQty } : item));
}

/**
 * Removes an item from the cart by key.
 */
export function removeCartItem(items, key) {
  return items.filter((item) => item.key !== key);
}

/**
 * Computes total unit count across all cart items.
 */
export function getCartCount(items) {
  return items.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
}

/**
 * Computes converted unit prices, retail comparisons, line totals, and overall total.
 */
export function computeCartTotals(items, currencyCode, rates) {
  let total = 0;
  let retailTotal = 0;
  const lines = items.map((item) => {
    const unitPrice = convertAmount(item.basePriceInr, currencyCode, rates);
    const retailUnitPrice = convertAmount(
      item.retailPriceInr || item.basePriceInr,
      currencyCode,
      rates
    );
    const lineTotal = roundCurrencyAmount(unitPrice * item.qty, currencyCode);
    const retailLineTotal = roundCurrencyAmount(retailUnitPrice * item.qty, currencyCode);
    total = roundCurrencyAmount(total + lineTotal, currencyCode);
    retailTotal = roundCurrencyAmount(retailTotal + retailLineTotal, currencyCode);
    return {
      ...item,
      unitPrice,
      retailUnitPrice,
      lineTotal,
      retailLineTotal,
      hasDiscount: retailUnitPrice > unitPrice,
    };
  });

  return { lines, total, retailTotal };
}
