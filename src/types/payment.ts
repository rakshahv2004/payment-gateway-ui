export type PaymentStatus = 'idle' | 'processing' | 'success' | 'failed' | 'timeout';
export type CardType = 'visa' | 'mastercard' | 'amex' | 'unknown';
export type Currency = 'INR' | 'USD';

export interface FormValues {
  name: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: Currency;
}
export type FieldName = Exclude<keyof FormValues, 'currency'>;
export type FormErrors = Partial<Record<FieldName, string>>;

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: number;
  currency: Currency;
}

export type GatewayResponse =
  | { status: 'success' }
  | { status: 'failed'; reason: string }
  | { status: 'timeout' };

export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  status: Exclude<PaymentStatus, 'idle'>;
  createdAt: number;
  updatedAt: number;
  attempts: number;
  cardType: CardType;
  last4: string;
  cardholderName: string;
  message?: string;
}
