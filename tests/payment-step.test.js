import { describe, it, expect, afterEach, vi } from 'vitest';
import '../src/components/payment-step.js';
import { mount, unmount } from './test-utils.js';

const VALID = {
  cardName: 'Omar Khalil',
  cardNumber: '4242424242424242',
  expiry: '12/30',
  cvv: '123'
};

describe('<payment-step>', () => {
  let el;

  afterEach(() => {
    if (el) unmount(el);
    vi.useRealTimers();
  });

  it('shows validation errors for an incomplete card form', async () => {
    el = await mount('payment-step', { amount: 99.99 });
    el.shadowRoot.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
    await el.updateComplete;

    expect(el.shadowRoot.querySelectorAll('.error-text').length).toBeGreaterThan(0);
  });

  it('processes payment and dispatches checkout-continue on success', async () => {
    el = await mount('payment-step', { amount: 50 });
    el._value = { ...VALID };
    await el.updateComplete;

    let detail = null;
    el.addEventListener('checkout-continue', (e) => (detail = e.detail));

    el.shadowRoot.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
    await el.updateComplete;
    expect(el._processing).toBe(true);

    // wait out the mocked network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await el.updateComplete;

    expect(detail).not.toBeNull();
    expect(detail.step).toBe('confirmation');
    expect(detail.payment.success).toBe(true);
    expect(detail.payment.transactionId).toMatch(/^txn_/);
  });
});
