import { useState } from 'react';
import type { Currency, FieldName, FormValues } from '../types/payment';
import { fieldFormatters } from '../utils/format';
import { validateForm } from '../utils/validation';

const empty: FormValues = { name: '', cardNumber: '', expiry: '', cvv: '', amount: '', currency: 'INR' };

export function usePaymentForm() {
  const [values, setValues] = useState(empty);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const errors = validateForm(values);

  return {
    values,
    isValid: Object.keys(errors).length === 0,
    errorFor: (f: FieldName) => (touched[f] ? errors[f] : undefined),
    change: (f: FieldName, raw: string) => {
      setValues((v) => ({ ...v, [f]: fieldFormatters[f](raw) }));
      // Name and amount show errors while typing; fixed-length fields wait for blur.
      if (f === 'name' || f === 'amount') setTouched((t) => ({ ...t, [f]: true }));
    },
    blur: (f: FieldName) => setTouched((t) => ({ ...t, [f]: true })),
    setCurrency: (currency: Currency) => setValues((v) => ({ ...v, currency })),
    reset: () => { setValues(empty); setTouched({}); },
  };
}

export type PaymentFormApi = ReturnType<typeof usePaymentForm>;
