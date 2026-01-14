'use client';

import { useEffect, useState } from 'react';
import { Wifi, Battery, Clock, ShieldCheck } from 'lucide-react';

export function Header() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-12 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-4 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
          <span>SYSTEM_ONLINE</span>
        </div>
        <div className="h-4 w-px bg-slate-800"></div>
        <div className="text-xs font-mono text-slate-500 hidden sm:block">
          ID: DEV-001-ALPHA
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-slate-400">
          <ShieldCheck size={14} className="text-cyan-500" />
          <span className="text-xs font-mono hidden sm:inline">SECURE</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Wifi size={14} className="text-emerald-500" />
          <span className="text-xs font-mono hidden sm:inline">100Mb/s</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Battery size={14} className="text-blue-500" />
          <span className="text-xs font-mono hidden sm:inline">100%</span>
        </div>
        <div className="h-4 w-px bg-slate-800"></div>
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm">
          <Clock size={14} />
          <span>{time}</span>
        </div>
      </div>
    </header>
  );
}
