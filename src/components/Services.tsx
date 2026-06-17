import { Shield, Sparkles, Cpu, Layers, Globe, Gauge, Database, CpuIcon } from 'lucide-react';
import { useState, ReactNode } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ServiceSpec {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  specs: string[];
  metrics: string;
}

export default function Services() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { t } = useLanguage();

  const list: ServiceSpec[] = [
    {
      id: 'emb-firm',
      title: 'Low-Level Firmware & Kernel Driver Optimization',
      subtitle: 'C / C++ • Register Mappings • Interrupt Vectors',
      description: 'Designing custom board bring-up scripts and low-overhead firmware architectures optimized for high-reliability embedded hardware.',
      icon: <Cpu className="w-6 h-6 text-[#ff3b30]" />,
      specs: ['Direct direct hardware memory-mapped registers', 'Custom SPI/I2C peripheral communication clocks', 'Interrupt handler design & zero-latency DMA transfers'],
      metrics: 'Deterministic Scheduling'
    },
    {
      id: 'flutter-client',
      title: 'Multi-Platform Flutter Architectures',
      subtitle: 'Dart • State Bloc • Local Sync db',
      description: 'Crafting responsive mobile engines featuring local-first SQLite/Hive persistence, high-fidelity custom visual rendering, and native platform channel bridges.',
      icon: <Layers className="w-6 h-6 text-[#c3a165]" />,
      specs: ['Strict unidirectional dataflows with BLoC patterns', 'Fluid custom layout painters rendering at 120Hz V-Sync', 'Encrypted local cache pipelines with zero background drain'],
      metrics: '120FPS Native Target'
    },
    {
      id: 'react-dashboard',
      title: 'High-Integrity Responsive Web Portals',
      subtitle: 'React • TypeScript • Tailwind v4 • Real-time WebSockets',
      description: 'Engineering dashboard interfaces requiring low latency telemetry processing, custom interactive canvas layouts, and absolute device layout fluidity.',
      icon: <Globe className="w-6 h-6 text-white" />,
      specs: ['TypeScript-first fully typed API communication', 'Zero-layout shift lazy loading architecture patterns', 'Active resilient WebSocket auto-reconnect structures'],
      metrics: '100% Core Web Vitals'
    },
    {
      id: 'systems-hardening',
      title: 'System Administration & Environment Hardening',
      subtitle: 'Embedded Linux • Shell Automations • Kernel Tuning',
      description: 'Administering, packaging, and securing custom Unix/Linux distributions for servers, desktop architectures, and lightweight single-board computers.',
      icon: <Shield className="w-6 h-6 text-[#ff3b30]" />,
      specs: ['Hardened package installation & sandbox isolation', 'Optimized shell pipeline processes & network scripting', 'Precise system resource budgeting ensuring zero starvation'],
      metrics: 'Arch & Debian Stack'
    }
  ];

  return (
    <section id="services" className="py-24 px-6 sm:px-12 md:px-24 bg-[#09090b] relative border-b border-white/[0.03]">
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Node */}
        <div className="flex items-center gap-4 mb-2">
          <div className="w-6 h-[1px] bg-[#ff3b30]" />
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.services.tag}</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight">
              {t.services.title}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mt-3 font-light font-sans">
              {t.services.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] border border-white/[0.05] rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#c3a165]" />
            <span className="text-[9px] font-mono text-zinc-450 uppercase tracking-widest">{t.services.badge}</span>
          </div>
        </div>

        {/* Services List with interactive highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((srv) => {
            const isHovered = hoveredId === srv.id;
            const srvData = t.services.items[srv.id] || {
              title: srv.title,
              subtitle: srv.subtitle,
              description: srv.description,
              metrics: srv.metrics,
              specs: srv.specs
            };
            
            return (
              <div
                key={srv.id}
                onMouseEnter={() => setHoveredId(srv.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="glass-panel p-8 flex flex-col justify-between h-auto rounded-none relative overflow-hidden group transition-all duration-300 border-white/[0.08]"
                style={{
                  borderColor: isHovered ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)',
                  background: isHovered ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
                  boxShadow: isHovered ? '0 12px 30px rgba(0, 0, 0, 0.45)' : 'none',
                  transform: isHovered ? 'translateY(-2px)' : 'none'
                }}
              >
                {/* Visual micro background shine */}
                <div 
                  className="absolute right-0 bottom-0 w-32 h-32 rounded-full pointer-events-none transition-opacity duration-300"
                  style={{
                    background: srv.id.includes('emb') || srv.id.includes('sys') ? 'radial-gradient(circle, rgba(255,59,48,0.03) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(195,161,101,0.03) 0%, transparent 70%)',
                    opacity: isHovered ? 1 : 0.4
                  }}
                />

                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-zinc-950 border border-white/[0.05] group-hover:bg-zinc-900 transition-colors">
                      {srv.icon}
                    </div>
                    <span className="text-[8px] font-mono tracking-widest text-[#c3a165] bg-white/[0.03] border border-white/[0.05] px-2.5 py-1">
                      {srvData.metrics}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white tracking-tight mb-1 group-hover:text-[#c3a165] transition-colors">
                    {srvData.title}
                  </h3>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-4">
                    {srvData.subtitle}
                  </div>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 font-sans font-light">
                    {srvData.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/[0.05]">
                  <span className="text-[9px] font-mono tracking-widest text-zinc-550 uppercase block mb-3">
                    {t.services.protocolsLabel}
                  </span>
                  <ul className="space-y-2.5 font-mono text-xs text-zinc-350">
                    {srvData.specs.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#ff3b30] shrink-0 font-sans">&bull;</span>
                        <span className="group-hover:text-white transition-colors">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
