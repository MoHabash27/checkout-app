const STORAGE_KEY = 'mfe.cart.v2';

const listeners = new Set();

function seedCart() {
  return [];
}

function readInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : seedCart();
  } catch {
    return seedCart();
  }
}

let cart = readInitial();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Continue with in-memory data when storage is unavailable.
  }

  listeners.forEach((listener) => listener(cart));
}

export const cartStore = {
  getItems() {
    return cart;
  },

  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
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