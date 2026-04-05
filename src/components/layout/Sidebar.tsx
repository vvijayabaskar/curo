'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  FileText,
  Layers,
  Settings,
  Zap,
  LogOut,
  X,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Vendors', href: '/vendors', icon: Building2 },
  { label: 'Contracts', href: '/contracts', icon: FileText },
  { label: 'Insights', href: '/insights', icon: Layers },
  { label: 'Savings', href: '/savings', icon: TrendingUp },
  { label: 'Settings', href: '/settings', icon: Settings },
];

import { useAuth } from '@/contexts/AuthContext';

export default function Sidebar({ open, onClose }: { open?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (href: string) => pathname?.startsWith(href);

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" onClick={onClose} />
      )}

      <aside
        className={`flex flex-col w-60 min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-800 fixed z-50 md:static md:translate-x-0 transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 flex-shrink-0">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold gradient-text">Curo</span>
              <p className="text-[10px] text-slate-500 leading-tight mt-0.5">Cut your SaaS spend by 20%+</p>
            </div>
          </div>
          <button onClick={onClose} className="md:hidden text-slate-500 hover:text-slate-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  active
                    ? 'bg-emerald-500/10 border-l-2 border-emerald-400 text-white font-medium pl-[10px]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-emerald-400' : ''}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User card */}
        <div className="px-3 pb-3">
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-800/40 ring-1 ring-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user?.initials ?? 'MA'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.name ?? 'Meridian Agency'}</p>
              <p className="text-slate-500 text-[10px] truncate">{user?.email ?? 'admin@meridian.co'}</p>
            </div>
            <button onClick={logout} title="Sign out">
              <LogOut className="w-3.5 h-3.5 text-slate-600 hover:text-slate-400 cursor-pointer flex-shrink-0" />
            </button>
          </div>
          <p className="text-[10px] text-slate-600 text-center pt-2 pb-1">Powered by Claude AI</p>
        </div>
      </aside>
    </>
  );
}
