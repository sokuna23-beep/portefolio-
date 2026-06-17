import { useEffect, useRef } from 'react';
import { Linkedin, Twitter, Github, Cpu, ArrowDown, ChevronRight, Sparkles, FileText, Globe, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenCvModal: () => void;
}

export default function Hero({ onScrollToSection, onOpenCvModal }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { language, t } = useLanguage();

  // Buttery-smooth lerped mouse parallax coordinates + physics
  useEffect(() => {
    let animationId: number;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: globalThis.MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // continuous frame rate render for smooth lag-follow inertia
    const updatePhysics = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      
      // Lerp adjustment (0.07 is super smooth inertia)
      currentX += dx * 0.07;
      currentY += dy * 0.07;

      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', `${currentX}px`);
        containerRef.current.style.setProperty('--mouse-y', `${currentY}px`);

        const rect = containerRef.current.getBoundingClientRect();
        const px = (currentX - rect.width / 2) / (rect.width / 2);
        const py = (currentY - rect.height / 2) / (rect.height / 2);

        containerRef.current.style.setProperty('--parallax-x', `${px}`);
        containerRef.current.style.setProperty('--parallax-y', `${py}`);
      }

      animationId = requestAnimationFrame(updatePhysics);
    };

    animationId = requestAnimationFrame(updatePhysics);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Framer-motion animation values
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 18,
      },
    },
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[105vh] flex flex-col justify-center items-start pt-32 pb-24 px-6 sm:px-12 md:px-24 overflow-hidden bg-[#050505] select-none"
    >
      {/* Absolute CSS embedded styles for luxury animations & sweep light beams */}
      <style>{`
        @keyframes luxury-glow-beam-1 {
          0% { transform: translate(-30%, -30%) rotate(0deg) scale(1); opacity: 0.2; }
          50% { transform: translate(15%, 25%) rotate(180deg) scale(1.15); opacity: 0.35; }
          100% { transform: translate(-30%, -30%) rotate(360deg) scale(1); opacity: 0.2; }
        }

        @keyframes luxury-glow-beam-2 {
          0% { transform: translate(30%, 20%) rotate(360deg) scale(1.1); opacity: 0.15; }
          50% { transform: translate(-10%, -15%) rotate(180deg) scale(0.9); opacity: 0.25; }
          100% { transform: translate(30%, 20%) rotate(0deg) scale(1.1); opacity: 0.15; }
        }

        @keyframes laser-sweep {
          0% { left: -150%; }
          50% { left: 150%; }
          100% { left: 150%; }
        }

        .ambient-beam-1 {
          animation: luxury-glow-beam-1 22s infinite ease-in-out;
        }

        .ambient-beam-2 {
          animation: luxury-glow-beam-2 28s infinite ease-in-out;
          filter: blur(140px);
        }

        .premium-laser {
          position: relative;
          overflow: hidden;
        }

        .premium-laser::after {
          content: '';
          position: absolute;
          top: 0;
          height: 100%;
          width: 50%;
          background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.08), transparent);
          transform: skewX(-25deg);
          animation: laser-sweep 8s infinite ease-in-out;
          pointer-events: none;
        }

        .interactive-magnetic {
          transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.2s ease;
        }

        .interactive-magnetic:hover {
          transform: translateY(-2px) scale(1.02);
        }
      `}</style>

      {/* Layer 0: Moving, ambient luxurious background light beams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Beam 1: Radiant golden sheen */}
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-[#c3a165]/[0.08] to-transparent ambient-beam-1 blend-screen" style={{ filter: 'blur(130px)' }} />
        
        {/* Beam 2: Ethereal silver white */}
        <div className="absolute bottom-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-gradient-to-br from-white/[0.04] to-transparent ambient-beam-2 blend-screen" />
      </div>

      {/* Layer 1: High fidelity static architectural spacing grid */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-40 transition-transform duration-500 ease-out"
        style={{
          transform: 'translate3d(calc(var(--parallax-x) * 20px), calc(var(--parallax-y) * 20px), 0)',
        }}
      >
        <div className="absolute inset-y-0 left-[12%] w-[1px] bg-white/[0.03]" />
        <div className="absolute inset-y-0 left-[50%] w-[1px] bg-white/[0.015]" />
        <div className="absolute inset-y-0 right-[15%] w-[1px] bg-white/[0.03]" />
        <div className="absolute h-[1px] left-0 right-0 top-[35%] bg-white/[0.015]" />
        <div className="absolute h-[1px] left-0 right-0 bottom-[25%] bg-white/[0.015]" />
        
        {/* Glow nodes at grid intersections */}
        <div className="absolute top-[35%] left-[12%] w-1.5 h-1.5 -translate-x-[3px] -translate-y-[3px] rounded-full bg-white/10" />
        <div className="absolute bottom-[25%] right-[15%] w-1.5 h-1.5 -translate-x-[3px] -translate-y-[3px] rounded-full bg-white/10" />
      </div>

      {/* Layer 2: Inertial smooth mouse tracking spotlight */}
      <div
        className="absolute pointer-events-none rounded-full w-[550px] h-[550px] bg-white/[0.02] mix-blend-screen transition-opacity duration-350 hidden md:block z-0"
        style={{
          left: 'calc(var(--mouse-x) - 275px)',
          top: 'calc(var(--mouse-y) - 275px)',
          filter: 'blur(110px)',
          transform: 'translateZ(0)',
        }}
      />

      {/* Main content centered with negative space, with soft counter-parallax for premium feeling */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl w-full flex flex-col justify-center h-full transition-transform duration-500 ease-out"
        style={{
          transform: 'translate3d(calc(var(--parallax-x) * -10px), calc(var(--parallax-y) * -10px), 0)',
        }}
      >
        {/* Tagline / Professional label */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
          <div className="flex h-1.5 w-1.5 relative">
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#c3a165] shadow-[0_0_8px_#c3a165]"></span>
          </div>
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.28em] text-[#c3a165] font-semibold uppercase">
            {t.hero.systemStatus}
          </span>
        </motion.div>

        {/* Big Premium Name block */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-[1px] bg-[#c3a165]/40 transition-all duration-300 group-hover:w-16" />
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-zinc-400">
              {t.hero.creatorTitle}
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold font-display text-white tracking-tight leading-[0.9] mt-3 select-none">
            {t.hero.title}
          </h1>
        </motion.div>

        {/* High performance dynamic focus sub-content */}
        <motion.div variants={itemVariants} className="mt-8 space-y-5 max-w-3xl">
          <h2 className="text-lg sm:text-xl md:text-2xl font-mono text-zinc-100 font-light flex flex-wrap items-center gap-y-2">
            <span className="hover:text-white transition-colors duration-200">{language === 'fr' ? 'Développement Web' : 'Web Development'}</span>
            <span className="text-zinc-650 mx-4 select-none">•</span>
            <span className="hover:text-white transition-colors duration-200">Flutter Mobile</span>
            <span className="text-zinc-650 mx-4 select-none">•</span>
            <span className="hover:text-white transition-colors duration-200">{language === 'fr' ? 'Systèmes Embarqués' : 'Embedded Systems'}</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-sans tracking-wide leading-relaxed font-light mt-3 max-w-2xl">
            {t.hero.description}
          </p>
        </motion.div>

        {/* Interactive modular design specs tags */}
        <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-2.5">
          {t.hero.tags.map((tag, i) => (
            <span
              key={i}
              className="px-4 py-1.5 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.15] text-[9px] font-mono uppercase tracking-widest text-zinc-350 rounded-full transition-all duration-200 focus:outline-none"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Call to actions - magnetic interactive styling */}
        <motion.div variants={itemVariants} className="mt-12 flex flex-wrap gap-4">
          <button
            id="hero-launch-terminal-btn"
            onClick={() => onScrollToSection('terminal')}
            className="group interactive-magnetic premium-laser flex items-center justify-center gap-3 bg-white hover:bg-neutral-100 text-black text-[10px] font-bold tracking-widest uppercase py-4 px-9 cursor-pointer transition-all duration-300 font-display rounded-full shrink-0 shadow-[0_4px_24px_rgba(255,255,255,0.06)]"
          >
            {t.hero.btnTerminal}
            <Cpu size={13} className="group-hover:rotate-45 transition-transform duration-300" />
          </button>
          
          <button
            id="hero-projects-btn"
            onClick={() => onScrollToSection('projects')}
            className="interactive-magnetic flex items-center justify-center gap-2 border border-white/[0.12] hover:border-white text-white text-[10px] font-bold tracking-widest uppercase py-4 px-9 cursor-pointer hover:bg-white/[0.03] transition-all duration-300 font-display rounded-full shrink-0"
          >
            {t.hero.btnProjects}
            <ChevronRight size={13} strokeWidth={2.5} />
          </button>

          <button
            id="hero-cv-btn"
            onClick={onOpenCvModal}
            className="interactive-magnetic flex items-center justify-center gap-2 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-[#c3a165]/20 hover:border-[#c3a165]/50 text-[#c3a165] text-[10px] font-bold tracking-widest uppercase py-4 px-9 cursor-pointer transition-all duration-300 font-display rounded-full shrink-0"
          >
            <FileText size={13} />
            {t.hero.btnCv}
          </button>
        </motion.div>

        {/* Premium footer grid social lineup & smooth decrypt scroll anchor */}
        <motion.div 
          variants={itemVariants} 
          className="mt-20 border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
        >
          <div className="flex items-center gap-5">
            <a
              href="https://linkedin.com/in/mourtala-gueye-2aba1a413"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-[#c3a165] hover:scale-110 transition-all py-2"
              title="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
            <span className="text-zinc-800 font-light select-none">/</span>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-[#c3a165] hover:scale-110 transition-all py-2"
              title="Twitter X Profile"
            >
              <Twitter size={16} />
            </a>
            <span className="text-zinc-800 font-light select-none">/</span>
            <a
              href="https://github.com/sokuna23-beep"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-white hover:scale-110 transition-all py-2"
              title="GitHub Account"
            >
              <Github size={16} />
            </a>
          </div>

          <button
            id="learn-more-scroller"
            onClick={() => onScrollToSection('profile')}
            className="flex items-center gap-3.5 group text-[10px] font-mono tracking-widest text-[#c3a165] uppercase cursor-pointer hover:text-white transition-colors duration-200"
          >
            {t.hero.scroller}
            <ArrowDown size={12} className="group-hover:translate-y-1.5 transition-transform text-[#ff3b30]" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
