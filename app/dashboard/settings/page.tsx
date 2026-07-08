'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase';

interface ColumnNode {
  id: string;
  name: string;
  group_type: string;
}

export default function SettingsPage() {
  const [nodes, setNodes] = useState<ColumnNode[]>([]);
  const [subCategory, setSubCategory] = useState('');
  const [groupGroup, setGroupGroup] = useState('expense');
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetchUserCustomColumns();
  }, []);

  const fetchUserCustomColumns = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      // Fetch nodes created only by this logged-in user
      let query = supabase.from('custom_columns').select('*');
      if (user) {
        query = query.eq('user_id', user.id);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      
      // 🚀 CRUCIAL INITIAL BUG FIX: If no data exists in DB, it remains 100% blank!
      setNodes(data || []);
    } catch (err) {
      console.error("Error linking architecture parameters:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeployNode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subCategory.trim()) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const newNode = {
        name: subCategory.trim(),
        group_type: groupGroup,
        user_id: user?.id || null
      };

      const { data, error } = await supabase.from('custom_columns').insert([newNode]).select();
      if (error) throw error;

      if (data) {
        setNodes([...nodes, data[0]]);
        setSubCategory('');
        setMsg('🚀 New dimension architecture node deployed successfully.');
        setTimeout(() => setMsg(''), 3000);
      }
    } catch (err) {
      console.error("Failed to deploy engine parameter:", err);
    }
  };

  const handleDeleteNode = async (id: string) => {
    try {
      const { error } = await supabase.from('custom_columns').delete().eq('id', id);
      if (error) throw error;

      setNodes(nodes.filter(node => node.id !== id));
      setMsg('🗑️ Node removed from framework matrix.');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      console.error("Error removing column architecture vector:", err);
    }
  };

  // Group filter buckets for mapping matrix blocks cleanly
  const renderGroupBlock = (title: string, groupKey: string) => {
    const filtered = nodes.filter(n => n.group_type === groupKey);
    return (
      <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between min-h-[160px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-white tracking-wide">{title}</h3>
            <span className="px-2 py-0.5 bg-slate-800 text-[10px] font-mono rounded text-slate-400">{filtered.length}</span>
          </div>
          <div className="space-y-2">
            {filtered.map(node => (
              <div key={node.id} className="flex justify-between items-center p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono">
                <span className="text-slate-300">{node.name}</span>
                <button 
                  onClick={() => handleDeleteNode(node.id)}
                  className="text-slate-500 hover:text-rose-400 font-bold px-1 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
        {filtered.length === 0 && (
          <p className="text-[11px] text-slate-600 italic text-center my-auto">No active nodes in this dimension</p>
        )}
      </div>
    );
  };

  if (loading) return <div className="p-10 text-center font-mono text-xs text-slate-400">Syncing matrix configuration templates...</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto text-slate-200 font-sans">
      <h1 className="text-3xl font-black mb-2 text-green-400 tracking-tight">FinPluse Custom Engine Control</h1>
      <p className="text-xs text-slate-500 uppercase font-mono tracking-widest mb-8">System Revision Configuration Dashboard</p>

      {msg && <div className="p-4 bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono rounded-xl mb-6">{msg}</div>}

      {/* DYNAMIC COMPONENT NODE DEPLOYER FORM */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl mb-8">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 mb-4">Dynamic Column Architecture</h2>
        <form onSubmit={handleDeployNode} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1.5">Sub-Category Name</label>
            <input 
              type="text"
              placeholder="e.g. Swiggy, Crypto, Rent"
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className="p-3 bg-slate-950 border border-slate-800 rounded-xl w-full text-xs text-white outline-none focus:border-green-400 transition-all"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1.5">Map into Column Group</label>
            <select
              value={groupGroup}
              onChange={(e) => setGroupGroup(e.target.value)}
              className="p-3 bg-slate-950 border border-slate-800 rounded-xl w-full text-xs text-white outline-none focus:border-green-400 transition-all appearance-none"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
              <option value="investment">Investment</option>
              <option value="savings">Savings Goal</option>
              <option value="debts">Debts / Loans</option>
              <option value="assets">Asset / Valuables</option>
            </select>
          </div>
          <button type="submit" className="p-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg">
            Deploy New Node
          </button>
        </form>
      </div>

      {/* 📊 SIX DIMENSION DATA BUCKETS MATRIX CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {renderGroupBlock("Income", "income")}
        {renderGroupBlock("Expense", "expense")}
        {renderGroupBlock("Investment", "investment")}
        {renderGroupBlock("Savings Goal", "savings")}
        {renderGroupBlock("Debts / Loans", "debts")}
        {renderGroupBlock("Asset / Valuables", "assets")}
      </div>
    </div>
  );
}