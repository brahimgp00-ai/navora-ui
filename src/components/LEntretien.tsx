import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, CheckCircle2, ShieldAlert, Award, ArrowUpRight, Copy, Terminal } from 'lucide-react';

interface LEntretienProps {
  initialSpecText: string;
}

export default function LEntretien({ initialSpecText }: LEntretienProps) {
  const { language, t, isRtl } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    domain: '',
    message: initialSpecText || '',
    urgency: 'med'
  });

  const [submitted, setSubmitted] = useState(false);
  const [reservationCode, setReservationCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (initialSpecText) {
      setFormData(prev => ({ ...prev, message: initialSpecText }));
    }
  }, [initialSpecText]);

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'NAV-';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.company) {
      return;
    }
    setReservationCode(generateCode());
    setSubmitted(true);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(reservationCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="l-entretien-section" className="py-24 bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Layout divided into Intro sidebar + Luxurious interactive Form */}
        <div id="contact-outer-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start" dir={isRtl ? 'rtl' : 'ltr'}>
          
          {/* Informational luxury sidebar (Left 4 Columns) */}
          <div className="lg:col-span-5 space-y-8 text-start">
            <div className="space-y-4">
              <span className="font-mono text-[10px] text-gold-300 tracking-[0.3em] uppercase block mb-3">{t('contact.badge')}</span>
              <h2 className="font-serif text-3xl sm:text-5xl text-zinc-100 italic font-medium leading-tight tracking-tight">
                {language === 'ar' ? (
                  <>
                    احجز <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">استشارة</span>
                  </>
                ) : language === 'en' ? (
                  <>
                    Book a <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">consultation</span>
                  </>
                ) : (
                  <>
                    Réservez une <span className="font-sans text-glow-gold not-italic text-gold-300 font-bold">consultation</span>
                  </>
                )}
              </h2>
              <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                {t('contact.subtitle')}
              </p>
            </div>

            {/* Premium assurances list */}
            <div id="concierge-assurances" className="space-y-4 pt-6 border-t border-zinc-900/60 text-xs text-zinc-400 font-sans">
              <div className="flex gap-3.5 items-start">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-zinc-200">
                    {language === 'ar' ? 'بند السرية المطلقة الفوري (NDA)' : language === 'en' ? 'Non-Disclosure Guarantee (NDA)' : 'Clause de Confidentialité Immédiate (NDA)'}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {language === 'ar' 
                      ? 'كل مواصفات، تفاصيل ميزانية، أو أفكار معمارية يتم مناقشتها وتأمينها وحفظها تحت سر رعاية الأعمال والخصوصية الحتمية.' 
                      : language === 'en' 
                      ? 'All specs, concept discussions, and system requirements are instantly guarded under strict, legally-binding NDAs.' 
                      : 'Toute spécification, idée d\'architecture et budget partagé est sécurisé sous le secret d\'affaires le plus strict.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-zinc-200">
                    {language === 'ar' ? 'تدقيق فني مبدئي مهدى لشركتكم' : language === 'en' ? 'Complimentary Business Systems Audit' : 'Étude Préliminaire Gratuite'}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {language === 'ar' 
                      ? 'قبل جلستنا الأولى، يقوم مهندسو الأنظمة لدينا بفحص شامل وتحليل لأداء وجماليات بصمتكم الرقمية الحالية لتحديد نقاط القوة.' 
                      : language === 'en' 
                      ? 'Prior to our private meeting, our system engineers carry out a diagnostic pass over your active digital footprint.' 
                      : 'Avant notre premier entretien, nos analystes effectuent un audit de performance global de vos points de touche actuels.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-zinc-200">
                    {language === 'ar' ? 'جلسة عمل مباشرة مع الشركاء التقنيين' : language === 'en' ? 'Direct Dialogue With Lead Partners' : 'Consultation avec nos Directeurs Associés'}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {language === 'ar' 
                      ? 'نحن نوظف مبيعات عشوائية صفراً. يتم تخطيط وتسيير اللقاء مباشرة مع قادة البرمجة وكبار المصممين الفنيين لدينا.' 
                      : language === 'en' 
                      ? 'No sales representatives involved. Your session is guided explicitly by our lead software architects and partners.' 
                      : 'Pas de forces commerciales chez nous. Votre réunion est animée directement par nos Lead Architectes et Designer-clés.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Casablanca headquarters info */}
            <div id="casablanca-office-details" className="p-5 rounded border border-zinc-900 bg-zinc-950/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#9C5B3C]/5 blur-xl"></div>
              <span className="block text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
                {language === 'ar' ? 'المقر' : language === 'en' ? 'HEAD OFFICE' : 'SIÈGE SOCIAL'}
              </span>
              <p className="text-xs font-semibold text-zinc-300 mt-2 font-serif italic">Navora Digital &amp; Systems</p>
              <p className="text-[11px] text-zinc-400 mt-1 font-sans">{language === 'ar' ? 'شارع أنفا، الدار البيضاء 20250، المغرب' : language === 'en' ? 'Boulevard d\'Anfa, Casablanca 20250, Morocco' : 'Boulevard d\'Anfa, Casablanca 20250, Maroc'}</p>
              
              <div className="flex flex-wrap gap-4 items-center mt-4 pt-4 border-t border-zinc-900 text-[10px] font-mono text-gold-400">
                <span>TEL: +212 (0) 522 990 041</span>
                <span>EMAIL: hello@navora.ma</span>
              </div>
            </div>

          </div>

          {/* Form container card (Right 7 Columns) */}
          <div className="lg:col-span-7">
            <div id="contact-form-card" className="p-8 bg-gradient-to-b from-[#121214] to-[#0A0A0C] border border-zinc-900 rounded-lg relative min-h-[500px] flex flex-col justify-center text-start">
              
              {!submitted ? (
                <form id="entretien-interactive-form" onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Fullname */}
                    <div className="space-y-2">
                      <label htmlFor="fullname-input" className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {language === 'ar' ? 'الاسم الكامل الممثل *' : language === 'en' ? 'FULL NAME & TITLE *' : 'NOM & PRÉNOM *'}
                      </label>
                      <input
                        type="text"
                        id="fullname-input"
                        required
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        placeholder={language === 'ar' ? 'مثال: يوسف المنصوري' : 'Ex: Youssef El Mansouri'}
                        className="w-full bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 focus:border-gold-400/80 focus:outline-none rounded p-3 text-base sm:text-xs text-zinc-200 placeholder-zinc-600 transition-all font-sans"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email-input" className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {language === 'ar' ? 'البريد الإلكتروني المهني *' : language === 'en' ? 'CORPORATE EMAIL *' : 'ADRESSE CORPO EMAIL *'}
                      </label>
                      <input
                        type="email"
                        id="email-input"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="Ex: y.elmansouri@royalmarrakech.ma"
                        className="w-full bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 focus:border-gold-400/80 focus:outline-none rounded p-3 text-base sm:text-xs text-zinc-200 placeholder-zinc-600 transition-all font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Organization / Company */}
                    <div className="space-y-2">
                      <label htmlFor="company-input" className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {language === 'ar' ? 'اسم المنظمة أو لواء الشركة *' : language === 'en' ? 'COMPANY / ORGANIZATION *' : 'NOM DE L\'ENTREPRISE *'}
                      </label>
                      <input
                        type="text"
                        id="company-input"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        placeholder="Ex: Royal Marrakech Group"
                        className="w-full bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 focus:border-gold-400/80 focus:outline-none rounded p-3 text-base sm:text-xs text-zinc-200 placeholder-zinc-600 transition-all font-sans"
                      />
                    </div>

                    {/* Telephonie */}
                    <div className="space-y-2">
                      <label htmlFor="phone-input" className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {language === 'ar' ? 'رقم الهاتف (اختياري)' : language === 'en' ? 'PHONE (OPTIONAL)' : 'TÉLÉPHONE (OPTIONNEL)'}
                      </label>
                      <input
                        type="tel"
                        id="phone-input"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="Ex: +212 661 234 567"
                        className="w-full bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 focus:border-gold-400/80 focus:outline-none rounded p-3 text-base sm:text-xs text-zinc-200 placeholder-zinc-600 transition-all font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Domain name */}
                    <div className="space-y-2">
                      <label htmlFor="domain-input" className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {language === 'ar' ? 'الموقع الحالي (إن وُجد)' : language === 'en' ? 'CURRENT WEBSITE' : 'SITE ACTUEL'}
                      </label>
                      <input
                        type="text"
                        id="domain-input"
                        value={formData.domain}
                        onChange={(e) => setFormData({...formData, domain: e.target.value})}
                        placeholder="Ex: royalmarrakech.com"
                        className="w-full bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 focus:border-gold-400/80 focus:outline-none rounded p-3 text-base sm:text-xs text-zinc-200 placeholder-zinc-600 transition-all font-sans"
                      />
                    </div>

                    {/* Urgency Selection */}
                    <div className="space-y-2">
                      <label htmlFor="urgency-input" className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {language === 'ar' ? 'موعد الإطلاق المطلوب' : language === 'en' ? 'DESIRED GO-LIVE' : 'MISE EN LIGNE SOUHAITÉE'}
                      </label>
                      <select
                        id="urgency-input"
                        value={formData.urgency}
                        onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                        className="w-full bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 focus:border-gold-400/80 focus:outline-none rounded p-3 text-base sm:text-xs text-zinc-200 transition-all font-sans cursor-pointer text-zinc-300"
                      >
                        <option value="high">{language === 'ar' ? 'عاجل وحيوي (< شهر واحد)' : language === 'en' ? 'Urgent (< 1 Month)' : 'Immédiat (< 1 mois)'}</option>
                        <option value="med">{language === 'ar' ? 'نموذجي قياسي (شهرين - ٣ شهور)' : language === 'en' ? 'Standard (2-3 Months)' : 'Standard (2 - 3 mois)'}</option>
                        <option value="low">{language === 'ar' ? 'أفق طويل وسلس (مستقبلي مخطط)' : language === 'en' ? 'Planned Future Venture' : 'Séquentiel (Projet Planifié)'}</option>
                      </select>
                    </div>
                  </div>

                  {/* Message body (Spec file text area) */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label htmlFor="message-input" className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {language === 'ar' ? 'تفاصيل المنهجية والمتطلبات التقنية المرغوبة' : language === 'en' ? 'SYSTEM REQUIREMENTS & GOALS' : 'DÉTAIL D\'ARCHITECTURE SOUHAITÉ'}
                      </label>
                      {initialSpecText && (
                        <span className="text-[8px] font-mono text-gold-300 uppercase px-1.5 py-0.5 border border-gold-300/20 rounded bg-gold-300/5 animate-pulse">
                          {language === 'ar' ? 'تم استيراد التقدير' : language === 'en' ? 'ESTIMATE IMPORTED' : 'DEVIS IMPORTÉ'}
                        </span>
                      )}
                    </div>
                    <textarea
                      id="message-input"
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder={language === 'ar'
                        ? 'صِف باختصار أهداف مشروعك، ونوع الموقع أو النظام الذي تحتاجه...'
                        : language === 'en'
                        ? 'Briefly describe your project goals and the kind of site or system you need...'
                        : 'Décrivez brièvement les objectifs de votre projet et le type de site ou système souhaité...'}
                      className="w-full bg-zinc-950/60 border border-zinc-900 hover:border-zinc-800 focus:border-gold-400/80 focus:outline-none rounded p-3 text-base sm:text-xs text-zinc-200 placeholder-zinc-600 transition-all font-sans leading-relaxed"
                    ></textarea>
                  </div>

                  {/* Submission triggers */}
                  <button
                    type="submit"
                    id="entretien-submit-button"
                    className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 cursor-pointer shadow-lg hover:shadow-gold-500/10 flex items-center justify-center gap-2"
                  >
                    {language === 'ar' ? 'إرسال الطلب' : language === 'en' ? 'SEND REQUEST' : 'Envoyer la demande'}
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[11px] font-sans text-center text-zinc-600 leading-normal">
                    {language === 'ar'
                      ? '* حقول إلزامية. بإرسال النموذج، تقبل أن نعاود الاتصال بك خلال يوم عمل واحد.'
                      : language === 'en'
                      ? '* Required fields. By submitting, you agree to be contacted within one business day.'
                      : '* Champs obligatoires. En soumettant ce formulaire, vous acceptez d\'être recontacté sous un jour ouvré.'}
                  </p>

                </form>
              ) : (
                /* Elegant confirmation page */
                <div id="contact-success-screen" className="text-center py-12 space-y-8 animate-in fade-in zoom-in-95 duration-500">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-300 flex items-center justify-center text-gold-300 shadow-[0_0_20px_rgba(213,192,118,0.2)]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#9C5B3C]">{language === 'ar' ? 'تم استلام الطلب' : language === 'en' ? 'REQUEST RECEIVED' : 'DEMANDE REÇUE'}</span>
                    <h2 className="font-serif text-3xl font-medium text-zinc-100 italic">
                      {language === 'ar' ? 'تم استلام طلبك بنجاح' : language === 'en' ? 'Your request has been received' : 'Votre demande est bien reçue'}
                    </h2>
                    <p className="font-sans text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                      {language === 'ar'
                        ? 'سجّلنا طلبك. احتفظ بالرمز المرجعي أدناه لمتابعة محادثتنا.'
                        : language === 'en'
                        ? 'We\'ve logged your request. Keep the reference code below for our conversation.'
                        : 'Nous avons enregistré votre demande. Conservez le code de référence ci-dessous pour notre échange.'}
                    </p>
                  </div>

                  {/* Ticket design display */}
                  <div className="max-w-xs mx-auto p-4 bg-zinc-950 border border-zinc-900 rounded font-mono text-left space-y-3 shadow-2xl relative">
                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#9C5B3C]/50"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#9C5B3C]/50"></div>
                    
                    <div className="flex justify-between text-[9px] text-zinc-600 border-b border-zinc-900 pb-2">
                      <span>ENTRETIEN CODE :</span>
                      <span className="text-gold-300 font-bold">{reservationCode}</span>
                    </div>

                    <div className="text-[10px] text-zinc-400 space-y-1 my-3">
                      <p><span className="text-zinc-600">CLIENT :</span> {formData.company}</p>
                      <p><span className="text-zinc-600">CONTACT :</span> {formData.fullName}</p>
                      <p><span className="text-zinc-600">EVAL :</span> PRIORITÉ ACTIF</p>
                    </div>

                    <button
                      id="button-copy-code"
                      onClick={handleCopyCode}
                      className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-[9px] text-zinc-300 border border-zinc-800 rounded flex justify-center items-center gap-1.5 cursor-pointer transition-all"
                    >
                      {copiedCode ? (language === 'ar' ? 'تم النسخ!' : language === 'en' ? 'Copied!' : 'Copié !') : (language === 'ar' ? 'نسخ الرمز' : language === 'en' ? 'Copy code' : 'Copier le code')}
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="pt-6 border-t border-zinc-900 text-xs text-zinc-500 leading-normal">
                    {language === 'ar'
                      ? `سنتواصل معك على ${formData.email} خلال يوم عمل واحد.`
                      : language === 'en'
                      ? `We'll get back to you at ${formData.email} within one business day.`
                      : `Nous vous recontacterons à ${formData.email} sous un jour ouvré.`}
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
