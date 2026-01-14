import { Layers, Filter } from 'lucide-react';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  const projects = [
    {
      title: 'CLEAN_CITY',
      description:
        'CleanCity is a mobile app that collects real-time data on urban cleanliness from an IOT device that was built to collect trash and waste. Users can report litter hotspots, schedule clean-up events, and track the IOT devices.',
      tech: ['React_Native', 'TypeScript', 'Expo', 'CSS', 'Node.js'],
      stats: [
        { label: 'Throughput', value: '50k/day' },
        { label: 'Latency', value: '<50ms' },
      ],
      status: 'dev' as const,
      links: { repo: '#' },
    },
    {
      title: 'ILERA',
      description:
        'Ilera is a mobile app that is connected to a IOT device mounted on livestock to collect Real time data and health monitoring of the livestock and sends alerts to the farmers and early detection of diseases and intervention.',
      tech: ['React_Native', 'TypeScript', 'Expo', 'CSS', 'Node.js'],
      stats: [
        { label: 'Components', value: '45+' },
        { label: 'Downloads', value: '12k' },
      ],
      status: 'dev' as const,
      links: { repo: '#' },
    },
    {
      title: 'KASUWAN_GIZO',
      description:
        'Kasuwan Gizo is an online marketplace and business growth platform designed to help small, medium, and micro enterprises (MSMEs) in Nigeria (and potentially across Africa) showcase their products and services online and connect with customers.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      stats: [
        { label: 'Latency', value: '12ms' },
        { label: 'Tracks', value: 'Unlimited' },
      ],
      status: 'live' as const,
      links: { repo: '#', demo: '#' },
    },
    {
      title: 'MOSRA_ENERGY',
      description:
        'Mosra Energy Limited is a Nigerian coal mining and energy development company focused on extracting coal and other mineral resources, supplying energy inputs, and supporting infrastructure projects — while also engaging with local communities and broader industry initiatives',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      stats: [
        { label: 'Processing', value: '2TB/day' },
        { label: 'Cost Save', value: '60%' },
      ],
      status: 'live' as const,
      links: { demo: '#', repo: '#' },
    },
  ];

  return (
    <section id="projects" className="space-y-6 pt-8">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <Layers className="text-cyan-500" size={20} />
          <h2 className="text-xl font-bold text-slate-100 font-mono">
            ACTIVE_OPERATIONS
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <Filter size={12} />
          <span>FILTER: ALL</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}
