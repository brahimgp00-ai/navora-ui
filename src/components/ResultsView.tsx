import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

interface ResultsViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function ResultsView({ setActiveTab }: ResultsViewProps) {
  const { language, t, isRtl } = useLanguage();
  const Fwd = isRtl ? ArrowLeft : ArrowRight;

  const values = [1, 2, 3, 4].map((n) => ({ num: `0${n}`, title: t(`results.val${n}.title`), desc: t(`results.val${n}.desc`) }));
  const flow = [1, 2, 3, 4].map((n) => ({
    step: t(`method.step${n}.title`).replace(/^\d+\s*\/\s*/, ''),
    num: `0${n}`,
    outcome: t(`results.outcome${n}`)
  }));

  const go = (tab: ActiveTab) => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <section id="results-section" className="relative py-20 sm:py-28 bg-[#09090b] overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.04]"></div>
        <div className="absolute top-[-6%] left-1/2 -translate-x-1/2 w-[620px] h-[620px] bg-gold-400/[0.05] blur-[150px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6" dir={isRtl ? 'rtl' : 'ltr'}>

        {/* Header */}
        <div className="max-w-3xl text-start">
          <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-4">{t('results.badge')}</span>
          <h1 className="font-serif text-4xl sm:text-6xl text-zinc-100 italic font-medium leading-[1.08] tracking-tight text-balance">
            {language === 'ar' ? (
              <>ما الذي يحسّنه النظام الجيّد <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">فعلاً</span></>
            ) : language === 'en' ? (
              <>What good systems actually <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">improve</span></>
            ) : (
              <>Ce qu'un bon système <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">améliore vraiment</span></>
            )}
          </h1>
          <p className="mt-6 font-sans text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">{t('results.intro')}</p>
        </div>

        {/* Value categories — stats layout, value statements (no numbers) */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-900">
          {values.map((v) => (
            <div key={v.num} className="bg-[#0c0c0e] p-7 text-start hover:bg-[#0e0e10] transition-colors">
              <span className="font-serif text-3xl font-bold text-gold-400/25 leading-none">{v.num}</span>
              <h3 className="mt-4 font-serif text-lg italic font-semibold text-zinc-100">{v.title}</h3>
              <p className="mt-2.5 font-sans text-[13px] text-zinc-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Process → outcome */}
        <div className="mt-16 text-start">
          <div className="flex items-center gap-3 mb-7">
            <span className="font-mono text-[10px] text-[#9C5B3C] tracking-[0.3em] uppercase whitespace-nowrap">{t('results.process_label')}</span>
            <span className="h-px flex-grow bg-zinc-900"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {flow.map((f) => (
              <div key={f.num} className="p-6 rounded-xl border border-zinc-900 bg-[#0e0e10] text-start">
                <span className="font-mono text-[9px] text-gold-400 tracking-[0.25em] uppercase">{f.num}</span>
                <h4 className="mt-2 font-serif text-base italic font-semibold text-zinc-200">{f.step}</h4>
                <div className="my-3 h-px w-8 bg-gold-400/30"></div>
                <p className="font-sans text-[13px] text-zinc-300 leading-relaxed">{f.outcome}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Honesty note */}
        <div className="mt-12 flex items-start gap-4 p-6 rounded-2xl border border-gold-400/15 bg-gradient-to-r from-[#121214] to-[#0c0c0e] text-start">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-gold-400/25 bg-gold-400/5 flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-gold-300" />
          </div>
          <p className="font-sans text-sm text-zinc-300 leading-relaxed max-w-3xl self-center">{t('results.honesty')}</p>
        </div>

        {/* Work reference */}
        <div className="mt-12 rounded-2xl border border-zinc-900 bg-[#0e0e10] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-start">
          <div className="space-y-2 lg:max-w-2xl">
            <h3 className="font-serif text-2xl italic font-semibold text-zinc-100">{t('results.work_label')}</h3>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed">{t('results.work_desc')}</p>
          </div>
          <button
            onClick={() => go('atelier')}
            className="w-full lg:w-auto px-6 py-3.5 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-gold-300/40 text-zinc-300 hover:text-gold-300 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 flex-shrink-0"
          >
            {t('foot.nav.atelier')} <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-2xl border border-gold-400/15 bg-gradient-to-r from-[#15130d] to-[#0c0c0e] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-start">
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl sm:text-3xl italic font-semibold text-gold-100">{t('results.cta_title')}</h3>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-md">{t('results.cta_desc')}</p>
          </div>
          <button
            onClick={() => go('contact')}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 shadow-lg hover:shadow-gold-500/15 flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
          >
            {t('nav.cta')} <Fwd className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
