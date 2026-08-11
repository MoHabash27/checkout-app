import { LitElement, html, css } from 'lit';
import { tokens } from '../styles/tokens.js';
import { validateShipping } from '../utils/validators.js';

export class ShippingStep extends LitElement {
  static properties = {
    value: { type: Object },
    _errors: { state: true },
    _touched: { state: true }
  };

  static styles = [
    tokens,
    css`
      form {
        margin-top: var(--ck-space-3);
      }

      .actions {
        display: flex;
        justify-content: space-between;
        margin-top: var(--ck-space-4);
      }
    `
  ];

  constructor() {
    super();
    this.value = {
      fullName: '',
      email: '',
      address: '',
      city: '',
      postalCode: '',
      country: ''
    };
    this._errors = {};
    this._touched = {};
  }

  _update(field, val) {
    this.value = { ...this.value, [field]: val };
  }

  _blur(field) {
    this._touched = { ...this._touched, [field]: true };
    this._errors = validateShipping(this.value);
  }

  _back() {
    this.dispatchEvent(
      new CustomEvent('checkout-back', { bubbles: true, composed: true, detail: { step: 'cart' } })
    );
  }

  _submit(e) {
    e.preventDefault();
    const errors = validateShipping(this.value);
    this._errors = errors;
    this._touched = {
      fullName: true,
      email: true,
      address: true,
      city: true,
      postalCode: true,
      country: true
    };
    if (Object.keys(errors).length > 0) return;

    this.dispatchEvent(
      new CustomEvent('checkout-continue', {
        bubbles: true,
        composed: true,
        detail: { step: 'payment', shipping: this.value }
      })
    );
  }

  _fieldClass(field) {
    return this._touched[field] && this._errors[field] ? 'field has-error' : 'field';
  }

  render() {
    const v = this.value;
    return html`
      <p class="eyebrow">Step 2 of 4</p>
      <h2>Shipping Address</h2>

      <form @submit=${this._submit} novalidate>
        <div class=${this._fieldClass('fullName')}>
          <label for="fullName">Full name</label>
          <input
            id="fullName"
            .value=${v.fullName}
            @input=${(e) => this._update('fullName', e.target.value)}
            @blur=${() => this._blur('fullName')}
            autocomplete="name"
          />
          ${this._touched.fullName && this._errors.fullName
            ? html`<span class="error-text">${this._errors.fullName}</span>`
            : null}
        </div>

        <div class=${this._fieldClass('email')}>
          <label for="email">Email</label>
          <input
            id="email"
            type="email"
            .value=${v.email}
            @input=${(e) => this._update('email', e.target.value)}
            @blur=${() => this._blur('email')}
            autocomplete="email"
          />
          ${this._touched.email && this._errors.email
            ? html`<span class="error-text">${this._errors.email}</span>`
            : null}
        </div>

        <div class=${this._fieldClass('address')}>
          <label for="address">Street address</label>
          <input
            id="address"
            .value=${v.address}
            @input=${(e) => this._update('address', e.target.value)}
            @blur=${() => this._blur('address')}
            autocomplete="street-address"
          />
          ${this._touched.address && this._errors.address
            ? html`<span class="error-text">${this._errors.address}</span>`
            : null}
        </div>

        <div class="row">
          <div class=${this._fieldClass('city')}>
            <label for="city">City</label>
            <input
              id="city"
              .value=${v.city}
              @input=${(e) => this._update('city', e.target.value)}
              @blur=${() => this._blur('city')}
              autocomplete="address-level2"
            />
            ${this._touched.city && this._errors.city
              ? html`<span class="error-text">${this._errors.city}</span>`
              : null}
          </div>

          <div class=${this._fieldClass('postalCode')}>
            <label for="postalCode">Postal code</label>
            <input
              id="postalCode"
              .value=${v.postalCode}
              @input=${(e) => this._update('postalCode', e.target.value)}
              @blur=${() => this._blur('postalCode')}
              autocomplete="postal-code"
            />
            ${this._touched.postalCode && this._errors.postalCode
              ? html`<span class="error-text">${this._errors.postalCode}</span>`
              : null}
          </div>
        </div>

        <div class=${this._fieldClass('country')}>
          <label for="country">Country</label>
          <input
            id="country"
            .value=${v.country}
            @input=${(e) => this._update('country', e.target.value)}
            @blur=${() => this._blur('country')}
            autocomplete="country-name"
          />
          ${this._touched.country && this._errors.country
            ? html`<span class="error-text">${this._errors.country}</span>`
            : null}
        </div>

        <div class="actions">
          <button class="btn btn-ghost" type="button" @click=${this._back}>Back to Cart</button>
          <button class="btn" type="submit">Continue to Payment</button>
        </div>
      </form>
    `;
  }
}

customElements.get('shipping-step') || customElements.define('shipping-step', ShippingStep);
