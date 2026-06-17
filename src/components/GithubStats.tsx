import { useState, useEffect } from 'react';
import { Github, GitCommit, Star, GitPullRequest, Activity, Code, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function GithubStats() {
  const [activeTab, setActiveTab] = useState<'graph' | 'languages'>('graph');
  const { t } = useLanguage();
  
  // Custom generated commit grid showing last 18 weeks (highly responsive for mobile screen spacing)
  // Each record represents a week of 7 days (0 to 4 commits per day for visual texture)
  const commitWeeks = [
    [1, 2, 0, 4, 3, 2, 0],
    [0, 1, 3, 2, 1, 0, 3],
    [2, 0, 1, 0, 4, 2, 1],
    [3, 2, 1, 3, 1, 0, 2],
    [1, 0, 0, 2, 3, 1, 4],
    [0, 2, 4, 1, 0, 3, 1],
    [3, 3, 1, 2, 2, 1, 0],
    [2, 1, 0, 3, 4, 2, 3],
    [1, 0, 2, 1, 1, 0, 1],
    [4, 2, 3, 4, 2, 1, 3],
    [3, 1, 0, 2, 1, 3, 0],
    [0, 2, 3, 1, 0, 4, 1],
    [1, 3, 2, 0, 3, 2, 2],
    [2, 4, 1, 3, 1, 0, 3],
    [0, 1, 2, 1, 4, 2, 1],
    [3, 2, 0, 4, 3, 1, 2],
    [2, 0, 3, 1, 2, 0, 3],
    [4, 3, 2, 4, 2, 3, 4]
  ];

  const getColorClass = (value: number) => {
    switch (value) {
      case 0: return 'bg-zinc-900 border-white/[0.01]';
      case 1: return 'bg-[#c3a165]/10 border-[#c3a165]/20';
      case 2: return 'bg-[#c3a165]/30 border-[#c3a165]/40';
      case 3: return 'bg-[#c3a165]/60 border-[#c3a165]/70';
      case 4: return 'bg-[#c3a165] border-white/20';
      default: return 'bg-zinc-900';
    }
  };

  const getDayLabel = (idx: number) => {
    const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return labels[idx];
  };

  const languages = [
    { name: 'C Programming', percentage: 42, color: '#ff3b30' },
    { name: 'Dart / Flutter', percentage: 31, color: '#c3a165' },
    { name: 'TypeScript / React', percentage: 20, color: '#ffffff' },
    { name: 'Shell / Makefile', percentage: 7, color: '#55555d' }
  ];

  return (
    <section id="github-stats" className="py-24 px-6 sm:px-12 md:px-24 bg-black relative border-b border-white/[0.03]">
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Element */}
        <div className="flex items-center gap-4 mb-2">
          <div className="w-6 h-[1px] bg-[#ff3b30]" />
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.github.tag}</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight">
              {t.github.title}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mt-3 font-light font-sans">
              {t.github.subtitle}
            </p>
          </div>

          <a
            href="https://github.com/sokuna23-beep"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-center gap-2.5 border border-white/[0.1] hover:border-white text-white text-[10px] font-bold tracking-widest uppercase py-3 px-6 transition-all duration-200 hover:bg-white hover:text-black cursor-pointer rounded-full"
          >
            <Github size={14} className="group-hover:scale-110 transition-transform" />
            {t.github.connectBtn}
          </a>
        </div>

        {/* Global numeric stats grids */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-panel p-6 bg-zinc-950/20 border-white/[0.08] flex items-center gap-4">
            <div className="p-3 bg-white/[0.02] border border-white/[0.05] text-[#c3a165]">
              <GitCommit size={18} />
            </div>
            <div>
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-wider">{t.github.commits}</span>
              <span className="text-xl sm:text-2xl font-bold font-display text-white mt-1 block">1,230+</span>
            </div>
          </div>

          <div className="glass-panel p-6 bg-zinc-950/20 border-white/[0.08] flex items-center gap-4">
            <div className="p-3 bg-white/[0.02] border border-white/[0.05] text-[#ff3b30]">
              <Activity size={18} />
            </div>
            <div>
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-wider">{t.github.streak}</span>
              <span className="text-xl sm:text-2xl font-bold font-display text-white mt-1 block">35 DAYS</span>
            </div>
          </div>

          <div className="glass-panel p-6 bg-zinc-950/20 border-white/[0.08] flex items-center gap-4">
            <div className="p-3 bg-white/[0.02] border border-white/[0.05] text-white">
              <Star size={18} />
            </div>
            <div>
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-wider">{t.github.stars}</span>
              <span className="text-xl sm:text-2xl font-bold font-display text-white mt-1 block">42 STARS</span>
            </div>
          </div>

          <div className="glass-panel p-6 bg-zinc-950/20 border-white/[0.08] flex items-center gap-4">
            <div className="p-3 bg-white/[0.02] border border-white/[0.05] text-[#c3a165]">
              <GitPullRequest size={18} />
            </div>
            <div>
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-wider">{t.github.prMerged}</span>
              <span className="text-xl sm:text-2xl font-bold font-display text-white mt-1 block">84 MERGED</span>
            </div>
          </div>
        </div>

        {/* Primary Interactive Interface Block (Graph vs Languages) */}
        <div className="glass-panel p-6 sm:p-8 border-white/[0.08]">
          <div className="flex gap-4 border-b border-white/[0.05] pb-4 mb-6">
            <button
              onClick={() => setActiveTab('graph')}
              className={`text-[10px] font-mono uppercase tracking-widest pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === 'graph' ? 'border-[#ff3b30] text-white font-semibold' : 'border-transparent text-zinc-550 hover:text-white'
              }`}
            >
              [ {t.github.timelineTab} ]
            </button>
            <button
              onClick={() => setActiveTab('languages')}
              className={`text-[10px] font-mono uppercase tracking-widest pb-1 border-b-2 transition-all cursor-pointer ${
                activeTab === 'languages' ? 'border-[#ff3b30] text-white font-semibold' : 'border-transparent text-zinc-550 hover:text-white'
              }`}
            >
              [ {t.github.languageTab} ]
            </button>
          </div>

          {activeTab === 'graph' ? (
            <div className="space-y-6">
              {/* Responsive Container handling horizontal layouts cleanly without scrolling */}
              <div id="github-graph" className="w-[100%] overflow-x-auto select-none no-scrollbar">
                <div className="min-w-[620px] flex flex-col gap-1.5 pb-2">
                  <div className="flex text-[9px] font-mono text-zinc-500 mb-1 pl-8">
                    <span className="w-[50px] shrink-0 text-left">Feb</span>
                    <span className="w-[50px] shrink-0 text-left">Mar</span>
                    <span className="w-[50px] shrink-0 text-left">Apr</span>
                    <span className="w-[50px] shrink-0 text-left">May</span>
                    <span className="w-[50px] shrink-0 text-left">Jun</span>
                    <span className="w-[50px] shrink-0 text-left">Jul</span>
                    <span className="w-[50px] shrink-0 text-left">Aug</span>
                    <span className="w-[50px] shrink-0 text-left">Sep</span>
                    <span className="w-[50px] shrink-0 text-left">Oct</span>
                    <span className="w-[50px] shrink-0 text-left">Nov</span>
                  </div>

                  {Array.from({ length: 7 }).map((_, dayIdx) => (
                    <div key={dayIdx} className="flex items-center gap-1.5">
                      {/* Day labels columns */}
                      <span className="w-8 text-[9px] font-mono text-zinc-655 tracking-wider">
                        {dayIdx % 2 === 1 ? getDayLabel(dayIdx) : ''}
                      </span>

                      {/* Contribution squares rows */}
                      <div className="flex gap-1.5">
                        {commitWeeks.map((week, weekIdx) => {
                          const val = week[dayIdx];
                          return (
                            <div
                              key={weekIdx}
                              className={`w-4 h-4 rounded-[2px] border transition-all duration-300 hover:scale-[1.2] hover:border-white/50 ${getColorClass(val)}`}
                              title={`Activity Weight: ${val}/4`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend keys bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.04] text-[10px] font-mono text-zinc-500">
                <div className="flex items-center gap-2 flex-wrap">
                  <span>{t.github.lessActive}</span>
                  <div className="w-3.5 h-3.5 rounded-[2px] bg-zinc-900 border border-white/[0.01]" />
                  <div className="w-3.5 h-3.5 rounded-[2px] bg-[#c3a165]/10 border border-[#c3a165]/20" />
                  <div className="w-3.5 h-3.5 rounded-[2px] bg-[#c3a165]/30 border border-[#c3a165]/40" />
                  <div className="w-3.5 h-3.5 rounded-[2px] bg-[#c3a165]/60 border border-[#c3a165]/70" />
                  <div className="w-3.5 h-3.5 rounded-[2px] bg-[#c3a165] border border-white/20" />
                  <span>{t.github.moreActive}</span>
                </div>
                <div>
                  {t.github.recordedIn}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-4">
                {languages.map((lang) => (
                  <div key={lang.name} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-white flex items-center gap-2 flex-wrap sm:flex-nowrap">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: lang.color }} />
                        {lang.name}
                      </span>
                      <span className="text-[#c3a165] font-semibold">{lang.percentage}% Share</span>
                    </div>
                    {/* Progress track */}
                    <div className="h-2 bg-zinc-900 border border-white/[0.03] overflow-hidden rounded-none">
                      <div
                        className="h-full transition-all duration-700 ease-out"
                        style={{
                          width: `${lang.percentage}%`,
                          backgroundColor: lang.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Extra informational metrics details */}
              <div className="p-4 bg-zinc-950/60 border border-white/[0.03] text-[10px] font-mono text-zinc-400 leading-relaxed flex items-center gap-3">
                <Cpu size={16} className="text-[#ff3b30] shrink-0" />
                <span>{t.github.compilerDetails}</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
