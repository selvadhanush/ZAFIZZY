import { describe, it, expect } from 'vitest';
import {
  addCartItem,
  computeCartTotals,
  getCartCount,
  getVariantDiscountInfo,
  removeCartItem,
  updateCartQty,
} from '../cartHelpers';

const sampleProduct = {
  id: 'al-zaf',
  name: 'AL-ZAF',
  image: '/products/al-zaf-mellow.webp',
};
const variant50 = {
  id: 'perfume-50ml',
  label: 'Perfume - 50ml',
  retailPriceInr: 3200,
  basePriceInr: 2400,
};
const variant6 = { id: 'oil-6ml', label: 'Perfume Oil - 6ml', basePriceInr: 550 };

describe('cartHelpers', () => {
  it('computes discount percentage and falls back cleanly without retail discount', () => {
    expect(getVariantDiscountInfo(variant50)).toEqual({
      saleInr: 2400,
      retailInr: 3200,
      hasDiscount: true,
      discountPercent: 25,
    });
    expect(getVariantDiscountInfo(variant6)).toEqual({
      saleInr: 550,
      retailInr: 550,
      hasDiscount: false,
      discountPercent: 0,
    });
  });

  it('adds distinct product variants, merges duplicates, updates qty, and removes items', () => {
    let items = [];
    items = addCartItem(items, sampleProduct, variant50, 1);
    items = addCartItem(items, sampleProduct, variant50, 2);
    items = addCartItem(items, sampleProduct, variant6, 1);

    expect(items).toHaveLength(2);
    expect(getCartCount(items)).toBe(4);
    expect(items[0].qty).toBe(3);

    items = updateCartQty(items, items[0].key, 1);
    expect(getCartCount(items)).toBe(2);

    items = updateCartQty(items, items[0].key, 0);
    expect(items).toHaveLength(1);
    expect(items[0].variantId).toBe('oil-6ml');

    items = removeCartItem(items, items[0].key);
    expect(items).toHaveLength(0);
  });

  it('computes converted unit prices, line totals, and cart total consistently', () => {
    let items = [];
    items = addCartItem(items, sampleProduct, variant50, 2);
    items = addCartItem(items, sampleProduct, variant6, 1);

    const { lines, total } = computeCartTotals(items, 'SGD', { INR: 1, SGD: 0.016 });
    expect(lines[0].unitPrice).toBe(38.4);
    expect(lines[0].lineTotal).toBe(76.8);
    expect(lines[1].unitPrice).toBe(8.8);
    expect(lines[1].lineTotal).toBe(8.8);
    expect(total).toBe(85.6);
  });
});
