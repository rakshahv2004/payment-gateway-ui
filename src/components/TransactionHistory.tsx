import { usePaymentStore } from '../store/paymentStore';
import { formatDateTime, formatMoney } from '../utils/format';

export function TransactionHistory() {
  const history = usePaymentStore((s) => s.history);
  const select = usePaymentStore((s) => s.select);
  return (
    <section className="panel history" aria-labelledby="history-title">
      <h2 id="history-title">Transaction history</h2>
      {history.length === 0 && <p className="empty">Your payments will appear here.</p>}
      <ul>
        {history.map((t) => (
          <li key={t.id}>
            <button onClick={() => select(t.id)}>
              <span className="h-amount">{formatMoney(t.amount, t.currency)}</span>
              <span className={`pill ${t.status}`}>{t.status}</span>
              <code>{t.id}</code>
              <time dateTime={new Date(t.createdAt).toISOString()}>{formatDateTime(t.createdAt)}</time>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
