import type { FormValues } from '../types/payment';
import { detectCardType } from '../utils/format';
import { CardBadge } from './CardBadge';

export function CardPreview({ values }: { values: FormValues }) {
  const type = detectCardType(values.cardNumber);
  return (
    <div className={`preview ${type}`} aria-label="Card preview" role="group">
      <div className="preview-top"><span className="chip" /><CardBadge type={type} /></div>
      <div className="preview-number">{values.cardNumber || '•••• •••• •••• ••••'}</div>
      <div className="preview-bottom">
        <div><small>Cardholder</small><span>{values.name || 'YOUR NAME'}</span></div>
        <div><small>Expires</small><span>{values.expiry || 'MM/YY'}</span></div>
      </div>
    </div>
  );
}
