import type { FormErrors, FormValues } from '../types/payment';
import { detectCardType, digitsOnly } from './format';

const lengths = { visa: [13, 16, 19], mastercard: [16], amex: [15], unknown: [] as number[] };

function passesLuhn(num: string) {
  let sum = 0;
  [...num].reverse().forEach((ch, i) => {
    let n = Number(ch) * (i % 2 ? 2 : 1);
    if (n > 9) n -= 9;
    sum += n;
  });
  return sum % 10 === 0;
}

function validateName(v: string) {
  const t = v.trim();
  if (!t) return 'Cardholder name is required.';
  if (t.length < 2 || !/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(t)) return 'Enter the name as it appears on the card.';
}

function validateCardNumber(v: string) {
  const d = digitsOnly(v);
  if (!d) return 'Card number is required.';
  const type = detectCardType(d);
  if (type === 'unknown') return 'We accept Visa, Mastercard and Amex.';
  if (!lengths[type].includes(d.length) || !passesLuhn(d)) return 'Enter a valid card number.';
}

export function validateExpiry(v: string, now = new Date()) {
  if (!v) return 'Expiry date is required.';
  const m = /^(\d{2})\/(\d{2})$/.exec(v);
  if (!m) return 'Use the MM/YY format.';
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return 'Month must be between 01 and 12.';
  if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1))
    return 'This card has expired.';
}

function validateCvv(v: string, cardNumber: string) {
  if (!v) return 'CVV is required.';
  const size = detectCardType(cardNumber) === 'amex' ? 4 : 3;
  if (!new RegExp(`^\\d{${size}}$`).test(v)) return `CVV must be ${size} digits.`;
}

function validateAmount(v: string) {
  if (!v) return 'Amount is required.';
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0) return 'Enter an amount greater than 0.';
  if (n > 10_000_000) return 'Amount cannot exceed 1,00,00,000.';
}

export function validateForm(f: FormValues): FormErrors {
  const all: FormErrors = {
    name: validateName(f.name),
    cardNumber: validateCardNumber(f.cardNumber),
    expiry: validateExpiry(f.expiry),
    cvv: validateCvv(f.cvv, f.cardNumber),
    amount: validateAmount(f.amount),
  };
  return Object.fromEntries(Object.entries(all).filter(([, e]) => e));
}
