import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BentoProfile from './components/BentoProfile';
import TechStack from './components/TechStack';
import Services from './components/Services';
import Projects from './components/Projects';
import GithubStats from './components/GithubStats';
import InteractiveTerminal from './components/InteractiveTerminal';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import WaterfallBackground from './components/WaterfallBackground';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  // Smooth sliding to target nodes
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 110;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setActiveSection('home');
  };

  // Intersection observer to automatically highlight current viewport segment on the menu bar
  useEffect(() => {
    const sections = ['home', 'profile', 'services', 'projects', 'github-stats', 'terminal', 'experience', 'contact'];
    
    const handleScrollObserver = () => {
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollObserver);
    return () => window.removeEventListener('scroll', handleScrollObserver);
  }, []);

  return (
    <div id="portfolio-app-root" className="luxury-bg-wave min-h-screen text-zinc-100 flex flex-col selection:bg-[#ff3b30] selection:text-white">
      {/* Dynamic luxury Waterfall stream background */}
      <WaterfallBackground />

      {/* Decorative luxury mesh overlay lines across the page for elite structural rhythm */}
      <div className="fixed inset-y-0 left-6 sm:left-12 md:left-24 w-[1px] bg-white/[0.01] pointer-events-none z-10" />
      <div className="fixed inset-y-0 right-6 sm:right-12 md:right-24 w-[1px] bg-white/[0.01] pointer-events-none z-10" />

      {/* Header element */}
      <Header
        activeSection={activeSection}
        onNavClick={scrollToSection}
        onOpenCvModal={() => setIsCvModalOpen(true)}
      />

      {/* Main Sections */}
      <main className="flex-1">
        <Hero
          onScrollToSection={scrollToSection}
          onOpenCvModal={() => setIsCvModalOpen(true)}
        />
        
        <BentoProfile />
        
        <TechStack />
        
        <Services />
        
        <Projects />
        
        <GithubStats />
        
        <InteractiveTerminal />
        
        <Experience />
        
        <Contact />
      </main>

      {/* Footer element */}
      <Footer onScrollToTop={scrollToTop} />

      {/* Career Blueprint modal overlay */}
      {isCvModalOpen && (
        <ResumeModal onClose={() => setIsCvModalOpen(false)} />
      )}
    </div>
  );
}
