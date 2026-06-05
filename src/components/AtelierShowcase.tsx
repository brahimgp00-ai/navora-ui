import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ActiveTab, Project } from '../types';
import { Eye, ExternalLink, ArrowUpRight, Award, Calendar, Layers, Activity } from 'lucide-react';
import { ASSETS } from '../assets';

interface AtelierShowcaseProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function AtelierShowcase({ setActiveTab }: AtelierShowcaseProps) {
  const { language, t, isRtl } = useLanguage();

  const activeProjects = [
    {
      id: 'royal-riad',
      client: 'Royal Riad Marrakech',
      year: '2025',
      sector: t('work.royal.sector'),
      title: t('work.royal.title'),
      description: t('work.royal.description'),
      scope: [
        t('work.royal.scope1'),
        t('work.royal.scope2'),
        t('work.royal.scope3')
      ],
      results: [
        t('work.royal.result1'),
        t('work.royal.result2')
      ],
      imageUrl: 'royal-riad',
      mockupBgClass: 'from-[#1a1612] to-[#0d0a08]'
    },
    {
      id: 'alami-couture',
      client: 'Alami Couture',
      year: '2026',
      sector: t('work.alami.sector'),
      title: t('work.alami.title'),
      description: t('work.alami.description'),
      scope: [
        t('work.alami.scope1'),
        t('work.alami.scope2'),
        t('work.alami.scope3')
      ],
      results: [
        t('work.alami.result1'),
        t('work.alami.result2')
      ],
      imageUrl: 'alami-couture',
      mockupBgClass: 'from-[#0b090c] to-[#050406]'
    },
    {
      id: 'atlas-metals',
      client: 'Atlas Metals Co.',
      year: '2026',
      sector: t('work.atlas.sector'),
      title: t('work.atlas.title'),
      description: t('work.atlas.description'),
      scope: [
        t('work.atlas.scope1'),
        t('work.atlas.scope2'),
        t('work.atlas.scope3')
      ],
      results: [
        t('work.atlas.result1'),
        t('work.atlas.result2')
      ],
      imageUrl: 'atlas-metals',
      mockupBgClass: 'from-[#0c0a09] to-[#060504]'
    }
  ];

  const [activeProjectId, setActiveProjectId] = useState<string>(activeProjects[0].id);

  const currentProject = activeProjects.find(p => p.id === activeProjectId) || activeProjects[0];

  // Real interface previews keyed by project; procedural SVG is kept as a graceful fallback.
  const [failedShots, setFailedShots] = useState<Record<string, boolean>>({});
  const workShots: Record<string, string> = {
    'royal-riad': ASSETS.workRiad,
    'alami-couture': ASSETS.workCouture,
    'atlas-metals': ASSETS.workPortal
  };

  // Procedural custom luxury SVG placeholders to avoid broken external dependencies and look super premium
  const renderBespokeSVG = (id: string) => {
    switch (id) {
      case 'royal-riad':
        return (
          <svg className="w-full h-full object-cover opacity-80" viewBox="0 0 500 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Dark luxury background */}
            <rect width="500" height="300" fill="#13100B" />
            <circle cx="250" cy="150" r="140" stroke="#d5c076" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.3" />
            <circle cx="250" cy="150" r="110" stroke="#d5c076" strokeWidth="0.8" opacity="0.5" />
            
            {/* Zellige Moroccan Hex Grid Patterns */}
            <path d="M250 40 L285 100 L250 160 L215 100 Z" stroke="#d5c076" strokeWidth="1" opacity="0.6" fill="#241B0F" />
            <path d="M250 160 L285 220 L250 280 L215 220 Z" stroke="#d5c076" strokeWidth="1" opacity="0.6" fill="#241B0F" />
            <path d="M145 100 L180 160 L145 220 L110 160 Z" stroke="#d5c076" strokeWidth="1" opacity="0.4" fill="#241B0F" />
            <path d="M355 100 L390 160 L355 220 L320 160 Z" stroke="#d5c076" strokeWidth="1" opacity="0.4" fill="#241B0F" />
            
            {/* Center Royal Seal Accent */}
            <circle cx="250" cy="150" r="15" fill="#d5c076" opacity="0.8" />
            <circle cx="250" cy="150" r="8" fill="#1a1610" />
            
            {/* Lighting effects */}
            <line x1="250" y1="0" x2="250" y2="300" stroke="#d5c076" strokeWidth="0.5" opacity="0.25" />
            <line x1="0" y1="150" x2="500" y2="150" stroke="#d5c076" strokeWidth="0.5" opacity="0.25" />
            
            <text x="30" y="270" fill="#d5c076" fontFamily="serif" fontSize="12" tracking="6" opacity="0.6">MAISON ROYAL MARRAKECH</text>
            <text x="430" y="40" fill="#d5c076" fontFamily="monospace" fontSize="10" opacity="0.4">CAD: 01_RY</text>
          </svg>
        );
      case 'alami-couture':
        return (
          <svg className="w-full h-full object-cover opacity-80" viewBox="0 0 500 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Black luxury background */}
            <rect width="500" height="300" fill="#0B090C" />
            
            {/* Floating golden and silk purple curve threads */}
            <path d="M-50 150 Q120 50 250 150 T550 150" stroke="#9C5B3C" strokeWidth="0.8" opacity="0.4" />
            <path d="M-50 180 Q100 240 250 120 T550 180" stroke="#d5c076" strokeWidth="1.2" opacity="0.6" />
            <path d="M-50 100 Q150 280 250 170 T550 100" stroke="#d5c076" strokeWidth="0.5" opacity="0.3" strokeDasharray="5 5" />
            
            {/* Tech grid mesh overlay */}
            <g opacity="0.15">
              <line x1="50" y1="0" x2="50" y2="300" stroke="#ffffff" strokeWidth="0.5" />
              <line x1="150" y1="0" x2="150" y2="300" stroke="#ffffff" strokeWidth="0.5" />
              <line x1="250" y1="0" x2="250" y2="300" stroke="#ffffff" strokeWidth="0.5" />
              <line x1="350" y1="0" x2="350" y2="300" stroke="#ffffff" strokeWidth="0.5" />
              <line x1="450" y1="0" x2="450" y2="300" stroke="#ffffff" strokeWidth="0.5" />
            </g>

            {/* Haute couture mannequin geometric lines layout */}
            <g transform="translate(250, 150) scale(0.6)">
              <path d="M0 -120 L40 -60 L15 60 L35 150 L-35 150 L-15 60 L-40 -60 Z" fill="none" stroke="#d5c076" strokeWidth="1" opacity="0.8" />
              <line x1="0" y1="-140" x2="0" y2="180" stroke="#d5c076" strokeWidth="0.5" opacity="0.5" />
              <circle cx="0" cy="-130" r="10" stroke="#d5c076" strokeWidth="1" />
            </g>
            
            <text x="30" y="270" fill="#d5c076" fontFamily="serif" fontSize="12" tracking="6" opacity="0.6">ALAMI COUTURE CLIENT COHORT</text>
            <text x="430" y="40" fill="#9c5b3c" fontFamily="monospace" fontSize="10" opacity="0.4">CAD: 12_CL</text>
          </svg>
        );
      case 'atlas-metals':
        return (
          <svg className="w-full h-full object-cover opacity-80" viewBox="0 0 500 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="500" height="300" fill="#0C0A09" />
            
            {/* Topographic line elevations (Copper fields / Atlas structure) */}
            <path d="M 50,220 Q 150,150 250,250 T 450,120" stroke="#c16e45" strokeWidth="1.2" opacity="0.7" fill="none" />
            <path d="M 50,240 Q 150,130 250,230 T 450,100" stroke="#c16e45" strokeWidth="0.8" opacity="0.4" fill="none" />
            <path d="M 50,200 Q 150,170 250,270 T 450,140" stroke="#c16e45" strokeWidth="0.5" opacity="0.3" fill="none" />
            
            {/* Grid structure indicating industrial telemetry coordinates */}
            <g opacity="0.1">
              <line x1="0" y1="50" x2="500" y2="50" stroke="#ffffff" strokeWidth="0.5" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="#ffffff" strokeWidth="0.5" />
              <line x1="0" y1="190" x2="500" y2="190" stroke="#ffffff" strokeWidth="0.5" />
              <line x1="0" y1="260" x2="500" y2="260" stroke="#ffffff" strokeWidth="0.5" />
            </g>

            {/* Logistics connection glowing nodes */}
            <circle cx="150" cy="180" r="4" fill="#c16e45" className="animate-ping" />
            <circle cx="150" cy="180" r="3" fill="#ffffff" />
            
            <circle cx="340" cy="188" r="4" fill="#d5c076" />
            <line x1="150" y1="180" x2="340" y2="188" stroke="#d5c076" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.6" />
            
            <circle cx="280" cy="80" r="2.5" fill="#c16e45" />
            <line x1="340" y1="188" x2="280" y2="80" stroke="#c16e45" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.6" />
            
            <text x="30" y="270" fill="#c16e45" fontFamily="serif" fontSize="12" tracking="6" opacity="0.6">ATLAS TRANSPORT SYSTEM OVERHAUL</text>
            <text x="430" y="40" fill="#d5c076" fontFamily="monospace" fontSize="10" opacity="0.4">SYS: 99_OR</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="atelier-showcase-section" className="py-24 bg-[#09090b] border-t border-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div id="atelier-title-block" className="max-w-3xl mb-16 text-start">
          <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-3">{t('work.badge')}</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-zinc-100 italic font-medium leading-tight tracking-tight">
            {language === 'ar' ? (
              <>
                أعمالنا و<span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">حالات مختارة</span>
              </>
            ) : language === 'en' ? (
              <>
                Our work and <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">selected cases</span>
              </>
            ) : (
              <>
                Nos réalisations et <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">études de cas</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-sm font-sans text-zinc-400 max-w-xl leading-relaxed">
            {t('work.subtitle')}
          </p>
          <button
            id="atelier-results-link"
            onClick={() => { setActiveTab('results'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-sans font-bold tracking-wider text-gold-300 hover:text-gold-100 uppercase transition-all cursor-pointer"
          >
            {language === 'ar' ? 'النتائج التي نصمّم من أجلها' : language === 'en' ? 'The outcomes we design for' : 'Les résultats que nous visons'}
            <ArrowUpRight className="w-3.5 h-3.5 text-gold-400" />
          </button>
        </div>

        {/* Tab Selection Row */}
        <div id="project-toggle-tabs" className="flex flex-wrap gap-4 border-b border-zinc-900 pb-8 mb-12" dir={isRtl ? 'rtl' : 'ltr'}>
          {activeProjects.map((proj) => (
            <button
              key={proj.id}
              id={`atelier-tab-${proj.id}`}
              onClick={() => setActiveProjectId(proj.id)}
              className={`px-5 py-3 rounded text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeProjectId === proj.id
                  ? 'bg-zinc-900 border-l-2 border-gold-300 text-gold-300 shadow-[0_4px_16px_rgba(213,192,118,0.03)]'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {proj.client}
            </button>
          ))}
        </div>

        {/* Detailed Showcase Layout */}
        <div id="atelier-display-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" dir={isRtl ? 'rtl' : 'ltr'}>
          
          {/* Virtual Device Viewport Mockup (Left 7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div id="device-container-mock" className={`rounded-xl border border-zinc-900 overflow-hidden bg-gradient-to-b ${currentProject.mockupBgClass} p-4 sm:p-8 flex flex-col justify-between h-full min-h-[460px] relative`}>
              
              {/* Premium Top Bar of Mock Browser */}
              <div className="flex items-center justify-between border-b border-zinc-800/60 pb-4 mb-6">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/30"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/30"></span>
                </div>
                <div className="px-5 py-0.5 rounded bg-zinc-950/80 border border-zinc-900/60 text-[9px] font-mono text-zinc-500 tracking-wide select-none">
                  secure.client.{currentProject.id}.ma
                </div>
                <div className="w-4 h-4 rounded-full border border-zinc-800 flex items-center justify-center">
                  <Eye className="w-2.5 h-2.5 text-zinc-500" />
                </div>
              </div>

              {/* Central Dynamic Asset Canvas Screen */}
              <div id="dynamic-mockup-screen" className="relative rounded-lg overflow-hidden border border-zinc-900 bg-zinc-950 flex-grow hover:border-gold-300/20 transition-all duration-500 group shadow-2xl">
                {failedShots[currentProject.id] ? (
                  renderBespokeSVG(currentProject.imageUrl)
                ) : (
                  <img
                    src={workShots[currentProject.id]}
                    alt={`${currentProject.title} — interface preview`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                    onError={() => setFailedShots((f) => ({ ...f, [currentProject.id]: true }))}
                  />
                )}

                {/* Accent Tag */}
                <span className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'} bg-zinc-950/90 border border-zinc-900 text-[9px] font-mono font-medium text-gold-300 py-1 px-2 rounded`}>
                  {currentProject.sector}
                </span>
                
                {/* Tech specifications watermark details */}
                <div className="absolute right-4 bottom-4 flex flex-col items-end opacity-0 group-hover:opacity-100 transition-all duration-300 text-[8px] font-mono text-zinc-500">
                  <span>SSL SECURED</span>
                  <span>RESPONSIVE</span>
                  <span>FAST LOAD TIMES</span>
                </div>
              </div>

              {/* Micro-footer of Device */}
              <div className="flex justify-between items-center mt-6 text-[10px] font-mono text-zinc-600 border-t border-zinc-800/40 pt-4">
                <span>© {currentProject.year} {currentProject.client}</span>
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-gold-300 animate-pulse" />
                  {language === 'ar' ? 'ملكية كاملة للعميل' : language === 'en' ? 'FULL CLIENT OWNERSHIP' : 'PROPRIÉTÉ CLIENT COMPLÈTE'}
                </span>
              </div>
            </div>
          </div>

          {/* Project Editorial Case & Results (Right 5 Columns) */}
          <div id="project-case-details" className="lg:col-span-5 flex flex-col justify-between space-y-8 text-start">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-gold-300 px-2 py-0.5 border border-gold-300/20 bg-gold-300/5 rounded">
                  {currentProject.year}
                </span>
                <span className="font-sans text-xs text-zinc-500">
                  {currentProject.sector}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-zinc-100 italic">
                {currentProject.title}
              </h3>

              <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                {currentProject.description}
              </p>

              {/* Engineering Scope Blocks */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 border-b border-zinc-900 pb-2">
                  {language === 'ar' ? 'ما أنجزناه' : language === 'en' ? 'WHAT WE DID' : 'CE QUE NOUS AVONS FAIT'}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] font-sans text-zinc-300">
                  {currentProject.scope.map((s, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-glow-gold text-gold-400 font-mono mt-0.5">·</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Business Results Panel */}
              <div className="space-y-3 pt-4">
                <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#9C5B3C] border-b border-zinc-900 pb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  {language === 'ar' ? 'الأهداف والنتائج :' : language === 'en' ? 'GOALS & OUTCOMES:' : 'OBJECTIFS & RÉSULTATS :'}
                </h4>
                <div className="space-y-2.5">
                  {currentProject.results.map((r, idx) => (
                    <div key={idx} className="p-3 bg-zinc-950/60 border border-zinc-900 rounded flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-300 mt-1.5 shadow-[0_0_10px_#d5c076]"></div>
                      <span className="font-sans text-[13px] text-zinc-300 leading-relaxed">{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-900">
              <button
                onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-wider text-gold-300 hover:text-gold-200 transition-all uppercase group cursor-pointer"
              >
                {language === 'ar' ? 'ناقش مشروعاً مماثلاً' : language === 'en' ? 'Discuss a similar project' : 'Discuter d\'un projet similaire'}
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
