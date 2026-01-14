import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  color?: 'cyan' | 'blue' | 'emerald' | 'purple';
}

export function MetricCard({
  label,
  value,
  trend,
  trendUp,
  icon: Icon,
  color = 'cyan',
}: MetricCardProps) {
  const colorClasses = {
    cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
    blue: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    purple: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-sm hover:border-slate-700 transition-colors group">
      <div className="flex justify-between items-start mb-2">
        <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">
          {label}
        </span>
        <div className={`p-1.5 rounded-sm ${colorClasses[color]}`}>
          <Icon size={16} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-slate-100 font-mono">
          {value}
        </span>
        {trend && (
          <span
            className={`text-xs font-mono ${
              trendUp ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {trendUp ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <div className="w-full bg-slate-800 h-0.5 mt-3 overflow-hidden">
        <div
          className={`h-full w-2/3 ${
            color === 'cyan'
              ? 'bg-cyan-500'
              : color === 'blue'
              ? 'bg-blue-500'
              : color === 'emerald'
              ? 'bg-emerald-500'
              : 'bg-purple-500'
          } opacity-50 group-hover:w-full transition-all duration-500`}
        />
      </div>
    </div>
  );
}
