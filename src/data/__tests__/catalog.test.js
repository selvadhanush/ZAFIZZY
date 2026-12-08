import { describe, it, expect } from 'vitest';
import { PRODUCTS, AUDIENCES } from '../products';
import { BRAND_IDENTITY, WHY_CHOOSE_PILLARS, SIGNATURE_COLLECTIONS, PATRON_REVIEWS, GAZETTE_POSTS } from '../brandData';

describe('ZAFIZZY catalog & brand data integrity', () => {
  it('loads all 17 fragrances from products.txt without exposing any product codes', () => {
    expect(PRODUCTS).toHaveLength(17);

    const serialized = JSON.stringify(PRODUCTS);
    expect(serialized).not.toMatch(/\b(ZI786|AAM-5001|GIV-5114|TFTV-5332|YSLL-5362|BRY-5065|AAMM-5006|AWSM-5019|AAMSO-5008|SARQ-0320|AJ40-0035)\b/);

    for (const product of PRODUCTS) {
      expect('code' in product).toBe(false);
      expect(product.variants.length).toBeGreaterThan(0);
      for (const variant of product.variants) {
        expect(variant.basePriceInr).toBeGreaterThan(0);
      }
      expect(Object.keys(product.profile).length).toBeGreaterThanOrEqual(10);
    }
  });

  it('filters audiences accurately across 17 total products', () => {
    const both = PRODUCTS.filter(AUDIENCES.find((a) => a.key === 'both').match);
    const him = PRODUCTS.filter(AUDIENCES.find((a) => a.key === 'him').match);
    const her = PRODUCTS.filter(AUDIENCES.find((a) => a.key === 'her').match);

    expect(both).toHaveLength(17);
    expect(him).toHaveLength(15);
    expect(her).toHaveLength(17);
  });

  it('uses the PDF WhatsApp number and includes all 5 PDF tiers, 5 pillars, reviews, and journal entries', () => {
    expect(BRAND_IDENTITY.contact.whatsappNumber).toBe('15807861786');
    expect(BRAND_IDENTITY.contact.displayPhone).toBe('+1 580 (786) 1786');
    expect(WHY_CHOOSE_PILLARS).toHaveLength(5);
    expect(SIGNATURE_COLLECTIONS).toHaveLength(5);
    expect(PATRON_REVIEWS.length).toBeGreaterThanOrEqual(3);
    expect(GAZETTE_POSTS.length).toBeGreaterThanOrEqual(3);
  });
});
