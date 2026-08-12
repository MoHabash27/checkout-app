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
        border-top: 4px solid var(--ck-accent);
        padding: var(--ck-space-4);
        max-width: 440px;
        margin: var(--ck-space-3) auto 0;
      }

      .perforation {
        border-top: 1px dashed var(--ck-line);
        margin: var(--ck-space-3) 0;
      }

      .stamp {
        display: inline-block;
        border: 2px solid var(--ck-steel);
        color: var(--ck-steel);
        font-family: var(--ck-font-display);
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        font-size: 13px;
        padding: 6px 14px;
        transform: rotate(-3deg);
        border-radius: var(--ck-radius);
      }

      .head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: var(--ck-space-2);
      }

      .head-label {
        font-family: var(--ck-font-mono);
        font-size: 11px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--ck-muted);
        margin: 0 0 6px 0;
      }

      .order-id {
        font-family: var(--ck-font-mono);
        font-size: 20px;
        font-weight: 600;
        letter-spacing: 0.02em;
        margin: 0;
      }

      dl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 6px var(--ck-space-2);
        margin: 0;
        font-size: 14px;
      }

      dt {
        font-family: var(--ck-font-mono);
        font-size: 12px;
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
        gap: var(--ck-space-2);
        font-size: 13px;
        padding: 6px 0;
        color: var(--ck-ink-soft);
      }

      .line-item .part {
        font-family: var(--ck-font-mono);
        font-size: 11px;
        color: var(--ck-muted);
        display: block;
      }

      .line-item .price {
        font-family: var(--ck-font-mono);
        white-space: nowrap;
        color: var(--ck-ink);
      }

      .total-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-top: var(--ck-space-2);
      }

      .total-row .amount {
        font-family: var(--ck-font-display);
        font-size: 26px;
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
          <div>
            <p class="head-label">Work Order</p>
            <p class="order-id">${this.orderId}</p>
          </div>
          <span class="stamp">Approved</span>
        </div>

        <div class="perforation"></div>

        <div class="line-items">
          ${this.items.map(
            (item) => html`
              <div class="line-item">
                <span>
                  ${item.name} × ${item.qty}
                  <span class="part">${item.brand} · P/N ${item.partNumber}</span>
                </span>
                <span class="price">$${(item.price * item.qty).toFixed(2)}</span>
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
