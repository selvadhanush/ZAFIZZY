import { convertAmount, roundCurrencyAmount } from './currency';

/**
 * Creates a deterministic composite cart key for a product + variant pair.
 */
export function makeCartKey(productId, variantId) {
  return `${productId}::${variantId}`;
}

/**
 * Adds a product variant to the cart or increments quantity if already present.
 */
export function addCartItem(items, product, variant, qty = 1) {
  const addQty = Math.max(1, Math.floor(Number(qty) || 1));
  const key = makeCartKey(product.id, variant.id);
  const existing = items.find((item) => item.key === key);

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
      basePriceInr: Number(variant.basePriceInr) || 0,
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
 * Computes converted unit prices, line totals, and overall total for the active currency.
 */
export function computeCartTotals(items, currencyCode, rates) {
  let total = 0;
  const lines = items.map((item) => {
    const unitPrice = convertAmount(item.basePriceInr, currencyCode, rates);
    const lineTotal = roundCurrencyAmount(unitPrice * item.qty, currencyCode);
    total = roundCurrencyAmount(total + lineTotal, currencyCode);
    return {
      ...item,
      unitPrice,
      lineTotal,
    };
  });

  return { lines, total };
}
