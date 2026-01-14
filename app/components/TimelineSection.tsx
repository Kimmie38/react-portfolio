import { History, GitCommit, Briefcase, GraduationCap } from 'lucide-react';

export function TimelineSection() {
  const events = [
    {
      year: '2026 - PRESENT',
      title: 'Senior Frontend Engineer',
      company: 'nHub Foundation',
      description:
        'Leading the frontend architecture for the core logistics platform. Migrated legacy codebase to Next.js, improving load times by 60%. Mentoring 3 junior developers.',
      type: 'work',
      tags: ['Leadership', 'Architecture', 'Performance'],
    },
    {
      year: '2024 - 2025',
      title: 'Mobile Developer',
      company: 'nHub Foundation.',
      description:
        'Developed real-time data visualization dashboards for fintech clients. Implemented WebSocket connections for live market data updates.',
      type: 'work',
      tags: ['D3.js', 'WebSockets', 'Fintech'],
    },
    {
      year: '2023 - 2024',
      title: 'Junior Developer',
      company: 'nHub Foundation',
      description:
        'Learning and Building responsive marketing websites and e-commerce platforms. Collaborated with design team to implement pixel-perfect UIs.',
      type: 'work',
      tags: ['UI/UX', 'E-commerce', 'React'],
    },
  ];

  return (
    <section id="timeline" className="space-y-6 pt-8">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-2">
        <History className="text-cyan-500" size={20} />
        <h2 className="text-xl font-bold text-slate-100 font-mono">
          SYSTEM_LOGS
        </h2>
      </div>

      <div className="relative border-l border-slate-800 ml-3 space-y-8 py-2">
        {events.map((event, index) => (
          <div key={index} className="relative pl-8 group">
            {/* Timeline Node */}
            <div
              className={`absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full border-2 border-slate-950 ${
                event.type === 'work' ? 'bg-cyan-500' : 'bg-purple-500'
              } group-hover:scale-125 transition-transform duration-300`}
            />

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded-sm">
                  {event.year}
                </span>
                <h3 className="text-lg font-bold text-slate-200">
                  {event.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                {event.type === 'work' ? (
                  <Briefcase size={14} />
                ) : (
                  <GraduationCap size={14} />
                )}
                <span className="text-sm font-mono">{event.company}</span>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-3 max-w-3xl">
              {event.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-[10px] text-slate-500 font-mono border border-slate-800 px-2 py-0.5 rounded-sm"
                >
                  <GitCommit size={10} />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
