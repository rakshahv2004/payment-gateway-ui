import type { FormEvent } from 'react';
import { usePaymentStore } from '../store/paymentStore';
import { usePayment } from './usePayment';
import { usePaymentForm } from './usePaymentForm';

export function useCheckout() {
  const form = usePaymentForm();
  const { pay, retry, reset } = usePayment();
  const isIdle = usePaymentStore((s) => s.status === 'idle');
  return {
    form, retry, isIdle,
    submit: (e: FormEvent) => {
      e.preventDefault();
      if (form.isValid) pay(form.values);
    },
    done: () => { form.reset(); reset(); },
  };
}
