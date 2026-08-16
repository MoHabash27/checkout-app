import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import '../src/components/checkout-app.js';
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

const SHIPPING = {
  fullName: 'Nour Saleh',
  email: 'nour@example.com',
  address: '4 Star St',
  city: 'Bethlehem',
  postalCode: 'B200',
  country: 'Palestine'
};

const PAYMENT = {
  cardName: 'Nour Saleh',
  cardNumber: '4242424242424242',
  expiry: '12/30',
  cvv: '123'
};

describe('<checkout-app> full flow', () => {
  let app;

  beforeEach(() => {
    cartStore.clear();
    cartStore.addItem(TEST_PRODUCT);
  });

  afterEach(() => {
    if (app) unmount(app);
    cartStore.clear();
  });

  it('starts on the cart step', async () => {
    app = await mount('checkout-app');

    expect(app._step).toBe('cart');
    expect(app.shadowRoot.querySelector('cart-view')).not.toBeNull();
  });

  it('walks through cart -> shipping -> payment -> confirmation', async () => {
    app = await mount('checkout-app');

    const cartView = app.shadowRoot.querySelector('cart-view');
    cartView.shadowRoot.querySelector('.actions .btn').click();
    await app.updateComplete;

    expect(app._step).toBe('shipping');

    const shippingStep = app.shadowRoot.querySelector('shipping-step');
    shippingStep.value = SHIPPING;
    await shippingStep.updateComplete;

    shippingStep.shadowRoot
      .querySelector('form')
      .dispatchEvent(new Event('submit', { cancelable: true }));

    await app.updateComplete;

    expect(app._step).toBe('payment');
    expect(app._shipping).toEqual(SHIPPING);

    const paymentStep = app.shadowRoot.querySelector('payment-step');
    paymentStep._value = PAYMENT;
    await paymentStep.updateComplete;

    paymentStep.shadowRoot
      .querySelector('form')
      .dispatchEvent(new Event('submit', { cancelable: true }));

    await new Promise((resolve) => setTimeout(resolve, 1000));
    await app.updateComplete;

    expect(app._step).toBe('confirmation');
    expect(app._order).not.toBeNull();
    expect(app.shadowRoot.querySelector('order-confirmation')).not.toBeNull();
  });

  it('emits an order-placed event that bubbles out to the Shell', async () => {
    app = await mount('checkout-app');

    let orderDetail = null;
    app.addEventListener('order-placed', (event) => {
      orderDetail = event.detail;
    });

    app.shadowRoot
      .querySelector('cart-view')
      .shadowRoot.querySelector('.actions .btn')
      .click();

    await app.updateComplete;

    const shippingStep = app.shadowRoot.querySelector('shipping-step');
    shippingStep.value = SHIPPING;
    await shippingStep.updateComplete;

    shippingStep.shadowRoot
      .querySelector('form')
      .dispatchEvent(new Event('submit', { cancelable: true }));

    await app.updateComplete;

    const paymentStep = app.shadowRoot.querySelector('payment-step');
    paymentStep._value = PAYMENT;
    await paymentStep.updateComplete;

    paymentStep.shadowRoot
      .querySelector('form')
      .dispatchEvent(new Event('submit', { cancelable: true }));

    await new Promise((resolve) => setTimeout(resolve, 1000));
    await app.updateComplete;

    expect(orderDetail).not.toBeNull();
    expect(orderDetail.orderId).toMatch(/^ORD-/);
  });

  it('restarts the flow back to the cart step', async () => {
    app = await mount('checkout-app');

    app._step = 'confirmation';
    app._order = {
      orderId: 'ORD-TEST',
      items: [],
      total: 0,
      transactionId: 'txn_test'
    };

    await app.updateComplete;

    const confirmation = app.shadowRoot.querySelector('order-confirmation');
    confirmation.shadowRoot.querySelector('.actions .btn').click();

    await app.updateComplete;

    expect(app._step).toBe('cart');
    expect(app._order).toBeNull();
  });
});