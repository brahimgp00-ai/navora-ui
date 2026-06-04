import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'ar' | 'fr' | 'en';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

// Navora copy dictionary — premium, clear, and commercially direct.
// Positioning: premium websites and digital systems for ambitious Moroccan brands.
const TRANSLATIONS: Record<Language, Record<string, string>> = {
  fr: {
    // Navbar
    "nav.agency": "L'Agence",
    "nav.services": "Services",
    "nav.atelier": "Réalisations",
    "nav.estimator": "Tarifs",
    "nav.cta": "Prendre rendez-vous",
    "nav.demande_entretien": "Prendre rendez-vous",

    // Hero
    "hero.badge": "Studio digital · Casablanca",
    "hero.headline_bold_1": "Sites premium pour",
    "hero.headline_bold_2": "les marques marocaines ambitieuses",
    "hero.tagline": "Nous concevons et développons des sites et systèmes digitaux sur mesure pour les cliniques, l'immobilier et les entreprises de services premium — pensés pour la confiance, la vitesse et la croissance.",
    "hero.cta_start": "Prendre rendez-vous",
    "hero.cta_explore": "Voir nos réalisations",
    "hero.telemetry_note": "Sur mesure · Rapide · Vous en êtes propriétaire",

    // Methodology — How we work
    "method.badge": "Notre méthode",
    "method.step1.title": "01 / Découverte",
    "method.step1.desc": "Nous commençons par comprendre votre activité, vos clients et ce qui freine votre site actuel — pas par des maquettes. En général, une à deux semaines d'audit.",
    "method.step2.title": "02 / Conception",
    "method.step2.desc": "Nous structurons le site autour de la façon dont vos clients décident : hiérarchie claire, typographie juste, et un parcours qui mène à l'action.",
    "method.step3.title": "03 / Développement",
    "method.step3.desc": "Nous développons à la main, en code React propre et rapide — sans templates ni page builders. Accessible, responsive et optimisé pour la vitesse.",
    "method.step4.title": "04 / Lancement & suivi",
    "method.step4.desc": "Nous testons sur tous les appareils et en conditions réseau réelles, vous remettons la pleine propriété du code, et assurons le suivi après le lancement.",

    // Mini services teaser
    "mini.badge": "Ce que nous faisons",
    "mini.title": "Quatre façons de soutenir votre croissance",
    "mini.cta": "Voir tous les services",
    "mini.explore": "En savoir plus →",

    // Trust banner — Why Navora
    "trust.badge": "Pourquoi Navora",
    "trust.headline": "Un site doit inspirer confiance et générer des affaires — pas seulement bien paraître.",
    "trust.desc": "Que vous dirigiez une clinique à Casablanca, une agence immobilière à Rabat ou une marque hôtelière à Marrakech, nous bâtissons des fondations digitales fiables, dont vous êtes pleinement propriétaire.",
    "trust.btn_estimator": "Voir les tarifs",
    "trust.btn_contact": "Prendre rendez-vous",

    // Services view
    "services.badge": "Services",
    "services.subtitle": "Un périmètre clair, des tarifs honnêtes, et un travail fait pour durer. Voici ce que nous faisons et comment chaque volet sert votre activité.",
    "services.badge_exclusive": "Service",
    "services.cta": "Discuter de ce service",

    "srv.bespoke.category": "Sites web",
    "srv.bespoke.title": "Sites sur mesure",
    "srv.bespoke.tagline": "Rapides, sur mesure, pensés pour convertir",
    "srv.bespoke.desc": "Des sites construits sur mesure pour les marques qui veulent plus qu'un template. Rapides, sécurisés, simples à gérer et conçus pour transformer les visiteurs en clients.",
    "srv.bespoke.mod1": "Code React écrit à la main — sans templates ni builders",
    "srv.bespoke.mod2": "Interface d'administration simple pour votre équipe",
    "srv.bespoke.mod3": "Temps de chargement rapides sur mobile et desktop",
    "srv.bespoke.mod4": "Accessible, responsive et optimisé pour le SEO",

    "srv.identity.category": "Marque & Design",
    "srv.identity.title": "Identité visuelle",
    "srv.identity.tagline": "Une image qui inspire confiance",
    "srv.identity.desc": "Nous façonnons l'image de votre marque en ligne — un système visuel clair, la bonne typographie, et un design qui signale la qualité dès le premier regard.",
    "srv.identity.mod1": "Système de logo, couleurs et typographie",
    "srv.identity.mod2": "Guide de marque réutilisable par votre équipe",
    "srv.identity.mod3": "Icônes et éléments visuels sur mesure",
    "srv.identity.mod4": "Animations et interactions, avec retenue",

    "srv.commerce.category": "E-commerce",
    "srv.commerce.title": "E-commerce & ventes en ligne",
    "srv.commerce.tagline": "Vendez sans friction, ici et à l'international",
    "srv.commerce.desc": "Boutiques et systèmes de réservation pour produits et services premium. Paiement fluide, transactions sécurisées, et prise en charge des passerelles marocaines et internationales.",
    "srv.commerce.mod1": "Paiement clair et rapide qui réduit l'abandon",
    "srv.commerce.mod2": "Espaces privés ou réservés aux membres si besoin",
    "srv.commerce.mod3": "Connexion à votre stock, ERP ou logistique",
    "srv.commerce.mod4": "Passerelles bancaires marocaines + multidevises",

    "srv.secure.category": "Systèmes & Plateformes",
    "srv.secure.title": "Systèmes métier & tableaux de bord",
    "srv.secure.tagline": "Les outils qui font tourner votre activité",
    "srv.secure.desc": "Plateformes internes, portails clients et tableaux de bord pour les équipes qui s'appuient sur la donnée. Sécurisés, fiables, et pensés autour de votre fonctionnement réel.",
    "srv.secure.mod1": "Portails clients et partenaires",
    "srv.secure.mod2": "Bases de données sécurisées et gestion des accès",
    "srv.secure.mod3": "Audit de sécurité et surveillance continue",
    "srv.secure.mod4": "Contrats de maintenance et de support",

    // Work / Réalisations
    "work.badge": "Réalisations choisies",
    "work.subtitle": "Un aperçu du type de projets que nous menons. Les détails ci-dessous sont des exemples représentatifs de notre périmètre et des résultats que nous visons.",

    "work.royal.sector": "Hôtellerie",
    "work.royal.title": "Groupe de riads",
    "work.royal.description": "Un site orienté réservation pour un groupe de riads de luxe à Marrakech. Présentation claire des chambres, réservation directe, et une ambiance haut de gamme et sereine, fidèle au lieu.",
    "work.royal.scope1": "Design de marque et du site",
    "work.royal.scope2": "Parcours de réservation directe",
    "work.royal.scope3": "Contenu multilingue (AR / FR / EN)",
    "work.royal.result1": "Objectif : plus de réservations directes, moins de commissions",
    "work.royal.result2": "Objectif : visites plus longues, marque mieux mémorisée",

    "work.alami.sector": "Mode & Retail",
    "work.alami.title": "Maison de couture",
    "work.alami.description": "Une vitrine en ligne et un espace client privé pour une maison de couture marocaine, avec une galerie soignée et la prise de rendez-vous pour les acheteurs sérieux.",
    "work.alami.scope1": "Design éditorial et galerie",
    "work.alami.scope2": "Espace client et prise de rendez-vous",
    "work.alami.scope3": "Boutique internationale multilingue",
    "work.alami.result1": "Objectif : des demandes internationales qualifiées",
    "work.alami.result2": "Objectif : un espace privé pour les clients fidèles",

    "work.atlas.sector": "Industrie & Logistique",
    "work.atlas.title": "Portail de groupe industriel",
    "work.atlas.description": "Un site corporate et un portail client sécurisé pour une entreprise industrielle et logistique, avec un reporting clair et des performances fiables en charge.",
    "work.atlas.scope1": "Site corporate et espace investisseurs",
    "work.atlas.scope2": "Portail client B2B sécurisé",
    "work.atlas.scope3": "Tableaux de bord et reporting",
    "work.atlas.result1": "Objectif : commandes et reporting clients plus rapides",
    "work.atlas.result2": "Objectif : une plateforme fiable et maintenable",

    // Estimator
    "est.badge": "Tarifs",
    "est.subtitle": "Obtenez une estimation transparente de votre projet en moins d'une minute. C'est un point de départ pour notre échange — pas un devis ferme.",

    // Contact
    "contact.badge": "Contact",
    "contact.subtitle": "Parlez-nous de votre projet. Nous répondons sous un jour ouvré pour organiser un appel.",

    // Footer
    "foot.brand_desc": "Navora conçoit et développe des sites et systèmes digitaux premium pour les marques marocaines ambitieuses. Sur mesure, rapides, et entièrement vôtres.",
    "foot.status": "Basés à Casablanca, au service de tout le Maroc",
    "foot.nav_title": "Navigation",
    "foot.nav.agency": "L'Agence",
    "foot.nav.services": "Services",
    "foot.nav.atelier": "Réalisations",
    "foot.opt_title": "Démarrer",
    "foot.opt_estimator": "Tarifs",
    "foot.opt_contact": "Prendre rendez-vous",
    "foot.address_title": "Bureau",
    "foot.address": "Navora Digital & Systems\nBoulevard d'Anfa\nCasablanca 20250, Maroc",
    "foot.phone": "Tél : +212 (0) 522 990 041\nEmail : hello@navora.ma",
    "foot.copyright": " Tous droits réservés.",
    "foot.secure_tag": "Connexion sécurisée SSL",
    "foot.concept": "Sur mesure · Sans templates",
  },
  en: {
    // Navbar
    "nav.agency": "Agency",
    "nav.services": "Services",
    "nav.atelier": "Work",
    "nav.estimator": "Pricing",
    "nav.cta": "Book a consultation",
    "nav.demande_entretien": "Book a consultation",

    // Hero
    "hero.badge": "Digital studio · Casablanca",
    "hero.headline_bold_1": "Premium websites for",
    "hero.headline_bold_2": "ambitious Moroccan brands",
    "hero.tagline": "We design and build bespoke websites and digital systems for clinics, real estate firms, and premium service businesses — built for trust, speed, and growth.",
    "hero.cta_start": "Book a consultation",
    "hero.cta_explore": "See our work",
    "hero.telemetry_note": "Custom-built · Fast · Yours to keep",

    // Methodology — How we work
    "method.badge": "How we work",
    "method.step1.title": "01 / Discovery",
    "method.step1.desc": "We start by understanding your business, your clients, and what's holding your current site back — not with mockups. Usually a one to two week audit.",
    "method.step2.title": "02 / Design",
    "method.step2.desc": "We design the site around how your clients actually decide: clear hierarchy, the right typography, and a layout that guides them to act.",
    "method.step3.title": "03 / Build",
    "method.step3.desc": "We build it by hand in clean, fast React code — no templates, no page builders. Accessible, responsive, and tuned for speed.",
    "method.step4.title": "04 / Launch & support",
    "method.step4.desc": "We test across devices and real network conditions, hand over full ownership of the code, and support you after launch.",

    // Mini services teaser
    "mini.badge": "What we do",
    "mini.title": "Four ways we help you grow",
    "mini.cta": "See all services",
    "mini.explore": "Learn more →",

    // Trust banner — Why Navora
    "trust.badge": "Why Navora",
    "trust.headline": "A website should earn trust and bring in business — not just look good.",
    "trust.desc": "Whether you run a clinic in Casablanca, a real estate firm in Rabat, or a hospitality brand in Marrakech, we build digital foundations you can rely on and fully own.",
    "trust.btn_estimator": "See pricing",
    "trust.btn_contact": "Book a consultation",

    // Services view
    "services.badge": "Services",
    "services.subtitle": "Clear scope, honest pricing, and work built to last. Here's what we do and how each part helps your business.",
    "services.badge_exclusive": "Service",
    "services.cta": "Discuss this service",

    "srv.bespoke.category": "Websites",
    "srv.bespoke.title": "Custom Websites",
    "srv.bespoke.tagline": "Fast, bespoke, built to convert",
    "srv.bespoke.desc": "Custom-built websites for brands that need more than a template. Fast, secure, easy to manage, and designed to turn visitors into clients.",
    "srv.bespoke.mod1": "Hand-coded React — no templates or page builders",
    "srv.bespoke.mod2": "Simple admin panel so your team can update content",
    "srv.bespoke.mod3": "Fast load times on mobile and desktop",
    "srv.bespoke.mod4": "Accessible, responsive, and SEO-ready",

    "srv.identity.category": "Brand & Design",
    "srv.identity.title": "Brand & Visual Identity",
    "srv.identity.tagline": "A look that earns trust",
    "srv.identity.desc": "We shape how your brand looks and feels online — a clear visual system, the right typography, and design that signals quality at first glance.",
    "srv.identity.mod1": "Logo, color, and typography system",
    "srv.identity.mod2": "Brand guidelines your team can reuse",
    "srv.identity.mod3": "Custom icons and visual assets",
    "srv.identity.mod4": "Motion and interaction, used with restraint",

    "srv.commerce.category": "E-commerce",
    "srv.commerce.title": "E-commerce & Online Sales",
    "srv.commerce.tagline": "Sell smoothly, at home and abroad",
    "srv.commerce.desc": "Online stores and booking systems for premium products and services. Smooth checkout, secure payments, and support for Moroccan and international gateways.",
    "srv.commerce.mod1": "Clean, fast checkout that reduces drop-off",
    "srv.commerce.mod2": "Private or members-only areas when you need them",
    "srv.commerce.mod3": "Connects to your inventory, ERP, or logistics",
    "srv.commerce.mod4": "Moroccan bank gateways + multi-currency support",

    "srv.secure.category": "Systems & Platforms",
    "srv.secure.title": "Business Systems & Dashboards",
    "srv.secure.tagline": "The tools your operation runs on",
    "srv.secure.desc": "Internal platforms, client portals, and dashboards for teams that run on data. Secure, reliable, and built around how your business actually works.",
    "srv.secure.mod1": "Client and partner portals",
    "srv.secure.mod2": "Secure databases and access control",
    "srv.secure.mod3": "Security review and ongoing monitoring",
    "srv.secure.mod4": "Maintenance and support agreements",

    // Work
    "work.badge": "Selected work",
    "work.subtitle": "A look at the kind of work we do. The project details below are representative examples of our scope and the outcomes we design for.",

    "work.royal.sector": "Hospitality",
    "work.royal.title": "Boutique Riad Group",
    "work.royal.description": "A booking-focused website for a group of luxury riads in Marrakech. Clear room presentation, direct booking, and a calm, high-end feel that matches the property.",
    "work.royal.scope1": "Brand and website design",
    "work.royal.scope2": "Direct booking flow",
    "work.royal.scope3": "Multilingual content (AR / FR / EN)",
    "work.royal.result1": "Goal: more direct bookings, fewer third-party commissions",
    "work.royal.result2": "Goal: longer visits and stronger brand recall",

    "work.alami.sector": "Fashion & Retail",
    "work.alami.title": "Couture Label",
    "work.alami.description": "An online showcase and private client area for a Moroccan couture house, with a refined gallery and appointment booking for serious buyers.",
    "work.alami.scope1": "Editorial design and gallery",
    "work.alami.scope2": "Private client and appointment area",
    "work.alami.scope3": "International, multilingual storefront",
    "work.alami.result1": "Goal: qualified international enquiries",
    "work.alami.result2": "Goal: a private space for repeat clients",

    "work.atlas.sector": "Industry & Logistics",
    "work.atlas.title": "Industrial Group Portal",
    "work.atlas.description": "A corporate site and secure client portal for an industrial and logistics company, with clear reporting and reliable performance under load.",
    "work.atlas.scope1": "Corporate website and investor section",
    "work.atlas.scope2": "Secure B2B client portal",
    "work.atlas.scope3": "Dashboards and reporting",
    "work.atlas.result1": "Goal: faster client ordering and reporting",
    "work.atlas.result2": "Goal: a reliable, maintainable platform",

    // Estimator
    "est.badge": "Pricing",
    "est.subtitle": "Get a transparent estimate for your project in under a minute. It's a starting point for our conversation — not a binding quote.",

    // Contact
    "contact.badge": "Contact",
    "contact.subtitle": "Tell us about your project. We'll reply within one business day to set up a call.",

    // Footer
    "foot.brand_desc": "Navora designs and builds premium websites and digital systems for ambitious Moroccan brands. Built custom, built fast, and fully yours.",
    "foot.status": "Based in Casablanca, working across Morocco",
    "foot.nav_title": "Navigate",
    "foot.nav.agency": "Agency",
    "foot.nav.services": "Services",
    "foot.nav.atelier": "Work",
    "foot.opt_title": "Get started",
    "foot.opt_estimator": "Pricing",
    "foot.opt_contact": "Book a consultation",
    "foot.address_title": "Office",
    "foot.address": "Navora Digital & Systems\nBoulevard d'Anfa\nCasablanca 20250, Morocco",
    "foot.phone": "Tel: +212 (0) 522 990 041\nEmail: hello@navora.ma",
    "foot.copyright": " All rights reserved.",
    "foot.secure_tag": "SSL secured",
    "foot.concept": "Custom-built · No templates",
  },
  ar: {
    // Navbar
    "nav.agency": "الوكالة",
    "nav.services": "الخدمات",
    "nav.atelier": "أعمالنا",
    "nav.estimator": "الأسعار",
    "nav.cta": "احجز استشارة",
    "nav.demande_entretien": "احجز استشارة",

    // Hero
    "hero.badge": "استوديو رقمي · الدار البيضاء",
    "hero.headline_bold_1": "مواقع وأنظمة رقمية راقية",
    "hero.headline_bold_2": "للعلامات المغربية الطموحة",
    "hero.tagline": "نصمم ونبني مواقع وأنظمة رقمية مخصّصة للعيادات والشركات العقارية والأعمال الخدمية الراقية — مبنية على الثقة والسرعة والنمو.",
    "hero.cta_start": "احجز استشارة",
    "hero.cta_explore": "شاهد أعمالنا",
    "hero.telemetry_note": "مبني خصيصاً · سريع · ملك لك بالكامل",

    // Methodology — How we work
    "method.badge": "كيف نعمل",
    "method.step1.title": "01 / الدراسة",
    "method.step1.desc": "نبدأ بفهم أعمالك وعملائك وما يعيق موقعك الحالي — لا بالتصاميم. عادةً أسبوع إلى أسبوعين من التدقيق.",
    "method.step2.title": "02 / التصميم",
    "method.step2.desc": "نصمم الموقع حول طريقة اتخاذ عملائك للقرار: تسلسل واضح، خطوط مناسبة، وتخطيط يقودهم نحو الإجراء.",
    "method.step3.title": "03 / التطوير",
    "method.step3.desc": "نبنيه يدوياً بكود React نظيف وسريع — بلا قوالب جاهزة. متجاوب، متاح للجميع، ومُحسّن للسرعة.",
    "method.step4.title": "04 / الإطلاق والدعم",
    "method.step4.desc": "نختبره على مختلف الأجهزة وفي ظروف الشبكة الحقيقية، نسلّمك ملكية الكود كاملة، وندعمك بعد الإطلاق.",

    // Mini services teaser
    "mini.badge": "ماذا نقدّم",
    "mini.title": "أربع طرق نساعدك بها على النمو",
    "mini.cta": "كل الخدمات",
    "mini.explore": "اعرف المزيد ←",

    // Trust banner — Why Navora
    "trust.badge": "لماذا نافورا",
    "trust.headline": "الموقع يجب أن يكسب الثقة ويجلب الأعمال — لا أن يبدو جميلاً فقط.",
    "trust.desc": "سواء كنت تدير عيادة في الدار البيضاء، أو شركة عقارية في الرباط، أو علامة ضيافة في مراكش، نبني أساساً رقمياً يمكنك الاعتماد عليه وتملكه بالكامل.",
    "trust.btn_estimator": "شاهد الأسعار",
    "trust.btn_contact": "احجز استشارة",

    // Services view
    "services.badge": "الخدمات",
    "services.subtitle": "نطاق واضح، أسعار صادقة، وعمل مبني ليدوم. إليك ما نقدّمه وكيف يخدم كل جزء أعمالك.",
    "services.badge_exclusive": "خدمة",
    "services.cta": "ناقش هذه الخدمة",

    "srv.bespoke.category": "المواقع",
    "srv.bespoke.title": "مواقع مخصّصة",
    "srv.bespoke.tagline": "سريعة، مخصّصة، تحوّل الزوار إلى عملاء",
    "srv.bespoke.desc": "مواقع مبنية خصيصاً للعلامات التي تحتاج أكثر من قالب جاهز. سريعة، آمنة، سهلة الإدارة، ومصمّمة لتحويل الزوار إلى عملاء.",
    "srv.bespoke.mod1": "كود React مكتوب يدوياً — بلا قوالب",
    "srv.bespoke.mod2": "لوحة تحكم بسيطة لتحديث المحتوى بنفسك",
    "srv.bespoke.mod3": "سرعة تحميل عالية على الجوال والحاسوب",
    "srv.bespoke.mod4": "متجاوب، متاح للجميع، ومهيأ لمحركات البحث",

    "srv.identity.category": "العلامة والتصميم",
    "srv.identity.title": "الهوية البصرية",
    "srv.identity.tagline": "مظهر يكسب الثقة",
    "srv.identity.desc": "نصوغ شكل علامتك وإحساسها على الإنترنت — نظام بصري واضح، خطوط مناسبة، وتصميم يوحي بالجودة من النظرة الأولى.",
    "srv.identity.mod1": "نظام شعار وألوان وخطوط",
    "srv.identity.mod2": "دليل تصميم يستطيع فريقك إعادة استخدامه",
    "srv.identity.mod3": "أيقونات وعناصر بصرية مخصّصة",
    "srv.identity.mod4": "حركة وتفاعل بلمسة مدروسة",

    "srv.commerce.category": "التجارة الإلكترونية",
    "srv.commerce.title": "المتاجر والمبيعات الإلكترونية",
    "srv.commerce.tagline": "بِع بسلاسة، محلياً ودولياً",
    "srv.commerce.desc": "متاجر وأنظمة حجز مبنية للمنتجات والخدمات الراقية. دفع سلس، مدفوعات آمنة، ودعم للبوابات المغربية والدولية.",
    "srv.commerce.mod1": "دفع سريع وواضح يقلّل التراجع",
    "srv.commerce.mod2": "مناطق خاصة للأعضاء عند الحاجة",
    "srv.commerce.mod3": "ربط مع المخزون وأنظمة ERP واللوجستيك",
    "srv.commerce.mod4": "بوابات الأبناك المغربية + دعم عملات متعددة",

    "srv.secure.category": "الأنظمة والمنصّات",
    "srv.secure.title": "أنظمة الأعمال ولوحات التحكم",
    "srv.secure.tagline": "الأدوات التي يقوم عليها تشغيلك",
    "srv.secure.desc": "منصّات داخلية وبوابات للعملاء ولوحات تحكم للفرق التي تعتمد على البيانات. آمنة، موثوقة، ومبنية حول طريقة عمل مؤسستك فعلياً.",
    "srv.secure.mod1": "بوابات للعملاء والشركاء",
    "srv.secure.mod2": "قواعد بيانات آمنة وتحكم في الوصول",
    "srv.secure.mod3": "مراجعة أمنية ومراقبة مستمرة",
    "srv.secure.mod4": "اتفاقيات صيانة ودعم",

    // Work
    "work.badge": "أعمال مختارة",
    "work.subtitle": "لمحة عن نوع العمل الذي ننجزه. التفاصيل أدناه أمثلة تمثيلية لنطاق عملنا والنتائج التي نصمّم من أجلها.",

    "work.royal.sector": "الضيافة",
    "work.royal.title": "مجموعة رياضات فاخرة",
    "work.royal.description": "موقع موجّه للحجز لمجموعة رياضات فاخرة في مراكش. عرض واضح للغرف، حجز مباشر، وإحساس راقٍ وهادئ يليق بالمكان.",
    "work.royal.scope1": "تصميم العلامة والموقع",
    "work.royal.scope2": "مسار حجز مباشر",
    "work.royal.scope3": "محتوى متعدد اللغات (عربي / فرنسي / إنجليزي)",
    "work.royal.result1": "الهدف: حجوزات مباشرة أكثر وعمولات وسطاء أقل",
    "work.royal.result2": "الهدف: زيارات أطول وحضور أقوى للعلامة",

    "work.alami.sector": "الأزياء والتجزئة",
    "work.alami.title": "دار أزياء",
    "work.alami.description": "واجهة عرض إلكترونية ومنطقة خاصة للعملاء لدار أزياء مغربية، بمعرض أنيق وحجز مواعيد للمشترين الجادّين.",
    "work.alami.scope1": "تصميم تحريري ومعرض",
    "work.alami.scope2": "منطقة عملاء ومواعيد خاصة",
    "work.alami.scope3": "متجر دولي متعدد اللغات",
    "work.alami.result1": "الهدف: استفسارات دولية مؤهَّلة",
    "work.alami.result2": "الهدف: مساحة خاصة للعملاء الدائمين",

    "work.atlas.sector": "الصناعة واللوجستيك",
    "work.atlas.title": "بوابة مجموعة صناعية",
    "work.atlas.description": "موقع مؤسسي وبوابة آمنة للعملاء لشركة صناعية ولوجستية، بتقارير واضحة وأداء موثوق تحت الضغط.",
    "work.atlas.scope1": "موقع مؤسسي وقسم للمستثمرين",
    "work.atlas.scope2": "بوابة B2B آمنة للعملاء",
    "work.atlas.scope3": "لوحات تحكم وتقارير",
    "work.atlas.result1": "الهدف: طلبات وتقارير أسرع للعملاء",
    "work.atlas.result2": "الهدف: منصّة موثوقة وقابلة للصيانة",

    // Estimator
    "est.badge": "الأسعار",
    "est.subtitle": "احصل على تقدير شفّاف لمشروعك في أقل من دقيقة. إنه نقطة بداية لحديثنا — وليس عرضاً مُلزِماً.",

    // Contact
    "contact.badge": "تواصل معنا",
    "contact.subtitle": "حدّثنا عن مشروعك. سنردّ خلال يوم عمل واحد لترتيب مكالمة.",

    // Footer
    "foot.brand_desc": "تصمم نافورا وتبني مواقع وأنظمة رقمية راقية للعلامات المغربية الطموحة. مبنية خصيصاً، سريعة، وملك لك بالكامل.",
    "foot.status": "مقرّنا الدار البيضاء، ونعمل في كل المغرب",
    "foot.nav_title": "تصفّح",
    "foot.nav.agency": "الوكالة",
    "foot.nav.services": "الخدمات",
    "foot.nav.atelier": "أعمالنا",
    "foot.opt_title": "ابدأ",
    "foot.opt_estimator": "الأسعار",
    "foot.opt_contact": "احجز استشارة",
    "foot.address_title": "المكتب",
    "foot.address": "نافورا للحلول الرقمية والأنظمة\nشارع أنفا\nالدار البيضاء 20250، المغرب",
    "foot.phone": "هاتف: 041 990 522 (0) 212+\nبريد: hello@navora.ma",
    "foot.copyright": " جميع الحقوق محفوظة.",
    "foot.secure_tag": "مؤمَّن عبر SSL",
    "foot.concept": "مبني خصيصاً · بلا قوالب",
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('navora_lang');
    if (saved === 'ar' || saved === 'fr' || saved === 'en') {
      return saved as Language;
    }
    return 'fr'; // Default to French for the Moroccan business market
  });

  const [isRtl, setIsRtl] = useState(language === 'ar');

  useEffect(() => {
    localStorage.setItem('navora_lang', language);
    setIsRtl(language === 'ar');
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;

    if (language === 'ar') {
      document.body.classList.add('rtl-arabic');
      document.body.style.fontFamily = '"Cairo", "Outfit", sans-serif';
    } else {
      document.body.classList.remove('rtl-arabic');
      document.body.style.fontFamily = '"Outfit", sans-serif';
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    const section = TRANSLATIONS[language];
    if (!section) return key;
    return section[key] || TRANSLATIONS['fr'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
