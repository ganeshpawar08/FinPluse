'use client';

import { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

interface Transaction {
  id: string;
  amount: number;
  description: string;
  type: string;
  transaction_date: string;
}

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState<any[]>([]);
  const [pieData, setPieData] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalIncome: 0, totalExpense: 0, totalInvest: 0 });

  useEffect(() => {
    calculateAnalytics();
  }, []);

  const calculateAnalytics = () => {
    setLoading(true);
    // Fetch logged data from local fallback pipeline
    const localData = localStorage.getItem('mock_transactions');
    const transactions: Transaction[] = localData ? JSON.parse(localData) : [];

    // 1. Calculate Core Financial Summary Metrics
    let income = 0, expense = 0, invest = 0;
    
    // Dynamic accumulation object for all unique types
    const typeTotals: { [key: string]: number } = {};

    transactions.forEach(tx => {
      const amt = Number(tx.amount);
      if (tx.type === 'income') income += amt;
      else if (tx.type === 'expense') expense += amt;
      else if (tx.type === 'investment') invest += amt;

      // Group totals for Pie Chart representation
      const displayType = tx.type.toUpperCase().replace(/_/g, ' ');
      typeTotals[displayType] = (typeTotals[displayType] || 0) + amt;
    });

    setStats({ totalIncome: income, totalExpense: expense, totalInvest: invest });

    // 2. Format Pie Chart Structure Node
    const formattedPie = Object.keys(typeTotals).map(key => ({
      name: key,
      value: typeTotals[key]
    }));
    setPieData(formattedPie);

    // 3. Format Trend Bar Matrix (Mock monthly groupings based on input variance)
    // Dev evaluation ke liye hum input tracking matrix generate kar rahe hain
    const baseTrend = [
      { name: 'May 2026', Income: income * 0.8 || 5000, Expense: expense * 0.9 || 3000, Investment: invest * 0.7 || 1000 },
      { name: 'June 2026', Income: income * 0.9 || 7000, Expense: expense * 0.8 || 4000, Investment: invest * 0.9 || 2000 },
      { name: 'Current Active', Income: income, Expense: expense, Investment: invest }
    ];
    setChartData(baseTrend);
    setLoading(false);
  };

  // Color map arrays for graphical visualization
  const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'];

  if (loading) {
    return <div className="p-10 text-white font-sans text-center">Processing mathematical matrix graphs...</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto text-slate-200 font-sans selection:bg-green-500 selection:text-slate-950">
      <h1 className="text-3xl font-black mb-8 text-green-400 tracking-tight">FinPluse Telemetry Analytics</h1>

      {/* 📊 SUMMARY SCOREBOARD CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-900 border border-emerald-500/20 p-6 rounded-2xl shadow-xl">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Aggregate Cash Inflow</p>
          <p className="text-2xl font-black text-emerald-400 mt-2 font-mono">₹{stats.totalIncome.toLocaleString()}</p>
        </div>
        <div className="bg-slate-900 border border-rose-500/20 p-6 rounded-2xl shadow-xl">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Burn Rate Outflow</p>
          <p className="text-2xl font-black text-rose-400 mt-2 font-mono">₹{stats.totalExpense.toLocaleString()}</p>
        </div>
        <div className="bg-slate-900 border border-blue-500/20 p-6 rounded-2xl shadow-xl">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Wealth Capital Compounded</p>
          <p className="text-2xl font-black text-blue-400 mt-2 font-mono">₹{stats.totalInvest.toLocaleString()}</p>
        </div>
      </div>

      {/* 📈 CHART GRID DESIGNS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 1. Bar Chart Trend Breakdown (Takes 2 Columns) */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl lg:col-span-2 flex flex-col">
          <h2 className="text-md font-bold mb-6 text-slate-100 tracking-wide uppercase text-xs">Macro Cashflow Delta (Trend Analysis)</h2>
          <div className="w-full h-80 flex-1 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
                <Legend />
                <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Investment" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Allocation Pie Chart Breakdown (Takes 1 Column) */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl lg:col-span-1 flex flex-col items-center justify-between">
          <h2 className="text-md font-bold mb-4 text-slate-100 tracking-wide uppercase text-xs self-start">Dimension Asset Allocation</h2>
          
          <div className="w-full h-64 flex items-center justify-center relative text-xs">
            {pieData.length === 0 ? (
              <p className="text-slate-500 italic">No nodes deployed to evaluate metric density.</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Graphical Label Indicators */}
          <div className="w-full grid grid-cols-2 gap-2 mt-4 text-xs">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span className="text-slate-400 truncate max-w-[100px]">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}