import { useLanguage } from '../context/LanguageContext';
import { ActiveTab } from '../types';
import { Check, ArrowUpRight, Activity } from 'lucide-react';

interface ServicesViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  openService: (id: string) => void;
}

interface Service {
  id: string;
  num: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  modules: string[];
  badge: string;
}

export default function ServicesView({ setActiveTab, openService }: ServicesViewProps) {
  const { language, t, isRtl } = useLanguage();

  const handleConsult = () => {
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewLabel = language === 'ar' ? 'عرض الخدمة' : language === 'en' ? 'View service' : 'Voir le service';

  const maintenanceNote =
    language === 'ar' ? 'صيانة ودعم متاحان' : language === 'en' ? 'MAINTENANCE AVAILABLE' : 'MAINTENANCE INCLUSE';

  const services: Service[] = [
    {
      id: 'bespoke-web', num: '01',
      category: t('srv.bespoke.category'), title: t('srv.bespoke.title'), tagline: t('srv.bespoke.tagline'), description: t('srv.bespoke.desc'),
      modules: [t('srv.bespoke.mod1'), t('srv.bespoke.mod2'), t('srv.bespoke.mod3'), t('srv.bespoke.mod4')],
      badge: t('services.badge_exclusive')
    },
    {
      id: 'haute-identity', num: '02',
      category: t('srv.identity.category'), title: t('srv.identity.title'), tagline: t('srv.identity.tagline'), description: t('srv.identity.desc'),
      modules: [t('srv.identity.mod1'), t('srv.identity.mod2'), t('srv.identity.mod3'), t('srv.identity.mod4')],
      badge: t('services.badge_exclusive')
    },
    {
      id: 'elite-commerce', num: '03',
      category: t('srv.commerce.category'), title: t('srv.commerce.title'), tagline: t('srv.commerce.tagline'), description: t('srv.commerce.desc'),
      modules: [t('srv.commerce.mod1'), t('srv.commerce.mod2'), t('srv.commerce.mod3'), t('srv.commerce.mod4')],
      badge: t('services.badge_exclusive')
    },
    {
      id: 'secure-systems', num: '04',
      category: t('srv.secure.category'), title: t('srv.secure.title'), tagline: t('srv.secure.tagline'), description: t('srv.secure.desc'),
      modules: [t('srv.secure.mod1'), t('srv.secure.mod2'), t('srv.secure.mod3'), t('srv.secure.mod4')],
      badge: t('services.badge_exclusive')
    }
  ];

  const featured = services[0];
  const rest = services.slice(1);

  return (
    <section id="services-detailed-section" className="relative py-24 sm:py-32 bg-[#09090b] text-zinc-100 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.04]"></div>
        <div className={`absolute top-[8%] ${isRtl ? 'left-[10%]' : 'right-[10%]'} w-[420px] h-[420px] bg-gold-400/[0.05] blur-[140px] rounded-full`}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <div id="services-header-div" className="max-w-3xl mb-16 text-start" dir={isRtl ? 'rtl' : 'ltr'}>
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

        {/* Featured lead service */}
        <article
          id={`service-card-detailed-${featured.id}`}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#16130c] via-[#100e0c] to-[#0b0b0d] border border-gold-400/30 shadow-[0_24px_70px_-30px_rgba(173,138,48,0.25)] p-8 sm:p-10 lg:p-12 text-start"
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent"></div>
          <span className={`pointer-events-none select-none absolute top-8 ${isRtl ? 'left-10' : 'right-10'} font-serif text-8xl font-bold text-gold-400/[0.08] leading-none`}>
            {featured.num}
          </span>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: identity */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[9px] text-[#9C5B3C] tracking-[0.3em] uppercase">{featured.category}</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-gold-400/30 bg-gold-400/5 font-mono text-[8.5px] tracking-[0.22em] uppercase text-gold-300">
                  <span className="w-1 h-1 rounded-full bg-gold-400 shadow-[0_0_6px_#d5c076]"></span>
                  {t('services.featured_label')}
                </span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl italic font-semibold text-gold-100 leading-tight">{featured.title}</h3>
              <p className="font-mono text-[11px] text-glow-gold text-gold-300 tracking-wider">{featured.tagline}</p>
              <p className="font-sans text-sm text-zinc-300 leading-relaxed max-w-md">{featured.description}</p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  id={`service-view-btn-${featured.id}`}
                  onClick={() => openService(featured.id)}
                  className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  {viewLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  id={`service-consult-btn-${featured.id}`}
                  onClick={handleConsult}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-bold tracking-wider text-gold-300 hover:text-gold-100 transition-all uppercase cursor-pointer"
                >
                  {t('services.cta')}
                  <ArrowUpRight className="w-3.5 h-3.5 text-gold-400" />
                </button>
              </div>
            </div>

            {/* Right: modules */}
            <div className="lg:col-span-7 lg:border-s lg:border-zinc-800/60 lg:ps-10">
              <h4 className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.25em] mb-5">
                {language === 'ar' ? 'ما يتضمّنه' : language === 'en' ? "WHAT'S INCLUDED" : 'CE QUI EST INCLUS'}
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {featured.modules.map((m, idx) => (
                  <li key={idx} className="flex gap-3 items-start text-[13px] font-sans text-zinc-200 leading-relaxed">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-gold-300" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-5 border-t border-zinc-800/60 flex items-center gap-2 text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                <Activity className="w-3.5 h-3.5 text-[#9C5B3C]" />
                {maintenanceNote}
              </div>
            </div>
          </div>
        </article>

        {/* Secondary services */}
        <span className="block mt-16 mb-6 font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase text-start" dir={isRtl ? 'rtl' : 'ltr'}>
          {t('services.all_label')}
        </span>
        <div id="services-scaffold-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6" dir={isRtl ? 'rtl' : 'ltr'}>
          {rest.map((service) => (
            <article
              key={service.id}
              id={`service-card-detailed-${service.id}`}
              className="group relative p-7 bg-[#0e0e10] border border-zinc-900 rounded-xl hover:border-gold-300/25 transition-all duration-500 flex flex-col text-start overflow-hidden"
            >
              <span className={`pointer-events-none select-none absolute top-6 ${isRtl ? 'left-6' : 'right-6'} font-serif text-5xl font-bold text-[#9C5B3C]/[0.07] leading-none`}>
                {service.num}
              </span>

              <div className="relative flex flex-col flex-grow">
                <span className="font-mono text-[9px] text-[#9C5B3C] tracking-[0.3em] uppercase">{service.category}</span>
                <h3 className="mt-4 font-serif text-xl italic font-semibold text-zinc-100 leading-snug group-hover:text-gold-200 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 font-mono text-[10px] text-gold-300/90 tracking-wider">{service.tagline}</p>
                <p className="mt-3 font-sans text-[13px] text-zinc-400 leading-relaxed">{service.description}</p>

                <ul className="mt-5 space-y-2.5 flex-grow">
                  {service.modules.map((m, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start text-[12.5px] font-sans text-zinc-300 leading-relaxed">
                      <Check className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-gold-400/70" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                <button
                  id={`service-view-btn-${service.id}`}
                  onClick={() => openService(service.id)}
                  className="mt-7 pt-5 border-t border-zinc-900 inline-flex items-center justify-between gap-1.5 text-xs font-sans font-bold tracking-wider text-gold-300 hover:text-gold-100 transition-all uppercase cursor-pointer"
                >
                  {viewLabel}
                  <ArrowUpRight className="w-4 h-4 text-gold-400" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Combined-scope reassurance row */}
        <div id="expert-reassurance-row" className="mt-16 p-8 rounded-2xl bg-zinc-950 border border-zinc-900/60 flex flex-col lg:flex-row gap-10 items-center justify-between text-start" dir={isRtl ? 'rtl' : 'ltr'}>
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
