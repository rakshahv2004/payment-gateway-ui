import type { PaymentFormApi } from '../hooks/usePaymentForm';
import type { Currency } from '../types/payment';
import { FormField } from './FormField';

export function AmountInput({ form }: { form: PaymentFormApi }) {
  return (
    <FormField form={form} field="amount" label="Amount" inputMode="decimal" placeholder="0.00"
      prefix={
        <select aria-label="Currency" value={form.values.currency}
          onChange={(e) => form.setCurrency(e.target.value as Currency)}>
          <option value="INR">INR ₹</option>
          <option value="USD">USD $</option>
        </select>
      } />
  );
}
