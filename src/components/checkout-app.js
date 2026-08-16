import { LitElement, html, css } from 'lit';
import { tokens } from '../styles/tokens.js';
import { cartStore } from '../state/cart-store.js';
import { generateOrderId } from '../utils/mock-api.js';

import './cart-view.js';
import './shipping-step.js';
import './payment-step.js';
import './order-confirmation.js';
import './step-indicator.js';

export class CheckoutApp extends LitElement {
  static properties = {
    baseUrl: { type: String, attribute: 'base-url' },
    _step: { state: true },
    _shipping: { state: true },
    _order: { state: true },
    _waitingForAuth: { state: true }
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
    this._waitingForAuth = false;
    this._unsubscribeCart = null;
  }

  connectedCallback() {
    super.connectedCallback();

    this.addEventListener('checkout-continue', this._onContinue);
    this.addEventListener('checkout-back', this._onBack);
    this.addEventListener('checkout-restart', this._onRestart);
    window.addEventListener('message', this._onShellMessage);

    this._unsubscribeCart = cartStore.subscribe(() => {
      this._sendCartCountToShell();
      this.requestUpdate();
    });

    this._notifyShellReady();

    window.setTimeout(() => {
      this._notifyShellReady();
    }, 800);
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    this.removeEventListener('checkout-continue', this._onContinue);
    this.removeEventListener('checkout-back', this._onBack);
    this.removeEventListener('checkout-restart', this._onRestart);
    window.removeEventListener('message', this._onShellMessage);

    this._unsubscribeCart?.();
    this._unsubscribeCart = null;
  }

  _sendCartCountToShell() {
    if (window.parent === window) return;

    window.parent.postMessage(
      {
        source: 'cart',
        type: 'cart:item-count',
        detail: {
          count: cartStore.itemCount()
        }
      },
      '*'
    );
  }

  _notifyShellReady() {
    if (window.parent === window) return;

    window.parent.postMessage(
      {
        source: 'cart',
        type: 'cart:ready'
      },
      '*'
    );

    this._sendCartCountToShell();
  }

  _requestCheckoutAccess() {
    if (window.parent === window) {
      this._step = 'shipping';
      return;
    }

    if (this._waitingForAuth) return;

    this._waitingForAuth = true;

    window.parent.postMessage(
      {
        source: 'cart',
        type: 'cart:request-checkout-access'
      },
      '*'
    );
  }

  _onShellMessage = (event) => {
    const message = event.data;

    if (!message || message.source !== 'shell') {
      return;
    }

    if (message.type === 'shell:checkout-auth-status') {
      this._waitingForAuth = false;

      if (message.detail?.isAuthenticated) {
        this._step = 'shipping';
        this.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.alert('Please sign in to continue checkout.');

        window.parent?.postMessage(
          {
            source: 'cart',
            type: 'cart:sign-in-required'
          },
          '*'
        );
      }

      return;
    }

    if (message.type !== 'shell:add-to-cart') {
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

  _onContinue = (event) => {
    const { step, shipping, payment } = event.detail;

    if (step === 'shipping') {
      this._requestCheckoutAccess();
      return;
    }

    if (step === 'payment') {
      this._shipping = shipping;
    }

    if (step === 'confirmation') {
      const items = cartStore.getItems();

      this._order = {
        orderId: generateOrderId(),
        items,
        total: cartStore.subtotal(),
        shipping: this._shipping,
        payment,
        transactionId: payment?.transactionId || ''
      };

      this.dispatchEvent(
        new CustomEvent('order-placed', {
          bubbles: true,
          composed: true,
          detail: this._order
        })
      );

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

      cartStore.clear();
    }

    this._step = step;
    this.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  _onBack = (event) => {
    this._step = event.detail.step;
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
                .shipping=${this._order.shipping}
                .transactionId=${this._order.transactionId}
                .total=${this._order.total}
              ></order-confirmation>
            `
          : null}
      </div>
    `;
  }
}

customElements.get('checkout-app') ||
  customElements.define('checkout-app', CheckoutApp);