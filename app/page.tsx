'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col justify-between selection:bg-green-500 selection:text-slate-950">
      
      {/* 🌐 HEADER NAV MATRIX */}
      <header className="max-w-7xl w-full mx-auto px-8 py-6 flex justify-between items-center border-b border-slate-900">
        <div className="text-xl font-black text-green-400 tracking-wider">FinPluse<span className="text-white">.core</span></div>
        <div className="flex items-center gap-4">
          <Link 
            href="/login" 
            className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link 
            href="/dashboard/records" 
            className="text-xs font-bold uppercase tracking-widest px-4 py-2 bg-slate-900 border border-slate-800 hover:border-green-400 rounded-lg transition-all"
          >
            Access Console →
          </Link>
        </div>
      </header>

      {/* 🚀 HERO SECTION LOGIC */}
      <main className="max-w-4xl mx-auto px-8 text-center py-20 my-auto space-y-6">
        <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-[10px] font-black tracking-widest uppercase border border-green-500/20">
          Multi-Modal Financial Telemetry Engine Active
        </span>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white leading-none">
          Next-Gen Asset Tracking & <span className="text-green-400">Cognitive Wealth Analytics</span>
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Log asset vectors, scan invoices natively via Groq Vision neural models, and compound financial efficiency seamlessly.
        </p>
        
        <div className="pt-6 flex flex-wrap justify-center gap-4">
          <Link 
            href="/login" 
            className="px-6 py-3 bg-green-500 hover:bg-green-400 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-green-500/10 transition-all tracking-wide"
          >
            Get Started (Secure Login)
          </Link>
          <Link 
            href="/dashboard/analytics" 
            className="px-6 py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-sm rounded-xl transition-all"
          >
            Launch Core Analytics
          </Link>
        </div>
      </main>

      {/* 📊 FEATURE HIGHLIGHTS */}
      <section className="max-w-7xl w-full mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-6 pb-20 text-left">
        <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl">
          <span className="text-xl">📸</span>
          <h3 className="text-sm font-bold mt-3 text-white">Groq Vision Extraction</h3>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Parse paper receipts dynamically into micro-ledger records using multi-modal AI intelligence models instantly.</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl">
          <span className="text-xl">📊</span>
          <h3 className="text-sm font-bold mt-3 text-white">Custom Matrix Engine</h3>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Define dynamic custom balance columns for assets, goals, and liabilities without code complexity constraints.</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl">
          <span className="text-xl">🤖</span>
          <h3 className="text-sm font-bold mt-3 text-white">Actionable Cognitive Tips</h3>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Receive instant semantic balance optimizations based on raw telemetry records generated via deep LLM context.</p>
        </div>
      </section>

      <footer className="w-full text-center py-6 text-[10px] text-slate-600 font-mono tracking-wide border-t border-slate-900">
        FINPLUSE PROTOCOL // ALL PLATFORM NODES SYNCED PERFECTLY
      </footer>
    </div>
  );
}