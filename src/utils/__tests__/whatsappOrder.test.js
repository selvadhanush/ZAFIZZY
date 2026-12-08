import { describe, it, expect } from 'vitest';
import {
  buildInquiryMessage,
  buildOrderMessage,
  buildWhatsAppUrl,
  validateCustomerDetails,
} from '../whatsappOrder';

describe('whatsappOrder utilities', () => {
  it('validates customer details and rejects missing/invalid fields', () => {
    const invalid = validateCustomerDetails({
      name: 'A',
      phone: '123',
      country: '',
      city: 'C',
      address: 'abc',
      pincode: '1',
    });
    expect(invalid.valid).toBe(false);
    expect(Object.keys(invalid.errors)).toEqual([
      'name',
      'phone',
      'country',
      'city',
      'address',
      'pincode',
    ]);

    const valid = validateCustomerDetails({
      name: '  Amina Rahman\n',
      phone: '+919876543210',
      country: 'India',
      city: 'Chennai',
      address: '12 Anna Salai,\nChennai 600002',
      pincode: '600002',
    });
    expect(valid.valid).toBe(true);
    expect(valid.clean.name).toBe('Amina Rahman');
    expect(valid.clean.address).toBe('12 Anna Salai, Chennai 600002');
  });

  it('formats order message matching ZAFIZZY order_message.txt template without product codes', () => {
    const msg = buildOrderMessage({
      greetingName: 'ZAFIZZY Perfumers & Perfumery',
      currencyCode: 'SGD',
      currencyName: 'Singapore Dollar',
      items: [
        {
          name: '1 AL-ZAF',
          variantLabel: 'Perfume - 50ml',
          qty: 1,
          unitPrice: 38.24,
        },
        {
          name: '1 AL-ZAF',
          variantLabel: 'Perfume Oil - 6ml',
          qty: 2,
          unitPrice: 8.32,
        },
      ],
      customer: {
        name: 'Amina Rahman',
        phone: '+919876543210',
        country: 'India',
        city: 'Chennai',
        address: '12 Anna Salai, Chennai 600002',
        pincode: '600002',
      },
    });

    expect(msg).toContain('Hello ZAFIZZY Perfumers & Perfumery 👋');
    expect(msg).toContain('1. 1 AL-ZAF (Perfume - 50ml)\n   Qty: 1\n   Unit Price (SGD): S$38.24\n   Line Total: S$38.24');
    expect(msg).toContain('2. 1 AL-ZAF (Perfume Oil - 6ml)\n   Qty: 2\n   Unit Price (SGD): S$8.32\n   Line Total: S$16.64');
    expect(msg).toContain('* Currency: SGD (Singapore Dollar)');
    expect(msg).toContain('* Total Amount: S$54.88');
    expect(msg).toContain(
      '📌 Note: Prices shown are approximate based on exchange rates. Final price will be confirmed via WhatsApp.'
    );
    expect(msg).toContain('* Name: Amina Rahman');
    expect(msg).toContain('* Pincode: 600002');
    expect(msg).toContain('Thank you! 🌿');
    expect(msg).not.toContain('NURA');
    expect(msg).not.toContain('ZI786');
  });

  it('builds a clean wa.me URL targeting the owner number from the PDF', () => {
    const url = buildWhatsAppUrl('+1 580 (786) 1786', 'Hello ZAFIZZY');
    expect(url).toBe('https://wa.me/15807861786?text=Hello%20ZAFIZZY');
  });

  it('builds a general inquiry message for non-order consultations', () => {
    const msg = buildInquiryMessage({
      name: 'Ayesha',
      phone: '+91 9876543210',
      country: 'India',
      interest: 'Private-Label Manufacturing',
      notes: 'Looking for 5 kg sample inquiry',
    });
    expect(msg).toContain('Hello ZAFIZZY Perfumers & Perfumery 👋');
    expect(msg).toContain('* Interest: Private-Label Manufacturing');
    expect(msg).toContain('* Notes: Looking for 5 kg sample inquiry');
  });
});
