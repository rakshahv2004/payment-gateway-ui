import type { PaymentFormApi } from '../hooks/usePaymentForm';
import { detectCardType } from '../utils/format';
import { CardBadge } from './CardBadge';
import { FormField } from './FormField';

export function CardInput({ form }: { form: PaymentFormApi }) {
  return (
    <>
      <FormField form={form} field="cardNumber" label="Card number" inputMode="numeric"
        autoComplete="cc-number" placeholder="4242 4242 4242 4242"
        suffix={<CardBadge type={detectCardType(form.values.cardNumber)} />} />
      <div className="row">
        <FormField form={form} field="expiry" label="Expiry (MM/YY)" inputMode="numeric"
          autoComplete="cc-exp" placeholder="MM/YY" />
        <FormField form={form} field="cvv" label="CVV" type="password" inputMode="numeric"
          autoComplete="cc-csc" placeholder="•••" maxLength={4} />
      </div>
    </>
  );
}
