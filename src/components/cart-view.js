import { LitElement, html, css } from 'lit';
import { tokens } from '../styles/tokens.js';
import { cartStore } from '../state/cart-store.js';

export class CartView extends LitElement {
  static properties = {
    _items: { state: true }
  };

  static styles = [
    tokens,
    css`
      .list {
        display: flex;
        flex-direction: column;
      }

      .item {
        display: grid;
        grid-template-columns: 84px 1fr auto;
        gap: var(--ck-space-3);
        padding: var(--ck-space-3) 0;
        border-bottom: 1px solid var(--ck-line);
        align-items: center;
      }

      .item img {
        width: 84px;
        height: 84px;
        object-fit: cover;
        border-radius: var(--ck-radius);
        background: var(--ck-line);
        border: 1px solid var(--ck-line);
      }

      .item-name {
        font-family: var(--ck-font-display);
        font-size: 16px;
        text-transform: uppercase;
        letter-spacing: 0.01em;
        margin: 0 0 4px 0;
      }

      .item-meta {
        font-family: var(--ck-font-mono);
        font-size: 12px;
        color: var(--ck-muted);
        margin: 0 0 10px 0;
      }

      .item-meta .brand {
        color: var(--ck-steel);
        font-weight: 600;
      }

      .qty-row {
        display: flex;
        align-items: center;
        gap: var(--ck-space-2);
      }

      .stepper {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--ck-line);
        border-radius: var(--ck-radius);
      }

      .stepper button {
        background: transparent;
        border: none;
        width: 30px;
        height: 30px;
        font-size: 16px;
        color: var(--ck-ink);
      }

      .stepper button:hover {
        background: var(--ck-bg);
      }

      .stepper span {
        min-width: 24px;
        text-align: center;
        font-size: 14px;
        font-weight: 600;
      }

      .remove {
        background: none;
        border: none;
        font-size: 12px;
        color: var(--ck-muted);
        text-decoration: underline;
        padding: 0;
      }

      .remove:hover {
        color: var(--ck-error);
      }

      .line-price {
        text-align: end;
        font-family: var(--ck-font-mono);
        font-size: 16px;
        font-weight: 600;
        white-space: nowrap;
      }

      .empty {
        padding: var(--ck-space-5) 0;
        text-align: center;
        color: var(--ck-muted);
      }

      .summary {
        margin-top: var(--ck-space-4);
        padding-top: var(--ck-space-3);
        border-top: 2px solid var(--ck-ink);
        display: flex;
        justify-content: space-between;
        align-items: baseline;
      }

      .summary .label {
        font-family: var(--ck-font-mono);
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--ck-ink-soft);
      }

      .summary .amount {
        font-family: var(--ck-font-display);
        font-size: 28px;
      }

      .actions {
        margin-top: var(--ck-space-4);
        display: flex;
        justify-content: flex-end;
      }
    `
  ];

  constructor() {
    super();
    this._items = cartStore.getItems();
  }

  connectedCallback() {
    super.connectedCallback();
    this._unsubscribe = cartStore.subscribe((items) => {
      this._items = [...items];
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubscribe?.();
  }

  _changeQty(id, delta) {
    const item = this._items.find((i) => i.id === id);
    if (!item) return;
    cartStore.updateQty(id, item.qty + delta);
  }

  _remove(id) {
    cartStore.removeItem(id);
  }

  _continue() {
    this.dispatchEvent(
      new CustomEvent('checkout-continue', {
        bubbles: true,
        composed: true,
        detail: { step: 'shipping' }
      })
    );
  }

  render() {
    if (!this._items.length) {
      return html`
        <p class="eyebrow">Order Cart</p>
        <h2>Cart</h2>
        <div class="empty">سلتك فارغة حالياً — عُد لتصفح قطع الغيار والإكسسوارات لإضافتها.</div>
      `;
    }

    const subtotal = cartStore.subtotal();

    return html`
      <p class="eyebrow">Order Cart</p>
      <h2>Cart</h2>

      <div class="list">
        ${this._items.map(
          (item) => html`
            <div class="item">
              <img src=${item.image} alt=${item.name} loading="lazy" />
              <div>
                <p class="item-name">${item.name}</p>
                <p class="item-meta">
                  <span class="brand">${item.brand}</span> · P/N ${item.partNumber}
                </p>
                <div class="qty-row">
                  <div class="stepper">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      @click=${() => this._changeQty(item.id, -1)}
                    >
                      −
                    </button>
                    <span>${item.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      @click=${() => this._changeQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <button class="remove" type="button" @click=${() => this._remove(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
              <div class="line-price">$${(item.price * item.qty).toFixed(2)}</div>
            </div>
          `
        )}
      </div>

      <div class="summary">
        <span class="label">Subtotal</span>
        <span class="amount">$${subtotal.toFixed(2)}</span>
      </div>

      <div class="actions">
        <button class="btn" type="button" @click=${this._continue}>Proceed to Shipping</button>
      </div>
    `;
  }
}

customElements.get('cart-view') || customElements.define('cart-view', CartView);
