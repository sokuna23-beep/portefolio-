import { Cpu, Terminal, Play, Settings, Compass, Layers, ShieldCheck, HeartPulse } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function BentoProfile() {
  const [cpuFreq, setCpuFreq] = useState(1200);
  const [activeTab, setActiveTab] = useState<'stack' | 'philosophy' | 'system'>('stack');
  const { language, t } = useLanguage();
  
  // Simulate active real-time registers for embedded system block
  const [registers, setRegisters] = useState<string[]>([
    '0x00: EAX=0F2A3F9C',
    '0x04: EBX=00000102',
    '0x08: ECX=7FFF89AA',
    '0x0C: PC =0x080483C0'
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate fluctuating clock frequency and registers for embedded systems display
      setCpuFreq(prev => Math.floor(1180 + Math.random() * 40));
      setRegisters([
        `0x00: EAX=${Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase().padStart(8, '0')}`,
        '0x04: EBX=00000102',
        `0x08: ECX=${Math.floor(Math.random() * 0xFFFFFF).toString(16).toUpperCase().padStart(8, '0')}`,
        `0x0C: PC =0x0804${Math.floor(0x8100 + Math.random() * 0xFF).toString(16).toUpperCase()}`
      ]);
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="profile" className="py-24 px-6 sm:px-12 md:px-24 bg-[#09090b] relative border-t border-b border-white/[0.03]">
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex items-center gap-4 mb-2">
          <div className="w-6 h-[1px] bg-[#ff3b30]" />
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.profile.tag}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight mb-16">
          {t.profile.title}
        </h2>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Large Card: Core Identity & Professional Philosophy */}
          <div className="md:col-span-2 glass-panel p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-zinc-850/20 ambient-glow rounded-full pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-start mb-8">
                <span className="px-3 py-1 bg-white/[0.03] border border-white/[0.08] text-[9px] font-mono tracking-widest text-[#c3a165] uppercase">
                  {t.profile.philLabel}
                </span>
                <span className="text-zinc-650 font-mono text-[10px]">{t.profile.philNo}</span>
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-white mb-6 leading-tight">
                {t.profile.philQuote}
              </h3>
              
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                {t.profile.philParagraph}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t border-white/[0.05]">
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{t.profile.osChoice}</span>
                <span className="text-xs font-semibold text-white tracking-wider mt-1 block">{t.profile.osVal}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{t.profile.compileEngine}</span>
                <span className="text-xs font-semibold text-white tracking-wider mt-1 block">{t.profile.compileVal}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{t.profile.entRepCode}</span>
                <span className="text-xs font-semibold text-[#ff3b30] tracking-wider mt-1 block">{t.profile.entRepVal}</span>
              </div>
            </div>
          </div>

          {/* Interactive Card: The Low-Level C & Embedded Core */}
          <div className="glass-panel p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#ff3b30]/5 rounded-full ambient-glow pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="px-3 py-1 bg-[#ff3b30]/10 border border-[#ff3b30]/25 text-[9px] font-mono tracking-widest text-[#ff3b30] uppercase">
                  {t.profile.embTag}
                </span>
                <Cpu size={16} className="text-zinc-500 group-hover:text-white transition-colors" />
              </div>

              <h4 className="text-lg font-bold font-display text-white mb-3">{t.profile.embTitle}</h4>
              <p className="text-zinc-400 text-xs leading-relaxed mb-6">
                {t.profile.embDesc}
              </p>
            </div>

            {/* Embedded simulation display panels */}
            <div className="bg-black/80 border border-white/[0.05] p-4 rounded-none font-mono text-[10px]">
              <div className="flex justify-between border-b border-white/[0.05] pb-2 mb-2 text-zinc-500">
                <span>{t.profile.embLiveStream}</span>
                <span className="text-[#ff3b30]">{(cpuFreq/1000).toFixed(2)} GHZ</span>
              </div>
              <ul className="space-y-1 text-zinc-300">
                {registers.map((reg, idx) => (
                  <li key={idx} className="hover:text-white transition-colors">{reg}</li>
                ))}
              </ul>
              <div className="mt-2 text-[9px] text-[#c3a165] flex items-center gap-1.5 pt-1 border-t border-white/[0.03]">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff3b30] animate-pulse"></span>
                {t.profile.embDmaHandler}
              </div>
            </div>
          </div>

          {/* Interactive Card: Flutter UI Engineering Frame representation */}
          <div className="glass-panel p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-zinc-800/10 rounded-full ambient-glow pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="px-3 py-1 bg-[#c3a165]/10 border border-[#c3a165]/20 text-[9px] font-mono tracking-widest text-[#c3a165] uppercase">
                  {t.profile.flutterTag}
                </span>
                <Layers size={16} className="text-zinc-500" />
              </div>

              <h4 className="text-lg font-bold font-display text-white mb-3">{t.profile.flutterTitle}</h4>
              <p className="text-zinc-400 text-xs leading-relaxed mb-6">
                {t.profile.flutterDesc}
              </p>
            </div>

            {/* Visual representation of a widget hierarchy tree */}
            <div className="bg-zinc-950 border border-white/[0.05] p-4 rounded-none font-mono text-[10px] text-zinc-400">
              <div className="text-zinc-650 mb-2 border-b border-white/[0.03] pb-1.5">{t.profile.flutterInspector}</div>
              <div className="text-white"> MaterialApp</div>
              <div className="pl-3 text-white">└─ AuthShieldProvider</div>
              <div className="pl-6 text-zinc-350">   └─ ShellWrapper <span className="text-[#ff3b30]">(FluidLayout)</span></div>
              <div className="pl-9 text-zinc-500">      ├─ FloatingNav (Floating)</div>
              <div className="pl-9 text-zinc-400">      └─ EmbeddedMonitor</div>
              <div className="mt-3 text-[9px] text-emerald-500">{t.profile.flutterVsync}</div>
            </div>
          </div>

          {/* Interactive Card: Linux OS Power User & Shell scripting */}
          <div className="glass-panel p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-10 right-10 w-36 h-36 bg-zinc-800/10 rounded-full ambient-glow pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="px-3 py-1 bg-white/[0.03] border border-white/[0.08] text-[9px] font-mono tracking-widest text-zinc-400 uppercase">
                  {t.profile.linuxTag}
                </span>
                <Terminal size={16} className="text-zinc-500" />
              </div>

              <h4 className="text-lg font-bold font-display text-white mb-3">{t.profile.linuxTitle}</h4>
              <p className="text-zinc-400 text-xs leading-relaxed mb-6">
                {t.profile.linuxDesc}
              </p>
            </div>

            {/* Simulated Unix shell monitor */}
            <div className="bg-neutral-950 p-4 border border-white/[0.05] font-mono text-[10px]">
              <div className="text-zinc-500 mb-1">$ neofetch --minimal</div>
              <div className="text-white"><span className="text-[#ff3b30]">OS:</span> Debian GNU/Linux stable</div>
              <div className="text-white"><span className="text-[#ff3b30]">Shell:</span> zsh + custom environment</div>
              <div className="text-white"><span className="text-[#ff3b30]">Terminal:</span> Alacritty C-Built</div>
              <div className="text-white"><span className="text-[#ff3b30]">Kernel:</span> 6.12.18-toptune-rt</div>
            </div>
          </div>

          {/* Large Card: Tech Entrepreneurship, Founders Mindset */}
          <div className="md:col-span-2 glass-panel p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-zinc-900/10 rounded-full ambient-glow pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-start mb-8">
                <span className="px-3 py-1 bg-[#c3a165]/10 border border-[#c3a165]/20 text-[9px] font-mono tracking-widest text-[#c3a165] uppercase">
                  {t.profile.entTag}
                </span>
                <span className="text-zinc-650 font-mono text-[10px]">STRATEGIC FOCUS</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-display font-medium text-white mb-4">
                {t.profile.entTitle}
              </h3>
              
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                {t.profile.entDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.05]">
              <div className="flex items-start gap-2.5">
                <Compass size={16} className="text-[#ff3b30] mt-0.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider">{t.profile.ideTitle1}</h5>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{t.profile.ideDesc1}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Settings size={16} className="text-[#ff3b30] mt-0.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider">{t.profile.ideTitle2}</h5>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{t.profile.ideDesc2}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-[#ff3b30] mt-0.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider">{t.profile.ideTitle3}</h5>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{t.profile.ideDesc3}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
