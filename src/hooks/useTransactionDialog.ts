import { useEffect, useRef } from 'react';
import { usePaymentStore } from '../store/paymentStore';
import { cardLabels, formatDateTime, formatMoney } from '../utils/format';

export function useTransactionDialog() {
  const tx = usePaymentStore((s) => s.history.find((t) => t.id === s.selectedId));
  const select = usePaymentStore((s) => s.select);
  const ref = useRef<HTMLDialogElement>(null);
  const open = Boolean(tx);
  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
  }, [open]);

  const rows: [string, string][] = tx
    ? [
        ['Transaction ID', tx.id],
        ['Amount', formatMoney(tx.amount, tx.currency)],
        ['Status', tx.status],
        ['Card', `${cardLabels[tx.cardType]} ending ${tx.last4}`],
        ['Cardholder', tx.cardholderName],
        ['Attempts', String(tx.attempts)],
        ['Created', formatDateTime(tx.createdAt)],
        ['Last updated', formatDateTime(tx.updatedAt)],
        ...(tx.message ? [['Details', tx.message] as [string, string]] : []),
      ]
    : [];
  return { ref, rows, close: () => ref.current?.close(), onClose: () => select(null) };
}
