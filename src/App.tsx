import { useState } from 'react';
import { ActiveTab } from './types';
import { useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import AgencyHero from './components/AgencyHero';
import AtelierShowcase from './components/AtelierShowcase';
import Methodology from './components/Methodology';
import PricingOffers from './components/PricingOffers';
import ServicesView from './components/ServicesView';
import ServiceDetailView from './components/ServiceDetailView';
import IndustryView from './components/IndustryView';
import ResultsView from './components/ResultsView';
import StudioView from './components/StudioView';
import FaqView from './components/FaqView';
import WhyNavora from './components/WhyNavora';
import LEntretien from './components/LEntretien';
import { ArrowRight, Activity } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('agency');
  const [prefillNotes, setPrefillNotes] = useState('');
  const [detailId, setDetailId] = useState<string | null>(null);
  const { language, t, isRtl } = useLanguage();

  const handleSelectOffer = (text: string) => {
    // PricingOffers owns the tab switch + scroll; here we just stash the prefill text.
    setPrefillNotes(text);
  };

  // Lightweight param-routing for detail pages (no router lib): a tab + a detailId.
  const openService = (id: string) => {
    setDetailId(id);
    setActiveTab('service');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openIndustry = (id: string) => {
    setDetailId(id);
    setActiveTab('industry');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const teaserServices = [
    {
      id: 'bespoke-web',
      category: t('srv.bespoke.category'),
      title: t('srv.bespoke.title'),
      description: t('srv.bespoke.desc')
    },
    {
      id: 'haute-identity',
      category: t('srv.identity.category'),
      title: t('srv.identity.title'),
      description: t('srv.identity.desc')
    },
    {
      id: 'elite-commerce',
      category: t('srv.commerce.category'),
      title: t('srv.commerce.title'),
      description: t('srv.commerce.desc')
    },
    {
      id: 'secure-systems',
      category: t('srv.secure.category'),
      title: t('srv.secure.title'),
      description: t('srv.secure.desc')
    }
  ];

  return (
    <div id="navora-applet-root" className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col justify-between selection:bg-gold-500/30 selection:text-gold-100 relative antialiased overflow-x-hidden">
      
      {/* Absolute top border lighting accent */}
      <div id="top-premium-laser-accent" className="fixed top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-gold-500 via-[#9C5B3C] to-gold-400 z-50 shadow-[0_1px_10px_#d5c076]"></div>
      
      {/* Background Micro Noise filter */}
      <div className="absolute inset-0 bg-noise pointer-events-none z-40 select-none opacity-[0.035]"></div>
 
      {/* Sticky Modular Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main viewport transition panel */}
      <main id="main-content-window" className="flex-grow">
        {activeTab === 'agency' && (
          <div id="agency-page-layout" className="animate-in fade-in duration-700">
            <AgencyHero setActiveTab={setActiveTab} />
            <Methodology />
            
            {/* Inline Mini-Services Section */}
            <section id="mini-services-teaser" className="py-20 bg-zinc-950/40 border-t border-zinc-900/60 relative">
              <div className="max-w-7xl mx-auto px-6" dir={isRtl ? 'rtl' : 'ltr'}>
                <div className="flex flex-col md:flex-row items-baseline justify-between mb-12 gap-6 text-start">
                  <div>
                    <span className="font-mono text-[9px] text-[#9C5B3C] tracking-[0.3em] uppercase block mb-2">{t('mini.badge')}</span>
                    <h3 className="font-serif text-2xl sm:text-3xl italic text-zinc-200">{t('mini.title')}</h3>
                  </div>
                  
                  <button
                    id="teaser-services-btn"
                    onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="inline-flex items-center gap-1 text-xs font-sans font-bold tracking-wider text-gold-300 hover:text-gold-200 uppercase transition-all cursor-pointer"
                  >
                    {t('mini.cta')}
                    <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-start">
                  {teaserServices.map((service) => (
                    <div
                      key={service.id}
                      id={`teaser-srv-${service.id}`}
                      onClick={() => openService(service.id)}
                      className="p-6 bg-[#121214]/60 border border-zinc-900 rounded hover:border-gold-300/20 cursor-pointer h-full flex flex-col justify-between group transition-all"
                    >
                      <div className="space-y-4">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">{service.category}</span>
                        <h4 className="font-serif text-md italic text-zinc-200 group-hover:text-gold-300 transition-all font-semibold">{service.title}</h4>
                        <p className="text-[13px] font-sans text-zinc-400 leading-relaxed line-clamp-3">{service.description}</p>
                      </div>
                      <span className="text-[9px] font-mono text-gold-400 mt-6 tracking-widest block uppercase">{t('mini.explore')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Why Navora — consolidated differentiators + sectors */}
            <WhyNavora setActiveTab={setActiveTab} openIndustry={openIndustry} />
          </div>
        )}

        {activeTab === 'services' && (
          <div className="animate-in fade-in duration-500">
            <ServicesView setActiveTab={setActiveTab} openService={openService} />
          </div>
        )}

        {activeTab === 'service' && (
          <div className="animate-in fade-in duration-500">
            <ServiceDetailView serviceId={detailId} setActiveTab={setActiveTab} openService={openService} openIndustry={openIndustry} />
          </div>
        )}

        {activeTab === 'industry' && (
          <div className="animate-in fade-in duration-500">
            <IndustryView industryId={detailId} setActiveTab={setActiveTab} openService={openService} />
          </div>
        )}

        {activeTab === 'results' && (
          <div className="animate-in fade-in duration-500">
            <ResultsView setActiveTab={setActiveTab} />
          </div>
        )}

        {activeTab === 'atelier' && (
          <div className="animate-in fade-in duration-500 border-b border-zinc-900/60">
            <AtelierShowcase setActiveTab={setActiveTab} />
          </div>
        )}

        {activeTab === 'estimator' && (
          <div className="animate-in fade-in duration-500">
            <PricingOffers onSelectOffer={handleSelectOffer} setActiveTab={setActiveTab} />
          </div>
        )}

        {activeTab === 'studio' && (
          <div className="animate-in fade-in duration-500">
            <StudioView setActiveTab={setActiveTab} />
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="animate-in fade-in duration-500">
            <FaqView setActiveTab={setActiveTab} />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="animate-in fade-in duration-500">
            <LEntretien initialSpecText={prefillNotes} />
          </div>
        )}
      </main>

      {/* Consolidated Flagship Footer */}
      <footer id="main-flagship-footer" className="bg-[#0A0A0C] border-t border-zinc-900 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-zinc-900 text-start" dir={isRtl ? 'rtl' : 'ltr'}>
            
            {/* Column 1: Brand & localization */}
            <div className="md:col-span-3 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded bg-gradient-to-tr from-gold-900 via-zinc-950 to-amber-950 border border-gold-300/30 shadow-md">
                  <span className="font-serif font-bold text-lg text-gold-300 tracking-widest text-glow-gold">N</span>
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-sm tracking-[0.2em] text-zinc-100">NAVORA</h4>
                  <p className="text-[9px] font-mono tracking-wider text-zinc-500">
                    {language === 'ar' ? 'تـأسـس بالـدار الـبـيـضـاء · الـممـلـكـة الـمغـربـيـة' : language === 'en' ? 'EST. CASABLANCA · MOROCCO' : 'ÉTABLIE À CASABLANCA · MAROC'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-400 font-sans leading-relaxed max-w-sm">
                {t('foot.brand_desc')}
              </p>

              <div className="flex items-center gap-2 text-[9px] font-mono text-zinc-500">
                <Activity className="w-3 h-3 text-green-500 flex-shrink-0" />
                <span>{t('foot.status')}</span>
              </div>
            </div>

            {/* Column 2: Quick navigation links */}
            <div className="md:col-span-2 space-y-4">
              <h5 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{t('foot.nav_title')}</h5>
              <div className="flex flex-col gap-2.5 text-xs font-sans text-zinc-300 items-start">
                <button id="foot-nav-agency" onClick={() => { setActiveTab('agency'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('foot.nav.agency')}</button>
                <button id="foot-nav-studio" onClick={() => { setActiveTab('studio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('nav.studio')}</button>
                <button id="foot-nav-services" onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('foot.nav.services')}</button>
                <button id="foot-nav-atelier" onClick={() => { setActiveTab('atelier'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('foot.nav.atelier')}</button>
                <button id="foot-nav-results" onClick={() => { setActiveTab('results'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('results.badge')}</button>
              </div>
            </div>

            {/* Column 3: Industry landing pages */}
            <div className="md:col-span-2 space-y-4">
              <h5 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{t('ind.foot_title')}</h5>
              <div className="flex flex-col gap-2.5 text-xs font-sans text-zinc-300 items-start">
                <button id="foot-ind-hospitality" onClick={() => openIndustry('hospitality')} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('ind.hospitality.name')}</button>
                <button id="foot-ind-realestate" onClick={() => openIndustry('realestate')} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('ind.realestate.name')}</button>
              </div>
            </div>

            {/* Column 4: Get started links */}
            <div className="md:col-span-2 space-y-4">
              <h5 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{t('foot.opt_title')}</h5>
              <div className="flex flex-col gap-2.5 text-xs font-sans text-zinc-300 items-start">
                <button id="foot-nav-estimator" onClick={() => { setActiveTab('estimator'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('foot.opt_estimator')}</button>
                <button id="foot-nav-faq" onClick={() => { setActiveTab('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-gold-300 text-start transition-all cursor-pointer py-1">{t('nav.faq')}</button>
                <button id="foot-nav-contact" onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#9C5B3C] text-start transition-all cursor-pointer py-1">{t('foot.opt_contact')}</button>
                <span className="text-[10px] text-zinc-500 font-mono">{t('foot.concept')}</span>
              </div>
            </div>

            {/* Column 4: Location coordinates */}
            <div className="md:col-span-3 space-y-4 text-xs font-sans text-zinc-400">
              <h5 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{t('foot.address_title')}</h5>
              <p className="leading-relaxed whitespace-pre-line">
                {t('foot.address')}
              </p>
              <div className="pt-2 border-t border-zinc-900 text-[10px] font-mono text-zinc-500 whitespace-pre-line">
                {t('foot.phone')}
              </div>
            </div>

          </div>

          {/* Sub footer copyrights */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 text-[11px] font-mono text-zinc-500" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="text-center md:text-start">
              © {currentYear} NAVORA.MA.{t('foot.copyright')}
            </div>
            <div className="flex flex-wrap gap-4 md:gap-6 justify-center">
              <span className="text-zinc-600">SECURE SSL VALIDATED NETWORK</span>
              <span className="text-gold-400/80">{t('foot.secure_tag')}</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
