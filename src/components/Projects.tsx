import { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, Github, Cpu, Radio, Shield, Layout, Layers, Info, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { language, t } = useLanguage();

  const projectsData: Project[] = [
    {
      id: 'aeroshield',
      title: 'AeroShield IoT Gateway',
      category: 'embedded',
      tags: ['C/C++', 'Embedded Linux', 'SPI/I2C', 'FreeRTOS'],
      description: 'An industrial embedded gateway for solar array metrics. Runs a tailored Linux kernel with custom optimized C-drivers, driving raw telemetry into local queues securely.',
      features: [
        'Direct GPIO registry mapping for zero-latency sensor interrupts',
        'Hardware-accelerated SPI bus communications with CRC verification',
        'Resilient offline queuing utilizing circular flash memory buffers',
        'Secure token-handshake protocol communicating with cloud brokers'
      ],
      metrics: '-40% Idle Power usage',
      image: 'hardware',
      githubUrl: 'https://github.com/sokuna23-beep',
      demoUrl: undefined
    },
    {
      id: 'dakar-fleet',
      title: 'Dakar Transit Client',
      category: 'flutter',
      tags: ['Flutter', 'Dart', 'Bloc Architecture', 'Hive'],
      description: 'A premium, real-time logistics tracking mobile client built for Senegalese transport fleets. Featuring fully offline synchronization, customizable route renders, and robust state encapsulation.',
      features: [
        'Reactive stream state management utilizing flutter_bloc',
        'Vector-based real-time vehicle route plotting using custom canvas painters',
        'Fast local-first persistence storing frames in encrypted Hive databases',
        'Optimized background telemetry triggers minimizing battery drain on old hardware'
      ],
      metrics: '120FPS steady rendering',
      image: 'mobile',
      githubUrl: 'https://github.com/sokuna23-beep',
      demoUrl: 'https://demo.com'
    },
    {
      id: 'virtmachine',
      title: 'CoreKernel Virtual Machine Emulator',
      category: 'c-prog',
      tags: ['C99', 'Memory Management', 'Assembly Compile', 'GCC'],
      description: 'A bespoke 16-bit virtual machine instruction-set emulator written in ANSI C99. Consumes and decodes compiled binary streams, handling instruction processing manually.',
      features: [
        'Custom lightweight instruction set (isa) consisting of 32 core registers',
        'Custom memory paging alignment preventing cross-segment leaks',
        'Full runtime thread sandboxing guaranteeing isolated program executions',
        'Built-in command-line debugger with step-by-step register inspector'
      ],
      metrics: '< 2.4MB memory payload',
      image: 'compiler',
      githubUrl: 'https://github.com/sokuna23-beep',
      demoUrl: undefined
    },
    {
      id: 'kalyptus',
      title: 'Kalyptus IoT Admin Portal',
      category: 'web',
      tags: ['React', 'TypeScript', 'Tailwind v4', 'WebSockets'],
      description: 'A stunning, high-contrast cloud dashboard for complete IoT hardware state management. Highlights real-time telemetry charting, gateway statuses, and security triggers.',
      features: [
        'Real-time metric telemetry utilizing active robust WebSocket conduits',
        'Modular, micro-frontend layout enabling quick dashboard customization',
        'Optimized custom WebGL canvas charts handling 10k metric records smoothly',
        'Full responsive adaptability designed from desktop density down to mobile devices'
      ],
      metrics: '100% Lighthouse Score',
      image: 'web',
      githubUrl: 'https://github.com/sokuna23-beep',
      demoUrl: 'https://demo.com'
    }
  ];

  const categories = [
    { label: t.projects.categories.all, id: 'all' },
    { label: t.projects.categories.embedded, id: 'embedded' },
    { label: t.projects.categories.flutter, id: 'flutter' },
    { label: t.projects.categories.cProg, id: 'c-prog' },
    { label: t.projects.categories.web, id: 'web' }
  ];

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  // Render a futuristic custom SVG graphic to represent different tech aspects instead of heavy images
  const renderProjectGraphic = (type: string) => {
    switch (type) {
      case 'hardware':
        return (
          <svg className="w-full h-full text-zinc-850" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="10" width="180" height="100" rx="4" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
            <rect x="50" y="30" width="60" height="60" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="80" cy="60" r="15" fill="none" stroke="#ff3b30" strokeWidth="1.5" />
            <line x1="80" y1="15" x2="80" y2="30" stroke="currentColor" strokeWidth="1" />
            <line x1="80" y1="90" x2="80" y2="105" stroke="currentColor" strokeWidth="1" />
            <line x1="20" y1="60" x2="50" y2="60" stroke="currentColor" strokeWidth="1" />
            <line x1="110" y1="60" x2="180" y2="60" stroke="#c3a165" strokeWidth="1" />
            <path d="M125 45h35M125 75h45" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="160" cy="45" r="3" fill="#ff3b30" />
            <circle cx="170" cy="75" r="3" fill="#c3a165" />
          </svg>
        );
      case 'mobile':
        return (
          <svg className="w-full h-full text-zinc-850" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            <rect x="75" y="10" width="50" height="100" rx="6" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <rect x="80" y="18" width="40" height="80" fill="none" stroke="currentColor" strokeWidth="0.5" />
            {/* Custom vector route plotter representational lines */}
            <path d="M85 80c5-5 10 5 15-5s10-15 20-5" fill="none" stroke="#ff3b30" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="85" cy="80" r="2.5" fill="currentColor" />
            <circle cx="120" cy="70" r="2.5" fill="#c3a165" />
            {/* UI widgets indicator box */}
            <rect x="82" y="22" width="36" height="15" rx="1" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <line x1="86" y1="30" x2="102" y2="30" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        );
      case 'compiler':
        return (
          <svg className="w-full h-full text-zinc-850" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="15" width="160" height="90" rx="3" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <line x1="20" y1="30" x2="180" y2="30" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="30" cy="22.5" r="2" fill="#ff3b30" />
            <circle cx="37" cy="22.5" r="2" fill="#c3a165" />
            <circle cx="44" cy="22.5" r="2" fill="currentColor" />
            <text x="35" y="55" fill="currentColor" className="font-mono text-[7px]" stroke="none">REG_00: 0xDEADBEEF</text>
            <text x="35" y="70" fill="currentColor" className="font-mono text-[7px]" stroke="none">REG_01: 0x000000FF</text>
            <text x="35" y="85" fill="#ff3b30" className="font-mono text-[7px]" stroke="none">PUSH EAX --&gt; OK</text>
            <line x1="130" y1="45" x2="160" y2="45" stroke="currentColor" strokeWidth="1" />
            <line x1="130" y1="45" x2="145" y2="75" stroke="#c3a165" strokeWidth="1" />
            <line x1="145" y1="75" x2="160" y2="45" stroke="currentColor" strokeWidth="1" />
          </svg>
        );
      case 'web':
        return (
          <svg className="w-full h-full text-zinc-850" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="15" width="170" height="90" rx="3" fill="none" stroke="currentColor" strokeWidth="1" />
            <line x1="15" y1="35" x2="185" y2="35" stroke="currentColor" strokeWidth="0.8" />
            <rect x="25" y="45" width="40" height="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <rect x="75" y="45" width="100" height="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <line x1="82" y1="58" x2="168" y2="58" stroke="#ff3b30" strokeWidth="1" />
            <line x1="82" y1="68" x2="152" y2="68" stroke="#c3a165" strokeWidth="1" />
            <line x1="82" y1="78" x2="142" y2="78" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="45" cy="67.5" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 px-6 sm:px-12 md:px-24 bg-black relative">
      <div className="max-w-7xl mx-auto">
        {/* Title Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <div className="w-6 h-[1px] bg-[#ff3b30]" />
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.projects.tag}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight">
              {t.projects.title}
            </h2>
          </div>

          {/* Filtering Links */}
          <div className="flex flex-wrap gap-2 md:gap-3 bg-neutral-950 p-1 border border-white/[0.04]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-[9px] font-mono uppercase tracking-widest px-4 py-2 cursor-pointer transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-zinc-900 text-white font-semibold shadow-inner'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const projData = t.projects.items[project.id] || {
              title: project.title,
              description: project.description,
              features: project.features,
              metrics: project.metrics
            };
            
            return (
              <div
                key={project.id}
                className="glass-panel group p-6 flex flex-col justify-between relative overflow-hidden h-full rounded-none"
              >
                {/* Top Visual representation Box */}
                <div className="bg-neutral-950/95 aspect-[16/9] w-full border border-white/[0.03] p-4 flex items-center justify-center relative overflow-hidden mb-6">
                  <div className="absolute top-2 left-2 text-[9px] font-mono text-zinc-650">// ATTR: {project.id.toUpperCase()}</div>
                  {renderProjectGraphic(project.image)}
                  
                  {/* Micro tech overlays */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-widest">{projData.metrics}</span>
                  </div>
                </div>

                {/* Text content details */}
                <div>
                  <div className="flex justify-between items-center gap-4 mb-2">
                    <h3 className="text-xl font-bold font-display text-white tracking-tight group-hover:text-[#c3a165] transition-colors">
                      {projData.title}
                    </h3>
                    <span className="text-[9px] font-mono text-zinc-600 border border-zinc-900 px-2 py-0.5 rounded-none uppercase">
                      {project.category}
                    </span>
                  </div>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {projData.description}
                  </p>

                  {/* Tag clouds */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-zinc-950 text-[9px] font-mono tracking-wider text-zinc-500 rounded-none border border-white/[0.02]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action layout bar and analysis triggers */}
                <div className="flex justify-between items-center pt-4 border-t border-white/[0.04]">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-2 text-[10px] font-mono text-[#c3a165] hover:text-[#ff3b30] uppercase tracking-widest cursor-pointer group/btn focus:outline-none"
                  >
                    <Info size={12} className="transition-transform group-hover/btn:scale-110" />
                    {t.projects.analysisBtn}
                  </button>

                  <div className="flex items-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-400 hover:text-white transition-colors"
                        title="Source blueprints"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-400 hover:text-white transition-colors"
                        title="Live deployment stream"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Embedded Project Deep Architectural Spec Sheet Modal */}
      {selectedProject && (() => {
        const selectedProjData = t.projects.items[selectedProject.id] || {
          title: selectedProject.title,
          description: selectedProject.description,
          features: selectedProject.features,
          metrics: selectedProject.metrics
        };
        
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="glass-panel w-full max-w-2xl overflow-hidden relative rounded-none flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="p-6 border-b border-white/[0.08] flex justify-between items-center bg-zinc-950">
                <div className="flex items-center gap-3">
                  <Cpu size={18} className="text-[#ff3b30]" />
                  <div>
                    <h4 className="text-sm font-bold font-display uppercase tracking-widest text-white leading-none">
                      {t.projects.specSheetTitle}: {selectedProjData.title.toUpperCase()}
                    </h4>
                    <span className="text-[9px] font-mono text-zinc-500 mt-1 block">
                      {t.projects.specSheetReg}: BLU-{selectedProject.id.toUpperCase()}-01
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable specs */}
              <div className="p-6 sm:p-8 overflow-y-auto font-mono text-xs text-zinc-330 space-y-6">
                <div>
                  <span className="text-[9px] text-[#c3a165] uppercase tracking-widest block mb-1">
                    {t.projects.specSheetSynopsis}
                  </span>
                  <p className="font-sans leading-relaxed text-zinc-400 text-sm">
                    {selectedProjData.description}
                  </p>
                </div>

                <div>
                  <span className="text-[9px] text-[#c3a165] uppercase tracking-widest block mb-3">
                    {t.projects.specSheetCore}
                  </span>
                  <ul className="space-y-4">
                    {selectedProjData.features.map((feature: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 bg-zinc-950/60 p-3 border border-white/[0.02]">
                        <span className="text-[#ff3b30] mt-0.5 shrink-0">◇</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/[0.05]">
                  <div>
                    <span className="text-[9px] text-zinc-550 block">{t.projects.measuredMetric}</span>
                    <span className="text-sm font-bold text-emerald-400">{selectedProjData.metrics || 'HIGH PASS'}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-550 block">{t.projects.tagClassifier}</span>
                    <span className="text-zinc-450 text-xs font-semibold uppercase">{selectedProject.category} DEV ENVIRONMENT</span>
                  </div>
                </div>
              </div>

              {/* Footer triggers */}
              <div className="p-6 border-t border-white/[0.08] flex justify-end gap-4 bg-zinc-950">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-[10px] font-bold tracking-wider py-1.5 px-4 text-zinc-440 hover:text-white cursor-pointer"
                >
                  {t.projects.dismissBtn}
                </button>
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white text-black font-semibold text-[10px] tracking-widest uppercase py-2.5 px-5 flex items-center gap-2 hover:bg-zinc-200 transition-all rounded-none"
                  >
                    {t.projects.viewCodeBtn} <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
