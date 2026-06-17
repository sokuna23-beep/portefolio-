import { TimelineItem } from '../types';
import { Award, Calendar, GraduationCap, ChevronRight, Briefcase } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Experience() {
  const { t, language } = useLanguage();

  const experiencesList: TimelineItem[] = [
    {
      id: 'logistics-prod',
      year: language === 'fr' ? '2025 — EN COURS' : '2025 — PRESENT',
      role: t.experience.timeline['logistics-prod'].role,
      companyOrOrg: t.experience.timeline['logistics-prod'].companyOrOrg,
      description: t.experience.timeline['logistics-prod'].description,
      highlightTags: t.experience.timeline['logistics-prod'].highlightTags
    },
    {
      id: 'emb-research',
      year: '2024 — 2025',
      role: t.experience.timeline['emb-research'].role,
      companyOrOrg: t.experience.timeline['emb-research'].companyOrOrg,
      description: t.experience.timeline['emb-research'].description,
      highlightTags: t.experience.timeline['emb-research'].highlightTags
    },
    {
      id: 'freelance-is',
      year: '2023 — 2024',
      role: t.experience.timeline['freelance-is'].role,
      companyOrOrg: t.experience.timeline['freelance-is'].companyOrOrg,
      description: t.experience.timeline['freelance-is'].description,
      highlightTags: t.experience.timeline['freelance-is'].highlightTags
    },
    {
      id: 'academy-cs',
      year: language === 'fr' ? '2022 — EN COURS' : '2022 — PRESENT',
      role: t.experience.timeline['academy-cs'].role,
      companyOrOrg: t.experience.timeline['academy-cs'].companyOrOrg,
      description: t.experience.timeline['academy-cs'].description,
      highlightTags: t.experience.timeline['academy-cs'].highlightTags
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 sm:px-12 md:px-24 bg-[#09090b] relative border-t border-white/[0.03]">
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/[0.01] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-6 h-[1px] bg-[#ff3b30]" />
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.experience.tag}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight mb-16">
          {t.experience.title}
        </h2>

        {/* Timeline representation list */}
        <div className="relative border-l border-white/[0.05] pl-6 md:pl-10 space-y-12 ml-4">
          {experiencesList.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Bullet node custom design */}
              <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-neutral-950 border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:border-[#ff3b30] group-hover:scale-110">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-650 group-hover:bg-[#ff3b30] transition-colors" />
              </span>

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-8">
                {/* Year tag */}
                <div className="lg:col-span-1">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#c3a165] flex items-center gap-2">
                    <Calendar size={12} className="text-zinc-600" />
                    {exp.year}
                  </span>
                  <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mt-1">
                    {exp.id.startsWith('academy') ? (language === 'fr' ? 'Secteur Académique' : 'Academic Sector') : (language === 'fr' ? 'Secteur Ingénierie' : 'Engineering Sector')}
                  </div>
                </div>

                {/* Role and details */}
                <div className="lg:col-span-3 bg-zinc-950/[0.3] p-6 border border-white/[0.03] hover:border-white/[0.06] transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold font-display text-white group-hover:text-[#c3a165] transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-xs font-mono text-zinc-400 font-semibold uppercase px-2.5 py-0.5 bg-zinc-900 border border-white/[0.03]">
                      @{exp.companyOrOrg}
                    </span>
                  </div>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Highlights tag cloud */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.highlightTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-neutral-950 text-[9px] font-mono tracking-wider text-zinc-500 rounded-none border border-white/[0.02]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Academic honors box for extra trust */}
        <div className="mt-16 bg-[#0c0c0e] border border-white/[0.04] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/[0.03] border border-white/[0.08]">
              <Award className="text-[#ff3b30]" size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold font-display uppercase tracking-wider text-white">{t.experience.eduTitle}</h4>
              <p className="text-xs text-zinc-400 mt-1">{t.experience.eduDesc}</p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-[#c3a165] uppercase tracking-widest border-b border-[#c3a165]/30 pb-0.5">
            // {t.experience.eduVerified}
          </span>
        </div>
      </div>
    </section>
  );
}
