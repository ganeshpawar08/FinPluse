'use client';

import { useState } from 'react';
import { supabase } from '@/utils/supabase';

export default function AddTransactionPage() {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Groq Vision UI States
  const [image, setImage] = useState<File | null>(null);
  const [scanning, setScanning] = useState(false);

  // Manual Form Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) {
      alert('Please fill in all required fields!');
      return;
    }

    setLoading(true);
    setMessage('');

    const newTx = {
      id: Math.random().toString(36).substr(2, 9),
      amount: Number(amount),
      description: description.trim(),
      type: type,
      transaction_date: date,
    };

    // 1. Sync into Local Memory immediately for History/Records page testing
    const localData = localStorage.getItem('mock_transactions');
    const currentList = localData ? JSON.parse(localData) : [];
    const updatedList = [newTx, ...currentList];
    localStorage.setItem('mock_transactions', JSON.stringify(updatedList));

    setMessage('🚀 Transaction node logged into memory framework!');
    setAmount('');
    setDescription('');
    setLoading(false);

    // 2. Silent background push to Supabase
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('transactions').insert([
          {
            user_id: user.id,
            amount: Number(newTx.amount),
            description: newTx.description,
            type: newTx.type,
            transaction_date: newTx.transaction_date,
          }
        ]);
      }
    } catch (err) {
      console.log('Database background pipeline pending session sync');
    }
  };

  // Real Groq Vision Scan Integration
  const handleReceiptScan = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    setScanning(true);
    setMessage('🤖 Groq Vision engine reading receipt matrix via backend node...');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const base64String = (reader.result as string).split(',')[1];

        const response = await fetch('/api/extract-receipt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: base64String }),
        });

        const result = await response.json();

        if (result.success && result.data) {
          setAmount(result.data.amount.toString());
          setDescription(result.data.description);
          setType(result.data.type || 'expense');
          setMessage('✅ AI parsing success! Details loaded below from receipt.');
        } else {
          setMessage(`⚠️ Scan warning: ${result.error || 'Check environment configurations'}`);
        }
      } catch (err) {
        setMessage('❌ AI matrix extraction system offline.');
      } finally {
        setScanning(false);
      }
    };
  };

  return (
    <div className="p-8 max-w-3xl mx-auto text-slate-200 font-sans selection:bg-green-500 selection:text-slate-950">
      <h1 className="text-3xl font-black mb-8 text-green-400 tracking-tight">Log Asset Dimension</h1>

      {message && <p className="p-4 bg-slate-800 border border-slate-700 text-sm rounded-xl mb-6 shadow-inner">{message}</p>}

      {/* 📸 AI GROQ VISION SCANNER CARD */}
      <div className="bg-slate-900 border border-blue-500/30 p-6 rounded-2xl mb-8 shadow-xl backdrop-blur-sm">
        <h2 className="text-lg font-bold text-blue-400 mb-2 flex items-center gap-2">
          <span>⚡ Groq Vision Smart Scan</span>
        </h2>
        <p className="text-xs text-slate-400 mb-4">Upload a receipt or bill photo to automatically extract amount and metadata details via Multi-modal AI.</p>
        
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-blue-500 rounded-xl p-6 cursor-pointer bg-slate-950/40 transition-all text-sm group">
          {scanning ? (
            <span className="text-orange-400 font-medium animate-pulse">Scanning matrix nodes...</span>
          ) : image ? (
            <span className="text-green-400 font-semibold">📸 {image.name} uploaded</span>
          ) : (
            <span className="text-slate-500 group-hover:text-blue-400">Click to upload bill image</span>
          )}
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleReceiptScan} 
            className="hidden" 
            disabled={scanning} 
          />
        </label>
      </div>

      {/* 📝 CORE MANUAL TRANSACTION ENTRY FORM */}
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-5">
        <h2 className="text-lg font-bold text-slate-100">Ledger Entry Matrix</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Amount (INR)</label>
            <input 
              type="number" 
              placeholder="e.g. 5000" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="p-3 w-full rounded-xl bg-slate-950 text-white border border-slate-700 outline-none focus:border-green-400 transition-all text-sm font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1.5">Log Dimension Type</label>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              className="p-3 w-full rounded-xl bg-slate-950 text-white border border-slate-700 outline-none focus:border-green-400 transition-all text-sm"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
              <option value="investment">Investment</option>
              <option value="savings_goal">Savings Goal</option>
              <option value="debts_loans">Debts / Loans</option>
              <option value="assets">Asset / Valuables</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1.5">Description / Memo</label>
          <input 
            type="text" 
            placeholder="e.g. Weekly Groceries, Freelance App Payment, Gold Investment" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="p-3 w-full rounded-xl bg-slate-950 text-white border border-slate-700 outline-none focus:border-green-400 transition-all text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1.5">Transaction Date</label>
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-3 w-full rounded-xl bg-slate-950 text-white border border-slate-700 outline-none focus:border-green-400 transition-all text-sm"
            required
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full p-3 bg-green-500 hover:bg-green-400 text-slate-950 font-black rounded-xl transition-all shadow-lg text-sm tracking-wide disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Deploy Transaction Node'}
        </button>
      </form>
    </div>
  );
}