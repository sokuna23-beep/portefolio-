import { ArrowUp, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer id="app-footer" className="bg-black py-12 px-6 sm:px-12 md:px-24 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-500 font-mono text-[10px]">
        
        {/* Brand layout copyright details */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <svg
            className="w-5 h-5 text-zinc-650"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="3" y="3" width="7" height="5" />
            <rect x="14" y="3" width="7" height="5" />
            <rect x="3" y="11" width="11" height="5" />
            <rect x="18" y="11" width="3" height="5" />
            <rect x="3" y="19" width="3" height="5" />
            <rect x="10" y="19" width="11" height="5" />
          </svg>
          <div>
            <span className="text-zinc-300 font-semibold uppercase tracking-wider block">Mourtala Gueye</span>
            <span className="mt-0.5 block">&copy; {currentYear} // {t.footer.copyrightText}</span>
          </div>
        </div>

        {/* Dynamic status tags */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="uppercase text-[9px] tracking-widest text-[#c3a165]">{t.footer.verifiedStatus}</span>
          </div>
          <span className="text-zinc-850">|</span>
          <div className="flex items-center gap-2">
            <Terminal size={12} className="text-zinc-600" />
            <span className="uppercase text-[9px] tracking-widest text-zinc-400">{t.footer.locLabel}</span>
          </div>
        </div>

        {/* Back to top click behavior layout */}
        <button
          onClick={onScrollToTop}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-300 uppercase tracking-widest cursor-pointer focus:outline-none"
          title="Return back to top"
        >
          {t.footer.backToTop}
          <span className="p-1.5 bg-zinc-950 border border-white/[0.05] rounded-none group hover:border-white transition-all">
            <ArrowUp size={11} className="group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </button>
      </div>
    </footer>
  );
}
