import { ExternalLink, Github, Terminal } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  stats: {
    label: string;
    value: string;
  }[];
  status: 'live' | 'dev' | 'archived';
  links?: {
    demo?: string;
    repo?: string;
  };
}

export function ProjectCard({
  title,
  description,
  tech,
  stats,
  status,
  links,
}: ProjectCardProps) {
  return (
    <div className="group relative bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-cyan-500" />
          <h3 className="font-mono font-bold text-slate-200">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              status === 'live'
                ? 'bg-emerald-500 animate-pulse'
                : status === 'dev'
                ? 'bg-amber-500'
                : 'bg-slate-500'
            }`}
          />
          <span className="text-xs font-mono text-slate-500 uppercase">
            {status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-grow">
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {description}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-950/50 p-2 border border-slate-800/50">
              <div className="text-[10px] text-slate-500 font-mono uppercase mb-1">
                {stat.label}
              </div>
              <div className="text-sm font-mono text-cyan-400">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {tech.map((t) => (
            <span
              key={t}
              className="px-2 py-1 text-[10px] font-mono text-slate-400 bg-slate-800/50 border border-slate-700/50"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Actions Overlay (visible on hover) */}
      <div className="absolute inset-0 bg-slate-950/90 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-sm">
        {links?.demo && (
          <a
            href={links.demo}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/20 transition-colors font-mono text-sm"
          >
            <ExternalLink size={16} />
            <span>INIT_DEMO</span>
          </a>
        )}
        {links?.repo && (
          <a
            href={links.repo}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-colors font-mono text-sm"
          >
            <Github size={16} />
            <span>VIEW_SOURCE</span>
          </a>
        )}
      </div>
    </div>
  );
}
