import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Check, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface ServiceDetailViewProps {
  serviceId: string | null;
  setActiveTab: (tab: ActiveTab) => void;
  openService: (id: string) => void;
  openIndustry: (id: string) => void;
}

// id ↔ i18n prefix; numbering matches the Services page.
const SERVICES = [
  { id: 'bespoke-web', k: 'bespoke', num: '01' },
  { id: 'haute-identity', k: 'identity', num: '02' },
  { id: 'elite-commerce', k: 'commerce', num: '03' },
  { id: 'secure-systems', k: 'secure', num: '04' }
];

const INDUSTRIES = ['hospitality', 'realestate'];

export default function ServiceDetailView({ serviceId, setActiveTab, openService, openIndustry }: ServiceDetailViewProps) {
  const { t, isRtl } = useLanguage();

  const svc = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const k = svc.k;
  const Back = isRtl ? ChevronRight : ChevronLeft;
  const Fwd = isRtl ? ArrowLeft : ArrowRight;

  const modules = [t(`srv.${k}.mod1`), t(`srv.${k}.mod2`), t(`srv.${k}.mod3`), t(`srv.${k}.mod4`)];
  const outcomes = [t(`srv.${k}.outcome1`), t(`srv.${k}.outcome2`), t(`srv.${k}.outcome3`)];
  const steps = [1, 2, 3, 4].map((n) => ({ num: `0${n}`, title: t(`method.step${n}.title`), desc: t(`method.step${n}.desc`) }));
  const others = SERVICES.filter((s) => s.id !== svc.id);

  const goContact = () => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <section id="service-detail-section" className="relative py-20 sm:py-28 bg-[#09090b] overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.04]"></div>
        <div className={`absolute top-[-8%] ${isRtl ? 'left-[6%]' : 'right-[6%]'} w-[480px] h-[480px] bg-gold-400/[0.05] blur-[150px] rounded-full`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6" dir={isRtl ? 'rtl' : 'ltr'}>

        {/* Back */}
        <button
          onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-500 hover:text-gold-300 transition-colors cursor-pointer mb-10"
        >
          <Back className="w-3.5 h-3.5" /> {t('sd.back')}
        </button>

        {/* Hero — wide */}
        <div className="max-w-3xl text-start">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-serif text-3xl font-bold text-[#9C5B3C]/30 leading-none">{svc.num}</span>
            <span className="font-mono text-[10px] text-[#9C5B3C] tracking-[0.3em] uppercase">{t(`srv.${k}.category`)}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-zinc-100 italic font-medium leading-[1.08] tracking-tight text-balance">
            {t(`srv.${k}.title`)}
          </h1>
          <p className="mt-4 font-mono text-[11px] text-glow-gold text-gold-300 tracking-wider">{t(`srv.${k}.tagline`)}</p>
          <p className="mt-6 font-sans text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">{t(`srv.${k}.desc`)}</p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              onClick={goContact}
              className="px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 shadow-lg hover:shadow-gold-500/15 flex items-center gap-2 cursor-pointer"
            >
              {t('nav.cta')} <Fwd className="w-4 h-4" />
            </button>
            <span className="font-sans text-[12px] text-zinc-500">
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-zinc-600 me-2">{t('sd.bestfor_label')}</span>
              {t(`srv.${k}.bestfor`)}
            </span>
          </div>
        </div>

        {/* Challenge + Approach — narrow long-form, two columns */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-7 sm:p-8 rounded-2xl border border-zinc-900 bg-[#0e0e10] text-start">
            <span className="font-mono text-[10px] text-[#9C5B3C] tracking-[0.3em] uppercase block mb-4">{t('sd.problem_label')}</span>
            <p className="font-serif text-xl sm:text-2xl text-zinc-200 italic leading-relaxed text-balance">{t(`srv.${k}.problem`)}</p>
          </div>
          <div className="p-7 sm:p-8 rounded-2xl border border-gold-400/20 bg-gradient-to-br from-[#16130c] to-[#0b0b0d] text-start">
            <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-4">{t('sd.approach_label')}</span>
            <p className="font-sans text-sm sm:text-base text-zinc-200 leading-relaxed">{t(`srv.${k}.approach`)}</p>
          </div>
        </div>

        {/* What's included */}
        <div className="mt-16 text-start">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase whitespace-nowrap">{t('sd.included_label')}</span>
            <span className="h-px flex-grow bg-zinc-900"></span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 max-w-4xl">
            {modules.map((m, i) => (
              <li key={i} className="flex gap-3 items-start text-[14px] font-sans text-zinc-200 leading-relaxed">
                <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-gold-300" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Process timeline */}
        <div className="mt-16 text-start">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase whitespace-nowrap">{t('sd.process_label')}</span>
            <span className="h-px flex-grow bg-zinc-900"></span>
          </div>
          <div className={`relative ${isRtl ? 'pr-5 border-r' : 'pl-5 border-l'} border-zinc-800/70 space-y-9`}>
            {steps.map((s) => (
              <div key={s.num} className="relative">
                <span className={`absolute top-1 ${isRtl ? '-right-[26px]' : '-left-[26px]'} flex items-center justify-center w-3 h-3 rounded-full bg-gold-400 shadow-[0_0_10px_#d5c076]`}></span>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-gold-400 tracking-widest">{s.num}</span>
                  <h4 className="font-serif text-lg italic font-semibold text-zinc-100">{s.title.replace(/^\d+\s*\/\s*/, '')}</h4>
                </div>
                <p className="mt-2 font-sans text-[13px] text-zinc-400 leading-relaxed max-w-2xl">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What it improves */}
        <div className="mt-16 text-start">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase whitespace-nowrap">{t('sd.outcomes_label')}</span>
            <span className="h-px flex-grow bg-zinc-900"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {outcomes.map((o, i) => (
              <div key={i} className="p-6 rounded-xl border border-zinc-900 bg-[#0e0e10] text-start">
                <span className="font-serif text-2xl font-bold text-gold-400/30 leading-none">{`0${i + 1}`}</span>
                <p className="mt-3 font-sans text-[14px] text-zinc-200 leading-relaxed">{o}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended industries */}
        <div className="mt-16 text-start">
          <span className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase block mb-4">{t('sd.related_label')}</span>
          <div className="flex flex-wrap gap-3">
            {INDUSTRIES.map((id) => (
              <button
                key={id}
                onClick={() => openIndustry(id)}
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-zinc-800 bg-zinc-950/60 hover:border-gold-300/40 font-sans text-[13px] text-zinc-200 hover:text-gold-200 transition-all cursor-pointer"
              >
                {t(`ind.${id}.name`)}
                <ArrowUpRight className="w-3.5 h-3.5 text-gold-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            ))}
          </div>
        </div>

        {/* Other services */}
        <div className="mt-16 pt-10 border-t border-zinc-900 text-start">
          <span className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase block mb-5">{t('services.all_label')}</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {others.map((o) => (
              <button
                key={o.id}
                onClick={() => openService(o.id)}
                className="group p-5 rounded-xl border border-zinc-900 bg-[#0e0e10] hover:border-gold-300/25 transition-all text-start cursor-pointer flex items-center justify-between gap-3"
              >
                <span>
                  <span className="font-mono text-[9px] text-[#9C5B3C] tracking-[0.25em] uppercase block mb-1">{o.num}</span>
                  <span className="font-serif text-base italic font-semibold text-zinc-100 group-hover:text-gold-200 transition-colors">{t(`srv.${o.k}.title`)}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-gold-400 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 rounded-2xl border border-gold-400/15 bg-gradient-to-r from-[#15130d] to-[#0c0c0e] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-start">
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl sm:text-3xl italic font-semibold text-gold-100">{t('sd.cta_title')}</h3>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-md">{t('sd.cta_desc')}</p>
          </div>
          <button
            onClick={goContact}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 shadow-lg hover:shadow-gold-500/15 flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
          >
            {t('nav.cta')} <Fwd className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
