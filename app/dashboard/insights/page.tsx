'use client';

import { useState, useEffect } from 'react';

export default function InsightsPage() {
  const [loading, setLoading] = useState(true);
  const [tips, setTips] = useState({ tip1: '', tip2: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    triggerAIInsights();
  }, []);

  const triggerAIInsights = async () => {
    try {
      setLoading(true);
      const localData = localStorage.getItem('mock_transactions');
      const transactions = localData ? JSON.parse(localData) : [];

      const response = await fetch('/api/generate-insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactions }),
      });

      const result = await response.json();
      if (result.success && result.insights) {
        setTips(result.insights);
        setMessage('🤖 FinPluse AI Engine optimization matrix updated successfully.');
      }
    } catch (err) {
      console.error("Pipeline failure context:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-10 text-white font-sans text-center">Triggering neural wealth analysis engine...</div>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto text-slate-200 font-sans selection:bg-green-500 selection:text-slate-950">
      <h1 className="text-3xl font-black mb-2 text-green-400 tracking-tight">AI Wealth Optimization</h1>
      <p className="text-xs text-slate-400 mb-8 uppercase tracking-widest font-mono">Powered by Groq Hyper-LLM Nodes</p>

      {message && <p className="p-4 bg-slate-800 border border-slate-700 text-xs rounded-xl mb-6 text-slate-300 font-mono">{message}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tip 1 Display */}
        <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-2xl shadow-xl flex flex-col justify-between hover:border-emerald-500/60 transition-all group">
          <div>
            <span className="text-2xl mb-4 block">📈</span>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Strategic Inflow Advisory</h3>
            <p className="text-md text-slate-100 font-medium leading-relaxed mt-2">{tips.tip1}</p>
          </div>
          <div className="text-[10px] text-emerald-400/70 uppercase tracking-widest font-mono mt-6 group-hover:text-emerald-400">Node Status: Active</div>
        </div>

        {/* Tip 2 Display */}
        <div className="bg-slate-900 border border-blue-500/30 p-6 rounded-2xl shadow-xl flex flex-col justify-between hover:border-blue-500/60 transition-all group">
          <div>
            <span className="text-2xl mb-4 block">🛡️</span>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Risk Mitigation Node</h3>
            <p className="text-md text-slate-100 font-medium leading-relaxed mt-2">{tips.tip2}</p>
          </div>
          <div className="text-[10px] text-blue-400/70 uppercase tracking-widest font-mono mt-6 group-hover:text-blue-400">Security: Verified</div>
        </div>
      </div>

      <button 
        onClick={triggerAIInsights}
        className="mt-8 px-6 py-3 bg-slate-800 border border-slate-700 hover:border-green-400 text-slate-300 hover:text-green-400 font-bold rounded-xl transition-all text-xs uppercase tracking-wider"
      >
        🔄 Recalculate Cognitive Framework
      </button>
    </div>
  );
}