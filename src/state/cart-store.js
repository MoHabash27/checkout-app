/**
 * Minimal, framework-agnostic cart store.
 * Any microfrontend (this one, or others in the shell) can import this
 * module and read/write the same cart state during local dev.
 * In production each microfrontend would instead sync through the
 * Shell's shared state channel / URL params / backend cart API —
 * this local version is a drop-in mock for that contract.
 */

const STORAGE_KEY = 'mfe.cart.v1';

const listeners = new Set();

function readInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : seedCart();
  } catch {
    return seedCart();
  }
}

function seedCart() {
  return [
    {
      id: 'sku-1001',
      name: 'Wool-Blend Tailored Coat',
      color: 'Charcoal',
      size: 'M',
      price: 249.0,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&q=80'
    },
    {
      id: 'sku-2044',
      name: 'Silk Slip Dress',
      color: 'Bone',
      size: 'S',
      price: 129.0,
      qty: 2,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80'
    }
  ];
}

let cart = readInitial();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    /* storage unavailable — continue in-memory only */
  }
  listeners.forEach((fn) => fn(cart));
}

export const cartStore = {
  getItems() {
    return cart;
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  updateQty(id, qty) {
    cart = cart
      .map((item) => (item.id === id ? { ...item, qty: Math.max(0, qty) } : item))
      .filter((item) => item.qty > 0);
    persist();
  },
  removeItem(id) {
    cart = cart.filter((item) => item.id !== id);
    persist();
  },
  clear() {
    cart = [];
    persist();
  },
  /** Restores the demo seed data. Handy for tests and for resetting the local demo. */
  reset() {
    cart = seedCart();
    persist();
  },
  subtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  },
  itemCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }
};
