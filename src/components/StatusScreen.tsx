import { MAX_ATTEMPTS } from '../hooks/usePayment';
import { useStatusView } from '../hooks/useStatusView';
import { formatMoney } from '../utils/format';
import { ProcessingNotice } from './ProcessingNotice';

interface Props { onRetry: () => void; onDone: () => void }

export function StatusScreen({ onRetry, onDone }: Props) {
  const view = useStatusView();
  if (!view) return null;
  const { status, tx } = view;
  return (
    <section className={`status ${status}`} aria-busy={status === 'processing'}>
      <div className={status === 'processing' ? 'spinner' : 'icon'} aria-hidden="true">{view.icon}</div>
      <h2 ref={view.heading} tabIndex={-1}>{view.title}</h2>
      <p className="amount">{formatMoney(tx.amount, tx.currency)}</p>
      {status === 'processing' && <ProcessingNotice key={tx.attempts} />}
      {status === 'success' && <p>Your payment has been completed.</p>}
      {view.unsuccessful && <p role="alert">{tx.message}</p>}
      {view.exhausted && (
        <p className="final">All {MAX_ATTEMPTS} attempts were unsuccessful. Please use another card or contact your bank.</p>
      )}
      <p className="attempt">Attempt {tx.attempts} of {MAX_ATTEMPTS}</p>
      <p className="txid">Transaction ID<code>{tx.id}</code></p>
      {view.unsuccessful && (
        <button className="primary" onClick={onRetry} disabled={view.exhausted}>
          {view.exhausted ? 'No retries left' : 'Retry payment'}
        </button>
      )}
      {status !== 'processing' && (
        <button className="secondary" onClick={onDone}>
          {status === 'success' ? 'Make another payment' : 'Start a new payment'}
        </button>
      )}
    </section>
  );
}
