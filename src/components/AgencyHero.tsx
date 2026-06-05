import { useState, useEffect } from 'react';
import { ActiveTab } from '../types';
import { ArrowUpRight, ArrowLeft, ArrowRight, ShieldCheck, HeartCrack, Activity, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ASSETS } from '../assets';

interface AgencyHeroProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function AgencyHero({ setActiveTab }: AgencyHeroProps) {
  const { language, t, isRtl } = useLanguage();
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    // Ambient loop is a desktop-only enhancement; reduced-motion + mobile keep the static poster.
    if (!reduceMotion && !isMobile) setShowVideo(true);
  }, []);

  const handleTabChange = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="agency-hero-section" className="relative min-h-screen pt-32 pb-20 bg-[#09090b] flex flex-col justify-center overflow-hidden">

      {/* Atmospheric media layer — static image base + optional ambient video, behind ornaments & content */}
      <div id="hero-media-layer" className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src={ASSETS.heroBg}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover opacity-50 ${isRtl ? 'scale-x-[-1]' : ''}`}
        />
        {showVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={ASSETS.heroBg}
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover opacity-[0.12] ${isRtl ? 'scale-x-[-1]' : ''}`}
          >
            <source src={ASSETS.heroLoopWebm} type="video/webm" />
            <source src={ASSETS.heroLoopMp4} type="video/mp4" />
          </video>
        )}
        {/* Readability scrim — keep the text (start) side dark regardless of language */}
        <div className={`absolute inset-0 ${isRtl ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-[#09090b] via-[#09090b]/80 to-[#09090b]/25`}></div>
        {/* Blend into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090b] to-transparent"></div>
      </div>

      {/* Background Decorative Grid Line Ornaments & Light Rays */}
      <div id="hero-ornament-grid" className="absolute inset-0 z-0 bg-noise opacity-30 select-none pointer-events-none">
        {/* Glowing circular rays reflecting prestige */}
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-[#9C5B3C]/5 blur-[90px] rounded-full"></div>

        {/* Elegant geometric architectural alignment lines */}
        <div className="absolute top-0 bottom-0 left-[15%] w-[1px] bg-zinc-900/40 hidden md:block"></div>
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-zinc-900/20 hidden md:block"></div>
        <div className="absolute top-0 bottom-0 right-[15%] w-[1px] bg-zinc-900/40 hidden md:block"></div>
        
        <div className="absolute left-0 right-0 top-[25%] h-[1px] bg-zinc-900/30"></div>
        <div className="absolute left-0 right-0 top-[70%] h-[1px] bg-zinc-900/20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Typography & Call to Actions (Left 7 Columns) */}
        <div id="hero-leading-text-block" className="lg:col-span-8 space-y-8 text-start">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-zinc-950 to-zinc-900 border border-gold-300/20 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse shadow-[0_0_8px_#d5c076]"></span>
            <span className="font-mono text-[9px] text-zinc-300 tracking-widest uppercase">{t('hero.badge')}</span>
          </div>

          <div className="space-y-5">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-zinc-100 font-medium tracking-tight leading-[1.1]">
              {t('hero.headline_bold_1')} <br />
              <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold block mt-1.5">{t('hero.headline_bold_2')}</span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
              {t('hero.tagline')}
            </p>
          </div>

          {/* Interactive CTAs — primary path is booking a consultation */}
          <div id="hero-actions" className="flex flex-col sm:flex-row gap-4">
            <button
              id="hero-primary-config-cta"
              onClick={() => handleTabChange('contact')}
              className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-sm uppercase tracking-widest rounded transition-all duration-300 shadow-xl hover:shadow-gold-500/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              {t('hero.cta_start')}
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>

            <button
              id="hero-secondary-atelier-cta"
              onClick={() => handleTabChange('atelier')}
              className="px-8 py-4 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 text-zinc-300 hover:text-gold-300 font-sans font-semibold text-sm uppercase tracking-widest rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              {t('hero.cta_explore')}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Core attributes list under action bars */}
          <div id="hero-technical-specs" className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-10 border-t border-zinc-900/60 max-w-2xl text-[12px] font-sans text-zinc-400 text-start">
            <div className="space-y-1">
              <span className="font-mono text-gold-300 font-bold tracking-wider block uppercase">No templates</span>
              <p className="leading-relaxed">
                {language === 'ar'
                  ? 'كل موقع مبني يدوياً بكود React نظيف — لا قوالب ولا أدوات بناء بطيئة.'
                  : language === 'en'
                  ? 'Every site is hand-coded in clean React. No templates, no bloated builders.'
                  : 'Chaque site est codé à la main en React propre. Sans template ni page builder.'}
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-gold-300 font-bold tracking-wider block uppercase">Fast by default</span>
              <p className="leading-relaxed">
                {language === 'ar'
                  ? 'نهيّئ كل موقع للسرعة على الجوال — حيث يتصفّح معظم عملائك.'
                  : language === 'en'
                  ? 'We tune every site for speed on mobile, where most of your clients are.'
                  : 'Chaque site est optimisé pour la vitesse sur mobile, où sont vos clients.'}
              </p>
            </div>
            <div className="space-y-1 col-span-2 sm:col-span-1 border-t sm:border-t-0 border-zinc-900/40 pt-4 sm:pt-0">
              <span className="font-mono text-gold-300 font-bold tracking-wider block uppercase">You own it</span>
              <p className="leading-relaxed">
                {language === 'ar'
                  ? 'تستلم الكود المصدري كاملاً عند التسليم — بلا اشتراكات إلزامية.'
                  : language === 'en'
                  ? 'You receive the full source code on delivery. No lock-in, no forced subscriptions.'
                  : 'Vous recevez le code source complet à la livraison. Sans dépendance ni abonnement imposé.'}
              </p>
            </div>
          </div>

        </div>

        {/* Floating Abstract Architecture Mock Cards (Right 4 Columns) */}
        <div id="hero-visual-cardboard" className="lg:col-span-4 relative flex flex-col items-center justify-center min-h-[300px] lg:h-full">
          
          {/* Main Visual Card simulating web elements */}
          <div id="hero-floating-card-main" className="p-6 bg-gradient-to-b from-[#121214] to-[#0A0A0C] border border-zinc-900/80 rounded-lg shadow-2xl relative w-full max-w-sm overflow-hidden group hover:border-gold-300/30 transition-all duration-500">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gold-400/5 blur-xl"></div>
            
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gold-400/20 border border-gold-300 flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-gold-400"></span>
                </div>
                <span className="font-mono text-[9px] tracking-wider text-zinc-400 uppercase">PROJECT PREVIEW</span>
              </div>
              <span className="text-[9px] font-mono text-gold-400/80">Sample UI</span>
            </div>

            {/* Simulated UI layout block */}
            <div className="space-y-4 text-start">
              <div className="h-24 bg-zinc-950/80 border border-zinc-900/60 rounded p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-16 h-16 rotate-45 border border-gold-400/10" />
                <span className="text-[8px] font-mono text-zinc-600 block uppercase">{t('hero.telemetry_note')}</span>
                <span className="text-glow-gold text-sm font-serif italic text-gold-300 font-medium">
                  {language === 'ar' ? 'تصميم يخدم أعمالك' : language === 'en' ? 'Design that does its job' : 'Un design qui travaille'}
                </span>
                <div className="flex justify-between text-[8px] font-mono text-zinc-500 pt-2 border-t border-zinc-900/80">
                  <span>NAVORA MA</span>
                  <span>v4.1</span>
                </div>
              </div>

              {/* Progress metric simulate */}
              <div className="space-y-1.5 p-3 rounded bg-zinc-950/40 border border-zinc-900/40">
                <div className="flex justify-between text-[9px] font-sans">
                  <span className="text-zinc-400">{language === 'ar' ? 'أداء الموقع' : language === 'en' ? 'Site performance' : 'Performance du site'}</span>
                  <span className="text-gold-300 font-mono font-bold">A+</span>
                </div>
                {/* Horizontal status bar lines */}
                <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-r from-gold-500 to-copper-500 rounded-full" />
                </div>
              </div>

              {/* Action mockup buttons */}
              <div className="flex gap-2">
                <div className="flex-grow py-2.5 bg-zinc-900/60 border border-zinc-800 text-[8px] font-mono text-zinc-400 text-center rounded">
                  {language === 'ar' ? 'جاهز للإطلاق' : language === 'en' ? 'READY TO SHIP' : 'PRÊT À LIVRER'}
                </div>
                <div className="w-10 bg-gold-500/10 border border-gold-400/20 rounded flex items-center justify-center text-gold-400">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              </div>

            </div>
          </div>

          {/* Sub secondary overlapping visual plate */}
          <div id="hero-floating-card-sub" className="p-4 bg-zinc-950/90 border border-zinc-900 text-zinc-400 rounded-md absolute -bottom-8 -left-6 hidden xl:block max-w-[200px] font-mono text-[9px] space-y-2 select-none shadow-xl border-l-2 border-l-[#9C5B3C] text-start">
            <p className="text-zinc-300 font-semibold uppercase font-sans tracking-wide">{language === 'ar' ? 'بوابة العميل' : language === 'en' ? 'CLIENT PORTAL' : 'PORTAIL CLIENT'}</p>
            <p className="text-zinc-500">{language === 'ar' ? 'بوابات وأنظمة آمنة مبنية حول طريقة عمل فريقك.' : language === 'en' ? 'Secure portals and systems built around how your team works.' : 'Portails et systèmes sécurisés, pensés pour votre équipe.'}</p>
            <div className="text-[#9C5B3C] font-semibold flex items-center gap-1">
              <span>● {language === 'ar' ? 'نشط' : language === 'en' ? 'LIVE' : 'EN LIGNE'}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
