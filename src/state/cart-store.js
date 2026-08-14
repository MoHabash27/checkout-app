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
      id: 'sku-BP-4402',
      name: 'Ceramic Brake Pad Set — Front',
      brand: 'Bosch',
      partNumber: 'BP-4402-F',
      price: 64.5,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1600661653561-629509216228?w=300&q=80'
    },
    {
      id: 'sku-OF-1187',
      name: 'Oil Filter, High-Flow',
      brand: 'Mann-Filter',
      partNumber: 'OF-1187',
      price: 12.9,
      qty: 2,
      image: 'https://images.unsplash.com/photo-1635784063504-15c80418fdc3?w=300&q=80'
    },
    {
      id: 'sku-HL-9021',
      name: 'LED Headlight Bulb Kit H7',
      brand: 'Philips',
      partNumber: 'HL-9021-H7',
      price: 38.0,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1600661653561-629509216228?w=300&q=80'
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




  addItem(product) {
  const nextItem = {
    id: String(product.id),
    name: product.name,
    brand: product.brand || 'AutoParts',
    partNumber: product.partNumber || `CAT-${product.id}`,
    price: Number(product.price),
    qty: Number(product.quantity) || 1,
    image: product.image
  };

  const existingItem = cart.find((item) => item.id === nextItem.id);

  cart = existingItem
    ? cart.map((item) =>
        item.id === nextItem.id
          ? { ...item, qty: item.qty + nextItem.qty }
          : item
      )
    : [...cart, nextItem];

  persist();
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
