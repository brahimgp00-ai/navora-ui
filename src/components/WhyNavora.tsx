import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Code2, KeyRound, Zap, Languages } from 'lucide-react';

interface WhyNavoraProps {
  setActiveTab: (tab: ActiveTab) => void;
  openIndustry: (id: string) => void;
}

export default function WhyNavora({ setActiveTab, openIndustry }: WhyNavoraProps) {
  const { t, isRtl } = useLanguage();

  const go = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tiles = [
    { icon: Code2, title: t('why.tile1.title'), desc: t('why.tile1.desc') },
    { icon: KeyRound, title: t('why.tile2.title'), desc: t('why.tile2.desc') },
    { icon: Zap, title: t('why.tile3.title'), desc: t('why.tile3.desc') },
    { icon: Languages, title: t('why.tile4.title'), desc: t('why.tile4.desc') }
  ];

  const sectors: { label: string; ind: string | null }[] = [
    { label: t('why.sector1'), ind: 'hospitality' },
    { label: t('why.sector2'), ind: 'realestate' },
    { label: t('why.sector3'), ind: null },
    { label: t('why.sector4'), ind: null },
    { label: t('why.sector5'), ind: null }
  ];

  return (
    <section id="why-navora" className="relative py-24 sm:py-28 bg-gradient-to-b from-[#121214] to-[#0A0A0C] border-t border-b border-zinc-900/60 overflow-hidden">
      <div className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} w-48 h-48 bg-gold-400/5 blur-[120px] rounded-full pointer-events-none`}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-3xl text-start" dir={isRtl ? 'rtl' : 'ltr'}>
          <span className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase block mb-4">{t('trust.badge')}</span>
          <h3 className="font-serif text-3xl sm:text-4xl italic text-zinc-100 leading-snug tracking-tight">
            {t('trust.headline')}
          </h3>
          <p className="mt-5 font-sans text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            {t('trust.desc')}
          </p>
        </div>

        {/* Differentiator tiles */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" dir={isRtl ? 'rtl' : 'ltr'}>
          {tiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <div
                key={i}
                className="group p-6 rounded-xl bg-[#0e0e10]/80 border border-zinc-900 hover:border-gold-300/25 transition-all duration-500 text-start"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-950 text-gold-300 group-hover:border-gold-300/40 group-hover:-translate-y-0.5 transition-all">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h4 className="mt-5 font-sans font-semibold text-sm text-zinc-100 tracking-tight">{tile.title}</h4>
                <p className="mt-1.5 font-sans text-[13px] text-zinc-400 leading-relaxed">{tile.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Sector strip */}
        <div
          className="mt-12 pt-8 border-t border-zinc-900 flex flex-col md:flex-row md:items-center gap-5 md:gap-8 text-start"
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <span className="font-mono text-[9px] text-zinc-500 tracking-[0.25em] uppercase flex-shrink-0">{t('why.sectors_label')}</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {sectors.map((s, i) => (
              <span key={i} className="flex items-center gap-3">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-zinc-700 hidden sm:inline-block"></span>}
                {s.ind ? (
                  <button
                    onClick={() => openIndustry(s.ind as string)}
                    className="font-sans text-[13px] text-gold-300 hover:text-gold-200 underline decoration-gold-400/30 underline-offset-4 hover:decoration-gold-300 transition-colors cursor-pointer"
                  >
                    {s.label}
                  </button>
                ) : (
                  <span className="font-sans text-[13px] text-zinc-300">{s.label}</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4" dir={isRtl ? 'rtl' : 'ltr'}>
          <button
            id="why-contact-btn"
            onClick={() => go('contact')}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 cursor-pointer"
          >
            {t('trust.btn_contact')}
          </button>
          <button
            id="why-pricing-btn"
            onClick={() => go('estimator')}
            className="w-full sm:w-auto px-7 py-3.5 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-gold-300 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 cursor-pointer"
          >
            {t('trust.btn_estimator')}
          </button>
        </div>

      </div>
    </section>
  );
}
