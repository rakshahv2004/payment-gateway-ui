import { useTransactionDialog } from '../hooks/useTransactionDialog';

export function TransactionDetails() {
  const { ref, rows, close, onClose } = useTransactionDialog();
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="details-title">
      <h2 id="details-title">Transaction details</h2>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <button className="secondary" onClick={close}>Close</button>
    </dialog>
  );
}
