import { ActiveTab } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Check, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

interface PricingOffersProps {
  onSelectOffer: (text: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

interface Offer {
  id: string;
  num: string;
  name: string;
  price: string;
  featured: boolean;
  features: string[];
}

export default function PricingOffers({ onSelectOffer, setActiveTab }: PricingOffersProps) {
  const { language, t, isRtl } = useLanguage();

  // Three fixed offers — faithful scope, translated across the three site languages.
  // Tier names (Starter / Growth / Premium) are kept as product labels in every language.
  // NOTE: feature arrays are intentionally verbatim and unchanged. The redesign only
  // promotes features[0] to a prominent "lead spec" — every line stays visible.
  const featuresByLang: Record<string, Record<string, string[]>> = {
    starter: {
      en: [
        '3 to 5 business days',
        '3 to 5 pages',
        'Premium design',
        'Responsive mobile',
        'Contact form',
        'WhatsApp CTA',
        'Basic SEO structure',
        'Fast loading',
        'Basic copy guidance'
      ],
      fr: [
        '3 à 5 jours ouvrés',
        '3 à 5 pages',
        'Design premium',
        'Responsive mobile',
        'Formulaire de contact',
        'CTA WhatsApp',
        'Structure SEO de base',
        'Chargement rapide',
        'Conseils de base sur les textes'
      ],
      ar: [
        'من 3 إلى 5 أيام عمل',
        'من 3 إلى 5 صفحات',
        'تصميم راقٍ',
        'متجاوب مع الجوال',
        'نموذج تواصل',
        'زر واتساب',
        'بنية SEO أساسية',
        'تحميل سريع',
        'توجيه أساسي للنصوص'
      ]
    },
    growth: {
      en: [
        '5 to 7 business days',
        '5 to 10 pages',
        'Custom premium design',
        'Stronger messaging structure',
        'WhatsApp integration',
        'Trust sections',
        'Portfolio / services presentation',
        'Mobile optimization',
        'SEO foundations',
        'Analytics setup',
        'Launch support'
      ],
      fr: [
        '5 à 7 jours ouvrés',
        '5 à 10 pages',
        'Design premium sur mesure',
        'Structure de message renforcée',
        'Intégration WhatsApp',
        'Sections de confiance',
        'Présentation portfolio / services',
        'Optimisation mobile',
        'Fondations SEO',
        'Mise en place analytics',
        'Accompagnement au lancement'
      ],
      ar: [
        'من 5 إلى 7 أيام عمل',
        'من 5 إلى 10 صفحات',
        'تصميم راقٍ مخصّص',
        'بنية رسائل أقوى',
        'تكامل مع واتساب',
        'أقسام تعزّز الثقة',
        'عرض الأعمال / الخدمات',
        'تحسين للجوال',
        'أساسيات SEO',
        'إعداد التحليلات',
        'دعم عند الإطلاق'
      ]
    },
    premium: {
      en: [
        '10 to 15 pages',
        'Brand-aligned custom design',
        'Premium UI/UX',
        'Advanced structure',
        'Custom sections',
        'Lead-focused strategy',
        'Booking / inquiry flow',
        'Premium copy assistance',
        'Conversion thinking',
        'Analytics + tracking',
        'Launch support',
        'Priority revisions',
        'Future-ready structure for automation later'
      ],
      fr: [
        '10 à 15 pages',
        'Design sur mesure aligné à la marque',
        'UI/UX premium',
        'Structure avancée',
        'Sections sur mesure',
        'Stratégie orientée prospects',
        'Parcours de réservation / demande',
        'Assistance rédaction premium',
        'Pensé pour la conversion',
        'Analytics + tracking',
        'Accompagnement au lancement',
        'Révisions prioritaires',
        "Structure prête pour l'automatisation future"
      ],
      ar: [
        'من 10 إلى 15 صفحة',
        'تصميم مخصّص متوافق مع العلامة',
        'واجهة وتجربة استخدام راقية (UI/UX)',
        'بنية متقدّمة',
        'أقسام مخصّصة',
        'استراتيجية موجّهة لجذب العملاء',
        'مسار حجز / استفسار',
        'مساعدة في الكتابة الراقية',
        'تفكير موجّه نحو التحويل',
        'تحليلات وتتبّع',
        'دعم عند الإطلاق',
        'مراجعات بأولوية',
        'بنية جاهزة للأتمتة مستقبلاً'
      ]
    }
  };

  const offers: Offer[] = [
    { id: 'starter', num: '01', name: 'Starter', price: '1990', featured: false, features: featuresByLang.starter[language] },
    { id: 'growth', num: '02', name: 'Growth', price: '2990', featured: true, features: featuresByLang.growth[language] },
    { id: 'premium', num: '03', name: 'Premium', price: '3990', featured: false, features: featuresByLang.premium[language] }
  ];

  // Localized micro-copy — inline ternaries, matching this file's established idiom.
  const offerWord = language === 'ar' ? 'عرض' : language === 'en' ? 'OFFER' : 'OFFRE';
  const offersWord = language === 'ar' ? 'عروض' : language === 'en' ? 'OFFERS' : 'OFFRES';
  const chooseWord = language === 'ar' ? 'اختر' : language === 'en' ? 'Choose' : 'Choisir';
  const recommendedWord = language === 'ar' ? 'اختيارنا' : language === 'en' ? 'Recommended' : 'Recommandé';
  const includedWord = language === 'ar' ? 'ما يشمله العرض' : language === 'en' ? "What's included" : 'Ce qui est inclus';
  const ownCodeWord = language === 'ar' ? 'الكود ملك لك' : language === 'en' ? 'You own the code' : 'Vous possédez le code';
  const payTitle = language === 'ar' ? 'طريقة الدفع' : language === 'en' ? 'How payment works' : 'Modalités de paiement';
  const payStep1 = language === 'ar' ? 'عربون عند البدء' : language === 'en' ? 'Deposit to begin' : 'Acompte au démarrage';
  const payStep2 = language === 'ar' ? 'الباقي بعد الموافقة' : language === 'en' ? 'Balance on approval' : 'Solde après approbation';

  const handleSelect = (offer: Offer) => {
    let message = '';
    if (language === 'ar') {
      message = `السلام عليكم فريق نافورا،\nأنا مهتم بعرض ${offer.name} (${offer.price} درهم).\nأرغب في حجز استشارة لمناقشة مشروعي.`;
    } else if (language === 'en') {
      message = `Hello Navora,\nI'm interested in the ${offer.name} offer (${offer.price} MAD).\nI'd like to book a consultation to discuss my project.`;
    } else {
      message = `Bonjour Navora,\nJe suis intéressé(e) par l'offre ${offer.name} (${offer.price} MAD).\nJe souhaite prendre rendez-vous pour discuter de mon projet.`;
    }
    onSelectOffer(message);
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="pricing-offers-section" className="relative py-24 sm:py-32 bg-[#09090b] overflow-hidden">

      {/* Editorial background layer — film grain, architectural hairlines, gold glow behind the plinth */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.04]"></div>
        <div className="absolute top-0 bottom-0 left-[16.66%] w-px bg-zinc-900/40 hidden lg:block"></div>
        <div className="absolute top-0 bottom-0 right-[16.66%] w-px bg-zinc-900/40 hidden lg:block"></div>
        <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gold-400/[0.06] blur-[140px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Section header — asymmetric editorial split (headline left, numeral meta right) */}
        <div id="pricing-header" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="lg:col-span-8 text-start">
            <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-3">{t('est.badge')}</span>
            <h2 className="font-serif text-3xl sm:text-5xl text-zinc-100 italic font-medium leading-tight tracking-tight">
              {language === 'ar' ? (
                <>
                  اختر العرض <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">الأنسب لمشروعك</span>
                </>
              ) : language === 'en' ? (
                <>
                  Pick the offer that <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">fits your project</span>
                </>
              ) : (
                <>
                  Choisissez l'offre <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">qui vous convient</span>
                </>
              )}
            </h2>
            <p className="mt-4 text-sm font-sans text-zinc-400 max-w-xl leading-relaxed">
              {t('est.subtitle')}
            </p>
          </div>

          {/* Numeral meta — ties into the site's index-number language; hidden on mobile to keep it clean */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-end gap-3 text-end pb-1">
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-4xl italic font-semibold text-gold-300/80 text-glow-gold leading-none">03</span>
              <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-zinc-500">{offersWord}</span>
            </div>
            <span className="h-px w-24 bg-zinc-800"></span>
            <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-zinc-500">{ownCodeWord}</span>
          </div>
        </div>

        {/* Three-tier grid — Growth is the elevated plinth */}
        <div id="pricing-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch" dir={isRtl ? 'rtl' : 'ltr'}>
          {offers.map((offer) => {
            const leadSpec = offer.features[0];
            const restFeatures = offer.features.slice(1);

            return (
              <article
                key={offer.id}
                id={`offer-card-${offer.id}`}
                className={`group relative flex flex-col rounded-xl text-start overflow-hidden transition-all duration-500 ${
                  offer.featured
                    ? 'bg-gradient-to-b from-[#16130c] via-[#100e0c] to-[#0b0b0d] border border-gold-400/40 shadow-[0_24px_70px_-20px_rgba(173,138,48,0.22)] px-8 py-11 sm:px-9 sm:py-14 lg:scale-[1.04] lg:-translate-y-2 z-10'
                    : 'bg-[#0e0e10] border border-zinc-900 hover:border-gold-300/25 hover:shadow-[0_12px_40px_-24px_rgba(213,192,118,0.18)] px-8 py-11 lg:py-12'
                }`}
              >
                {/* Featured ornaments — top laser line + zellige khatim corner motif */}
                {offer.featured && (
                  <>
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/80 to-transparent"></div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 100"
                      className={`absolute top-6 ${isRtl ? 'left-6' : 'right-6'} w-11 h-11 text-gold-400/20`}
                    >
                      <rect x="28" y="28" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.4" />
                      <rect x="28" y="28" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(45 50 50)" />
                      <circle cx="50" cy="50" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </>
                )}

                {/* Watermark index numeral */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute top-7 ${isRtl ? 'left-7' : 'right-7'} font-serif text-7xl font-bold leading-none ${
                    offer.featured ? 'text-gold-400/[0.09]' : 'text-[#9C5B3C]/[0.07]'
                  }`}
                >
                  {offer.num}
                </span>

                <div className="relative flex flex-col flex-grow">
                  {/* Eyebrow row */}
                  <div className="flex items-center gap-3 mb-4 min-h-[1.25rem]">
                    <span className="font-mono text-[9px] text-[#9C5B3C] tracking-[0.3em] uppercase">
                      {offerWord} {offer.num}
                    </span>
                    {offer.featured && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-gold-400/30 bg-gold-400/5 font-mono text-[8.5px] tracking-[0.22em] uppercase text-gold-300">
                        <span className="w-1 h-1 rounded-full bg-gold-400 shadow-[0_0_6px_#d5c076]"></span>
                        {recommendedWord}
                      </span>
                    )}
                  </div>

                  {/* Tier name */}
                  <h3 className={`font-serif italic font-semibold tracking-tight ${offer.featured ? 'text-2xl sm:text-3xl text-gold-100' : 'text-2xl text-zinc-100'}`}>
                    {offer.name}
                  </h3>

                  {/* Price — serif display numerals, the emotional anchor */}
                  <div className="mt-5 flex items-baseline gap-2">
                    <span
                      className={`font-serif font-semibold tracking-tight leading-none ${
                        offer.featured ? 'text-5xl sm:text-6xl text-white text-glow-gold' : 'text-5xl text-zinc-100'
                      }`}
                    >
                      {offer.price}
                    </span>
                    <span className="font-sans text-xs font-medium text-gold-300 tracking-[0.2em] uppercase">MAD</span>
                  </div>

                  {/* Lead spec — features[0] promoted out of the list */}
                  <div
                    className={`mt-5 inline-flex items-center gap-2 self-start rounded-md px-3 py-1.5 ${
                      offer.featured ? 'bg-gold-400/10 border border-gold-400/20' : 'bg-zinc-950/60 border border-zinc-900'
                    }`}
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-400 flex-shrink-0"></span>
                    <span className="font-sans text-[12px] text-zinc-200 leading-none">{leadSpec}</span>
                  </div>

                  {/* "What's included" divider */}
                  <div className="mt-7 mb-5 flex items-center gap-3">
                    <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-zinc-500 whitespace-nowrap">{includedWord}</span>
                    <span className="h-px flex-grow bg-zinc-900"></span>
                  </div>

                  {/* Feature checklist (remaining items) */}
                  <ul className="space-y-3 flex-grow">
                    {restFeatures.map((feature, idx) => (
                      <li key={idx} className="flex gap-3 items-start text-[13px] font-sans text-zinc-300 leading-relaxed">
                        <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${offer.featured ? 'text-gold-300' : 'text-gold-400/70'}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    id={`offer-cta-${offer.id}`}
                    onClick={() => handleSelect(offer)}
                    className={`mt-9 w-full py-3.5 rounded font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${
                      offer.featured
                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 shadow-lg hover:shadow-gold-500/15'
                        : 'bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-gold-300/40 text-zinc-300 hover:text-gold-300'
                    }`}
                  >
                    {chooseWord} {offer.name}
                    {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Payment model — re-cast as an integrated trust footer (meaning unchanged) */}
        <div
          id="pricing-payment-note"
          className="mt-14 sm:mt-16 rounded-xl border border-gold-400/15 bg-gradient-to-r from-[#121214] to-[#0c0c0e] p-6 sm:p-8"
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
            {/* Statement */}
            <div className="flex items-start gap-4 lg:max-w-xl">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-gold-400/25 bg-gold-400/5 flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-gold-300" />
              </div>
              <div className="space-y-1.5">
                <span className="block font-mono text-[9px] text-zinc-500 tracking-[0.3em] uppercase">{payTitle}</span>
                <p className="font-sans text-sm text-zinc-300 leading-relaxed">
                  {language === 'ar'
                    ? 'نبدأ بعربون، ولا يُدفع باقي المبلغ إلا بعد اكتمال المشروع وموافقة العميل عليه.'
                    : language === 'en'
                    ? 'We start with a deposit, and the remaining balance is paid only after the project is completed and approved by you.'
                    : "Nous commençons par un acompte, et le solde n'est réglé qu'une fois le projet terminé et approuvé par vous."}
                </p>
              </div>
            </div>

            {/* Two-step rhythm — derived from the same meaning, no new terms */}
            <div
              className={`flex items-center gap-4 sm:gap-5 ${
                isRtl ? 'lg:border-r lg:pr-12' : 'lg:border-l lg:pl-12'
              } border-zinc-800/80`}
            >
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-6 h-6 rounded-full border border-gold-400/30 bg-zinc-950 font-mono text-[10px] font-semibold text-gold-300 flex-shrink-0">1</span>
                <span className="font-sans text-[12px] text-zinc-300 leading-tight">{payStep1}</span>
              </div>
              {isRtl ? (
                <ArrowLeft className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
              )}
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-6 h-6 rounded-full border border-gold-400/30 bg-zinc-950 font-mono text-[10px] font-semibold text-gold-300 flex-shrink-0">2</span>
                <span className="font-sans text-[12px] text-zinc-300 leading-tight">{payStep2}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
