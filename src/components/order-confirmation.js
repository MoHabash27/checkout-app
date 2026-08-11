import { LitElement, html, css } from 'lit';
import { tokens } from '../styles/tokens.js';

export class OrderConfirmation extends LitElement {
  static properties = {
    orderId: { type: String },
    items: { type: Array },
    shipping: { type: Object },
    transactionId: { type: String },
    total: { type: Number }
  };

  static styles = [
    tokens,
    css`
      .ticket {
        position: relative;
        background: var(--ck-surface);
        border: 1px solid var(--ck-line);
        padding: var(--ck-space-4);
        max-width: 420px;
        margin: var(--ck-space-3) auto 0;
      }

      .ticket::before,
      .ticket::after {
        content: '';
        position: absolute;
        width: 22px;
        height: 22px;
        background: var(--ck-bg);
        border: 1px solid var(--ck-line);
        border-radius: 50%;
        top: 50%;
        transform: translateY(-50%);
      }

      .ticket::before {
        left: -12px;
      }

      .ticket::after {
        right: -12px;
      }

      .perforation {
        border-top: 1px dashed var(--ck-line);
        margin: var(--ck-space-3) 0;
      }

      .stamp {
        display: inline-block;
        border: 2px solid var(--ck-accent);
        color: var(--ck-accent);
        font-family: var(--ck-font-display);
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        font-size: 13px;
        padding: 6px 14px;
        transform: rotate(-4deg);
        border-radius: var(--ck-radius);
      }

      .head {
        text-align: center;
        margin-bottom: var(--ck-space-2);
      }

      .order-id {
        font-family: var(--ck-font-display);
        font-size: 22px;
        letter-spacing: 0.02em;
        margin: 10px 0 0 0;
      }

      dl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 6px var(--ck-space-2);
        margin: 0;
        font-size: 14px;
      }

      dt {
        color: var(--ck-muted);
      }

      dd {
        margin: 0;
        text-align: end;
        font-weight: 600;
      }

      .line-items {
        margin: var(--ck-space-2) 0;
      }

      .line-item {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        padding: 4px 0;
        color: var(--ck-ink-soft);
      }

      .total-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-top: var(--ck-space-2);
      }

      .total-row .amount {
        font-family: var(--ck-font-display);
        font-size: 24px;
      }

      .footer-note {
        text-align: center;
        margin-top: var(--ck-space-4);
        font-size: 12px;
        color: var(--ck-muted);
      }

      .actions {
        display: flex;
        justify-content: center;
        margin-top: var(--ck-space-4);
      }
    `
  ];

  constructor() {
    super();
    this.orderId = '';
    this.items = [];
    this.shipping = {};
    this.transactionId = '';
    this.total = 0;
  }

  _newOrder() {
    this.dispatchEvent(
      new CustomEvent('checkout-restart', { bubbles: true, composed: true })
    );
  }

  render() {
    return html`
      <p class="eyebrow">Step 4 of 4</p>
      <h2>Order Confirmed</h2>

      <div class="ticket">
        <div class="head">
          <span class="stamp">Confirmed</span>
          <p class="order-id">${this.orderId}</p>
        </div>

        <div class="perforation"></div>

        <div class="line-items">
          ${this.items.map(
            (item) => html`
              <div class="line-item">
                <span>${item.name} × ${item.qty}</span>
                <span>$${(item.price * item.qty).toFixed(2)}</span>
              </div>
            `
          )}
        </div>

        <div class="total-row">
          <span class="eyebrow" style="margin:0">Total Paid</span>
          <span class="amount">$${this.total.toFixed(2)}</span>
        </div>

        <div class="perforation"></div>

        <dl>
          <dt>Ship to</dt>
          <dd>${this.shipping?.fullName || '—'}</dd>
          <dt>Address</dt>
          <dd>${this.shipping?.address || '—'}, ${this.shipping?.city || ''}</dd>
          <dt>Transaction</dt>
          <dd>${this.transactionId || '—'}</dd>
        </dl>
      </div>

      <p class="footer-note">تأكيد الطلب أُرسل إلى بريدك الإلكتروني — شكراً لتسوّقك معنا.</p>

      <div class="actions">
        <button class="btn" type="button" @click=${this._newOrder}>Continue Shopping</button>
      </div>
    `;
  }
}

customElements.get('order-confirmation') ||
  customElements.define('order-confirmation', OrderConfirmation);
