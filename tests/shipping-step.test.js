import { describe, it, expect, afterEach } from 'vitest';
import '../src/components/shipping-step.js';
import { mount, unmount } from './test-utils.js';

const VALID = {
  fullName: 'Layla Nasser',
  email: 'layla@example.com',
  address: '9 Olive St',
  city: 'Nablus',
  postalCode: 'N100',
  country: 'Palestine'
};

describe('<shipping-step>', () => {
  let el;

  afterEach(() => {
    if (el) unmount(el);
  });

  it('blocks submission and shows errors when required fields are empty', async () => {
    el = await mount('shipping-step');
    let dispatched = false;
    el.addEventListener('checkout-continue', () => (dispatched = true));

    el.shadowRoot.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
    await el.updateComplete;

    expect(dispatched).toBe(false);
    expect(el.shadowRoot.querySelectorAll('.error-text').length).toBeGreaterThan(0);
  });

  it('submits and dispatches checkout-continue with a valid form', async () => {
    el = await mount('shipping-step', { value: VALID });
    let detail = null;
    el.addEventListener('checkout-continue', (e) => (detail = e.detail));

    el.shadowRoot.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
    await el.updateComplete;

    expect(detail).not.toBeNull();
    expect(detail.step).toBe('payment');
    expect(detail.shipping).toEqual(VALID);
  });

  it('emits checkout-back when Back to Cart is clicked', async () => {
    el = await mount('shipping-step');
    let detail = null;
    el.addEventListener('checkout-back', (e) => (detail = e.detail));

    el.shadowRoot.querySelector('.btn-ghost').click();
    await el.updateComplete;

    expect(detail).toEqual({ step: 'cart' });
  });
});
