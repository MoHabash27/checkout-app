import { LitElement, html, css } from 'lit';
import { tokens } from '../styles/tokens.js';

const STEPS = [
  { key: 'cart', label: 'Cart' },
  { key: 'shipping', label: 'Shipping' },
  { key: 'payment', label: 'Payment' },
  { key: 'confirmation', label: 'Confirmed' }
];

export class StepIndicator extends LitElement {
  static properties = {
    current: { type: String }
  };

  static styles = [
    tokens,
    css`
      ol {
        display: flex;
        list-style: none;
        margin: 0 0 var(--ck-space-5) 0;
        padding: 0;
        border-bottom: 1px solid var(--ck-line);
      }

      li {
        flex: 1;
        text-align: center;
        padding-bottom: var(--ck-space-2);
        border-bottom: 2px solid transparent;
        margin-bottom: -1px;
        font-family: var(--ck-font-mono);
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--ck-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      li .dot {
        width: 8px;
        height: 8px;
        background: var(--ck-line);
        clip-path: polygon(
          25% 0%,
          75% 0%,
          100% 50%,
          75% 100%,
          25% 100%,
          0% 50%
        );
      }

      li.active {
        color: var(--ck-ink);
        border-bottom-color: var(--ck-accent);
        font-weight: 700;
      }

      li.active .dot {
        background: var(--ck-accent);
      }

      li.done {
        color: var(--ck-ink-soft);
      }

      li.done .dot {
        background: var(--ck-steel);
      }
    `
  ];

  constructor() {
    super();
    this.current = 'cart';
  }

  render() {
    const currentIndex = STEPS.findIndex((s) => s.key === this.current);
    return html`
      <ol>
        ${STEPS.map((s, i) => {
          const cls = i === currentIndex ? 'active' : i < currentIndex ? 'done' : '';
          return html`<li class=${cls}><span class="dot"></span>${s.label}</li>`;
        })}
      </ol>
    `;
  }
}

customElements.get('step-indicator') || customElements.define('step-indicator', StepIndicator);
