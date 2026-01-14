import { Activity, Code, Database, Globe, Server, Zap } from 'lucide-react';
import { MetricCard } from './MetricCard';

export function HeroSection() {
  return (
    <section id="dashboard" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-500 mb-2">
            <Activity size={16} className="animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest">
              System Overview
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">
            Mission Control
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Senior Full Stack Engineer specializing in high-performance web
            applications, scalable architecture, and developer experience.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-cyan-500 text-slate-950 font-mono text-sm font-bold hover:bg-cyan-400 transition-colors">
            INIT_PROJECT
          </button>
          <button className="px-4 py-2 border border-slate-700 text-slate-300 font-mono text-sm hover:bg-slate-800 transition-colors">
            DOWNLOAD_CV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Total Projects"
          value="12"
          trend="12% vs last year"
          trendUp={true}
          icon={Database}
          color="cyan"
        />
        <MetricCard
          label="Lines of Code"
          value="1.2M+"
          trend="Constant flow"
          trendUp={true}
          icon={Code}
          color="blue"
        />
        <MetricCard
          label="Server Uptime"
          value="99.98%"
          trend="Stable"
          trendUp={true}
          icon={Server}
          color="emerald"
        />
        <MetricCard
          label="Client Satisfaction"
          value="5.0/5"
          trend="Max rating"
          trendUp={true}
          icon={Zap}
          color="purple"
        />
      </div>

      <div className="bg-slate-900/30 border border-slate-800 p-6 rounded-sm">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={16} className="text-slate-500" />
          <h3 className="text-sm font-mono text-slate-400 uppercase">
            Recent Activity Log
          </h3>
        </div>
        <div className="space-y-4">
          {[
            {
              time: '09:42:15',
              action: 'DEPLOY_SUCCESS',
              details: 'Production build v2.4.0 deployed to main cluster',
              status: 'success',
            },
            {
              time: '08:15:00',
              action: 'COMMIT_PUSH',
              details:
                'Refactored authentication middleware for improved security',
              status: 'info',
            },
            {
              time: 'Yesterday',
              action: 'SYSTEM_AUDIT',
              details: 'Performance optimization: reduced load time by 40%',
              status: 'warning',
            },
          ].map((log, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm font-mono border-l-2 border-slate-800 pl-4 pb-1"
            >
              <span className="text-slate-500 w-24 shrink-0">{log.time}</span>
              <span
                className={`w-32 shrink-0 ${
                  log.status === 'success'
                    ? 'text-emerald-400'
                    : log.status === 'warning'
                    ? 'text-amber-400'
                    : 'text-blue-400'
                }`}
              >
                {log.action}
              </span>
              <span className="text-slate-400">{log.details}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
