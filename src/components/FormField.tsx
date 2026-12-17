import type { InputHTMLAttributes, ReactNode } from 'react';
import type { FieldName } from '../types/payment';
import type { PaymentFormApi } from '../hooks/usePaymentForm';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'form' | 'prefix'> {
  field: FieldName;
  label: string;
  form: PaymentFormApi;
  prefix?: ReactNode;
  suffix?: ReactNode;
}

export function FormField({ field, label, form, prefix, suffix, ...input }: Props) {
  const error = form.errorFor(field);
  const errorId = `${field}-error`;
  return (
    <div className="field">
      <label htmlFor={field}>{label}</label>
      <div className={error ? 'control invalid' : 'control'}>
        {prefix}
        <input
          id={field} name={field} value={form.values[field]}
          onChange={(e) => form.change(field, e.target.value)}
          onBlur={() => form.blur(field)}
          aria-invalid={Boolean(error)} aria-describedby={errorId} {...input}
        />
        {suffix}
      </div>
      <p className="error" id={errorId} aria-live="polite">{error}</p>
    </div>
  );
}
