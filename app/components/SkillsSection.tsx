import { Cpu, Terminal, Database, Layout } from 'lucide-react';

export function SkillsSection() {
  const skillCategories = [
    {
      name: 'Web Architecture',
      icon: Layout,
      skills: [
        { name: 'React', level: 85 },
        { name: 'TypeScript / JavaScript', level: 80 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Next.js', level: 85 },
      ],
    },
    {
      name: 'Mobile Architecture',
      icon: Terminal,
      skills: [
        { name: 'React Native', level: 85 },
        { name: 'Typescript / JavaScript', level: 80 },
        { name: 'Expo', level: 90 },
        { name: 'CSS', level: 80 },
      ],
    },
    {
      name: 'Data & Infrastructure',
      icon: Database,
      skills: [
        { name: 'PostgreSQL', level: 85 },
        { name: 'Redis', level: 80 },
        { name: 'AWS / Docker', level: 75 },
        { name: 'CI/CD Pipelines', level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="space-y-6 pt-8">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-2">
        <Cpu className="text-cyan-500" size={20} />
        <h2 className="text-xl font-bold text-slate-100 font-mono">
          SYSTEM_CAPABILITIES
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.name}
            className="bg-slate-900/50 border border-slate-800 p-5 rounded-sm hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-slate-800 rounded-sm text-cyan-400">
                <category.icon size={18} />
              </div>
              <h3 className="font-bold text-slate-200">{category.name}</h3>
            </div>

            <div className="space-y-5">
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-400">{skill.name}</span>
                    <span className="text-cyan-500">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 w-full overflow-hidden rounded-sm">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-600 to-blue-500"
                      style={{
                        width: `${skill.level}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          'Agile Methodology',
          'System Design',
          'Team Leadership',
          'Technical Writing',
        ].map((softSkill) => (
          <div
            key={softSkill}
            className="border border-slate-800 bg-slate-950/50 p-3 text-center"
          >
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              {softSkill}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
