import type { CardType } from '../types/payment';
import { cardLabels } from '../utils/format';

export function CardBadge({ type }: { type: CardType }) {
  return <span className={`badge ${type}`}>{cardLabels[type]}</span>;
}
