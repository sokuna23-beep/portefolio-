import { useState, ReactNode } from 'react';
import { Cpu, Terminal, Layers, Code, GitBranch, Github, Globe, Layout, Star, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TechnologySpec {
  name: string;
  category: 'core' | 'frontend' | 'system' | 'workflow';
  icon: ReactNode;
  level: string;
  useCase: string;
  specText: string;
  glowColor: string; // Tailwind/CSS glow-accent color configuration
  externalUrl?: string;
}

export default function TechStack() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const technologies: TechnologySpec[] = [
    {
      name: 'C Programming',
      category: 'system',
      icon: <Cpu className="w-6 h-6" />,
      level: 'Advanced / Native',
      useCase: 'Low-latency firmware, custom emulators & kernel modules',
      specText: 'Direct pointer manipulations, manual paging, ISA binary decoders',
      glowColor: 'rgba(195,161,101,0.15)' // Luxury gold
    },
    {
      name: 'Flutter & Dart',
      category: 'core',
      icon: <Layers className="w-6 h-6" />,
      level: 'Professional',
      useCase: 'Reactive real-time multi-platform mobile apps',
      specText: 'Encapsulated Bloc architectures, custom state routers, Hive db storage',
      glowColor: 'rgba(255,255,255,0.08)' // Ethereal white
    },
    {
      name: 'Embedded Linux',
      category: 'system',
      icon: <Terminal className="w-6 h-6" />,
      level: 'Advanced Core',
      useCase: 'Kernel scheduler tuning, bash/zsh automation, workspace setup',
      specText: 'Customized minimal window layouts, CPU schedulers, hardened packages',
      glowColor: 'rgba(255,59,48,0.12)' // Luxury red
    },
    {
      name: 'JavaScript (ES6+)',
      category: 'frontend',
      icon: <Code className="w-6 h-6" />,
      level: 'Professional',
      useCase: 'Interactive client features, asynchronous rendering engines',
      specText: 'Functional reactive pipelines, performance-optimized micro-frontends',
      glowColor: 'rgba(195,161,101,0.12)'
    },
    {
      name: 'HTML5 Semantic',
      category: 'frontend',
      icon: <Globe className="w-6 h-6" />,
      level: 'Expert Mastery',
      useCase: 'High-fidelity accessible web document structure',
      specText: 'Strict compliance layouts, microformats metadata, SEO-first structures',
      glowColor: 'rgba(255,255,255,0.06)'
    },
    {
      name: 'CSS3 / Tailwind v4',
      category: 'frontend',
      icon: <Layout className="w-6 h-6" />,
      level: 'Expert Mastery',
      useCase: 'Fluid responsive bento structures, micro-interactions, hardware acceleration',
      specText: 'Dynamic CSS properties, hardware-rendered layout triggers, custom shaders',
      glowColor: 'rgba(255,59,48,0.08)'
    },
    {
      name: 'Git Versioning',
      category: 'workflow',
      icon: <GitBranch className="w-6 h-6" />,
      level: 'Advanced Flow',
      useCase: 'Atomic commitment architectures, code integration staging paths',
      specText: 'Multi-branch staging rebase, clear commit structure control models',
      glowColor: 'rgba(195,161,101,0.1)',
      externalUrl: 'https://github.com/sokuna23-beep'
    },
    {
      name: 'GitHub Hubs',
      category: 'workflow',
      icon: <Github className="w-6 h-6" />,
      level: 'Advanced Flow',
      useCase: 'Secure remote blueprints repository deployment & review pipelines',
      specText: 'Encrypted action flows, automation deploy routines, team pull gates',
      glowColor: 'rgba(255,255,255,0.08)',
      externalUrl: 'https://github.com/sokuna23-beep'
    }
  ];

  return (
    <section id="tech-stack" className="py-24 px-6 sm:px-12 md:px-24 bg-[#050505] relative overflow-hidden border-b border-white/[0.04]">
      {/* Moving decorative grid element background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Block */}
        <div className="flex items-center gap-4 mb-2">
          <div className="w-6 h-[1px] bg-white/40" />
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.techStack.tag}</span>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight">
              {t.techStack.title}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mt-3 font-light font-sans">
              {t.techStack.subtitle}
            </p>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] border border-white/[0.05] rounded-full select-none">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">{t.techStack.badge}</span>
          </div>
        </div>

        {/* Grid and Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => {
            const isHovered = hoveredIndex === index;
            const techData = t.techStack.techKeys[tech.name] || {
              level: tech.level,
              useCase: tech.useCase,
              specText: tech.specText
            };
            
            const CardComponent = tech.externalUrl ? 'a' : 'div';
            
            return (
              <CardComponent
                key={tech.name}
                href={tech.externalUrl}
                target={tech.externalUrl ? "_blank" : undefined}
                rel={tech.externalUrl ? "noreferrer" : undefined}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`glass-panel p-6 relative flex flex-col justify-between min-h-[295px] h-auto pb-6 overflow-hidden select-none rounded-none group transition-all duration-300 block ${
                  tech.externalUrl ? 'cursor-pointer hover:border-white/30' : 'cursor-default'
                }`}
                style={{
                  boxShadow: isHovered 
                    ? `0 15px 35px -5px ${tech.glowColor}, inset 0 0 12px rgba(255,255,255,0.02)` 
                    : 'none',
                  borderColor: isHovered 
                    ? 'rgba(255, 255, 255, 0.25)' 
                    : 'rgba(255, 255, 255, 0.08)',
                  transform: isHovered ? 'translateY(-4px)' : 'none'
                }}
              >
                {/* Background glowing dynamic light */}
                <div 
                  className="absolute -right-20 -top-20 w-44 h-44 rounded-full transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${tech.glowColor} 0%, transparent 70%)`,
                    opacity: isHovered ? 1 : 0.4
                  }}
                />

                {/* Top content */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div 
                      className="p-3 bg-white/[0.02] border border-white/[0.08] text-white transition-colors duration-300"
                      style={{
                        borderColor: isHovered ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.08)',
                        color: isHovered ? '#c3a165' : '#ffffff'
                      }}
                    >
                      {tech.icon}
                    </div>
                    <span className="text-[8px] font-mono tracking-widest text-[#c3a165] uppercase px-2.5 py-1 bg-white/[0.02] border border-white/[0.04]">
                      {techData.level}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-white tracking-tight mb-2 flex items-center gap-1.5">
                    {tech.name}
                    {tech.externalUrl && (
                      <span className="inline-flex items-center gap-0.5 text-[7.5px] font-mono px-2 py-0.5 bg-[#c3a165]/10 border border-[#c3a165]/30 text-[#c3a165] rounded-full uppercase tracking-wider">
                        Live ↗
                      </span>
                    )}
                  </h3>

                  <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2 mb-4 font-sans font-light">
                    {techData.useCase}
                  </p>
                </div>

                {/* Interactive specification bottom tier */}
                <div className="pt-4 border-t border-white/[0.04] flex flex-col">
                  <span className="text-[8px] font-mono tracking-widest text-zinc-550 uppercase mb-1">
                    {tech.externalUrl ? "LIEN EN DIRECT :" : t.techStack.specLabel}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 line-clamp-1 group-hover:text-white transition-colors">
                    {tech.externalUrl ? "github.com/sokuna23-beep" : techData.specText}
                  </span>
                </div>
              </CardComponent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
