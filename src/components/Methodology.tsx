import { useLanguage } from '../context/LanguageContext';
import { Compass, BookOpen, PenTool, CheckCircle, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export default function Methodology() {
  const { language, t, isRtl } = useLanguage();

  const activeSteps = [
    {
      num: '01',
      title: t('method.step1.title'),
      description: t('method.step1.desc')
    },
    {
      num: '02',
      title: t('method.step2.title'),
      description: t('method.step2.desc')
    },
    {
      num: '03',
      title: t('method.step3.title'),
      description: t('method.step3.desc')
    },
    {
      num: '04',
      title: t('method.step4.title'),
      description: t('method.step4.desc')
    }
  ];

  return (
    <section id="methodology-principle" className="py-24 bg-[#09090b] border-t border-zinc-950/40">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro */}
        <div id="methodology-intro-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-baseline mb-20">
          <div className="lg:col-span-5 text-start">
            <span className="font-mono text-[11px] text-gold-300 tracking-[0.3em] uppercase block mb-3">{t('method.badge')}</span>
            <h2 className="font-serif text-3xl sm:text-5xl text-zinc-100 italic font-medium leading-tight tracking-tight">
              {language === 'ar' ? (
                <>
                  عملية واضحة، <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">نتائج موثوقة</span>
                </>
              ) : language === 'en' ? (
                <>
                  A clear process, <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">dependable results</span>
                </>
              ) : (
                <>
                  Une méthode claire, <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">des résultats fiables</span>
                </>
              )}
            </h2>
          </div>
          <div className="lg:col-span-7 text-start">
            <p className="font-sans text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              {language === 'ar'
                ? 'لا نتعجّل ولا نلجأ للقوالب الجاهزة. نتبع أربع مراحل واضحة، من فهم أعمالك إلى الإطلاق وما بعده — حتى تعرف دائماً أين وصل مشروعك ولماذا.'
                : language === 'en'
                ? 'We don\'t rush, and we don\'t reach for templates. We follow four clear stages, from understanding your business to launch and beyond — so you always know where your project stands and why.'
                : 'Nous ne précipitons rien et n\'utilisons aucun template. Nous suivons quatre étapes claires, de la compréhension de votre activité au lancement et au-delà — pour que vous sachiez toujours où en est votre projet, et pourquoi.'}
            </p>
          </div>
        </div>

        {/* Dynamic Card Line Step Grid */}
        <div id="methodology-steps-container" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {activeSteps.map((step) => (
            <div
              key={step.num}
              id={`methodology-step-${step.num}`}
              className="p-8 bg-[#121214] border border-zinc-900/60 rounded-md hover:border-gold-300/20 hover:shadow-[0_4px_24px_rgba(213,192,118,0.02)] transition-all duration-300 relative group flex flex-col justify-between text-start"
            >
              {/* Watermark Big Number */}
              <span className={`absolute ${isRtl ? 'left-6' : 'right-6'} top-4 font-serif text-5xl font-extrabold text-[#9C5B3C]/10 group-hover:text-[#9C5B3C]/20 transition-all duration-500 font-mono select-none`}>
                {step.num}
              </span>

              <div className="space-y-6">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-950 border border-zinc-900 text-[10px] font-mono font-semibold text-gold-400 group-hover:border-gold-300/40 transition-all">
                  {step.num}
                </span>

                <div className="space-y-3">
                  <h3 className="font-serif text-md text-zinc-200 italic font-semibold group-hover:text-gold-100 transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-sans text-[13px] text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Decorative detail */}
              <div className="mt-8 pt-4 border-t border-zinc-900/60 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[9px] font-mono text-[#9C5B3C] uppercase tracking-wider">
                  {language === 'ar' ? 'مرحلة موثّقة' : language === 'en' ? 'Documented stage' : 'Étape documentée'}
                </span>
                {isRtl ? <ChevronLeft className="w-3.5 h-3.5 text-gold-400" /> : <ChevronRight className="w-3.5 h-3.5 text-gold-400" />}
              </div>

            </div>
          ))}
        </div>

        {/* Mini Quote and statistics row */}
        <div id="medina-heritage-quote" className="mt-20 p-8 rounded-lg bg-gradient-to-r from-[#121214]/80 to-[#0A0A0C]/80 border border-zinc-900/60 flex flex-col md:flex-row shadow-xl items-center justify-between gap-8 text-start">
          <div className="space-y-3 max-w-lg">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
              {language === 'ar' ? 'مبدأ نعمل به' : language === 'en' ? 'A principle we work by' : 'Un principe qui nous guide'}
            </span>
            <p className="font-serif text-base text-zinc-200 italic leading-relaxed">
              {language === 'ar'
                ? '«تملك موقعك وكوده بالكامل. نسلّمك مشروعاً نظيفاً بلا اشتراكات خفية، حتى تبقى بنيتك الرقمية ملكاً لك وحدك.»'
                : language === 'en'
                ? '“You own your site and its code, end to end. We hand over clean, unencumbered work with no hidden subscriptions — so your digital foundation stays entirely yours.”'
                : '« Vous êtes propriétaire de votre site et de son code, de bout en bout. Nous livrons un travail propre, sans abonnement caché — pour que votre base digitale reste entièrement la vôtre. »'}
            </p>
          </div>
          <div className={`flex gap-8 ${isRtl ? 'md:border-r border-zinc-900/60 md:pr-8 pr-0' : 'md:border-l border-zinc-900/60 md:pl-8 pl-0'} py-2 w-full md:w-auto justify-around`}>
            <div className="text-center md:text-start">
              <span className="block font-mono text-2xl font-bold text-gold-300 text-glow-gold">100%</span>
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-1">
                {language === 'ar' ? 'ملكية الكود لك' : language === 'en' ? 'CODE OWNERSHIP' : 'CODE QUI VOUS APPARTIENT'}
              </span>
            </div>
            <div className="text-center md:text-start">
              <span className="block font-mono text-2xl font-bold text-gold-300 text-glow-gold">3</span>
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-1">
                {language === 'ar' ? 'لغات (ع/ف/إ)' : language === 'en' ? 'LANGUAGES' : 'LANGUES (AR/FR/EN)'}
              </span>
            </div>
            <div className="text-center md:text-start">
              <span className="block font-mono text-2xl font-bold text-gold-300 text-glow-gold">0</span>
              <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-1">
                {language === 'ar' ? 'قوالب جاهزة' : language === 'en' ? 'TEMPLATES' : 'TEMPLATES'}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
