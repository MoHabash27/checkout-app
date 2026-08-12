import { LitElement, html, css } from 'lit';
import { tokens } from '../styles/tokens.js';
import { validatePayment } from '../utils/validators.js';
import { mockChargePayment } from '../utils/mock-api.js';

export class PaymentStep extends LitElement {
  static properties = {
    amount: { type: Number },
    _value: { state: true },
    _errors: { state: true },
    _touched: { state: true },
    _processing: { state: true },
    _serverError: { state: true }
  };

  static styles = [
    tokens,
    css`
      form {
        margin-top: var(--ck-space-3);
      }

      .badge {
        display: inline-block;
        font-family: var(--ck-font-mono);
        font-size: 11px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--ck-steel);
        border: 1px solid var(--ck-steel);
        border-radius: 999px;
        padding: 3px 10px;
        margin-bottom: var(--ck-space-3);
      }

      .actions {
        display: flex;
        justify-content: space-between;
        margin-top: var(--ck-space-4);
        align-items: center;
      }

      .server-error {
        background: var(--ck-error-bg);
        color: var(--ck-error);
        padding: var(--ck-space-2);
        border-radius: var(--ck-radius);
        font-size: 13px;
        margin-bottom: var(--ck-space-3);
      }

      .spinner {
        width: 14px;
        height: 14px;
        border: 2px solid rgba(255, 255, 255, 0.4);
        border-top-color: #fff;
        border-radius: 50%;
        display: inline-block;
        margin-inline-end: 8px;
        animation: spin 0.7s linear infinite;
        vertical-align: -2px;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `
  ];

  constructor() {
    super();
    this.amount = 0;
    this._value = { cardName: '', cardNumber: '', expiry: '', cvv: '' };
    this._errors = {};
    this._touched = {};
    this._processing = false;
    this._serverError = '';
  }

  _update(field, val) {
    this._value = { ...this._value, [field]: val };
  }

  _blur(field) {
    this._touched = { ...this._touched, [field]: true };
    this._errors = validatePayment(this._value);
  }

  _back() {
    this.dispatchEvent(
      new CustomEvent('checkout-back', {
        bubbles: true,
        composed: true,
        detail: { step: 'shipping' }
      })
    );
  }

  async _submit(e) {
    e.preventDefault();
    const errors = validatePayment(this._value);
    this._errors = errors;
    this._touched = { cardName: true, cardNumber: true, expiry: true, cvv: true };
    if (Object.keys(errors).length > 0) return;

    this._serverError = '';
    this._processing = true;
    try {
      const result = await mockChargePayment({ amount: this.amount });
      this.dispatchEvent(
        new CustomEvent('checkout-continue', {
          bubbles: true,
          composed: true,
          detail: { step: 'confirmation', payment: result }
        })
      );
    } catch (err) {
      this._serverError = 'تعذّرت عملية الدفع. حاول مرة أخرى.';
    } finally {
      this._processing = false;
    }
  }

  _fieldClass(field) {
    return this._touched[field] && this._errors[field] ? 'field has-error' : 'field';
  }

  render() {
    const v = this._value;
    return html`
      <div>
        <p class="eyebrow">Step 3 of 4</p>
        <h2>Payment</h2>
        <span class="badge">Mock payment — no real charge</span>

        ${this._serverError ? html`<div class="server-error">${this._serverError}</div>` : null}

        <form @submit=${this._submit} novalidate>
        <div class=${this._fieldClass('cardName')}>
          <label for="cardName">Name on card</label>
          <input
            id="cardName"
            .value=${v.cardName}
            @input=${(e) => this._update('cardName', e.target.value)}
            @blur=${() => this._blur('cardName')}
            autocomplete="cc-name"
          />
          ${this._touched.cardName && this._errors.cardName
            ? html`<span class="error-text">${this._errors.cardName}</span>`
            : null}
        </div>

        <div class=${this._fieldClass('cardNumber')}>
          <label for="cardNumber">Card number</label>
          <input
            id="cardNumber"
            inputmode="numeric"
            placeholder="4242 4242 4242 4242"
            .value=${v.cardNumber}
            @input=${(e) => this._update('cardNumber', e.target.value)}
            @blur=${() => this._blur('cardNumber')}
            autocomplete="cc-number"
          />
          ${this._touched.cardNumber && this._errors.cardNumber
            ? html`<span class="error-text">${this._errors.cardNumber}</span>`
            : null}
        </div>

        <div class="row">
          <div class=${this._fieldClass('expiry')}>
            <label for="expiry">Expiry (MM/YY)</label>
            <input
              id="expiry"
              placeholder="MM/YY"
              .value=${v.expiry}
              @input=${(e) => this._update('expiry', e.target.value)}
              @blur=${() => this._blur('expiry')}
              autocomplete="cc-exp"
            />
            ${this._touched.expiry && this._errors.expiry
              ? html`<span class="error-text">${this._errors.expiry}</span>`
              : null}
          </div>

          <div class=${this._fieldClass('cvv')}>
            <label for="cvv">CVV</label>
            <input
              id="cvv"
              inputmode="numeric"
              placeholder="123"
              .value=${v.cvv}
              @input=${(e) => this._update('cvv', e.target.value)}
              @blur=${() => this._blur('cvv')}
              autocomplete="cc-csc"
            />
            ${this._touched.cvv && this._errors.cvv
              ? html`<span class="error-text">${this._errors.cvv}</span>`
              : null}
          </div>
        </div>

        <div class="actions">
          <button
            class="btn btn-ghost"
            type="button"
            @click=${this._back}
            ?disabled=${this._processing}
          >
            Back
          </button>
          <button class="btn" type="submit" ?disabled=${this._processing}>
            ${this._processing
              ? html`<span class="spinner"></span>Processing…`
              : html`Pay $${this.amount.toFixed(2)}`}
          </button>
        </div>
        </form>
      </div>
    `;
  }
}

customElements.get('payment-step') || customElements.define('payment-step', PaymentStep);
