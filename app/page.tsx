'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection } from './components/ContactSection';

export default function Home() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Header />

      <div className="flex max-w-[1600px] mx-auto">
        <Sidebar activeSection={activeSection} onNavigate={scrollToSection} />

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden fixed bottom-6 right-6 z-50 p-3 bg-cyan-500 text-slate-950 rounded-full shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-slate-950/95 z-40 flex items-center justify-center md:hidden backdrop-blur-sm">
            <nav className="flex flex-col gap-6 text-center">
              {[
                { id: 'dashboard', label: 'DASHBOARD' },
                { id: 'skills', label: 'CAPABILITIES' },
                { id: 'projects', label: 'OPERATIONS' },
                { id: 'timeline', label: 'LOGS' },
                { id: 'contact', label: 'COMM_LINK' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-xl font-mono ${
                    activeSection === item.id
                      ? 'text-cyan-400'
                      : 'text-slate-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}

        <main className="flex-1 p-4 md:p-8 overflow-hidden">
          <div className="max-w-6xl mx-auto space-y-16 pb-20">
            <HeroSection />
            <SkillsSection />
            <ProjectsSection />
            <TimelineSection />
            <ContactSection />
          </div>

          <footer className="mt-20 border-t border-slate-800 pt-8 pb-4 text-center">
            <p className="text-xs font-mono text-slate-600">
              SYSTEM_ID: PORTFOLIO_V3 // BUILT_WITH: NEXT.JS_TAILWIND // © 2024
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
