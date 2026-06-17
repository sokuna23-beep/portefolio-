import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  onOpenCvModal: () => void;
}

export default function Header({ onNavClick, activeSection, onOpenCvModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, id: 'home' },
    { label: t.nav.profile, id: 'profile' },
    { label: t.nav.services, id: 'services' },
    { label: t.nav.projects, id: 'projects' },
    { label: t.nav.stats, id: 'github-stats' },
    { label: t.nav.terminal, id: 'terminal' },
    { label: t.nav.milestones, id: 'experience' },
    { label: t.nav.contact, id: 'contact' }
  ];

  const handleNavItemClick = (id: string) => {
    onNavClick(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-app-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-white/[0.08] py-3 shadow-lg'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-12 flex justify-between items-center gap-2 sm:gap-4 md:gap-8">
        {/* Geometric Bricks Logo representing modern modular engineering */}
        <button
          id="logo-home-btn"
          onClick={() => handleNavItemClick('home')}
          className="flex items-center gap-2 sm:gap-3 group focus:outline-none cursor-pointer min-w-0 shrink-0"
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 xl:w-8 xl:h-8 text-white transition-transform duration-500 group-hover:rotate-180 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Bricks layout from mockup image */}
            <rect x="3" y="3" width="7" height="5" />
            <rect x="14" y="3" width="7" height="5" />
            <rect x="3" y="11" width="11" height="5" />
            <rect x="18" y="11" width="3" height="5" />
            <rect x="3" y="19" width="3" height="5" />
            <rect x="10" y="19" width="11" height="5" />
          </svg>
          <div className="text-left font-display min-w-0">
            <span className="block text-xs sm:text-sm lg:text-xs xl:text-sm font-bold tracking-[0.1em] sm:tracking-widest text-white leading-none truncate">
              MOURTALA GUEYE
            </span>
            <span className="block text-[8px] sm:text-[9px] lg:text-[7.5px] xl:text-[9px] font-mono tracking-wider sm:tracking-widest text-[#ff3b30] mt-0.5 sm:mt-1 uppercase truncate opacity-90">
              ENG. SPEC. EMBEDDED
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center lg:gap-3.5 xl:gap-6 2xl:gap-8 justify-center min-w-0">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavItemClick(item.id)}
              className={`text-[9px] xl:text-[10px] 2xl:text-xs font-semibold tracking-wider xl:tracking-widest uppercase transition-colors duration-200 relative py-1.5 cursor-pointer hover:text-white shrink-0 ${
                activeSection === item.id ? 'text-white font-bold' : 'text-zinc-400'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#ff3b30]" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Language Switcher & Interactive CV Button */}
        <div id="desktop-language-switcher-group" className="hidden lg:flex items-center lg:gap-3 xl:gap-4 shrink-0">
          {/* Professional Selector */}
          <div className="flex items-center bg-zinc-900/80 p-0.5 border border-white/[0.08] rounded-full">
            <button
              onClick={() => setLanguage('fr')}
              className={`px-2 py-1 text-[8px] xl:text-[9px] font-mono font-semibold tracking-wider uppercase rounded-full transition-all cursor-pointer flex items-center gap-0.5 xl:gap-1 ${
                language === 'fr'
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>🇫🇷</span> FR
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 text-[8px] xl:text-[9px] font-mono font-semibold tracking-wider uppercase rounded-full transition-all cursor-pointer flex items-center gap-0.5 xl:gap-1 ${
                language === 'en'
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>🇺🇸</span> EN
            </button>
          </div>

          <button
            id="download-cv-btn"
            onClick={onOpenCvModal}
            className="border border-white/60 hover:border-white text-[9px] xl:text-[10px] font-bold font-display tracking-widest uppercase py-2 px-3 xl:py-2.5 xl:px-5 transition-all duration-200 hover:bg-white hover:text-black cursor-pointer rounded-full active:scale-[0.98] shrink-0"
          >
            {t.nav.cvLong}
          </button>
        </div>

        {/* Mobile menu triggers */}
        <div className="flex items-center gap-1.5 sm:gap-3 lg:hidden shrink-0">
          {/* Compact Mobile Language Swapper */}
          <button
            id="mobile-language-inline-swap"
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-zinc-900/80 border border-white/[0.08] rounded-full text-[9px] font-mono tracking-widest text-zinc-300 hover:text-white hover:border-white transition-all cursor-pointer"
          >
            {language === 'fr' ? '🇫🇷 FR' : '🇺🇸 EN'}
          </button>

          <button
            id="mobile-cv-inline-btn"
            onClick={onOpenCvModal}
            className="hidden sm:inline-block border border-white/50 text-[9.5px] py-1.5 px-3 uppercase tracking-widest font-semibold cursor-pointer rounded-full text-zinc-300 hover:text-white hover:border-white transition-all"
          >
            {t.nav.cv}
          </button>
          
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-zinc-300 focus:outline-none cursor-pointer p-1"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={20} className="sm:size-[22px]" /> : <Menu size={20} className="sm:size-[22px]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden absolute top-full left-0 w-full bg-zinc-950/98 backdrop-blur-xl border-b border-white/[0.08] z-30 transition-all duration-350 shadow-2xl"
        >
          <nav className="flex flex-col p-5 sm:p-6 gap-3 sm:gap-4 max-h-[85vh] overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`text-left text-xs font-semibold tracking-wider uppercase py-2.5 border-b border-white/[0.03] ${
                  activeSection === item.id ? 'text-[#ff3b30] pl-2 border-l border-[#ff3b30]' : 'text-zinc-300'
                } transition-all duration-200`}
              >
                {item.label}
              </button>
            ))}
            
            {/* Inline selection toggles for language in mobile menu */}
            <div className="flex items-center justify-between pt-4 mt-1 border-t border-white/[0.04]">
              <span className="text-[9px] font-mono tracking-wider text-zinc-500 uppercase">
                {language === 'fr' ? 'LANGUE ACTIVE' : 'ACTIVE LANGUAGE'}
              </span>
              <div className="flex bg-zinc-900 border border-white/[0.08] rounded-full p-0.5">
                <button
                  onClick={() => setLanguage('fr')}
                  className={`px-3 py-1.5 text-[9px] font-mono font-bold tracking-wider uppercase rounded-full transition-all ${
                    language === 'fr' ? 'bg-white text-black' : 'text-zinc-400'
                  }`}
                >
                  🇫🇷 FR
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1.5 text-[9px] font-mono font-bold tracking-wider uppercase rounded-full transition-all ${
                    language === 'en' ? 'bg-white text-black' : 'text-zinc-400'
                  }`}
                >
                  🇺🇸 EN
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                onOpenCvModal();
                setIsMobileMenuOpen(false);
              }}
              className="mt-3 w-full bg-white text-black hover:bg-neutral-200 font-bold text-center text-[10px] tracking-widest py-3 uppercase transition-colors rounded-full"
            >
              {t.nav.cvLong}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

