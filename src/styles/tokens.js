import { css } from 'lit';

/**
 * Design language: "Atelier Ledger" — a boutique fashion-house checkout.
 * Editorial serif headlines, a warm bone background, deep emerald ink
 * for structure, brushed brass for the one accent moment, and every
 * confirmation styled like a garment tag / receipt ticket.
 */
export const tokens = css`
  :host {
    --ck-bg: #f5f2ec;
    --ck-surface: #ffffff;
    --ck-ink: #1b1c19;
    --ck-ink-soft: #55564f;
    --ck-muted: #8a887f;
    --ck-line: #dfdaca;
    --ck-accent: #2f4538;
    --ck-accent-ink: #ffffff;
    --ck-brass: #b08d57;
    --ck-error: #a23b3b;
    --ck-error-bg: #f6e9e7;

    --ck-font-display: 'Fraunces', 'Iowan Old Style', 'Palatino Linotype', serif;
    --ck-font-body: 'Manrope', 'Segoe UI', system-ui, sans-serif;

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
    font-family: var(--ck-font-body);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--ck-brass);
    margin: 0 0 var(--ck-space-1) 0;
  }

  h1,
  h2,
  h3 {
    font-family: var(--ck-font-display);
    font-weight: 600;
    letter-spacing: -0.01em;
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
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.04em;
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
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.03em;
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
