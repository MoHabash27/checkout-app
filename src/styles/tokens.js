import { css } from 'lit';

/**
 * Design language: "Torque Ledger" — a garage work-order aesthetic
 * for an auto parts & accessories marketplace. Concrete-grey surfaces,
 * safety-orange as the single hazard-tape accent, steel-blue for
 * secondary structure, part numbers set in mono type like a real
 * parts catalog. Confirmations are stamped like a mechanic's work order.
 */
export const tokens = css`
  :host {
    --ck-bg: #eceae4;
    --ck-surface: #ffffff;
    --ck-ink: #201f1d;
    --ck-ink-soft: #57534c;
    --ck-muted: #8b867c;
    --ck-line: #d6d1c6;
    --ck-accent: #e2571c;
    --ck-accent-ink: #ffffff;
    --ck-steel: #3c5872;
    --ck-error: #a23b3b;
    --ck-error-bg: #f6e9e7;

    --ck-font-display: 'Oswald', 'Arial Narrow', sans-serif;
    --ck-font-body: 'Inter', 'Segoe UI', system-ui, sans-serif;
    --ck-font-mono: 'IBM Plex Mono', 'Courier New', monospace;

    --ck-radius: 2px;
    --ck-space-1: 6px;
    --ck-space-2: 12px;
    --ck-space-3: 20px;
    --ck-space-4: 32px;
    --ck-space-5: 48px;

    display: block;
    font-family: var(--ck-font-body);
    color: var(--ck-ink);
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  .eyebrow {
    font-family: var(--ck-font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ck-steel);
    margin: 0 0 var(--ck-space-1) 0;
  }

  h1,
  h2,
  h3 {
    font-family: var(--ck-font-display);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    margin: 0;
    color: var(--ck-ink);
  }

  button {
    font-family: var(--ck-font-body);
    cursor: pointer;
  }

  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--ck-accent);
    outline-offset: 2px;
  }

  .btn {
    border: 1px solid var(--ck-ink);
    background: var(--ck-ink);
    color: #fff;
    padding: 13px 26px;
    font-family: var(--ck-font-display);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-radius: var(--ck-radius);
    transition: transform 0.15s ease, background 0.15s ease;
  }

  .btn:hover:not(:disabled) {
    background: var(--ck-accent);
    border-color: var(--ck-accent);
  }

  .btn:active:not(:disabled) {
    transform: translateY(1px);
  }

  .btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .btn-ghost {
    background: transparent;
    color: var(--ck-ink);
    border: 1px solid var(--ck-line);
  }

  .btn-ghost:hover:not(:disabled) {
    border-color: var(--ck-ink);
    background: transparent;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: var(--ck-space-3);
  }

  .field label {
    font-family: var(--ck-font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--ck-ink-soft);
    text-transform: uppercase;
  }

  .field input,
  .field select {
    font-family: var(--ck-font-body);
    font-size: 15px;
    padding: 12px 14px;
    border: 1px solid var(--ck-line);
    border-radius: var(--ck-radius);
    background: var(--ck-surface);
    color: var(--ck-ink);
  }

  .field input:focus,
  .field select:focus {
    border-color: var(--ck-accent);
  }

  .field.has-error input,
  .field.has-error select {
    border-color: var(--ck-error);
    background: var(--ck-error-bg);
  }

  .field .error-text {
    font-size: 12px;
    color: var(--ck-error);
  }

  .row {
    display: flex;
    gap: var(--ck-space-3);
  }

  .row .field {
    flex: 1;
    min-width: 0;
  }

  @media (max-width: 560px) {
    .row {
      flex-direction: column;
      gap: 0;
    }
  }
`;
