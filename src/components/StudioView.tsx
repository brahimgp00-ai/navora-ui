import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Layers, KeyRound, Target, Languages, Users, ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { ASSETS } from '../assets';

interface StudioViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function StudioView({ setActiveTab }: StudioViewProps) {
  const { language, t, isRtl } = useLanguage();

  const goContact = () => {
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const principles = [
    { num: '01', icon: Layers, title: t('studio.principle1.title'), desc: t('studio.principle1.desc') },
    { num: '02', icon: KeyRound, title: t('studio.principle2.title'), desc: t('studio.principle2.desc') },
    { num: '03', icon: Target, title: t('studio.principle3.title'), desc: t('studio.principle3.desc') },
    { num: '04', icon: Languages, title: t('studio.principle4.title'), desc: t('studio.principle4.desc') }
  ];

  const signals = [t('studio.signal1'), t('studio.signal2'), t('studio.signal3'), t('studio.signal4')];

  return (
    <section id="studio-section" className="relative py-24 sm:py-32 bg-[#09090b] overflow-hidden">

      {/* Editorial background */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.04]"></div>
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[640px] h-[640px] bg-gold-400/[0.05] blur-[150px] rounded-full"></div>
        <div className="absolute top-0 bottom-0 left-[16.66%] w-px bg-zinc-900/40 hidden lg:block"></div>
        <div className="absolute top-0 bottom-0 right-[16.66%] w-px bg-zinc-900/40 hidden lg:block"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <div id="studio-header" className="max-w-3xl text-start" dir={isRtl ? 'rtl' : 'ltr'}>
          <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-4">{t('studio.badge')}</span>
          <h2 className="font-serif text-4xl sm:text-6xl text-zinc-100 italic font-medium leading-[1.08] tracking-tight">
            {language === 'ar' ? (
              <>
                استوديو، لا <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">مصنع مواقع</span>
              </>
            ) : language === 'en' ? (
              <>
                A studio, not a <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">website factory</span>
              </>
            ) : (
              <>
                Un studio, pas une <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">usine à sites</span>
              </>
            )}
          </h2>
          <p className="mt-6 font-sans text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
            {t('studio.intro')}
          </p>
        </div>

        {/* How we think — asymmetric editorial split */}
        <div id="studio-approach" className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="lg:col-span-5 text-start">
            <span className="font-mono text-[10px] text-[#9C5B3C] tracking-[0.3em] uppercase block mb-4">{t('studio.story_title')}</span>
            <div className="h-px w-16 bg-gold-400/40 mb-8"></div>
            {/* Signals — what we don't compromise on */}
            <span className="block font-mono text-[9px] text-zinc-500 tracking-[0.25em] uppercase mb-4">{t('studio.signals_title')}</span>
            <div className="flex flex-wrap gap-2.5">
              {signals.map((s, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-950/60 font-sans text-[12px] text-zinc-300"
                >
                  <span className="w-1 h-1 rounded-full bg-gold-400 shadow-[0_0_6px_#d5c076]"></span>
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6 text-start">
            <p className="font-serif text-xl sm:text-2xl text-zinc-200 italic leading-relaxed">
              {t('studio.story_p1')}
            </p>
            <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
              {t('studio.story_p2')}
            </p>
          </div>
        </div>

        {/* Principles — numbered tiles */}
        <div id="studio-principles" className="mt-24" dir={isRtl ? 'rtl' : 'ltr'}>
          <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-10 text-start">{t('studio.principles_title')}</span>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="group relative p-7 bg-[#0e0e10] border border-zinc-900 rounded-xl text-start overflow-hidden hover:border-gold-300/25 transition-all duration-500"
                >
                  <span className={`pointer-events-none select-none absolute top-5 ${isRtl ? 'left-5' : 'right-5'} font-serif text-5xl font-bold text-[#9C5B3C]/[0.08] leading-none`}>
                    {p.num}
                  </span>
                  <div className="relative">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-950 text-gold-300 group-hover:border-gold-300/40 transition-all">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-6 font-serif text-lg italic font-semibold text-zinc-100 group-hover:text-gold-100 transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[13px] text-zinc-400 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* The team band — text + masked studio image */}
        <div
          id="studio-team"
          className="mt-24 grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-2xl border border-zinc-900 bg-gradient-to-br from-[#121214] to-[#0b0b0d] overflow-hidden text-start"
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center gap-6">
            <div className="flex items-start gap-5">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl border border-gold-400/25 bg-gold-400/5 flex-shrink-0">
                <Users className="w-5 h-5 text-gold-300" strokeWidth={1.5} />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl italic font-semibold text-zinc-100">{t('studio.team_title')}</h3>
                <p className="font-sans text-sm text-zinc-400 leading-relaxed">{t('studio.team_desc')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[10px] text-zinc-500 tracking-[0.2em] uppercase">
              <MapPin className="w-3.5 h-3.5 text-[#9C5B3C]" />
              {language === 'ar' ? 'الدار البيضاء · المغرب' : language === 'en' ? 'Casablanca · Morocco' : 'Casablanca · Maroc'}
            </div>
          </div>
          <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-0">
            <img
              src={ASSETS.studioCraft}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Mask — bleed the image into the card on the text-facing edge */}
            <div className={`absolute inset-0 ${isRtl ? 'bg-gradient-to-r' : 'bg-gradient-to-l'} from-transparent via-[#121214]/30 to-[#121214]`} aria-hidden="true"></div>
          </div>
        </div>

        {/* CTA band */}
        <div
          id="studio-cta"
          className="mt-14 sm:mt-16 rounded-2xl border border-gold-400/15 bg-gradient-to-r from-[#15130d] to-[#0c0c0e] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-start"
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl sm:text-3xl italic font-semibold text-gold-100">{t('studio.cta_title')}</h3>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-md">{t('studio.cta_desc')}</p>
          </div>
          <button
            id="studio-cta-btn"
            onClick={goContact}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 shadow-lg hover:shadow-gold-500/15 flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
          >
            {t('nav.cta')}
            {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>

      </div>
    </section>
  );
}
