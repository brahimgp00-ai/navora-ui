import { useLanguage } from '../context/LanguageContext';
import { ActiveTab } from '../types';
import { Sparkles, Terminal, Shield, ArrowUpRight, Zap, PlaySquare, Settings, Activity } from 'lucide-react';

interface ServicesViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function ServicesView({ setActiveTab }: ServicesViewProps) {
  const { language, t, isRtl } = useLanguage();

  const handleConsult = () => {
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeServices = [
    {
      id: 'bespoke-web',
      category: t('srv.bespoke.category'),
      title: t('srv.bespoke.title'),
      tagline: t('srv.bespoke.tagline'),
      description: t('srv.bespoke.desc'),
      modules: [
        t('srv.bespoke.mod1'),
        t('srv.bespoke.mod2'),
        t('srv.bespoke.mod3'),
        t('srv.bespoke.mod4')
      ],
      badge: t('services.badge_exclusive')
    },
    {
      id: 'haute-identity',
      category: t('srv.identity.category'),
      title: t('srv.identity.title'),
      tagline: t('srv.identity.tagline'),
      description: t('srv.identity.desc'),
      modules: [
        t('srv.identity.mod1'),
        t('srv.identity.mod2'),
        t('srv.identity.mod3'),
        t('srv.identity.mod4')
      ],
      badge: t('services.badge_exclusive')
    },
    {
      id: 'elite-commerce',
      category: t('srv.commerce.category'),
      title: t('srv.commerce.title'),
      tagline: t('srv.commerce.tagline'),
      description: t('srv.commerce.desc'),
      modules: [
        t('srv.commerce.mod1'),
        t('srv.commerce.mod2'),
        t('srv.commerce.mod3'),
        t('srv.commerce.mod4')
      ],
      badge: t('services.badge_exclusive')
    },
    {
      id: 'secure-systems',
      category: t('srv.secure.category'),
      title: t('srv.secure.title'),
      tagline: t('srv.secure.tagline'),
      description: t('srv.secure.desc'),
      modules: [
        t('srv.secure.mod1'),
        t('srv.secure.mod2'),
        t('srv.secure.mod3'),
        t('srv.secure.mod4')
      ],
      badge: t('services.badge_exclusive')
    }
  ];

  return (
    <section id="services-detailed-section" className="py-24 bg-[#09090b] text-zinc-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div id="services-header-div" className="max-w-3xl mb-16 text-start">
          <span className="font-mono text-[11px] text-gold-300 tracking-[0.3em] uppercase block mb-3">{t('services.badge')}</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-zinc-100 italic font-medium leading-tight tracking-tight">
            {language === 'ar' ? (
              <>
                ما نبنيه، <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">وكيف يخدم أعمالك</span>
              </>
            ) : language === 'en' ? (
              <>
                What we build, <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">and how it serves you</span>
              </>
            ) : (
              <>
                Ce que nous construisons, <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">et ce que ça vous apporte</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-base font-sans text-zinc-300 max-w-xl leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Detailed Grid Modules List */}
        <div id="services-scaffold-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8" dir={isRtl ? 'rtl' : 'ltr'}>
          {activeServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-detailed-${service.id}`}
              className="p-8 bg-[#121214] border border-zinc-900/60 rounded-lg hover:border-gold-300/30 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden text-start"
            >
              {/* Subtle background flare */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-400/5 blur-2xl pointer-events-none rounded-full" />
              
              <div className="space-y-6">
                
                {/* Meta details top row */}
                <div className="flex justify-between items-center pb-4 border-b border-zinc-900">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{service.category}</span>
                  <span className="text-[9px] font-mono text-gold-400 px-2 py-0.5 border border-gold-400/20 bg-gold-400/5 rounded uppercase">
                    {service.badge}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-zinc-200 italic font-semibold leading-snug group-hover:text-gold-200 transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-mono text-[10px] text-glow-gold text-gold-300 tracking-wider">
                    {service.tagline}
                  </p>
                  <p className="font-sans text-[13px] text-zinc-400 leading-relaxed pt-2">
                    {service.description}
                  </p>
                </div>

                {/* Bullet Modules List */}
                <div className="space-y-3 pt-4">
                  <h4 className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                    {language === 'ar' ? 'ما يتضمّنه :' : language === 'en' ? "WHAT'S INCLUDED:" : 'CE QUI EST INCLUS :'}
                  </h4>
                  <ul className="space-y-2.5">
                    {service.modules.map((m, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-[13px] font-sans text-zinc-300">
                        <span className="font-mono text-gold-400 font-bold mt-0.5">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Card Action Link */}
              <div className="pt-8 mt-8 border-t border-zinc-900/85 flex justify-between items-center">
                <div className="flex items-center gap-1 text-[9px] font-mono text-zinc-500 uppercase">
                  <Activity className="w-3.5 h-3.5 text-[#9C5B3C] animate-pulse" />
                  {language === 'ar' ? 'صيانة ودعم متاحان' : language === 'en' ? 'MAINTENANCE AVAILABLE' : 'MAINTENANCE INCLUSE'}
                </div>

                <button
                  id={`service-consult-btn-${service.id}`}
                  onClick={handleConsult}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-bold tracking-wider text-gold-300 hover:text-gold-100 transition-all uppercase cursor-pointer"
                >
                  {t('services.cta')}
                  <ArrowUpRight className="w-4 h-4 text-gold-400" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Confidence Block Section */}
        <div id="expert-reassurance-row" className="mt-16 p-8 rounded-lg bg-zinc-950 border border-zinc-900/60 flex flex-col lg:flex-row gap-10 items-center justify-between text-start" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="space-y-2">
            <h3 className="font-serif text-xl text-zinc-100 italic font-semibold">
              {language === 'ar' ? 'مشروعك يجمع أكثر من خدمة؟' : language === 'en' ? 'Need more than one of these?' : 'Votre projet combine plusieurs services ?'}
            </h3>
            <p className="font-sans text-[13px] text-zinc-400 max-w-xl leading-relaxed">
              {language === 'ar'
                ? 'معظم المشاريع تجمع بين عدة خدمات — موقع جديد بهوية بصرية، أو متجر مرتبط بنظام داخلي. أخبرنا بما تحتاجه ونصمّم لك نطاقاً واضحاً بسعر واحد شفّاف.'
                : language === 'en'
                ? 'Most projects combine a few of these — a new site with a fresh identity, or a store wired into an internal system. Tell us what you need and we\'ll scope it clearly, with one transparent price.'
                : 'La plupart des projets en combinent plusieurs — un nouveau site avec une identité, ou une boutique reliée à un système interne. Dites-nous ce qu\'il vous faut : nous définissons un périmètre clair, à un prix transparent.'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button
              id="reassurance-calc-btn"
              onClick={() => { setActiveTab('estimator'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-6 py-3 bg-zinc-900 text-gold-300 border border-zinc-800 text-xs font-sans font-bold uppercase tracking-wider rounded text-center cursor-pointer hover:bg-zinc-800 w-full lg:w-auto"
            >
              {language === 'ar' ? 'شاهد الأسعار' : language === 'en' ? 'See pricing' : 'Voir les tarifs'}
            </button>
            <button
              id="reassurance-consult-btn"
              onClick={handleConsult}
              className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-zinc-950 text-xs font-sans font-bold uppercase tracking-wider rounded text-center cursor-pointer hover:from-gold-400 hover:to-gold-500 w-full lg:w-auto font-semibold"
            >
              {language === 'ar' ? 'احجز استشارة' : language === 'en' ? 'Book a consultation' : 'Prendre rendez-vous'}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
