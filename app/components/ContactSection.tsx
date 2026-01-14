'use client';

import { useState } from 'react';
import { Mail, Send, Terminal, AlertCircle, CheckCircle } from 'lucide-react';

export function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section id="contact" className="space-y-6 pt-8 pb-12">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-2">
        <Mail className="text-cyan-500" size={20} />
        <h2 className="text-xl font-bold text-slate-100 font-mono">
          INITIATE_COMMUNICATION
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-1 rounded-sm">
          <div className="bg-slate-950 border-b border-slate-800 p-2 flex items-center gap-2 mb-1">
            <Terminal size={14} className="text-slate-500" />
            <span className="text-xs font-mono text-slate-500">
              contact_form.exe
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-1">
              <label
                htmlFor="name"
                className="text-xs font-mono text-cyan-500 block"
              >
                &gt; ENTER_NAME:
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full bg-slate-950 border border-slate-800 p-2 text-slate-200 font-mono text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                placeholder="_"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="email"
                className="text-xs font-mono text-cyan-500 block"
              >
                &gt; ENTER_EMAIL:
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full bg-slate-950 border border-slate-800 p-2 text-slate-200 font-mono text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                placeholder="_"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="message"
                className="text-xs font-mono text-cyan-500 block"
              >
                &gt; ENTER_MESSAGE:
              </label>
              <textarea
                id="message"
                required
                rows={5}
                className="w-full bg-slate-950 border border-slate-800 p-2 text-slate-200 font-mono text-sm focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                placeholder="_"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || status === 'success'}
              className={`w-full py-3 px-4 flex items-center justify-center gap-2 font-mono text-sm font-bold transition-all ${
                status === 'success'
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/50'
                  : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
              }`}
            >
              {status === 'idle' && (
                <>
                  <Send size={16} />
                  TRANSMIT_DATA
                </>
              )}
              {status === 'sending' && (
                <>
                  <span className="animate-spin">⟳</span>
                  TRANSMITTING...
                </>
              )}
              {status === 'success' && (
                <>
                  <CheckCircle size={16} />
                  TRANSMISSION_COMPLETE
                </>
              )}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 p-6">
            <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
              Direct Channels
            </h3>
            <div className="space-y-4">
              <a
                href="#"
                className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors group"
              >
                <div className="p-2 bg-slate-950 border border-slate-800 group-hover:border-cyan-500/50 transition-colors">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-slate-500">
                    EMAIL
                  </span>
                  <span className="font-mono text-sm">hello@alexdev.com</span>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors group"
              >
                <div className="p-2 bg-slate-950 border border-slate-800 group-hover:border-cyan-500/50 transition-colors">
                  <Terminal size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-slate-500">
                    GITHUB
                  </span>
                  <span className="font-mono text-sm">github.com/alexdev</span>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-500 leading-relaxed">
            <p className="mb-2 text-cyan-500">&gt; SYSTEM_NOTE:</p>
            <p>
              I am currently available for freelance projects and full-time
              opportunities. Response time typically under 24 hours. Encrypted
              channels available upon request.
            </p>
            <span className="inline-block mt-2 animate-pulse">_</span>
          </div>
        </div>
      </div>
    </section>
  );
}
