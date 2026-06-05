import { useState } from 'react';
import { ActiveTab } from '../types';
import { Sparkles, Terminal, Menu, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t, isRtl } = useLanguage();

  const navItems: { id: ActiveTab; labelKey: string }[] = [
    { id: 'studio', labelKey: 'nav.studio' },
    { id: 'services', labelKey: 'nav.services' },
    { id: 'atelier', labelKey: 'nav.atelier' },
    { id: 'estimator', labelKey: 'nav.estimator' },
    { id: 'faq', labelKey: 'nav.faq' }
  ];

  const handleTabChange = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="main-header" className="fixed inset-x-0 top-0 w-full z-50 bg-[#09090b]/80 backdrop-blur-md border-b border-zinc-900/40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div id="brand-logo" className="flex items-center gap-3 cursor-pointer" onClick={() => handleTabChange('agency')}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded bg-gradient-to-tr from-gold-900 via-zinc-900 to-amber-950 border border-gold-300/30">
            <span className="font-serif font-semibold text-lg text-gold-300 tracking-widest text-glow-gold">N</span>
            <div className="absolute inset-0.5 rounded border border-gold-400/5 opacity-40"></div>
          </div>
          <div className="text-left">
            <h1 className="font-sans font-bold tracking-[0.25em] text-sm text-zinc-100 uppercase">NAVORA</h1>
            <p className="text-[9px] font-mono tracking-widest text-gold-300 uppercase">PREMIUM DIGITAL</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-1.5 bg-zinc-950/40 border border-zinc-900/50 p-1 rounded-full px-2" dir={isRtl ? 'rtl' : 'ltr'}>
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-btn-${item.id}`}
              onClick={() => handleTabChange(item.id)}
              className={`px-4 py-2 rounded-full font-sans text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-gold-300/10 text-gold-300 border-b border-gold-300/30 shadow-[0_4px_12px_rgba(213,192,118,0.08)]'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 border border-transparent'
              }`}
            >
              {t(item.labelKey)}
            </button>
          ))}
        </nav>

        {/* Global Controls: Language Picker & Action CTA */}
        <div className="hidden lg:flex items-center gap-6" dir={isRtl ? 'rtl' : 'ltr'}>
          
          {/* Segmented Deluxe Language Picker */}
          <div className="flex items-center bg-zinc-950/60 p-0.5 rounded border border-zinc-900/80 font-mono text-[10px] gap-0.5">
            {(['fr', 'en', 'ar'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1 rounded text-[9.5px] transition-all uppercase cursor-pointer ${
                  language === lang
                    ? 'bg-gold-500/15 text-gold-300 font-bold border border-gold-300/20'
                    : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                }`}
              >
                {lang === 'ar' ? 'عربي' : lang}
              </button>
            ))}
          </div>

          <button
            id="button-entretien-cta"
            onClick={() => handleTabChange('contact')}
            className={`flex items-center gap-2 px-5 py-2.5 bg-gold-400/10 hover:bg-gold-400/15 text-gold-300 hover:text-gold-200 border border-gold-400/30 hover:border-gold-300/60 transition-all duration-300 rounded text-xs font-sans font-semibold tracking-wider uppercase cursor-pointer ${
              activeTab === 'contact' ? 'bg-gold-400/20 border-gold-300 text-gold-100' : ''
            }`}
          >
            {t('nav.cta')}
            {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 hover:translate-x-1" />}
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex items-center lg:hidden" dir={isRtl ? 'rtl' : 'ltr'}>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 border border-zinc-800 rounded bg-zinc-950/60 text-zinc-300 hover:text-gold-300 hover:border-gold-400/30 transition-all cursor-pointer animate-in fade-in"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="lg:hidden absolute top-20 inset-x-0 w-full bg-[#09090b] border-b border-zinc-900 px-6 py-6 flex flex-col gap-5 animate-in slide-in-from-top-4 duration-300" dir={isRtl ? 'rtl' : 'ltr'}>
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between border-b border-zinc-900/60 pb-3">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">LANGUE / الـلـغـة</span>
            <div className="flex items-center bg-zinc-950 p-0.5 rounded border border-zinc-900 font-mono text-[10px] gap-1">
              {(['fr', 'en', 'ar'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1.5 rounded text-[10px] transition-all uppercase cursor-pointer ${
                    language === lang
                      ? 'bg-gold-500/15 text-gold-300 font-bold border border-gold-300/20'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-btn-${item.id}`}
                onClick={() => handleTabChange(item.id)}
                className={`w-full py-3 px-4 rounded font-sans text-sm font-medium tracking-wide transition-all ${
                  isRtl ? 'text-right' : 'text-left'
                } ${
                  activeTab === item.id
                    ? 'bg-gold-500/10 text-gold-300 border-l-2 border-gold-400'
                    : 'text-zinc-400 hover:text-zinc-200 border-l border-transparent'
                }`}
              >
                {t(item.labelKey)}
              </button>
            ))}
          </div>

          <button
            id="mobile-button-entretien"
            onClick={() => handleTabChange('contact')}
            className="w-full py-3.5 bg-gradient-to-r from-zinc-950 to-zinc-900 text-gold-300 border border-gold-300/30 font-sans font-semibold text-xs text-center uppercase tracking-widest rounded cursor-pointer hover:bg-zinc-900"
          >
            {t('nav.demande_entretien')}
          </button>
        </div>
      )}
    </header>
  );
}
