import { useEffect, useRef } from 'react';
import { processPayment } from '../services/mockGateway';
import { usePaymentStore } from '../store/paymentStore';
import type { FormValues, PaymentPayload, Transaction } from '../types/payment';
import { messages, NetworkError } from '../utils/errors';
import { detectCardType, digitsOnly } from '../utils/format';

export const MAX_ATTEMPTS = 3;
const TIMEOUT_MS = 6000;

export function usePayment() {
  // Full card details stay in memory only, for retries. They are never persisted.
  const payload = useRef<PaymentPayload | null>(null);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  async function attempt(p: PaymentPayload) {
    const { history, begin, settle, status } = usePaymentStore.getState();
    if (status === 'processing') return; // synchronous double-submit guard
    const previous = history.find((t) => t.id === p.transactionId);
    if (previous && (previous.attempts >= MAX_ATTEMPTS || previous.status === 'success')) return;

    const now = Date.now();
    const tx: Transaction = {
      id: p.transactionId, amount: p.amount, currency: p.currency, status: 'processing',
      createdAt: now, updatedAt: now, attempts: (previous?.attempts ?? 0) + 1,
      cardType: detectCardType(p.cardNumber), last4: p.cardNumber.slice(-4), cardholderName: p.cardholderName,
    };
    begin(tx);

    const ctrl = new AbortController();
    controller.current = ctrl;
    const timer = setTimeout(() => ctrl.abort(new DOMException('Timed out', 'TimeoutError')), TIMEOUT_MS);
    try {
      const res = await processPayment(p, ctrl.signal);
      if (res.status === 'success') settle(tx.id, 'success');
      else if (res.status === 'failed') settle(tx.id, 'failed', res.reason);
      else settle(tx.id, 'timeout', messages.timeout);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'TimeoutError') settle(tx.id, 'timeout', messages.timeout);
      else if (err instanceof NetworkError) settle(tx.id, 'failed', messages.network);
      else settle(tx.id, 'failed', messages.unexpected);
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    pay: (v: FormValues) => {
      if (usePaymentStore.getState().status !== 'idle') return;
      payload.current = {
        transactionId: crypto.randomUUID(),
        cardholderName: v.name.trim(), cardNumber: digitsOnly(v.cardNumber),
        expiry: v.expiry, cvv: v.cvv, amount: Number(v.amount), currency: v.currency,
      };
      void attempt(payload.current);
    },
    retry: () => { if (payload.current) void attempt(payload.current); },
    reset: () => { payload.current = null; usePaymentStore.getState().reset(); },
  };
}
