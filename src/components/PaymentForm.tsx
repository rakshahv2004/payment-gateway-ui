import type { FormEvent } from 'react';
import type { PaymentFormApi } from '../hooks/usePaymentForm';
import { useAutoFocus } from '../hooks/useAutoFocus';
import { AmountInput } from './AmountInput';
import { CardInput } from './CardInput';
import { FormField } from './FormField';

interface Props { form: PaymentFormApi; onSubmit: (e: FormEvent) => void }

export function PaymentForm({ form, onSubmit }: Props) {
  const ref = useAutoFocus<HTMLFormElement>('#name');
  return (
    <form ref={ref} onSubmit={onSubmit} noValidate>
      <h2>Payment details</h2>
      <FormField form={form} field="name" label="Cardholder name" autoComplete="cc-name" placeholder="Name on card" />
      <CardInput form={form} />
      <AmountInput form={form} />
      <button className="primary" disabled={!form.isValid}>Pay securely</button>
      <p className="hint">Demo only. No real charge is made. Try 4242 4242 4242 4242.</p>
    </form>
  );
}
