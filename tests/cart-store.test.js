import { describe, it, expect, beforeEach } from 'vitest';
import { cartStore } from '../src/state/cart-store.js';

describe('cartStore', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts with seeded demo items', () => {
    const items = cartStore.getItems();
    expect(items.length).toBeGreaterThan(0);
  });

  it('computes subtotal from price * qty', () => {
    const items = cartStore.getItems();
    const expected = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    expect(cartStore.subtotal()).toBeCloseTo(expected);
  });

  it('updates quantity for an existing item', () => {
    const [first] = cartStore.getItems();
    cartStore.updateQty(first.id, 5);
    const updated = cartStore.getItems().find((i) => i.id === first.id);
    expect(updated.qty).toBe(5);
  });

  it('removes an item when quantity drops to 0', () => {
    const [first] = cartStore.getItems();
    cartStore.updateQty(first.id, 0);
    expect(cartStore.getItems().find((i) => i.id === first.id)).toBeUndefined();
  });

  it('removeItem removes regardless of quantity', () => {
    const items = cartStore.getItems();
    const target = items[0];
    cartStore.removeItem(target.id);
    expect(cartStore.getItems().find((i) => i.id === target.id)).toBeUndefined();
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
