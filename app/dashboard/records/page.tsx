'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase';

interface Transaction {
  id: string;
  amount: number;
  description: string;
  type: string;
  category: string;
  transaction_date: string;
}

export default function RecordsPage() {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [message, setMessage] = useState('');
  
  // Inline Editing States
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAmount, setEditAmount] = useState<number>(0);
  const [editDescription, setEditDescription] = useState<string>('');
  const [editType, setEditType] = useState<string>('expense');
  const [editDate, setEditDate] = useState<string>('');

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      // Fallback local storage for smooth development flow
      const localData = localStorage.getItem('mock_transactions');
      if (localData) {
        setTransactions(JSON.parse(localData));
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data: txs, error } = await supabase
        .from('transactions')
        .select('*')
        .order('transaction_date', { ascending: false });

      if (txs && txs.length > 0) {
        setTransactions(txs);
        localStorage.setItem('mock_transactions', JSON.stringify(txs));
      }
    } catch (err) {
      console.log('Using local fallback state structure for history framework');
    } finally {
      setLoading(false);
    }
  };

  // Start Inline Editing Node Trigger
  const startEdit = (tx: Transaction) => {
    setEditingId(tx.id);
    setEditAmount(tx.amount);
    setEditDescription(tx.description);
    setEditType(tx.type);
    setEditDate(tx.transaction_date);
  };

  // Cancel Editing Action
  const cancelEdit = () => {
    setEditingId(null);
  };

  // Save/Update Transaction Data Flow
  const handleUpdate = async (id: string) => {
    if (!editDescription.trim() || editAmount <= 0) {
      alert('Please enter valid details!');
      return;
    }

    const updatedList = transactions.map((tx) => {
      if (tx.id === id) {
        return {
          ...tx,
          amount: Number(editAmount),
          description: editDescription.trim(),
          type: editType,
          transaction_date: editDate,
        };
      }
      return tx;
    });

    setTransactions(updatedList);
    localStorage.setItem('mock_transactions', JSON.stringify(updatedList));
    setEditingId(null);
    setMessage('🚀 Record node modified successfully!');

    // Silent background sync with Supabase
    try {
      await supabase
        .from('transactions')
        .update({
          amount: Number(editAmount),
          description: editDescription.trim(),
          type: editType,
          transaction_date: editDate,
        })
        .eq('id', id);
    } catch (err) {
      console.log('Database sync pending session renewal');
    }
  };

  // Delete Transaction Row Action
  const handleDelete = async (id: string) => {
    const updatedList = transactions.filter((tx) => tx.id !== id);
    setTransactions(updatedList);
    localStorage.setItem('mock_transactions', JSON.stringify(updatedList));
    setMessage('🗑️ Node dropped from ledger tree.');

    try {
      await supabase.from('transactions').delete().eq('id', id);
    } catch (err) {
      console.log('Background delete sync waiting for network layer');
    }
  };

  if (loading) {
    return <div className="p-10 text-white font-sans text-center">Reading financial history logs...</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto text-slate-200 font-sans selection:bg-green-500 selection:text-slate-950">
      <h1 className="text-3xl font-black mb-8 text-green-400 tracking-tight">FinPluse Ledger History</h1>

      {message && <p className="p-4 bg-slate-800 border border-slate-700 text-sm rounded-xl mb-6 shadow-inner">{message}</p>}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-xs tracking-wider uppercase">
              <th className="py-4 px-4">Date</th>
              <th className="py-4 px-4">Description</th>
              <th className="py-4 px-4">Dimension Type</th>
              <th className="py-4 px-4">Amount</th>
              <th className="py-4 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm">
            {transactions.map((tx) => {
              const isEditing = editingId === tx.id;

              return (
                <tr key={tx.id} className="hover:bg-slate-950/40 transition-all">
                  {/* Date Column */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {isEditing ? (
                      <input
                        type="date"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="p-1.5 rounded bg-slate-950 border border-slate-700 text-xs text-white outline-none focus:border-blue-500"
                      />
                    ) : (
                      tx.transaction_date
                    )}
                  </td>

                  {/* Description Column */}
                  <td className="py-4 px-4 font-medium max-w-[200px] truncate">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="p-1.5 w-full rounded bg-slate-950 border border-slate-700 text-xs text-white outline-none focus:border-blue-500"
                      />
                    ) : (
                      tx.description
                    )}
                  </td>

                  {/* Type Column */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {isEditing ? (
                      <select
                        value={editType}
                        onChange={(e) => setEditType(e.target.value)}
                        className="p-1.5 rounded bg-slate-950 border border-slate-700 text-xs text-white outline-none focus:border-blue-500"
                      >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                        <option value="investment">Investment</option>
                        <option value="savings_goal">Savings Goal</option>
                        <option value="debts_loans">Debts / Loans</option>
                        <option value="assets">Asset / Valuables</option>
                      </select>
                    ) : (
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${
                        tx.type === 'income' ? 'bg-green-500/10 text-green-400' :
                        tx.type === 'expense' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
                      }`}>
                        {tx.type.replace(/_/g, ' ')}
                      </span>
                    )}
                  </td>

                  {/* Amount Column */}
                  <td className="py-4 px-4 font-mono font-bold">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editAmount}
                        onChange={(e) => setEditAmount(Number(e.target.value))}
                        className="p-1.5 w-28 rounded bg-slate-950 border border-slate-700 text-xs text-white font-mono outline-none focus:border-blue-500"
                      />
                    ) : (
                      <span className={tx.type === 'income' ? 'text-green-400' : tx.type === 'expense' ? 'text-red-400' : 'text-blue-400'}>
                        ₹{tx.amount.toLocaleString()}
                      </span>
                    )}
                  </td>

                  {/* Actions Buttons */}
                  <td className="py-4 px-4 text-center whitespace-nowrap">
                    {isEditing ? (
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleUpdate(tx.id)}
                          className="px-2.5 py-1.5 bg-green-500 text-slate-950 font-bold rounded hover:bg-green-400 text-xs transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="px-2.5 py-1.5 bg-slate-800 text-slate-400 rounded hover:bg-slate-700 text-xs transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => startEdit(tx)}
                          className="text-xs px-2.5 py-1.5 bg-slate-800 text-blue-400 hover:bg-slate-700 font-semibold rounded transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(tx.id)}
                          className="text-xs px-2.5 py-1.5 bg-slate-800/60 text-red-400 hover:bg-red-950/40 rounded transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-slate-500 italic">
                  No records active inside ledger tree database.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}