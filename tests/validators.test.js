import { describe, it, expect } from 'vitest';
import {
  isValidEmail,
  isValidCardNumber,
  isValidExpiry,
  isValidCvv,
  validateShipping,
  validatePayment
} from '../src/utils/validators.js';

describe('validators', () => {
  it('validates emails', () => {
    expect(isValidEmail('a@b.com')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
  });

  it('validates card numbers (16 digits)', () => {
    expect(isValidCardNumber('4242 4242 4242 4242')).toBe(true);
    expect(isValidCardNumber('1234')).toBe(false);
  });

  it('validates expiry as not in the past', () => {
    expect(isValidExpiry('01/20')).toBe(false); // clearly expired
    expect(isValidExpiry('13/30')).toBe(false); // invalid month
    expect(isValidExpiry('12/99')).toBe(true);
  });

  it('validates CVV length', () => {
    expect(isValidCvv('123')).toBe(true);
    expect(isValidCvv('12')).toBe(false);
  });

  it('collects shipping errors for an empty form', () => {
    const errors = validateShipping({});
    expect(Object.keys(errors)).toEqual(
      expect.arrayContaining(['fullName', 'email', 'address', 'city', 'postalCode', 'country'])
    );
  });

  it('passes shipping validation for a complete form', () => {
    const errors = validateShipping({
      fullName: 'Sara Ahmad',
      email: 'sara@example.com',
      address: '12 Al-Manara St',
      city: 'Ramallah',
      postalCode: 'P600',
      country: 'Palestine'
    });
    expect(errors).toEqual({});
  });

  it('collects payment errors for an invalid card', () => {
    const errors = validatePayment({
      cardName: '',
      cardNumber: '123',
      expiry: '13/99',
      cvv: '1'
    });
    expect(Object.keys(errors)).toEqual(
      expect.arrayContaining(['cardName', 'cardNumber', 'expiry', 'cvv'])
    );
  });
});
