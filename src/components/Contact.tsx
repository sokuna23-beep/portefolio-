import { useState, FormEvent } from 'react';
import { Send, Copy, Mail, MapPin, ShieldCheck, RefreshCw, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('recruitment');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [transmissionLogs, setTransmissionLogs] = useState<string[]>([]);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('gmourtala22@gmail.com');
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);
    setTransmissionLogs([
      t.contact.logs.log1,
      t.contact.logs.log2,
    ]);

    let step = 0;
    const steps = [
      t.contact.logs.log3,
      t.contact.logs.log4,
      t.contact.logs.log5,
      t.contact.logs.log6 + ' TX-' + Math.floor(Math.random() * 0xFFFFFF).toString(16).toUpperCase()
    ];

    const loadLogs = setInterval(() => {
      if (step < steps.length) {
        setTransmissionLogs(prev => [...prev, steps[step]]);
        step++;
      } else {
        clearInterval(loadLogs);
        setIsSending(false);
        setIsSent(true);
        // Clear standard forms
        setName('');
        setEmail('');
        setMessage('');
      }
    }, 600);
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-12 md:px-24 bg-black relative overflow-hidden">
      {/* Light halo accent */}
      <div className="absolute bottom-0 right-0 w-[40%] h-[40%] ambient-glow bg-[#ff3b30]/3 pointer-events-none rounded-full" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-6 h-[1px] bg-[#ff3b30]" />
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#c3a165] uppercase">{t.contact.tag}</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-4">
          
          {/* Column 1: Info coordinates */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight leading-none mb-6">
                {t.contact.title}
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                {t.contact.paragraph}
              </p>
            </div>

            {/* Visual coordinates cards list */}
            <div className="space-y-4">
              {/* Email direct copy */}
              <div className="bg-zinc-950/80 p-4 border border-white/[0.04] flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#ff3b30]" />
                  <div>
                    <span className="block text-[8px] font-mono text-zinc-500 uppercase">{t.contact.directMail}</span>
                    <span className="text-xs font-semibold text-white">gmourtala22@gmail.com</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="text-zinc-500 hover:text-white transition-colors cursor-pointer text-[10px] uppercase font-mono p-1 border border-white/[0.02] hover:bg-white/[0.02]"
                  title="Copy email to clipboard"
                >
                  {copySuccess ? t.contact.copied : <Copy size={12} />}
                </button>
              </div>

              {/* Phone coordinate */}
              <div className="bg-zinc-950/80 p-4 border border-white/[0.04] flex items-center gap-3">
                <Phone size={16} className="text-[#ff3b30]" />
                <div>
                  <span className="block text-[8px] font-mono text-zinc-500 uppercase">TELEPHONE / WHATSAPP</span>
                  <span className="text-xs font-semibold text-white">+221 764644597</span>
                </div>
              </div>

              {/* Direct coordinates location mapping */}
              <div className="bg-zinc-950/80 p-4 border border-white/[0.04] flex items-center gap-3">
                <MapPin size={16} className="text-[#ff3b30]" />
                <div>
                  <span className="block text-[8px] font-mono text-zinc-500 uppercase">{t.contact.coreBase}</span>
                  <span className="text-xs font-semibold text-white">{t.contact.dakarSenegal}</span>
                </div>
              </div>

              {/* Digital Node Status Info */}
              <div className="bg-zinc-950/40 p-4 border border-[#c3a165]/10 flex items-center gap-3">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c3a165] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c3a165]"></span>
                </span>
                <div>
                  <span className="block text-[8px] font-mono text-zinc-500 uppercase">{t.contact.workLoad}</span>
                  <span className="text-xs font-semibold text-[#c3a165]">{t.contact.workLoadReady}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Form submission framework */}
          <div className="lg:col-span-3">
            <div className="glass-panel p-8 rounded-none relative">
              
              {isSent ? (
                /* Success encrypted screen */
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display text-white">{t.contact.transSecured}</h3>
                    <p className="text-xs text-zinc-400 mt-2 max-w-sm mx-auto">{t.contact.transSuccessDetail}</p>
                  </div>
                  {/* Print custom logs list output */}
                  <div className="bg-black text-[10px] font-mono text-left p-4 max-w-sm mx-auto border border-white/[0.04] space-y-1.5 text-[#c3a165]">
                    {transmissionLogs.map((log, i) => (
                      <div key={i}>&gt; {log}</div>
                    ))}
                  </div>
                  <button
                    onClick={() => setIsSent(false)}
                    className="mt-6 border border-white/20 text-white hover:border-white font-mono text-[9px] uppercase tracking-widest px-5 py-2.5 cursor-pointer rounded-none"
                  >
                    {t.contact.sendAltBtn}
                  </button>
                </div>
              ) : (
                /* Unsubmitted contact payload form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase block">{t.contact.formLabelId}</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.formPlaceholderId}
                        className="w-full bg-zinc-950 border border-white/[0.06] focus:border-[#ff3b30] outline-none text-white text-xs p-3 font-sans transition-all placeholder:text-zinc-650 rounded-none focus:outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase block">{t.contact.formLabelMail}</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@address.com"
                        className="w-full bg-zinc-950 border border-white/[0.06] focus:border-[#ff3b30] outline-none text-white text-xs p-3 font-sans transition-all placeholder:text-zinc-650 rounded-none focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase block">{t.contact.formLabelType}</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/[0.06] focus:border-[#ff3b30] outline-none text-white text-xs p-3 font-mono transition-all rounded-none focus:outline-none"
                    >
                      <option value="recruitment">{t.contact.formTypeRec}</option>
                      <option value="startup">{t.contact.formTypeStart}</option>
                      <option value="freelance">{t.contact.formTypeFree}</option>
                      <option value="other">{t.contact.formTypeOther}</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase block">{t.contact.formLabelMsg}</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.formPlaceholderMsg}
                      className="w-full bg-zinc-950 border border-white/[0.06] focus:border-[#ff3b30] outline-none text-white text-xs p-3 font-sans transition-all placeholder:text-zinc-650 resize-none rounded-none focus:outline-none"
                    />
                  </div>

                  {isSending ? (
                    <div className="bg-black/80 border border-[#c3a165]/20 p-4 font-mono text-[9px] text-[#c3a165] space-y-1">
                      {transmissionLogs.map((log, i) => (
                        <div key={i}>&gt; {log}</div>
                      ))}
                      <div className="flex items-center gap-1.5 pt-2 mt-2 border-t border-white/[0.02]">
                        <RefreshCw size={10} className="animate-spin" />
                        {t.contact.transSecuring}
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-center">
                      <button
                        type="submit"
                        className="w-full sm:w-auto sm:px-10 bg-white hover:bg-neutral-200 text-black font-bold text-xs font-display tracking-widest uppercase py-4 cursor-pointer transition-all flex items-center justify-center gap-2 rounded-none"
                      >
                        {t.contact.submitBtn} <Send size={11} />
                      </button>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
