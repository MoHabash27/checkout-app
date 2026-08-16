import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import '../src/components/cart-view.js';
import { cartStore } from '../src/state/cart-store.js';
import { mount, unmount } from './test-utils.js';

const TEST_PRODUCT = {
  id: 'test-brake-kit',
  name: 'Test Brake Kit',
  brand: 'AutoParts',
  partNumber: 'TEST-001',
  price: 50,
  quantity: 1,
  image: 'https://example.com/brake-kit.jpg'
};

describe('<cart-view>', () => {
  let el;

  beforeEach(() => {
    cartStore.clear();
    cartStore.addItem(TEST_PRODUCT);
  });

  afterEach(() => {
    if (el) unmount(el);
    cartStore.clear();
  });

  it('renders one row per cart item', async () => {
    el = await mount('cart-view');

    const rows = el.shadowRoot.querySelectorAll('.item');
    expect(rows.length).toBe(cartStore.getItems().length);
  });

  it('shows the correct subtotal', async () => {
    el = await mount('cart-view');

    const amount = el.shadowRoot.querySelector('.summary .amount').textContent;
    expect(amount).toContain(cartStore.subtotal().toFixed(2));
  });

  it('increasing quantity updates the store and re-renders', async () => {
    el = await mount('cart-view');

    const [first] = cartStore.getItems();
    const plusButton = el.shadowRoot.querySelector(
      '.item .stepper button[aria-label="Increase quantity"]'
    );

    plusButton.click();
    await el.updateComplete;

    const updated = cartStore.getItems().find((item) => item.id === first.id);
    expect(updated.qty).toBe(first.qty + 1);
  });

  it('dispatches checkout-continue when proceeding', async () => {
    el = await mount('cart-view');

    let detail = null;
    el.addEventListener('checkout-continue', (event) => {
      detail = event.detail;
    });

    el.shadowRoot.querySelector('.actions .btn').click();
    await el.updateComplete;

    expect(detail).toEqual({ step: 'shipping' });
  });
});