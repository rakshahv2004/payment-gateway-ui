import type { CardType, Currency, FieldName } from '../types/payment';

export const digitsOnly = (v: string) => v.replace(/\D/g, '');

export function detectCardType(value: string): CardType {
  const d = digitsOnly(value);
  if (/^4/.test(d)) return 'visa';
  if (/^3[47]/.test(d)) return 'amex';
  if (/^(5[1-5]|222[1-9]|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)/.test(d)) return 'mastercard';
  return 'unknown';
}

export const formatCardNumber = (v: string) =>
  digitsOnly(v).slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ');

export function formatExpiry(v: string) {
  let d = digitsOnly(v);
  if (/^[2-9]/.test(d)) d = '0' + d;
  d = d.slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

function formatAmountInput(v: string) {
  const [whole, ...rest] = v.replace(/[^\d.]/g, '').split('.');
  return rest.length ? `${whole}.${rest.join('').slice(0, 2)}` : whole;
}

export const fieldFormatters: Record<FieldName, (v: string) => string> = {
  name: (v) => v,
  cardNumber: formatCardNumber,
  expiry: formatExpiry,
  cvv: (v) => digitsOnly(v).slice(0, 4),
  amount: formatAmountInput,
};

export const formatMoney = (amount: number, currency: Currency) =>
  new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency }).format(amount);

export const formatDateTime = (ts: number) =>
  new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(ts);

export const cardLabels: Record<CardType, string> = {
  visa: 'Visa', mastercard: 'Mastercard', amex: 'Amex', unknown: 'Card',
};
