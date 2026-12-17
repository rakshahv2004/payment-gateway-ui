import { useEffect, useRef } from 'react';
import { usePaymentStore } from '../store/paymentStore';
import { MAX_ATTEMPTS } from './usePayment';

const titles = { processing: 'Processing your payment', success: 'Payment successful', failed: 'Payment failed', timeout: 'Payment timed out' };

export function useStatusView() {
  const status = usePaymentStore((s) => s.status);
  const tx = usePaymentStore((s) => s.history.find((t) => t.id === s.activeId));
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), [status]);

  if (!tx || status === 'idle') return null;
  const unsuccessful = status === 'failed' || status === 'timeout';
  return {
    status, tx, heading,
    title: titles[status],
    unsuccessful,
    exhausted: unsuccessful && tx.attempts >= MAX_ATTEMPTS,
    icon: { processing: '', success: '✓', failed: '✕', timeout: '!' }[status],
  };
}
