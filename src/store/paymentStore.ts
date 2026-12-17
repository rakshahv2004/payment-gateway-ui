import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PaymentStatus, Transaction } from '../types/payment';
import { messages } from '../utils/errors';

interface PaymentState {
  status: PaymentStatus;
  activeId: string | null;
  selectedId: string | null;
  history: Transaction[];
  begin: (tx: Transaction) => void;
  settle: (id: string, status: Transaction['status'], message?: string) => void;
  reset: () => void;
  select: (id: string | null) => void;
}

export const usePaymentStore = create<PaymentState>()(
  persist(
    (set) => ({
      status: 'idle',
      activeId: null,
      selectedId: null,
      history: [],
      // Upsert by ID: a retry updates the existing entry and never adds a second one.
      begin: (tx) =>
        set((s) => ({
          status: 'processing',
          activeId: tx.id,
          history: s.history.some((t) => t.id === tx.id)
            ? s.history.map((t) => (t.id === tx.id ? { ...tx, createdAt: t.createdAt } : t))
            : [tx, ...s.history],
        })),
      settle: (id, status, message) =>
        set((s) => ({
          status,
          history: s.history.map((t) => (t.id === id ? { ...t, status, message, updatedAt: Date.now() } : t)),
        })),
      reset: () => set({ status: 'idle', activeId: null }),
      select: (selectedId) => set({ selectedId }),
    }),
    {
      name: 'payment-history',
      partialize: (s) => ({ history: s.history }),
      // A record still "processing" at load time lost its request to a refresh.
      merge: (saved, current) => {
        const history = (saved as Partial<PaymentState> | undefined)?.history;
        if (!Array.isArray(history)) return current;
        return {
          ...current,
          history: history.map((t) =>
            t.status === 'processing' ? { ...t, status: 'failed', message: messages.interrupted } : t,
          ),
        };
      },
    },
  ),
);
