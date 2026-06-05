import { useState, useEffect } from 'react';
import { ActiveTab, EstimatorFeature, EstimatorAddon } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Server, HelpCircle, HardDrive, Cpu, Sliders, CheckCircle, ArrowLeft, ArrowRight, Layers } from 'lucide-react';

interface AtlasEstimatorProps {
  onExportToContact: (estimateText: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function AtlasEstimator({ onExportToContact, setActiveTab }: AtlasEstimatorProps) {
  const { language, t, isRtl } = useLanguage();

  const SCALE_PRESETS = [
    { 
      id: 'boutique', 
      label: language === 'ar' ? 'بوتيك وعلامات فاخرة' : language === 'en' ? 'Boutique & Luxury' : 'Boutique & Luxe', 
      multiplier: 1.0, 
      desc: language === 'ar' 
        ? 'مصمم للفنادق الراقية المحلية ودور الأزياء والمصدرين الباحثين عن أعلى مستويات الحرفية والتفرد.' 
        : language === 'en' 
        ? 'Designed for high-end local hotels, fashion maisons, or custom exporters looking for exceptional craft.' 
        : 'Conçu pour les hôtels de charme, maisons de couture ou exportateurs à la recherche d\'une finesse absolue.' 
    },
    { 
      id: 'mid-market', 
      label: language === 'ar' ? 'أعمال ومؤسسات صاعدة' : language === 'en' ? 'Enterprise Growth' : 'Entreprise de Croissance', 
      multiplier: 1.5, 
      desc: language === 'ar'
        ? 'مصمم للشركات المغربية الكبرى التي تتطلب علامة تجارية قوية، أنظمة ربط عملاء متقدمة وأدوات تفاعلية حديثة.'
        : language === 'en'
        ? 'Designed for expanding mid-size Moroccan champions requiring structured branding, CRM and modern client tools.'
        : 'Conçu pour les futurs leaders de l\'économie marocaine nécessitant un branding solide et des outils clients avancés.'
    },
    { 
      id: 'multinational',
      label: language === 'ar' ? 'مؤسسة كبرى' : language === 'en' ? 'Large Enterprise' : 'Grande Entreprise',
      multiplier: 2.2, 
      desc: language === 'ar'
        ? 'مصمم للمؤسسات الوطنية الكبرى، المجموعات الصناعية والمناجم مع متطلبات أمان متقدمة ورقابة على مدار الساعة.'
        : language === 'en'
        ? 'Designed for national institutions, conglomerates or mining systems with extensive database requirements and 24/7 SLAs.'
        : 'Dédié aux conglomérats industriels ou institutions requérant de vastes pipelines de données et un SLA 24/7.'
    }
  ];

  const CORE_MODULES: EstimatorFeature[] = [
    { 
      id: 'creative-direction', 
      name: language === 'ar' ? 'Direction Artistique & Identité (Branding)' : language === 'en' ? 'Art Direction & Branding' : 'Direction Artistique & Identité (Branding)', 
      description: language === 'ar'
        ? 'كتيبات الهوية البصرية الحصرية للمؤسسات، نظم طباعية فاخرة، وتصاميم رسومية مخصصة للعلامة مع تسليم السورس.'
        : language === 'en'
        ? 'Bespoke corporate identity guidelines, typography system styling, custom vector iconography library, assets layout.'
        : 'Guide de style exclusif, harmonie typographique, création d\'icônes vectorielles personnalisées et mise en page.', 
      basePrice: 45000 
    },
    { 
      id: 'core-web', 
      name: language === 'ar' ? 'React & Vite (Core UI) نظام ويب رياكت مخصص' : language === 'en' ? 'React & Vite System (Core UI)' : 'Système Web React & Vite (Core UI)', 
      description: language === 'ar'
        ? 'معمارية ويب متقدمة فائقة السرعة والاستجابة وتصاميم فريدة يدوية بالكامل، خالية من أي برمجيات خارجية بطيئة.'
        : language === 'en'
        ? 'Surgical design integration, lightning-fast animations, native accessibility checks, zero-template clean code.'
        : 'Intégration d\'excellence sur mesure, animations fluides, conformité d\'accès stricte et code propre ultra-rapide.', 
      basePrice: 75000 
    },
    { 
      id: 'custom-cms', 
      name: language === 'ar' ? 'لوحة إدارة وتعديل محتوى مستقلة (Headless CMS)' : language === 'en' ? 'Headless Property CMS Engine' : 'Moteur de Gestion Propriétaire (Headless CMS)', 
      description: language === 'ar'
        ? 'لوحة تحكم وتعديل مرنة للمطور والعميل لامتلاك البيانات بالكامل والتحكم بمظهر ومنافذ الصفحة تماماً.'
        : language === 'en'
        ? 'Tailored client-facing admin portal with specialized content fields, direct database storage, and absolute control.'
        : 'Portail d\'administration autonome sur mesure pour la gestion fluide de vos contenus.',
      basePrice: 35000 
    },
    { 
      id: 'b2b-portal', 
      name: language === 'ar' ? 'E-Commerce / بوابة التجارة الدولية الآمنة' : language === 'en' ? 'Secure Checkout / E-Commerce Hub' : 'E-Commerce / Passerelle Client Sécurisée', 
      description: language === 'ar'
        ? 'تكامل مع بوابات الدفع المغربية والدولية وتشفير كامل للعمليات والمستخدمين وعضوية العملاء.'
        : language === 'en'
        ? 'Moroccan & international credit-card gateways, encrypted checkout portals, and custom loyalty portals.'
        : 'Intégration de passerelles de crédit marocaines et internationales, transactions cryptées de bout en bout.', 
      basePrice: 60000 
    },
    { 
      id: 'database-systems', 
      name: language === 'ar' ? 'معالجة البيانات والشبكة الداخلية' : language === 'en' ? 'Data Engineering & Intranet' : 'Ingénierie de Données & Intranet', 
      description: language === 'ar'
        ? 'معماريات قواعد بيانات Cloud SQL لحساب وضبط الأنظمة الحيوية لنمو وسرية بيانات المؤسسة.'
        : language === 'en'
        ? 'Bespoke relational cloud SQL setups or custom firestore structure design, heavy asset pipeline delivery.'
        : 'Configuration de bases de données relationnelles Cloud SQL ou architectures Firestore avancées.', 
      basePrice: 50000 
    }
  ];

  const SUPPORT_SLAS = [
    { 
      id: 'basic', 
      name: language === 'ar' ? 'دعم قياسي' : language === 'en' ? 'Standard support' : 'Support standard',
      price: 0, 
      responseTime: language === 'ar' ? '٢٤ ساعة' : language === 'en' ? '24 hours' : '24 heures', 
      desc: language === 'ar' ? 'صيانة قياسية وتعديلات بسيطة في أوقات العمل الرسمية.' : language === 'en' ? 'Standard business hours maintenance and minor revisions.' : 'Maintenance standard durant les heures normales de bureau.' 
    },
    { 
      id: 'silver', 
      name: language === 'ar' ? 'دعم بأولوية' : language === 'en' ? 'Priority support' : 'Support prioritaire',
      price: 12000, 
      responseTime: language === 'ar' ? '٤ ساعات' : language === 'en' ? '4 hours' : '4 heures', 
      desc: language === 'ar' ? 'ساعات عمل ممتدة، أولوية توافر المطورين، وفحوصات دورية للأداء والسرعة.' : language === 'en' ? 'Extended support hours, priority developer availability, monthly performance checks.' : 'Prises en charge prolongées, développeurs dédiés désignés.' 
    },
    { 
      id: 'platinum', 
      name: language === 'ar' ? 'دعم متقدم' : language === 'en' ? 'Premium support' : 'Support premium',
      price: 35000, 
      responseTime: language === 'ar' ? 'أقل من ٣٠ دقيقة' : language === 'en' ? 'Under 30 mins' : 'Moins de 30 mins', 
      desc: language === 'ar' ? 'مراقبة مستمرة لأوقات التشغيل والجهوزية، خط ساخن مباشر وحلول فورية للأعطال.' : language === 'en' ? '24/7 active uptime monitoring, dedicated standby engineer hotline, zero-delay hotfixes.' : 'Monitoring proactif permanent de la bande passante, accès direct dédié 24/7.' 
    }
  ];

  const [scale, setScale] = useState('boutique');
  const [selectedModules, setSelectedModules] = useState<string[]>(['creative-direction', 'core-web']);
  const [selectedSLA, setSelectedSLA] = useState('basic');
  const [devWeeks, setDevWeeks] = useState(6);

  // Totals calculations
  const [baseTotal, setBaseTotal] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);

  useEffect(() => {
    const scaleObj = SCALE_PRESETS.find(s => s.id === scale) || SCALE_PRESETS[0];
    const slaObj = SUPPORT_SLAS.find(s => s.id === selectedSLA) || SUPPORT_SLAS[0];

    // Modules base total calculate
    let sum = 0;
    CORE_MODULES.forEach(mod => {
      if (selectedModules.includes(mod.id)) {
        sum += mod.basePrice;
      }
    });

    const scaledPrice = sum * scaleObj.multiplier;
    const total = scaledPrice + slaObj.price;

    setBaseTotal(scaledPrice);
    setFinalTotal(total);

    // Calculate approximate engineering weeks based on components selected
    const computedWeeks = Math.max(4, Math.round((selectedModules.length * 1.5 + (scale === 'multinational' ? 4 : scale === 'mid-market' ? 2 : 0))));
    setDevWeeks(computedWeeks);
  }, [scale, selectedModules, selectedSLA]);

  const toggleModule = (id: string) => {
    if (selectedModules.includes(id)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter(m => m !== id));
      }
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  const handleExport = () => {
    const scaleLabel = SCALE_PRESETS.find(s => s.id === scale)?.label;
    const slaLabel = SUPPORT_SLAS.find(s => s.id === selectedSLA)?.name;
    const moduleLabels = CORE_MODULES.filter(m => selectedModules.includes(m.id)).map(m => m.name).join(', ');
    
    let textSnippet = '';
    if (language === 'ar') {
      textSnippet = `السلام عليكم فريق نافورا،\nلقد قمت بإعداد تفاصيل مبدئية لتقدير تكاليف مشروعنا عبر حاسبة المعيار الرقمي:\n- إطار وهوية المشروع: ${scaleLabel}\n- الوحدات والمكونات الإستراتيجية: ${moduleLabels}\n- فئة عهد الدعم الفني: ${slaLabel}\n- مدة الاستجابة والبرمجة التقريبية: ~${devWeeks} أسابيع من العمل البرمجي الفعال.\n- الميزانية الإجمالية التقديرية: ${finalTotal.toLocaleString('fr-FR')} درهم مغربي (H.T.).\nأود جدولة مقابلة خاصة لمناقشة التفاصيل وخريطة الطريق الحصرية لعلامتنا.`;
    } else if (language === 'en') {
      textSnippet = `Hello Navora, \nI have configured an initial estimate on the Atelier Configurator. \n- Project scale: ${scaleLabel}\n- Active Modules: ${moduleLabels}\n- Maintenance level: ${slaLabel}\n- Estimated timeline: ~${devWeeks} weeks of active development.\n- Estimated global budget: ${finalTotal.toLocaleString('fr-FR')} MAD.\nI would like to schedule a private interview to detail our requirements.`;
    } else {
      textSnippet = `Bonjour Navora, \nJ'ai configuré un premier devis préliminaire sur l'Atelier Configurator. \n- Échelle du projet : ${scaleLabel}\n- Modules sélectionnés : ${moduleLabels}\n- Niveau de maintenance requis : ${slaLabel}\n- Durée estimée : ~${devWeeks} semaines d'ingénierie active.\n- Budget total estimé : ${finalTotal.toLocaleString('fr-FR')} MAD.\nJe souhaite planifier un entretien privé pour détailler nos exigences.`;
    }
    
    onExportToContact(textSnippet);
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="atlas-configurator-section" className="py-24 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div id="estimator-header" className="max-w-3xl mb-16 text-start">
          <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-3">{t('est.badge')}</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-zinc-100 italic font-medium leading-tight tracking-tight">
            {language === 'ar' ? (
              <>
                احسب تكلفة <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">مشروعك الرقمي</span>
              </>
            ) : language === 'en' ? (
              <>
                Estimate the cost of your <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">digital project</span>
              </>
            ) : (
              <>
                Estimez le coût de votre <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">projet digital</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-sm font-sans text-zinc-400 max-w-xl leading-relaxed">
            {t('est.subtitle')}
          </p>
        </div>

        {/* Dynamic Configurator Grid */}
        <div id="estimator-layout-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" dir={isRtl ? 'rtl' : 'ltr'}>
          
          {/* Controls Side (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-10 text-start">
            
            {/* STEP 1: Scale selection */}
            <div id="step-scale-selection" className="p-6 bg-[#121214] border border-zinc-900 rounded-lg relative">
              <span className={`absolute -top-3.5 ${isRtl ? 'right-6' : 'left-6'} px-3 py-1 bg-[#121214] border border-zinc-900 text-[10px] font-mono font-medium text-gold-300 tracking-wider`}>
                {language === 'ar' ? 'الخطوة الأولى · حجم المشروع' : language === 'en' ? 'STEP 01 · PROJECT SIZE' : 'ÉTAPE 01 · TAILLE DU PROJET'}
              </span>
              <div className="space-y-4 pt-3">
                <span className="block text-xs font-sans font-medium text-zinc-400">
                  {language === 'ar' ? 'ما حجم مؤسستك؟' : language === 'en' ? 'What size is your organization?' : 'Quelle est la taille de votre organisation ?'}
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {SCALE_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      id={`scale-preset-${p.id}`}
                      onClick={() => setScale(p.id)}
                      className={`p-4 rounded-md text-start transition-all cursor-pointer ${
                        scale === p.id
                          ? 'bg-gold-500/10 border border-gold-400 text-gold-100 shadow-[0_4px_16px_rgba(213,192,118,0.05)]'
                          : 'bg-zinc-950/50 border border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-zinc-200'
                      }`}
                    >
                      <span className="block text-xs font-bold uppercase tracking-wider">{p.label}</span>
                      <span className="block text-xs mt-2 font-sans font-normal opacity-75 leading-relaxed">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* STEP 2: Core modules selection */}
            <div id="step-modules-selection" className="p-6 bg-[#121214] border border-zinc-900 rounded-lg relative space-y-6">
              <span className={`absolute -top-3.5 ${isRtl ? 'right-6' : 'left-6'} px-3 py-1 bg-[#121214] border border-zinc-900 text-[10px] font-mono font-medium text-gold-300 tracking-wider`}>
                {language === 'ar' ? 'الخطوة الثانية · المكونات والنظم النشطة' : language === 'en' ? 'STEP 02 · ACTIVE MODULES' : 'ÉTAPE 02 · MODULES SYSTÈMES ACTIFS'}
              </span>
              <div className="pt-2">
                <span className="block text-xs font-sans font-medium text-zinc-400 mb-4">
                  {language === 'ar' ? 'اختر المكوّنات التي يحتاجها مشروعك :' : language === 'en' ? 'Select the components your project needs:' : 'Sélectionnez les composants nécessaires :'}
                </span>
                
                <div className="space-y-3">
                  {CORE_MODULES.map((item) => {
                    const isChecked = selectedModules.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        id={`module-card-${item.id}`}
                        onClick={() => toggleModule(item.id)}
                        className={`p-4 rounded border transition-all cursor-pointer flex gap-4 justify-between items-center ${
                          isChecked
                            ? 'bg-gold-500/5 border-gold-300/40 text-glow-gold shadow-[0_2px_12px_rgba(213,192,118,0.02)] text-zinc-100'
                            : 'bg-zinc-950/40 border-zinc-900/60 text-zinc-500 hover:border-zinc-800'
                        }`}
                      >
                        <div className="flex gap-3.5 items-start">
                          <div id={`check-indicator-${item.id}`} className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center text-[9px] ${
                            isChecked ? 'bg-gold-300 text-zinc-950 border-gold-300 font-bold' : 'border-zinc-800'
                          }`}>
                            {isChecked && '✓'}
                          </div>
                          <div>
                            <h4 className={`text-xs font-semibold tracking-wider ${isChecked ? 'text-zinc-100 font-bold' : 'text-zinc-400'}`}>
                              {item.name}
                            </h4>
                            <p className="text-xs font-sans mt-1 text-zinc-400 leading-relaxed max-w-md">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <div className={`${isRtl ? 'text-left' : 'text-right'} flex-shrink-0`}>
                          <span className={`block font-mono text-xs font-semibold ${isChecked ? 'text-gold-300 font-bold' : 'text-zinc-500'}`}>
                            +{item.basePrice.toLocaleString('fr-FR')} MAD
                          </span>
                          <span className="block text-[8px] font-mono text-zinc-600 uppercase">
                            {language === 'ar' ? 'تكلفة أساسية' : language === 'en' ? 'Base price' : 'Tarif de base'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* STEP 3: Support SLA Tier */}
            <div id="step-sla-selection" className="p-6 bg-[#121214] border border-zinc-900 rounded-lg relative space-y-6">
              <span className={`absolute -top-3.5 ${isRtl ? 'right-6' : 'left-6'} px-3 py-1 bg-[#121214] border border-zinc-900 text-[10px] font-mono font-medium text-gold-300 tracking-wider`}>
                {language === 'ar' ? 'الخطوة الثالثة · الدعم والصيانة' : language === 'en' ? 'STEP 03 · SUPPORT & MAINTENANCE' : 'ÉTAPE 03 · SUPPORT & MAINTENANCE'}
              </span>
              <div className="pt-2 space-y-4">
                <span className="block text-xs font-sans font-medium text-zinc-400">
                  {language === 'ar' ? 'ما مستوى الدعم الذي تحتاجه؟' : language === 'en' ? 'What level of support do you need?' : 'Quel niveau de support souhaitez-vous ?'}
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {SUPPORT_SLAS.map((item) => (
                    <button
                      key={item.id}
                      id={`sla-preset-${item.id}`}
                      onClick={() => setSelectedSLA(item.id)}
                      className={`p-4 rounded text-start transition-all flex flex-col justify-between h-44 cursor-pointer border ${
                        selectedSLA === item.id
                          ? 'bg-gold-500/10 border-gold-400 text-zinc-100 shadow-[0_4px_16px_rgba(213,192,118,0.05)]'
                          : 'bg-zinc-950/40 border-zinc-900/60 text-zinc-400 hover:border-zinc-800 hover:text-zinc-200'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider">{item.name}</span>
                        <p className="text-[10px] font-sans text-zinc-400 leading-relaxed mt-1.5">{item.desc}</p>
                      </div>
                      
                      <div className="pt-3 border-t border-zinc-900/80 w-full mt-3">
                        <div className="flex justify-between items-center text-[9px]">
                          <span className="text-zinc-500 uppercase font-mono">{language === 'ar' ? 'زمن الاستجابة :' : language === 'en' ? 'Response time:' : 'Délai de réponse :'}</span>
                          <span className="font-semibold font-sans text-zinc-300">{item.responseTime}</span>
                        </div>
                        <div className="flex justify-between items-center mt-1 text-[9px]">
                          <span className="text-zinc-500 uppercase font-mono">{language === 'ar' ? 'التكلفة :' : language === 'en' ? 'Cost:' : 'Coût :'}</span>
                          <span className="font-mono font-bold text-gold-300">
                            {item.price === 0
                              ? (language === 'ar' ? 'مجاني' : language === 'en' ? 'Free' : 'Gratuit')
                              : `+${item.price.toLocaleString('fr-FR')} MAD / ${language === 'ar' ? 'سنة' : language === 'en' ? 'yr' : 'an'}`}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Pricing Summary Sidebar (Right 5 Columns) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div id="pricing-results-card" className="p-8 bg-gradient-to-b from-[#121214] to-[#0d0d0f] border border-zinc-900 rounded-lg relative overflow-hidden">
              
              {/* Premium Glow Accents */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 blur-3xl rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-copper-500/5 blur-3xl rounded-full"></div>

              <div className="relative space-y-8 text-start">
                <div>
                  <h3 className="font-serif text-lg text-zinc-100 font-semibold italic">
                    {language === 'ar' ? 'تقديرك المبدئي' : language === 'en' ? 'Your preliminary estimate' : 'Votre estimation préliminaire'}
                  </h3>
                  <p className="text-[10px] font-mono mt-1 text-zinc-500 tracking-wider">NAVORA SPECIFICATIONS SHEET</p>
                </div>

                {/* Scope specifics list */}
                <div id="scope-specifics-grid" className="space-y-4 border-b border-zinc-900 pb-6 text-xs text-zinc-300">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 font-sans">{language === 'ar' ? 'حجم المشروع :' : language === 'en' ? 'Project size:' : 'Taille du projet :'}</span>
                    <span className="font-mono text-glow-gold text-zinc-200 uppercase tracking-wider">
                      {SCALE_PRESETS.find(s => s.id === scale)?.label}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-zinc-500 font-sans">{language === 'ar' ? 'المكوّنات المفعّلة :' : language === 'en' ? 'Active components:' : 'Composants activés :'}</span>
                    <span className="font-mono text-zinc-200 text-glow-gold">
                      {selectedModules.length} / {CORE_MODULES.length}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-zinc-500 font-sans">{language === 'ar' ? 'مستوى الدعم :' : language === 'en' ? 'Support level:' : 'Niveau de support :'}</span>
                    <span className="font-mono text-zinc-200 text-glow-gold">
                      {SUPPORT_SLAS.find(s => s.id === selectedSLA)?.name}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-zinc-100 bg-zinc-950/60 p-2.5 rounded border border-zinc-900">
                    <div className="flex items-center gap-1.5 text-zinc-400">
                      <Cpu className="w-3.5 h-3.5 text-gold-300" />
                      <span className="text-[10px] font-sans">{language === 'ar' ? 'المدة التقديرية :' : language === 'en' ? 'Estimated timeline:' : 'Durée estimée :'}</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-gold-300">
                      ~{devWeeks} {language === 'ar' ? 'أسابيع' : language === 'en' ? 'weeks' : 'semaines'}
                    </span>
                  </div>
                </div>

                {/* Big Budget Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{language === 'ar' ? 'تكلفة الأنظمة الأساسية :' : language === 'en' ? 'Core build cost:' : 'Coût de la construction :'}</span>
                    <span className="font-mono text-zinc-400">{baseTotal.toLocaleString('fr-FR')} MAD</span>
                  </div>
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">{language === 'ar' ? 'الدعم السنوي :' : language === 'en' ? 'Annual support:' : 'Support annuel :'}</span>
                    <span className="font-mono text-zinc-400">
                      {SUPPORT_SLAS.find(s => s.id === selectedSLA)?.price.toLocaleString('fr-FR')} MAD
                    </span>
                  </div>

                  <div className="pt-5 border-t border-zinc-900 w-full mt-3">
                    <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest text-center">{language === 'ar' ? 'إجمالي الميزانية التقديرية (بدون ضريبة)' : language === 'en' ? 'ESTIMATED TOTAL (EXCL. TAX)' : 'BUDGET TOTAL ESTIMÉ (H.T.)'}</span>
                    <div className="flex flex-col items-center justify-center py-4 bg-zinc-950/50 rounded border border-gold-400/10 mt-2.5">
                      <h2 className="text-3xl font-mono text-gold-300 font-semibold tracking-tight text-glow-gold">
                        {finalTotal.toLocaleString('fr-FR')} <span className="text-lg font-sans">MAD</span>
                      </h2>
                      <p className="text-[8px] font-mono text-zinc-600 mt-1 uppercase tracking-widest">
                        {language === 'ar' ? 'تمت الحسبة في زمن حقيقي · الدار البيضاء' : language === 'en' ? 'Calculated in real time · Casablanca' : 'Calculé en temps réel · Casablanca'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Call to action button */}
                <button
                  id="estimator-submit-button"
                  onClick={handleExport}
                  className="w-full py-4 bg-gradient-to-r from-gold-500/80 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 cursor-pointer shadow-lg hover:shadow-gold-500/10 flex items-center justify-center gap-2"
                >
                  {language === 'ar' ? 'أرسل التقدير واحجز موعداً' : language === 'en' ? 'Send estimate & book a call' : 'Envoyer le devis et prendre rendez-vous'}
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>

                <div className="space-y-2 text-[10px] font-sans text-zinc-500 leading-normal">
                  <div className="flex gap-2 items-start">
                    <CheckCircle className="w-3.5 h-3.5 text-gold-400/80 flex-shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'هذه الحسبة مبدئية ولا تلزمكم بأي سداد فوري. تهدف لوضع أساس وهيكل فني لبدء المباحثة بوضوح.'
                        : language === 'en'
                        ? 'This estimate involves no payment. It\'s a technical starting point for our first call.'
                        : 'L\'estimation n\'engage aucun paiement. Elle sert de plan technique pour la réunion préparatoire.'}
                    </span>
                  </div>
                  <div className="flex gap-2 items-start">
                    <CheckCircle className="w-3.5 h-3.5 text-gold-400/80 flex-shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'تضمن الخدمة دعماً هندسياً فعالاً لمدة ١٢ شهراً ونقلاً كاملاً يدوياً للأصول والكود دون عمولات مستمرة.'
                        : language === 'en'
                        ? 'Includes a 12-month engineering warranty and full handover of the source code, with no recurring fees.'
                        : 'Inclus : Garantie d\'ingénierie active de 12 mois et livraison du code source complet sans redevance.'}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
