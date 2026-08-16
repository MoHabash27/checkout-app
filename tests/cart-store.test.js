import { describe, it, expect, beforeEach } from 'vitest';
import { cartStore } from '../src/state/cart-store.js';

const TEST_PRODUCT = {
  id: 'test-brake-kit',
  name: 'Test Brake Kit',
  brand: 'AutoParts',
  partNumber: 'TEST-001',
  price: 50,
  quantity: 1,
  image: 'https://example.com/brake-kit.jpg'
};

function addTestProduct() {
  cartStore.addItem(TEST_PRODUCT);
}

describe('cartStore', () => {
  beforeEach(() => {
    localStorage.clear();
    cartStore.clear();
    addTestProduct();
  });

  it('starts with no default items', () => {
    cartStore.clear();
    expect(cartStore.getItems()).toEqual([]);
  });

  it('computes subtotal from price * qty', () => {
    const items = cartStore.getItems();
    const expected = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    expect(cartStore.subtotal()).toBeCloseTo(expected);
  });

  it('updates quantity for an existing item', () => {
    const [first] = cartStore.getItems();

    cartStore.updateQty(first.id, 5);

    const updated = cartStore.getItems().find((item) => item.id === first.id);
    expect(updated.qty).toBe(5);
  });

  it('removes an item when quantity drops to 0', () => {
    const [first] = cartStore.getItems();

    cartStore.updateQty(first.id, 0);

    expect(
      cartStore.getItems().find((item) => item.id === first.id)
    ).toBeUndefined();
  });

  it('removeItem removes regardless of quantity', () => {
    const [first] = cartStore.getItems();

    cartStore.removeItem(first.id);

    expect(
      cartStore.getItems().find((item) => item.id === first.id)
    ).toBeUndefined();
  });

  it('notifies subscribers on change', () => {
    let notified = false;

    const unsubscribe = cartStore.subscribe(() => {
      notified = true;
    });

    cartStore.clear();
    unsubscribe();

    expect(notified).toBe(true);
  });
});