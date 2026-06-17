import { X, Printer, Copy, FileText, Mail, MapPin, Globe, Phone } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface ResumeModalProps {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const { t, language } = useLanguage();
  const [copySuccess, setCopySuccess] = useState(false);

  // Trigger standard window print action
  const handlePrint = () => {
    window.print();
  };

  const handleCopyRawTxt = () => {
    const rawTextFr = `
MOURTALA GUEYE - DEVELOPPEUR LOGICIEL & INGENIEUR SYSTEMES
Email: gmourtala22@gmail.com | Ville : Dakar, Sénégal
GitHub: https://github.com/sokuna23-beep | Portfolio : Activé et Sécurisé

RESUME PROFESSIONNEL
Étudiant chercheur en Informatique spécialisé dans le développement logiciel de performance, intégrant le code bas-niveau, l'administration de terminaux Unix/Linux et le développement d'applications mobiles Flutter performantes. Déterminé à fournir des solutions robustes à haute valeur commerciale et technique.

COMPETENCES TECHNIQUES CLÉS
- Langages système : C (Avancé, gestion de mémoire, pointeurs), Dart, C++, Assembleur, TypeScript
- Multi-Plateformes : Flutter (Bloc, Clean Architecture, caches locaux), React, Node, WebSockets
- Administration OS : Systèmes GNU/Linux (Tuning CPU, scripts d'automatisation, configurations de processeurs)
- Matériel & Firmware : STM32/ESP32, protocoles de bus SPI, I2C, USART, multitâches RTOS

PROJETS MAJEURS INTEGRÉS
1. AeroShield IoT Gateway (Systèmes Embarqués/C)
   Passerelle d'automatisation solaire. Consommation au repos réduite de 40 %, interruptions directes de registres.
2. Client Dakar Transit (Flutter/Dart)
   Supervision cartographique de flottes à Dakar. 120 FPS stables, caches indexés Hive persistants.
3. Émulateur CoreKernel VM (C99)
   Émulateur de processeur virtuel 16 bits. Empreinte de mémoire vive < 2,4 Mo.

FORMATION ACADEMIQUE
Licence en développement d'applications web, mobiles et gaming (2022 - En Cours)
Université Numérique Cheikh Hamidou Kane (UN-CHK), Dakar, Sénégal
Matières dominantes : structures de données robustes, noyaux système, compilation et micro-architectures.
    `;

    const rawTextEn = `
MOURTALA GUEYE - SOFTWARE DEVELOPER & SYSTEMS ENGINEER
Email: gmourtala22@gmail.com | Location: Dakar, Senegal
GitHub: https://github.com/sokuna23-beep | Portfolio: Active Secured Web

PROFESSIONAL SUMMARY
Highly structured Computer Science specialist and developer mastering low-latency software starting from silicon layers up to modern client architectures. Expertly combining C programming rigor, linux customized environments, and multi-platform mobile architectures in Flutter to deploy reliable digital assets. Dedicated to engineering solutions targeting hardware-driven systems and scalable SaaS applications.

TECHNICAL SKILLS & CORE COMPETENCIES
- Core Languages: C (Advanced C99, Memory Layouts, Pointer Mechanics), Dart, C++, Assembly (x86/ARM), TypeScript
- Multi-Platform Systems: Flutter (Bloc, Clean Architecture, Canvas Rendering), React.js, Node.js, Express
- Operating Systems: GNU/Linux (Arch/Debian kernel optimizations, Shell scripting, custom window layouts)
- Hardware & Embedded: Microcontrollers (STM32/ESP32 register mappings, SPI, I2C, USART integration, RTOS task triggers, DMA queues)

SELECTED ENGINEERING PROJECT BLUEPRINTS
1. AeroShield IoT Gateway (Embedded Systems/C)
   Runs a secure tailored Linux kernel with custom optimized C drivers to track solar array metrics with direct GPIO registry mapping.
   - Core achievement: -40% idle power consumption, robust hardware verification loops.

2. Dakar Transit Logistics Client (Flutter/Dart)
   A premium logistics fleet management tracking mobile framework with local-first file caching and custom 120FPS route coordinate rendering maps.
   - Core achievement: Zero performance latency in SQLite/Hive streaming databases under multi-threaded loads.

3. CoreKernel Virtual Machine Instruction Emulator (C99)
   Custom 16-bit sandbox environment processor written to decode assembly compile-streams in insulated thread pools.
   - Core achievement: Memory footprint < 2.4MB payload with built-in step debugger.

EDUCATION
B.Sc. in Web, Mobile & Gaming Applications Development Candidate (2022 - Present)
Cheikh Hamidou Kane Digital University (UN-CHK), Dakar, Senegal
Key Focus: Algorithmic Complexity, CPU & ISA Designs, Compiler construction, Operating System core kernels, Real-Time Hardware networking.
    `;

    const rawText = language === 'fr' ? rawTextFr : rawTextEn;
    navigator.clipboard.writeText(rawText);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md print:bg-white print:p-0">
      <div className="glass-panel w-full max-w-4xl bg-zinc-950 border border-white/[0.08] flex flex-col h-[90vh] print:h-auto print:border-none print:bg-white print:text-black rounded-none">
        
        {/* Modal Controls header - Hidden on print */}
        <div className="p-4 sm:p-6 border-b border-white/[0.06] bg-zinc-950 flex flex-wrap justify-between items-center gap-4 print:hidden">
          <div className="flex items-center gap-3">
            <FileText className="text-[#ff3b30]" size={18} />
            <div>
              <h3 className="text-sm font-bold font-display uppercase tracking-widest text-white leading-none">
                Interactive Career Blueprint
              </h3>
              <span className="text-[9px] font-mono text-zinc-500 mt-1 block">{t.resume.A4Warning}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyRawTxt}
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-mono text-[9px] uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all border border-white/[0.03]"
            >
              <Copy size={11} />
              {copySuccess ? t.resume.btnCopying : t.resume.btnCopy}
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-white hover:bg-neutral-200 text-black font-semibold text-[9px] uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all"
            >
              <Printer size={11} className="text-[#ff3b30]" />
              {t.resume.btnSave}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-white/[0.02] cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Scrollable canvas container */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-12 print:overflow-visible print:p-0 bg-neutral-980 print:bg-white text-zinc-200 print:text-black bg-zinc-950 transition-colors">
          <div className="max-w-3xl mx-auto space-y-8 print:space-y-6">
            
            {/* CV Header */}
            <div className="border-b border-white/[0.08] print:border-neutral-300 pb-6 text-center sm:text-left flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div>
                <h1 className="text-3xl font-bold font-display text-white print:text-black tracking-tight uppercase">
                  Mourtala Gueye
                </h1>
                <p className="text-xs font-mono text-[#c3a165] print:text-neutral-700 uppercase tracking-widest mt-1">
                  {t.resume.cvSubtitle}
                </p>
              </div>
              
              <div className="space-y-1 font-mono text-[10px] sm:text-right text-zinc-400 print:text-neutral-600">
                <div className="flex sm:justify-end items-center gap-2">
                  <Mail size={10} className="text-[#ff3b30] print:text-red-600" />
                  <span>gmourtala22@gmail.com</span>
                </div>
                <div className="flex sm:justify-end items-center gap-2">
                  <Phone size={10} className="text-[#ff3b30] print:text-red-600" />
                  <span>+221 764644597</span>
                </div>
                <div className="flex sm:justify-end items-center gap-2">
                  <MapPin size={10} className="text-[#ff3b30] print:text-red-600" />
                  <span>Dakar, Senegal</span>
                </div>
                <div className="flex sm:justify-end items-center gap-2">
                  <Globe size={10} className="text-[#ff3b30] print:text-red-600" />
                  <span>GitHub: sokuna23-beep</span>
                </div>
              </div>
            </div>

            {/* Synopsis Summary */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c3a165] print:text-neutral-800 border-b border-white/[0.03] print:border-neutral-200 pb-1 flex items-center gap-2">
                <span className="text-[#ff3b30] print:text-red-600">▪</span> {t.resume.trajectoryTitle}
              </h2>
              <p className="text-xs sm:text-sm font-sans text-zinc-400 print:text-neutral-700 leading-relaxed font-light">
                {language === 'fr' ? (
                  "Étudiant chercheur en Informatique spécialisé dans le développement logiciel de performance, maîtrisant le code bas-niveau, l'administration système et la liaison avec les plateformes applicatives. Synthèse de structures C déterministes et clients mobiles modernes pour concevoir des produits à forte valeur technologique."
                ) : (
                  "Highly structured Computer Science specialist and developer mastering low-latency software starting from silicon layers up to modern client architectures. Expertly combining C programming rigor, linux customized environments, and multi-platform mobile architectures in Flutter to deploy reliable digital assets. Dedicated to engineering solutions targeting hardware-driven systems and scalable SaaS applications."
                )}
              </p>
            </div>

            {/* Core Capability Technical Matrices */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c3a165] print:text-neutral-800 border-b border-white/[0.03] print:border-neutral-200 pb-1 flex items-center gap-2">
                <span className="text-[#ff3b30] print:text-red-600">▪</span> {t.resume.capabilityTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="bg-zinc-950 print:bg-neutral-50 p-3 border border-white/[0.04] print:border-neutral-100 space-y-1">
                  <span className="text-[10px] font-bold text-white print:text-black block mb-1">{t.resume.matrixSystem}</span>
                  <div className="text-zinc-400 print:text-neutral-600">
                    <strong className="text-[#c3a165] print:text-neutral-800">{t.resume.skillsTable.cProg}:</strong> {t.resume.skillsTable.cProgDetail}
                  </div>
                  <div className="text-zinc-400 print:text-neutral-600">
                    <strong className="text-[#c3a165] print:text-neutral-800">{t.resume.skillsTable.hardwareCpp}:</strong> {t.resume.skillsTable.hardwareCppDetail}
                  </div>
                  <div className="text-zinc-400 print:text-neutral-600">
                    <strong className="text-[#c3a165] print:text-neutral-800">{t.resume.skillsTable.compilerOs}:</strong> {t.resume.skillsTable.compilerOsDetail}
                  </div>
                </div>
                
                <div className="bg-zinc-950 print:bg-neutral-50 p-3 border border-white/[0.04] print:border-neutral-100 space-y-1">
                  <span className="text-[10px] font-bold text-white print:text-black block mb-1">{t.resume.matrixApplication}</span>
                  <div className="text-zinc-400 print:text-neutral-600">
                    <strong className="text-[#c3a165] print:text-neutral-800">{t.resume.skillsTable.flutterMobile}:</strong> {t.resume.skillsTable.flutterMobileDetail}
                  </div>
                  <div className="text-zinc-400 print:text-neutral-600">
                    <strong className="text-[#c3a165] print:text-neutral-800">{t.resume.skillsTable.fullstackWeb}:</strong> {t.resume.skillsTable.fullstackWebDetail}
                  </div>
                  <div className="text-zinc-400 print:text-neutral-600">
                    <strong className="text-[#c3a165] print:text-neutral-800">{t.resume.skillsTable.arch}:</strong> {t.resume.skillsTable.archDetail}
                  </div>
                </div>
              </div>
            </div>

            {/* Target Blueprints list */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c3a165] print:text-neutral-800 border-b border-white/[0.03] print:border-neutral-200 pb-1 flex items-center gap-2">
                <span className="text-[#ff3b30] print:text-red-600">▪</span> {t.resume.selectedBlueprintTitle}
              </h2>
              
              <div className="space-y-4 font-mono text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-white print:text-black text-xs">
                    <span>{language === 'fr' ? 'Passerelle IoT AeroShield' : 'AeroShield Industrial IoT Gateway'}</span>
                    <span className="text-[#ff3b30] print:text-red-600">{language === 'fr' ? '-40% d\'Énergie au repos' : '-40% Idle Power usage'}</span>
                  </div>
                  <p className="font-sans text-zinc-400 print:text-neutral-700 text-xs font-light">
                    {language === 'fr' ? (
                      "Conception d'une passerelle d'acquisition de données pour parcs solaires. Programmation de drivers C directs mappés sur registres GPIO et gestion optimale des buffers circulaires Flash."
                    ) : (
                      "Engineered gateway to extract solar array metrics. Linked custom optimized C drivers using direct GPIO register layouts and SPI bus circular flash buffer pools securely."
                    )}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-white print:text-black text-xs">
                    <span>{language === 'fr' ? 'Client Dakar Transit' : 'Dakar Transit Logistics Fleet Client'}</span>
                    <span className="text-[#ff3b30] print:text-red-600">{language === 'fr' ? 'Rendu fluide 120 FPS' : '120FPS Rendering V-Sync'}</span>
                  </div>
                  <p className="font-sans text-zinc-400 print:text-neutral-700 text-xs font-light">
                    {language === 'fr' ? (
                      "Application de supervision logistique d'expédition dakarois. Intégration de flux réactifs BLoC, caches asynchrones sur base Hive indexée et tracé cartographique lissé."
                    ) : (
                      "Built transport tracking app using Flutter and Bloc architecture. Configured real-time custom coordinate line interpolation on canvases with encrypted Hive storage."
                    )}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-white print:text-black text-xs">
                    <span>{language === 'fr' ? 'Émulateur de Machine Virtuelle ANSI C99' : 'ANSI C99 Virtual Machine Emulator'}</span>
                    <span className="text-[#ff3b30] print:text-red-600">{language === 'fr' ? '< 2.4 Mo en exécution' : '<2.4MB Memory Uptime'}</span>
                  </div>
                  <p className="font-sans text-zinc-400 print:text-neutral-700 text-xs font-light">
                    {language === 'fr' ? (
                      "Machine virtuelle isolée décodant des flux de paquets binaires via un jeu d'instructions configuré manuellement sous ANSI C99 avec debogage pas-à-pas intégré."
                    ) : (
                      "Bespoke 16-bit sandbox environment emulator designed to parse compiled binary streams from insulated thread pools using an integrated debugger."
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Milestones Education info */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c3a165] print:text-neutral-800 border-b border-white/[0.03] print:border-neutral-200 pb-1 flex items-center gap-2">
                <span className="text-[#ff3b30] print:text-red-600">▪</span> {t.resume.academicTitle}
              </h2>
              <div className="font-mono text-xs space-y-2">
                <div className="flex flex-wrap justify-between font-bold text-white print:text-black">
                  <span>{language === 'fr' ? "Licence en développement d'applications web, mobiles et gaming" : "B.Sc. in Web, Mobile & Gaming Applications Development"}</span>
                  <span className="text-zinc-400 print:text-neutral-600 font-semibold text-[10px]">{language === 'fr' ? '2022 — EN COURS' : '2022 — PRESENT'}</span>
                </div>
                <div className="text-[#c3a165] print:text-neutral-700 text-[10px]">
                  {language === 'fr' ? "Université Numérique Cheikh Hamidou Kane (UN-CHK), Sénégal" : "Cheikh Hamidou Kane Digital University (UN-CHK), Senegal"}
                </div>
                <p className="font-sans text-zinc-400 print:text-neutral-700 text-xs font-light mt-1">
                  {t.resume.academicFocus}
                </p>
              </div>
            </div>

            {/* Professional Certifications / Self-Directed */}
            <div className="space-y-3 print:pt-4">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#c3a165] print:text-neutral-800 border-b border-white/[0.03] print:border-neutral-200 pb-1 flex items-center gap-2">
                <span className="text-[#ff3b30] print:text-red-600">▪</span> {t.resume.achievementTitle}
              </h2>
              <ul className="list-disc pl-4 text-xs font-sans text-zinc-400 print:text-neutral-700 space-y-1.5 font-light">
                {t.resume.achievementItems.map((item, id) => (
                  <li key={id}>{item}</li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
