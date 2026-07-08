'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navLinks = [
    { name: '📝 Log Entry', path: '/dashboard/add' },
    { name: '📋 Ledger History', path: '/dashboard/records' },
    { name: '📊 Telemetry Analytics', path: '/dashboard/analytics' },
    { name: '🤖 AI Wealth Insights', path: '/dashboard/insights' },
    { name: '⚙️ Settings Core', path: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col md:flex-row">
      
      {/* 🧭 PERSISTENT SIDEBAR */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-6 shrink-0">
        <div>
          <div className="mb-10">
            <Link href="/" className="text-xl font-black text-green-400 tracking-wider">
              FinPluse<span className="text-white">.core</span>
            </Link>
            <p className="text-[9px] font-mono text-slate-500 tracking-widest uppercase mt-1">Management Terminal</p>
          </div>

          <nav className="space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`flex items-center px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all select-none ${
                    isActive
                      ? 'bg-green-500 text-slate-950 font-black shadow-md shadow-green-500/10'
                      : 'text-slate-400 hover:bg-slate-950 hover:text-white border border-transparent hover:border-slate-800'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-800/60 flex flex-col gap-2">
          <Link
            href="/login"
            className="w-full text-center py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-[10px] font-mono font-bold tracking-wider uppercase border border-slate-800 transition-colors"
          >
            🔒 Re-Authenticate Node
          </Link>
          <div className="text-[9px] text-slate-600 font-mono text-center">SYSTEM REVISION v1.0.4</div>
        </div>
      </aside>

      {/* 🖥️ LIVE VIEW FRAME CANVAS */}
      <main className="flex-1 min-w-0 p-4 md:p-8 overflow-y-auto">
        {children}
      </main>

    </div>
  );
}