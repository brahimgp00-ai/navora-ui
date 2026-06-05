import { useState } from 'react';
import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Code2, KeyRound, Zap, Languages, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ASSETS } from '../assets';

interface IndustryViewProps {
  industryId: string | null;
  setActiveTab: (tab: ActiveTab) => void;
  openService: (id: string) => void;
}

const INDUSTRIES = [
  { id: 'hospitality', services: ['bespoke-web', 'elite-commerce', 'haute-identity'] },
  { id: 'realestate', services: ['bespoke-web', 'secure-systems', 'haute-identity'] }
];

const SVC_K: Record<string, string> = {
  'bespoke-web': 'bespoke',
  'haute-identity': 'identity',
  'elite-commerce': 'commerce',
  'secure-systems': 'secure'
};

const IND_IMG: Record<string, string> = {
  hospitality: ASSETS.indHospitality,
  realestate: ASSETS.indRealestate
};

// Bespoke per-sector SVG motif (procedural, matching the Atelier showcase language).
function Motif({ id }: { id: string }) {
  if (id === 'realestate') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="400" height="300" fill="#0c0a09" />
        <g opacity="0.12">
          {[60, 120, 180, 240].map((y) => <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#ffffff" strokeWidth="0.5" />)}
        </g>
        <g stroke="#d5c076" strokeWidth="1" opacity="0.55" fill="#181307">
          <rect x="90" y="150" width="50" height="110" />
          <rect x="160" y="110" width="60" height="150" />
          <rect x="240" y="170" width="44" height="90" />
        </g>
        <g stroke="#9C5B3C" strokeWidth="0.8" opacity="0.5">
          {[100, 112, 124, 136].map((x) => <line key={x} x1={x} y1="160" x2={x} y2="250" />)}
          {[170, 184, 198, 212].map((x) => <line key={x} x1={x} y1="120" x2={x} y2="250" />)}
        </g>
        <circle cx="190" cy="95" r="4" fill="#d5c076" />
        <line x1="190" y1="99" x2="190" y2="110" stroke="#d5c076" strokeWidth="0.8" opacity="0.6" />
        <text x="24" y="278" fill="#d5c076" fontFamily="monospace" fontSize="9" opacity="0.5">REAL ESTATE · STRUCTURE</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="400" height="300" fill="#13100b" />
      <circle cx="200" cy="150" r="120" stroke="#d5c076" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.3" />
      {/* Moroccan horseshoe arch */}
      <path d="M140 250 L140 150 Q140 90 200 90 Q260 90 260 150 L260 250" stroke="#d5c076" strokeWidth="1.2" opacity="0.65" fill="#241B0F" />
      <path d="M160 250 L160 155 Q160 112 200 112 Q240 112 240 155 L240 250" stroke="#9C5B3C" strokeWidth="0.8" opacity="0.5" />
      {/* Zellige stars */}
      {[[200, 60], [120, 120], [280, 120]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`} opacity="0.5">
          <rect x="-9" y="-9" width="18" height="18" stroke="#d5c076" strokeWidth="1" fill="none" />
          <rect x="-9" y="-9" width="18" height="18" stroke="#d5c076" strokeWidth="1" fill="none" transform="rotate(45)" />
        </g>
      ))}
      <text x="24" y="278" fill="#d5c076" fontFamily="monospace" fontSize="9" opacity="0.5">HOSPITALITY · SENSE OF PLACE</text>
    </svg>
  );
}

export default function IndustryView({ industryId, setActiveTab, openService }: IndustryViewProps) {
  const { t, isRtl } = useLanguage();

  const ind = INDUSTRIES.find((i) => i.id === industryId) || INDUSTRIES[0];
  const id = ind.id;
  const Back = isRtl ? ChevronRight : ChevronLeft;
  const Fwd = isRtl ? ArrowLeft : ArrowRight;
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const needs = [1, 2, 3].map((n) => ({ title: t(`ind.${id}.need${n}.title`), desc: t(`ind.${id}.need${n}.desc`) }));
  const fits = [
    { icon: Code2, title: t('why.tile1.title'), desc: t('why.tile1.desc') },
    { icon: KeyRound, title: t('why.tile2.title'), desc: t('why.tile2.desc') },
    { icon: Zap, title: t('why.tile3.title'), desc: t('why.tile3.desc') },
    { icon: Languages, title: t('why.tile4.title'), desc: t('why.tile4.desc') }
  ];

  const goContact = () => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <section id="industry-section" className="relative py-20 sm:py-28 bg-[#09090b] overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.04]"></div>
        <div className={`absolute top-[10%] ${isRtl ? 'right-[8%]' : 'left-[8%]'} w-[460px] h-[460px] bg-gold-400/[0.05] blur-[150px] rounded-full`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6" dir={isRtl ? 'rtl' : 'ltr'}>

        {/* Back */}
        <button
          onClick={() => { setActiveTab('agency'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-500 hover:text-gold-300 transition-colors cursor-pointer mb-10"
        >
          <Back className="w-3.5 h-3.5" /> {t('ind.back')}
        </button>

        {/* Split hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-start">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-300/20 bg-gold-400/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shadow-[0_0_8px_#d5c076]"></span>
              <span className="font-mono text-[9px] text-zinc-300 tracking-[0.25em] uppercase">{t(`ind.${id}.eyebrow`)}</span>
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-zinc-100 italic font-medium leading-[1.08] tracking-tight text-balance">
              {t(`ind.${id}.headline`)}
            </h1>
            <p className="mt-6 font-sans text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">{t(`ind.${id}.intro`)}</p>
            <button
              onClick={goContact}
              className="mt-8 px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 shadow-lg hover:shadow-gold-500/15 inline-flex items-center gap-2 cursor-pointer"
            >
              {t('nav.cta')} <Fwd className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-950 shadow-2xl hover:border-gold-300/20 transition-all duration-500 aspect-[4/3]">
              {imgFailed[id] ? (
                <Motif id={id} />
              ) : (
                <img
                  src={IND_IMG[id]}
                  alt={t(`ind.${id}.name`)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={() => setImgFailed((f) => ({ ...f, [id]: true }))}
                />
              )}
              {/* Mask — fade the inner (text-facing) edge + bottom so it bleeds into the dark page */}
              <div className={`absolute inset-0 ${isRtl ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-[#09090b] via-transparent to-transparent`} aria-hidden="true"></div>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#09090b]/70 to-transparent" aria-hidden="true"></div>
            </div>
          </div>
        </div>

        {/* Sector needs — asymmetric bento (1 wide + 2 half) */}
        <div className="mt-20 text-start">
          <div className="flex items-center gap-3 mb-7">
            <span className="font-mono text-[10px] text-[#9C5B3C] tracking-[0.3em] uppercase whitespace-nowrap">{t('ind.needs_label')}</span>
            <span className="h-px flex-grow bg-zinc-900"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {needs.map((n, i) => (
              <div
                key={i}
                className={`group p-7 rounded-2xl border border-zinc-900 bg-[#0e0e10] hover:border-gold-300/25 transition-all duration-500 ${i === 0 ? 'md:col-span-2 bg-gradient-to-br from-[#121214] to-[#0b0b0d]' : ''}`}
              >
                <span className="font-serif text-3xl font-bold text-gold-400/25 leading-none">{`0${i + 1}`}</span>
                <h3 className={`mt-4 font-serif italic font-semibold text-zinc-100 group-hover:text-gold-100 transition-colors ${i === 0 ? 'text-2xl' : 'text-xl'}`}>{n.title}</h3>
                <p className="mt-2.5 font-sans text-[14px] text-zinc-400 leading-relaxed max-w-2xl">{n.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Navora fits */}
        <div className="mt-16 text-start">
          <div className="flex items-center gap-3 mb-7">
            <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase whitespace-nowrap">{t('ind.fit_label')}</span>
            <span className="h-px flex-grow bg-zinc-900"></span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {fits.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="group p-6 rounded-xl bg-[#0e0e10] border border-zinc-900 hover:border-gold-300/25 transition-all duration-500">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-950 text-gold-300 group-hover:border-gold-300/40 group-hover:-translate-y-0.5 transition-all">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h4 className="mt-5 font-sans font-semibold text-sm text-zinc-100 tracking-tight">{f.title}</h4>
                  <p className="mt-1.5 font-sans text-[13px] text-zinc-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommended services */}
        <div className="mt-16 text-start">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase whitespace-nowrap">{t('ind.services_label')}</span>
            <span className="h-px flex-grow bg-zinc-900"></span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ind.services.map((sid) => (
              <button
                key={sid}
                onClick={() => openService(sid)}
                className="group p-5 rounded-xl border border-zinc-900 bg-[#0e0e10] hover:border-gold-300/25 transition-all text-start cursor-pointer flex items-center justify-between gap-3"
              >
                <span>
                  <span className="font-mono text-[9px] text-[#9C5B3C] tracking-[0.25em] uppercase block mb-1">{t(`srv.${SVC_K[sid]}.category`)}</span>
                  <span className="font-serif text-base italic font-semibold text-zinc-100 group-hover:text-gold-200 transition-colors">{t(`srv.${SVC_K[sid]}.title`)}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-gold-400 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 rounded-2xl border border-gold-400/15 bg-gradient-to-r from-[#15130d] to-[#0c0c0e] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-start">
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl sm:text-3xl italic font-semibold text-gold-100">{t('ind.cta_title')}</h3>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-md">{t('ind.cta_desc')}</p>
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
