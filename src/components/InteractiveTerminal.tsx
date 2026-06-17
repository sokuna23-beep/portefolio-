import { useState, useEffect, useRef, FormEvent } from 'react';
import { TerminalLog } from '../types';
import { Terminal, ShieldAlert, CheckCircle2, RefreshCw, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function InteractiveTerminal() {
  const [logs, setLogs] = useState<TerminalLog[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [isCompiling, setIsCompiling] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { language, t } = useLanguage();

  // Initialize terminal startup logs
  useEffect(() => {
    setLogs([
      { text: 'Mourtala Secure OS Terminal v0.98a', type: 'system' },
      { text: language === 'fr' ? 'Validation de la matrice des registres... OK' : 'Initializing register matrix validation... OK', type: 'success' },
      { text: language === 'fr' ? 'Connecté sur canal virtuel de communication sécurisé.' : 'Connected to local host interface on standard secure pipe.', type: 'system' },
      { text: language === 'fr' ? 'Tapez "help" ou cliquez ci-dessous pour lancer une simulation.' : 'Type "help" or click the buttons below to begin decryption procedures.', type: 'output' }
    ]);
  }, [language]);

  // Auto-scroll to bottom of logs on update
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs, isCompiling]);

  // Click handler to run a quick trigger button
  const handleCommandTrigger = (cmd: string) => {
    executeCommand(cmd);
  };

  const executeCommand = (command: string) => {
    const rawCmd = command.trim();
    if (!rawCmd) return;

    const cmdLower = rawCmd.toLowerCase();
    const newLogs = [...logs, { text: `$ ${rawCmd}`, type: 'input' as const }];

    // Trigger dummy gcc compilation flow
    if (cmdLower === 'gcc' || cmdLower === 'c_run' || cmdLower === 'compile') {
      setIsCompiling(true);
      setLogs([...newLogs, { text: t.terminal.commands.gccStart, type: 'system' }]);
      
      let step = 0;
      const compileSteps = [
        { text: t.terminal.commands.gccS1, type: 'output' as const },
        { text: t.terminal.commands.gccS2, type: 'output' as const },
        { text: t.terminal.commands.gccS3, type: 'output' as const },
        { text: t.terminal.commands.gccS4, type: 'success' as const },
        { text: t.terminal.commands.gccS5, type: 'system' as const },
        { text: t.terminal.commands.gccS6, type: 'output' as const },
        { text: t.terminal.commands.gccS7, type: 'success' as const },
        { text: t.terminal.commands.gccS8, type: 'output' as const },
        { text: t.terminal.commands.gccS9, type: 'output' as const },
        { text: t.terminal.commands.gccS10, type: 'output' as const },
        { text: t.terminal.commands.gccS11, type: 'success' as const },
        { text: t.terminal.commands.gccS12, type: 'output' as const },
        { text: t.terminal.commands.systemReportMsg, type: 'success' as const }
      ];

      const interval = setInterval(() => {
        if (step < compileSteps.length) {
          setLogs(prev => [...prev, compileSteps[step]]);
          step++;
        } else {
          clearInterval(interval);
          setIsCompiling(false);
        }
      }, 400);
      return;
    }

    let response: TerminalLog[] = [];

    switch (cmdLower) {
      case 'help':
        response = [
          { text: t.terminal.commands.helpHeader, type: 'system' },
          { text: '  about     - ' + (language === 'fr' ? 'Présente mon parcours et mes objectifs' : 'Explains my operator background & current tracks'), type: 'output' },
          { text: '  skills    - ' + (language === 'fr' ? 'Visualise mes compétences et niveaux' : 'Visualizes my low-level skills mapped in active levels'), type: 'output' },
          { text: '  c_run     - ' + (language === 'fr' ? 'Compile et lance le programme C virtuel' : 'Compile and run the integrated real-time micro-C system simulation'), type: 'output' },
          { text: '  clear     - ' + (language === 'fr' ? 'Efface l\'écran du terminal' : 'Wipes current logs console screen'), type: 'output' },
          { text: '  contact   - ' + (language === 'fr' ? 'Canaux sécurisés pour me contacter' : 'High-contrast secure details to reach my workspace'), type: 'output' }
        ];
        break;

      case 'about':
        response = [
          { text: t.terminal.commands.aboutTitle, type: 'success' },
          { text: '  ' + (language === 'fr' ? 'Développeur : Mourtala Gueye' : 'Developer: Mourtala Gueye'), type: 'output' },
          { text: '  ' + (language === 'fr' ? 'Grade : Chercheur / Étudiant en Informatique' : 'Class: Computer Science Undergrad'), type: 'output' },
          { text: '  ' + (language === 'fr' ? 'Spécialités : Architectures bas-niveau & applications mobiles' : 'Orientation: Low-Latency Systems Architect & Tech Explorer'), type: 'output' },
          { text: '  ' + (language === 'fr' ? 'Crédo : Concevoir des systèmes fiables générant de la valeur commerciale' : 'Ethos: I specialize in writing clean C architectures and Flutter clients to create actual consumer value.'), type: 'output' },
          { text: '  ' + (language === 'fr' ? 'Thèmes : Modules noyaux Linux, schedulers microcontrôleurs RTOS' : 'Current study vectors: Linux Kernel custom drivers and RTOS scheduler mechanics.'), type: 'output' }
        ];
        break;

      case 'skills':
        response = [
          { text: t.terminal.commands.skillsTitle, type: 'success' },
          { text: '  [C Programming/GCC]   ████████████████████ 95% (' + (language === 'fr' ? 'Avancé' : 'Advanced Vectors') + ')', type: 'output' },
          { text: '  [Flutter/Dart mobile] ██████████████████░░ 88% (' + (language === 'fr' ? 'Bloc et Canevas' : 'Bloc & Canvas Rendering') + ')', type: 'output' },
          { text: '  [Embedded Systems]    █████████████████░░░ 85% (' + (language === 'fr' ? 'Registres SPI/I2C' : 'SPI/I2C Registers') + ')', type: 'output' },
          { text: '  [Linux Kernel Admin]  ████████████████░░░░ 80% (' + (language === 'fr' ? 'Administration & Tuning' : 'Shell automation/Tuning') + ')', type: 'output' },
          { text: '  [Web Stack Design]    ██████████████████░░ 90% (' + (language === 'fr' ? 'Tailwind v4 / TS' : 'TypeScript/Tailwind v4') + ')', type: 'output' }
        ];
        break;

      case 'contact':
        response = [
          { text: t.terminal.commands.contactHeader, type: 'success' },
          { text: '  Email coordinate: gmourtala22@gmail.com', type: 'output' },
          { text: '  Telephone node: +221 764644597', type: 'output' },
          { text: '  Github node: https://github.com/sokuna23-beep', type: 'output' },
          { text: '  LinkedIn node: https://linkedin.com/in/mourtala-gueye-2aba1a413', type: 'output' },
          { text: '  ' + (language === 'fr' ? 'Le système est en ligne pour expéditions de mails directs.' : 'System operational for instant mail triggers.'), type: 'output' }
        ];
        break;

      case 'clear':
        setLogs([]);
        return;

      default:
        response = [
          { text: language === 'fr' ? `Commande introuvable: "${rawCmd}". Tapez "help" ou utilisez les raccourcis.` : `Command not found: "${rawCmd}". Type "help" or click the nodes below to begin diagnostic triggers.`, type: 'error' }
        ];
    }

    setLogs([...newLogs, ...response]);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isCompiling) return;
    executeCommand(inputVal);
    setInputVal('');
  };

  return (
    <section id="terminal" className="py-24 px-6 sm:px-12 md:px-24 bg-[#070708] relative">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-6 h-[1px] bg-[#ff3b30]" />
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.terminal.tag}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight mb-6">
          {t.terminal.title}
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl mb-12">
          {t.terminal.subtitle}
        </p>

        {/* Terminal frame Container */}
        <div className="glass-panel w-full overflow-hidden flex flex-col h-[480px] bg-black/95 border border-white/[0.08]" onClick={() => inputRef.current?.focus()}>
          {/* Top terminal tab header bar */}
          <div className="bg-zinc-950 p-4 border-b border-white/[0.05] flex justify-between items-center select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff3b30] inline-block opacity-80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#c3a165] inline-block opacity-80" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 inline-block opacity-80" />
              <span className="ml-2 font-mono text-[10px] text-zinc-500 tracking-wider flex items-center gap-2">
                <Terminal size={10} className="text-[#ff3b30]" />
                {t.terminal.tabSub}
              </span>
            </div>
            <div className="text-[9px] font-mono text-zinc-650 flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              {t.terminal.securedSession}
            </div>
          </div>

          {/* Terminal log panel */}
          <div className="flex-1 p-6 overflow-y-auto space-y-3 font-mono text-xs text-zinc-300">
            {logs.map((log, idx) => {
              let textClass = 'text-zinc-300';
              if (log.type === 'input') textClass = 'text-white font-semibold';
              if (log.type === 'success') textClass = 'text-emerald-400';
              if (log.type === 'error') textClass = 'text-[#ff3b30] font-medium';
              if (log.type === 'system') textClass = 'text-[#c3a165]';

              return (
                <div key={idx} className={`${textClass} leading-relaxed whitespace-pre-wrap`}>
                  {log.text}
                </div>
              );
            })}

            {isCompiling && (
              <div className="flex items-center gap-2 text-[#c3a165]">
                <RefreshCw size={12} className="animate-spin" />
                <span>{t.terminal.compilingMsg}</span>
              </div>
            )}
            <div ref={terminalEndRef} />
          </div>

          {/* Bottom terminal form field input */}
          <form onSubmit={handleFormSubmit} className="bg-zinc-950 border-t border-white/[0.05] p-4 flex items-center">
            <span className="font-mono text-xs text-[#ff3b30] mr-2 flex items-center select-none">
              m_gueye@debian:~#
            </span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              disabled={isCompiling}
              className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-white font-mono text-xs focus:outline-none"
              placeholder={t.terminal.placeholder}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-label="Terminal command prompt"
            />
          </form>
        </div>

        {/* Rapid Shortcuts badges to ensure mobile UX excellence */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest mr-2 flex items-center">
            {t.terminal.shortcutsLabel}
          </span>
          <button
            onClick={() => handleCommandTrigger('about')}
            className="px-3.5 py-1.5 bg-zinc-950 border border-white/[0.05] hover:border-[#c3a165]/50 hover:bg-zinc-900 text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-[#c3a165] transition-all cursor-pointer rounded-none"
          >
            cat about_me.txt
          </button>
          <button
            onClick={() => handleCommandTrigger('skills')}
            className="px-3.5 py-1.5 bg-zinc-950 border border-white/[0.05] hover:border-[#c3a165]/50 hover:bg-zinc-900 text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-[#c3a165] transition-all cursor-pointer rounded-none"
          >
            ./skills_audit.sh
          </button>
          <button
            onClick={() => handleCommandTrigger('c_run')}
            className="px-3.5 py-1.5 bg-black border border-[#ff3b30]/30 hover:border-[#ff3b30] hover:bg-[#ff3b30]/5 text-[10px] font-mono uppercase tracking-widest text-[#ff3b30] transition-all cursor-pointer rounded-none flex items-center gap-1.5"
          >
            <RefreshCw size={9} className="animate-spin-slow" />
            gcc -o main main.c && ./main
          </button>
          <button
            onClick={() => handleCommandTrigger('contact')}
            className="px-3.5 py-1.5 bg-zinc-950 border border-white/[0.05] hover:border-[#c3a165]/50 hover:bg-zinc-900 text-[10px] font-mono uppercase tracking-widest text-zinc-400 hover:text-[#c3a165] transition-all cursor-pointer rounded-none"
          >
            echo $EMAIL
          </button>
        </div>
      </div>
    </section>
  );
}
