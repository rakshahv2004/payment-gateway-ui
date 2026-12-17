import { CardPreview } from './components/CardPreview';
import { PaymentForm } from './components/PaymentForm';
import { StatusScreen } from './components/StatusScreen';
import { TransactionDetails } from './components/TransactionDetails';
import { TransactionHistory } from './components/TransactionHistory';
import { useCheckout } from './hooks/useCheckout';

export default function App() {
  const { form, isIdle, submit, retry, done } = useCheckout();
  return (
    <main>
      <h1>Payment Gateway</h1>
      <div className="layout">
        <div className="panel checkout">
          <CardPreview values={form.values} />
          {isIdle ? <PaymentForm form={form} onSubmit={submit} /> : <StatusScreen onRetry={retry} onDone={done} />}
        </div>
        <TransactionHistory />
      </div>
      <TransactionDetails />
    </main>
  );
}
