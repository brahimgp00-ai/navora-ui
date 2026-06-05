import { useState } from 'react';
import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Plus, ArrowLeft, ArrowRight } from 'lucide-react';

interface FaqViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function FaqView({ setActiveTab }: FaqViewProps) {
  const { language, t, isRtl } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number>(0);

  const goContact = () => {
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const items = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
    q: t(`faq.q${n}`),
    a: t(`faq.a${n}`)
  }));

  return (
    <section id="faq-section" className="relative py-24 sm:py-32 bg-[#09090b] overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.04]"></div>
        <div className={`absolute top-[20%] ${isRtl ? 'left-[8%]' : 'right-[8%]'} w-[380px] h-[380px] bg-gold-400/[0.05] blur-[130px] rounded-full`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start" dir={isRtl ? 'rtl' : 'ltr'}>

          {/* Left rail — title + intro + CTA (sticky on desktop) */}
          <div className="lg:col-span-4 text-start lg:sticky lg:top-28">
            <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-4">{t('faq.badge')}</span>
            <h2 className="font-serif text-3xl sm:text-5xl text-zinc-100 italic font-medium leading-[1.1] tracking-tight">
              {language === 'ar' ? (
                <>
                  إجابات <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">قبل أن تسأل</span>
                </>
              ) : language === 'en' ? (
                <>
                  Answers, <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">before you ask</span>
                </>
              ) : (
                <>
                  Les réponses, <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">avant vos questions</span>
                </>
              )}
            </h2>
            <p className="mt-5 font-sans text-sm text-zinc-400 leading-relaxed max-w-sm">
              {t('faq.subtitle')}
            </p>

            <div className="mt-8 pt-8 border-t border-zinc-900">
              <span className="block font-mono text-[9px] text-zinc-500 tracking-[0.25em] uppercase mb-4">{t('faq.cta_text')}</span>
              <button
                id="faq-cta-btn"
                onClick={goContact}
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-gold-300/40 text-zinc-300 hover:text-gold-300 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 cursor-pointer"
              >
                {t('nav.cta')}
                {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-8 text-start" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="border-t border-zinc-900">
              {items.map((item, idx) => {
                const open = openIdx === idx;
                return (
                  <div key={idx} className="border-b border-zinc-900">
                    <button
                      id={`faq-item-${idx}`}
                      onClick={() => setOpenIdx(open ? -1 : idx)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${idx}`}
                      className="w-full flex items-center justify-between gap-6 py-6 text-start group cursor-pointer"
                    >
                      <span className={`font-serif text-lg sm:text-xl italic font-medium transition-colors ${open ? 'text-gold-200' : 'text-zinc-200 group-hover:text-zinc-100'}`}>
                        {item.q}
                      </span>
                      <span
                        className={`flex items-center justify-center w-8 h-8 rounded-full border flex-shrink-0 transition-all duration-300 ${
                          open ? 'border-gold-400/40 bg-gold-400/10 text-gold-300 rotate-45' : 'border-zinc-800 text-zinc-500 group-hover:border-gold-300/30 group-hover:text-gold-300'
                        }`}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-hidden={!open}
                      className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <p className={`font-sans text-sm text-zinc-400 leading-relaxed max-w-2xl ${isRtl ? 'pl-14' : 'pr-14'}`}>
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
