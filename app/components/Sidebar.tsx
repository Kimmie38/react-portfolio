'use client';

import { LayoutDashboard, User, Code2, History, Mail, Terminal, Cpu, Layers } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
    { id: 'skills', label: 'CAPABILITIES', icon: Cpu },
    { id: 'projects', label: 'OPERATIONS', icon: Layers },
    { id: 'timeline', label: 'LOGS', icon: History },
    { id: 'contact', label: 'COMM_LINK', icon: Mail },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col h-[calc(100vh-3rem)] sticky top-12 hidden md:flex">
      {/* User Profile Snippet */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-slate-900 border border-slate-700 flex items-center justify-center text-cyan-500">
            <User size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-200 text-sm">KIM RWANG </h2>
            <p className="text-xs text-slate-500 font-mono">FRONTEND DEVELOPER</p>
          </div>
        </div>
        <div className="bg-slate-900/50 p-2 border border-slate-800 text-[10px] font-mono text-slate-400">
          <div className="flex justify-between mb-1">
            <span>STATUS:</span>
            <span className="text-emerald-500">AVAILABLE</span>
          </div>
          <div className="flex justify-between">
            <span>UPTIME:</span>
            <span className="text-blue-400">99.9%</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="px-2 mb-2 text-[10px] font-mono text-slate-600 uppercase tracking-wider">
          System Modules
        </div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-mono transition-all duration-200 border-l-2 ${
              activeSection === item.id
                ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <item.icon size={16} />
            <span>{item.label}</span>
            {activeSection === item.id && (
              <span className="ml-auto w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" />
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
          <Terminal size={12} />
          <span>v2.4.0-stable</span>
        </div>
      </div>
    </aside>
  );
}
