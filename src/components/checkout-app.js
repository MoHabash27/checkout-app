import { LitElement, html, css } from 'lit';
import { tokens } from '../styles/tokens.js';
import { cartStore } from '../state/cart-store.js';
import { generateOrderId } from '../utils/mock-api.js';

import './cart-view.js';
import './shipping-step.js';
import './payment-step.js';
import './order-confirmation.js';
import './step-indicator.js';

/**
 * <checkout-app>
 * Cart & Checkout microfrontend for an auto parts & accessories
 * marketplace. The single entry point the Shell mounts. Everything
 * else in this package (cart-view, shipping-step, payment-step,
 * order-confirmation) is an internal implementation detail rendered
 * by this orchestrator.
 *
 * Attributes:
 *   base-url  — optional API base URL, forwarded to the mock API layer
 *               so a real backend can be swapped in without touching
 *               the Shell integration.
 */
export class CheckoutApp extends LitElement {
  static properties = {
    baseUrl: { type: String, attribute: 'base-url' },
    _step: { state: true },
    _shipping: { state: true },
    _order: { state: true }
  };

  static styles = [
    tokens,
    css`
      :host {
        max-width: 640px;
        margin: 0 auto;
        padding: var(--ck-space-4);
        background: var(--ck-bg);
      }

      .panel {
        background: var(--ck-surface);
        border: 1px solid var(--ck-line);
        border-top: 3px solid var(--ck-steel);
        padding: var(--ck-space-4);
      }
    `
  ];

  constructor() {
    super();
    this.baseUrl = '';
    this._step = 'cart';
    this._shipping = null;
    this._order = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('checkout-continue', this._onContinue);
    this.addEventListener('checkout-back', this._onBack);
    this.addEventListener('checkout-restart', this._onRestart);
    window.addEventListener('message', this._onShellMessage);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('checkout-continue', this._onContinue);
    this.removeEventListener('checkout-back', this._onBack);
    this.removeEventListener('checkout-restart', this._onRestart);
    window.removeEventListener('message', this._onShellMessage);
  }

  _onShellMessage = (event) => {
  const message = event.data;

  if (
    !message ||
    message.source !== 'shell' ||
    message.type !== 'shell:add-to-cart'
  ) {
    return;
  }

  const product = message.detail?.product;

  if (
    !product ||
    !product.id ||
    !product.name ||
    Number.isNaN(Number(product.price))
  ) {
    return;
  }

  cartStore.addItem(product);
  this._step = 'cart';
};

  _onContinue = (e) => {
    const { step, shipping, payment } = e.detail;

    if (step === 'payment') {
      this._shipping = shipping;
    }

    if (step === 'confirmation') {
      const items = cartStore.getItems();
      this._order = {
        orderId: generateOrderId(),
        items,
        total: cartStore.subtotal(),
        transactionId: payment?.transactionId || ''
      };
      cartStore.clear();

      // Let the Shell (and any analytics/order-history microfrontend)
      // know an order was placed.
      this.dispatchEvent(
        new CustomEvent('order-placed', {
          bubbles: true,
          composed: true,
          detail: this._order
        })
      );
    }

    if (window.parent !== window) {
  window.parent.postMessage(
    {
      source: 'cart',
      type: 'cart:order-placed',
      detail: this._order
    },
    '*'
  );
}

    this._step = step;
    this.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  _onBack = (e) => {
    this._step = e.detail.step;
  };

  _onRestart = () => {
    this._step = 'cart';
    this._shipping = null;
    this._order = null;
  };

  render() {
    return html`
      <step-indicator .current=${this._step}></step-indicator>

      <div class="panel">
        ${this._step === 'cart' ? html`<cart-view></cart-view>` : null}
        ${this._step === 'shipping'
          ? this._shipping
            ? html`<shipping-step .value=${this._shipping}></shipping-step>`
            : html`<shipping-step></shipping-step>`
          : null}
        ${this._step === 'payment'
          ? html`<payment-step .amount=${cartStore.subtotal()}></payment-step>`
          : null}
        ${this._step === 'confirmation' && this._order
          ? html`
              <order-confirmation
                .orderId=${this._order.orderId}
                .items=${this._order.items}
                .shipping=${this._shipping}
                .transactionId=${this._order.transactionId}
                .total=${this._order.total}
              ></order-confirmation>
            `
          : null}
      </div>
    `;
  }
}

customElements.get('checkout-app') || customElements.define('checkout-app', CheckoutApp);
