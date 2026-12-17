# Payment Gateway UI

A payment flow built with React 18, TypeScript, Zustand and Vite. The gateway is mocked in the frontend; no payment SDK is used and no real charge is made.

## Setup

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build in dist/

## Live Demo
https://payment-gateway-ui-flame.vercel.app/
```

## Features

- Per-field real-time validation (including Luhn check), submit disabled until valid
- Card number auto-formatting, Visa / Mastercard / Amex detection, live card preview
- INR and USD
- Lifecycle: idle, processing, success, failed, timeout
- Mock gateway: ~60% success, ~25% failure, ~15% slow (8s), aborted by the client at 6s with `AbortController`
- Up to 3 attempts per transaction, all sharing one `crypto.randomUUID()` ID
- Transaction history persisted in localStorage, with a details view

## Structure

```
src/
  components/   UI, split by responsibility
  hooks/        form state, payment flow, view logic
  services/     mockGateway.ts
  store/        Zustand store
  utils/        validation, formatting, error messages
  types/        shared TypeScript types
```

## Why Zustand

The shared state is small: lifecycle status, active transaction, selected transaction and history. Zustand handles this without providers or reducer boilerplate, and its `persist` middleware covers localStorage, with `partialize` to store only the history. Redux Toolkit would suit a larger app with more slices.

## Testing the outcomes

Outcomes are random, so submit or retry a few times. To test a network error, open DevTools > Network > Offline and submit.

## Assumptions

- "Maximum of 3 attempts" includes the first attempt (1 payment + 2 retries).
- Card numbers are grouped in fours for every card type, as the brief specifies (real Amex cards use 4-6-5).
- Only Visa, Mastercard and Amex are accepted.
- Full card number and CVV stay in memory for retries and are never persisted. History stores only the last 4 digits.
- Because card data is not persisted, a payment cannot be retried after a page refresh. A payment that was processing during a refresh is recorded as failed (interrupted).
- "Start a new payment" abandons the current transaction; the next payment gets a new ID.
- Network errors count as an attempt, since the client cannot always know whether the request reached the gateway.
- Idempotency is demonstrated on the client. In production the backend would also deduplicate on the transaction ID, and a timed-out payment would be reconciled with a status check before allowing a retry.

## Limitations

- No real backend.
- No automated test suite is included in the repo.
