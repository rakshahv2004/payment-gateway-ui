import type { GatewayResponse, PaymentPayload } from '../types/payment';
import { NetworkError } from '../utils/errors';

const RESPONSE_MS = 2000;
const SLOW_RESPONSE_MS = 8000;
const reasons = ['Insufficient funds', 'Card declined by issuer', 'Transaction limit exceeded', 'Bank could not verify the card'];

function pickOutcome(): { delay: number; response: GatewayResponse } {
  const roll = Math.random();
  if (roll < 0.6) return { delay: RESPONSE_MS, response: { status: 'success' } };
  if (roll < 0.85) {
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    return { delay: RESPONSE_MS, response: { status: 'failed', reason } };
  }
  return { delay: SLOW_RESPONSE_MS, response: { status: 'timeout' } };
}

export function processPayment(_payload: PaymentPayload, signal: AbortSignal): Promise<GatewayResponse> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    if (!navigator.onLine) return reject(new NetworkError());

    const { delay, response } = pickOutcome();
    const cleanup = () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', onAbort);
      window.removeEventListener('offline', onOffline);
    };
    const onAbort = () => { cleanup(); reject(signal.reason); };
    const onOffline = () => { cleanup(); reject(new NetworkError()); };
    const timer = setTimeout(() => { cleanup(); resolve(response); }, delay);
    signal.addEventListener('abort', onAbort);
    window.addEventListener('offline', onOffline);
  });
}
