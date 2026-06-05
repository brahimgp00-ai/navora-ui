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
    "nav.studio": "Studio",
    "nav.faq": "FAQ",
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
    "est.subtitle": "Trois offres à prix fixe, un périmètre clair, sans surprises. Comparez-les et choisissez celle qui vous convient — nous affinons les détails ensemble lors d'un échange.",

    // Contact
    "contact.badge": "Contact",
    "contact.subtitle": "Parlez-nous de votre projet. Nous répondons sous un jour ouvré pour organiser un appel.",

    // Studio / À propos
    "studio.badge": "Le studio",
    "studio.intro": "Navora est un studio digital indépendant basé à Casablanca. Nous concevons et développons des sites et systèmes sur mesure pour des marques qui tiennent à la qualité — au Maroc comme à l'international.",
    "studio.story_title": "Notre approche",
    "studio.story_p1": "Nous ne partons jamais d'un template. Chaque projet commence par votre activité, vos clients et la décision que vous voulez provoquer — puis nous construisons à la main, en code propre, exactement ce qui sert cet objectif.",
    "studio.story_p2": "Vous travaillez directement avec les personnes qui conçoivent et développent votre site, pas avec des commerciaux. Vous repartez avec un produit rapide, maintenable et entièrement vôtre.",
    "studio.principles_title": "Ce qui nous distingue",
    "studio.principle1.title": "Sur mesure, jamais de template",
    "studio.principle1.desc": "Chaque ligne de code est écrite pour votre projet. Pas de thèmes, pas de page builders.",
    "studio.principle2.title": "Vous êtes propriétaire",
    "studio.principle2.desc": "Code source complet à la livraison. Aucun verrouillage, aucun abonnement imposé.",
    "studio.principle3.title": "Pensé pour le business",
    "studio.principle3.desc": "Le design sert une décision : plus de demandes, de réservations, de ventes — pas seulement l'esthétique.",
    "studio.principle4.title": "Trilingue par défaut",
    "studio.principle4.desc": "Arabe, français et anglais, avec un vrai support RTL soigné dans le détail.",
    "studio.team_title": "L'équipe",
    "studio.team_desc": "Une petite équipe senior de designers et d'ingénieurs. Pas de juniors sous-traités, pas d'intermédiaires : les personnes à qui vous parlez sont celles qui construisent votre projet.",
    "studio.signals_title": "Ce sur quoi nous ne transigeons pas",
    "studio.signal1": "Code écrit à la main",
    "studio.signal2": "Propriété totale du code",
    "studio.signal3": "Rapide sur mobile",
    "studio.signal4": "AR · FR · EN + RTL",
    "studio.cta_title": "Un projet en tête ?",
    "studio.cta_desc": "Parlons-en. Un échange, un périmètre clair, un prix transparent.",

    // FAQ
    "faq.badge": "Questions fréquentes",
    "faq.subtitle": "Les questions que l'on nous pose le plus souvent. Une autre question en tête ? Écrivez-nous, nous répondons sous un jour ouvré.",
    "faq.q1": "Suis-je propriétaire du site et de son code ?",
    "faq.a1": "Oui. Vous recevez l'intégralité du code source à la livraison. Aucun verrouillage, aucun abonnement imposé — votre base digitale vous appartient entièrement.",
    "faq.q2": "Utilisez-vous des templates ou des page builders ?",
    "faq.a2": "Non. Tout est codé à la main en React propre. C'est plus rapide, plus sûr, et réellement sur mesure.",
    "faq.q3": "Comment se passe le paiement ?",
    "faq.a3": "Nous commençons par un acompte, et le solde n'est réglé qu'une fois le projet terminé et approuvé par vous.",
    "faq.q4": "Combien de temps prend un projet ?",
    "faq.a4": "Selon le périmètre : de 3 à 5 jours ouvrés pour un site Starter, jusqu'à 10–15 jours pour un projet Premium. Nous fixons un calendrier clair dès le départ.",
    "faq.q5": "Quelles langues prenez-vous en charge ?",
    "faq.a5": "Arabe, français et anglais, avec un support RTL complet pour l'arabe. Le multilingue est intégré dès la conception, pas ajouté après coup.",
    "faq.q6": "Assurez-vous la maintenance après le lancement ?",
    "faq.a6": "Oui. Le lancement est accompagné, et nous proposons des contrats de maintenance et de support pour faire évoluer votre site dans la durée.",
    "faq.q7": "Travaillez-vous avec des clients hors du Maroc ?",
    "faq.a7": "Oui. Nous sommes basés à Casablanca et travaillons dans tout le Maroc comme avec des clients internationaux, paiements multidevises inclus.",
    "faq.q8": "Mon site sera-t-il rapide, mobile et optimisé SEO ?",
    "faq.a8": "Oui. Chaque site est optimisé pour la vitesse sur mobile, accessible, responsive et prêt pour le référencement dès la livraison.",
    "faq.cta_text": "Une autre question en tête ?",

    // Why Navora — differentiators + sectors
    "why.tile1.title": "Aucun template",
    "why.tile1.desc": "Codé à la main, ligne par ligne.",
    "why.tile2.title": "Le code vous appartient",
    "why.tile2.desc": "Livraison complète, sans verrouillage.",
    "why.tile3.title": "Rapide par défaut",
    "why.tile3.desc": "Optimisé pour le mobile, là où sont vos clients.",
    "why.tile4.title": "Trilingue + RTL",
    "why.tile4.desc": "AR · FR · EN, soigné dans le détail.",
    "why.sectors_label": "Secteurs que nous accompagnons",
    "why.sector1": "Hôtellerie",
    "why.sector2": "Immobilier",
    "why.sector3": "Santé & cliniques",
    "why.sector4": "Retail & mode",
    "why.sector5": "Industrie & logistique",

    // Services — upgrade
    "services.featured_label": "Service phare",
    "services.all_label": "Autres services",

    // Service detail — libellés partagés
    "sd.back": "Tous les services",
    "sd.problem_label": "Le constat",
    "sd.approach_label": "Notre approche",
    "sd.included_label": "Ce qui est inclus",
    "sd.process_label": "Comment nous travaillons",
    "sd.outcomes_label": "Ce que ça améliore",
    "sd.bestfor_label": "Idéal pour",
    "sd.related_label": "Particulièrement adapté à",
    "sd.cta_title": "Démarrer ce projet",
    "sd.cta_desc": "Parlez-nous de votre projet — un échange, un périmètre clair, et un prix transparent.",

    // Service detail — enrichissement par service
    "srv.bespoke.problem": "La plupart des sites d'entreprise sont lents, génériques et difficiles à mettre à jour — ils paraissent corrects mais perdent des opportunités chaque jour.",
    "srv.bespoke.approach": "Nous développons votre site à la main en React propre, structuré autour de la façon dont vos clients décident, puis nous vous remettons le code source complet.",
    "srv.bespoke.bestfor": "Les entreprises de services qui veulent un site rapide, crédible et dont elles sont propriétaires.",
    "srv.bespoke.outcome1": "Un site rapide et premium sur mobile",
    "srv.bespoke.outcome2": "Une structure claire qui guide vers la prise de contact",
    "srv.bespoke.outcome3": "Pleine propriété — sans template, sans dépendance",
    "srv.identity.problem": "Une identité visuelle faible ou incohérente fait paraître une entreprise sérieuse plus petite qu'elle ne l'est.",
    "srv.identity.approach": "Nous construisons un système visuel clair — logo, couleurs, typographie — pour que votre marque signale la qualité au premier regard, partout.",
    "srv.identity.bestfor": "Les marques incohérentes d'un support à l'autre.",
    "srv.identity.outcome1": "Une image cohérente sur le site, les réseaux et l'imprimé",
    "srv.identity.outcome2": "Une première impression et une mémorisation plus fortes",
    "srv.identity.outcome3": "Des guidelines réutilisables par votre équipe",
    "srv.commerce.problem": "Un tunnel d'achat laborieux et un stock déconnecté vous coûtent des ventes chaque jour.",
    "srv.commerce.approach": "Nous construisons des boutiques et des systèmes de réservation avec un paiement rapide, des transactions sécurisées et les passerelles marocaines et internationales.",
    "srv.commerce.bestfor": "Les produits et services premium vendus au Maroc et à l'international.",
    "srv.commerce.outcome1": "Un paiement plus fluide qui réduit l'abandon",
    "srv.commerce.outcome2": "Des paiements sécurisés, locaux et multidevises",
    "srv.commerce.outcome3": "Connecté à votre stock, votre ERP ou votre logistique",
    "srv.secure.problem": "Les équipes fonctionnent sur des tableurs et des outils déconnectés jusqu'à ce que la donnée devienne le goulot d'étranglement.",
    "srv.secure.approach": "Nous construisons des plateformes internes, des portails clients et des tableaux de bord pensés autour du fonctionnement réel de votre équipe — sécurisés et fiables.",
    "srv.secure.bestfor": "Les équipes qui s'appuient sur la donnée et ont besoin de leurs propres outils.",
    "srv.secure.outcome1": "Un endroit fiable pour les données de votre activité",
    "srv.secure.outcome2": "Un accès sécurisé pour clients et partenaires",
    "srv.secure.outcome3": "Un reporting réellement exploitable",

    // Secteurs — partagé
    "ind.foot_title": "Secteurs",
    "ind.eyebrow_label": "Secteur",
    "ind.needs_label": "Ce dont ce secteur a besoin",
    "ind.fit_label": "Pourquoi Navora",
    "ind.services_label": "Services recommandés",
    "ind.back": "Retour à l'accueil",
    "ind.cta_title": "Construisez-le correctement, dès le départ",
    "ind.cta_desc": "Parlez-nous de votre projet — nous définissons un périmètre clair, à un prix transparent.",
    "ind.hospitality.name": "Hôtellerie",
    "ind.hospitality.eyebrow": "Hôtellerie · Hôtels, Riads & Resorts",
    "ind.hospitality.headline": "Des sites qui remplissent les chambres, pas seulement beaux",
    "ind.hospitality.intro": "Pour un hôtel, un riad ou un resort, votre site est la première chambre que voit un client. Nous construisons des sites orientés réservation qui transforment les visiteurs en réservations directes — et réduisent les commissions versées aux plateformes.",
    "ind.hospitality.need1.title": "Réservations directes",
    "ind.hospitality.need1.desc": "Chaque réservation via une plateforme tierce vous coûte une commission. Nous faisons de la réservation directe le chemin le plus simple.",
    "ind.hospitality.need2.title": "Un sentiment de lieu",
    "ind.hospitality.need2.desc": "Un design haut de gamme et apaisant, avec de vraies images, à la hauteur de l'expérience vendue.",
    "ind.hospitality.need3.title": "Des clients multilingues",
    "ind.hospitality.need3.desc": "Arabe, français et anglais soignés, avec un vrai support RTL — pour que chaque client se sente chez lui.",
    "ind.realestate.name": "Immobilier",
    "ind.realestate.eyebrow": "Immobilier · Agences & Promoteurs",
    "ind.realestate.headline": "Des annonces qui inspirent confiance et génèrent des leads qualifiés",
    "ind.realestate.intro": "Pour une agence ou un promoteur, l'acheteur juge votre crédibilité en quelques secondes. Nous construisons des sites rapides et structurés qui présentent les biens clairement et transforment l'intérêt en demandes qualifiées.",
    "ind.realestate.need1.title": "Des annonces claires",
    "ind.realestate.need1.desc": "Une présentation des biens rapide à parcourir et facile à filtrer, sur tout appareil.",
    "ind.realestate.need2.title": "Des leads qualifiés",
    "ind.realestate.need2.desc": "Des parcours de demande qui captent les acheteurs sérieux, pas le bruit — pensés pour votre suivi.",
    "ind.realestate.need3.title": "De la crédibilité",
    "ind.realestate.need3.desc": "Une présence premium et rassurante, à la hauteur de la valeur de ce que vous vendez.",

    // Résultats
    "results.badge": "Résultats",
    "results.intro": "Nous ne misons pas sur des chiffres de vanité. Voici la valeur honnête que crée un site ou un système bien construit — et comment notre méthode vous y mène.",
    "results.val1.title": "Plus de demandes qualifiées",
    "results.val1.desc": "Un chemin plus clair du visiteur au contact : les bonnes personnes vous écrivent vraiment.",
    "results.val2.title": "Une première impression plus forte",
    "results.val2.desc": "Un design premium et une vraie vitesse signalent une entreprise sérieuse, avant même la première ligne.",
    "results.val3.title": "Une base qui vous appartient",
    "results.val3.desc": "Code propre, pleine propriété, aucune dépendance — votre actif digital reste entièrement le vôtre.",
    "results.val4.title": "De la clarté pour votre équipe",
    "results.val4.desc": "Des sites et systèmes que votre équipe peut réellement gérer, mettre à jour et utiliser en confiance.",
    "results.process_label": "De la méthode au résultat",
    "results.outcome1": "Un plan ancré dans vos vrais objectifs",
    "results.outcome2": "Une structure qui guide vers l'action",
    "results.outcome3": "Une réalisation rapide, accessible et possédée",
    "results.outcome4": "Un lancement maîtrisé, avec un suivi ensuite",
    "results.work_label": "Voir le travail derrière",
    "results.work_desc": "Des projets représentatifs et les objectifs autour desquels nous les avons conçus — un périmètre réel, des résultats honnêtes.",
    "results.honesty": "Pas de faux témoignages, pas de chiffres gonflés. Seulement les résultats que nous visons, et le travail derrière.",
    "results.cta_title": "Définissons ce que réussir veut dire",
    "results.cta_desc": "Dites-nous vos objectifs — nous vous montrons comment un site Navora vous y mène.",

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
    "nav.studio": "Studio",
    "nav.faq": "FAQ",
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
    "est.subtitle": "Three fixed-price offers, clear scope, no surprises. Compare them and pick the one that fits — we'll refine the details together on a call.",

    // Contact
    "contact.badge": "Contact",
    "contact.subtitle": "Tell us about your project. We'll reply within one business day to set up a call.",

    // Studio / About
    "studio.badge": "The studio",
    "studio.intro": "Navora is an independent digital studio based in Casablanca. We design and build bespoke websites and systems for brands that care about quality — in Morocco and beyond.",
    "studio.story_title": "How we think",
    "studio.story_p1": "We never start from a template. Every project starts with your business, your clients, and the decision you want to trigger — then we hand-build, in clean code, exactly what serves that goal.",
    "studio.story_p2": "You work directly with the people who design and build your site, not with salespeople. You leave with something fast, maintainable, and entirely yours.",
    "studio.principles_title": "What sets us apart",
    "studio.principle1.title": "Custom, never templated",
    "studio.principle1.desc": "Every line of code is written for your project. No themes, no page builders.",
    "studio.principle2.title": "You own everything",
    "studio.principle2.desc": "Full source code on delivery. No lock-in, no forced subscriptions.",
    "studio.principle3.title": "Built for business",
    "studio.principle3.desc": "Design serves a decision: more enquiries, bookings, and sales — not just aesthetics.",
    "studio.principle4.title": "Trilingual by default",
    "studio.principle4.desc": "Arabic, French and English, with real RTL support handled properly.",
    "studio.team_title": "The team",
    "studio.team_desc": "A small senior team of designers and engineers. No outsourced juniors, no middlemen: the people you talk to are the people who build your project.",
    "studio.signals_title": "What we don't compromise on",
    "studio.signal1": "Hand-coded React",
    "studio.signal2": "Full code ownership",
    "studio.signal3": "Fast on mobile",
    "studio.signal4": "AR · FR · EN + RTL",
    "studio.cta_title": "Have a project in mind?",
    "studio.cta_desc": "Let's talk. One call, a clear scope, a transparent price.",

    // FAQ
    "faq.badge": "Frequently asked",
    "faq.subtitle": "The questions we're asked most often. Something else on your mind? Write to us — we reply within one business day.",
    "faq.q1": "Do I own the website and its code?",
    "faq.a1": "Yes. You receive the full source code on delivery. No lock-in, no forced subscriptions — your digital foundation is entirely yours.",
    "faq.q2": "Do you use templates or page builders?",
    "faq.a2": "No. Everything is hand-coded in clean React. It's faster, safer, and genuinely bespoke.",
    "faq.q3": "How does payment work?",
    "faq.a3": "We start with a deposit, and the remaining balance is paid only after the project is completed and approved by you.",
    "faq.q4": "How long does a project take?",
    "faq.a4": "Depending on scope: from 3 to 5 business days for a Starter site, up to 10–15 days for a Premium project. We set a clear timeline up front.",
    "faq.q5": "Which languages do you support?",
    "faq.a5": "Arabic, French and English, with full RTL support for Arabic. Multilingual is built in from the start, not bolted on later.",
    "faq.q6": "Do you provide maintenance and support after launch?",
    "faq.a6": "Yes. Launch is supported, and we offer maintenance and support agreements to evolve your site over time.",
    "faq.q7": "Do you work with clients outside Morocco?",
    "faq.a7": "Yes. We're based in Casablanca and work across Morocco and with international clients, including multi-currency payments.",
    "faq.q8": "Will my site be fast, mobile, and SEO-ready?",
    "faq.a8": "Yes. Every site is tuned for speed on mobile, accessible, responsive, and SEO-ready on delivery.",
    "faq.cta_text": "Still have a question?",

    // Why Navora — differentiators + sectors
    "why.tile1.title": "No templates",
    "why.tile1.desc": "Hand-coded, line by line.",
    "why.tile2.title": "You own the code",
    "why.tile2.desc": "Full handover, no lock-in.",
    "why.tile3.title": "Fast by default",
    "why.tile3.desc": "Tuned for mobile, where your clients are.",
    "why.tile4.title": "Trilingual + RTL",
    "why.tile4.desc": "AR · FR · EN, handled with care.",
    "why.sectors_label": "Sectors we build for",
    "why.sector1": "Hospitality",
    "why.sector2": "Real estate",
    "why.sector3": "Healthcare & clinics",
    "why.sector4": "Retail & fashion",
    "why.sector5": "Industry & logistics",

    // Services — upgrade
    "services.featured_label": "Lead service",
    "services.all_label": "Other services",

    // Service detail — shared labels
    "sd.back": "All services",
    "sd.problem_label": "The challenge",
    "sd.approach_label": "Our approach",
    "sd.included_label": "What's included",
    "sd.process_label": "How we work",
    "sd.outcomes_label": "What it improves",
    "sd.bestfor_label": "Best for",
    "sd.related_label": "Strong fit for",
    "sd.cta_title": "Start this engagement",
    "sd.cta_desc": "Tell us about your project — one call, a clear scope, and a transparent price.",

    // Service detail — per service enrichment
    "srv.bespoke.problem": "Most business sites are slow, generic, and hard to update — they look acceptable but quietly lose work every day.",
    "srv.bespoke.approach": "We hand-build your site in clean React, structured around how your clients actually decide, then hand you the full source code.",
    "srv.bespoke.bestfor": "Service businesses that need a fast, credible site they fully own.",
    "srv.bespoke.outcome1": "A site that loads fast and feels premium on mobile",
    "srv.bespoke.outcome2": "Clearer structure that guides visitors to enquire",
    "srv.bespoke.outcome3": "Full ownership — no templates, no lock-in",
    "srv.identity.problem": "A weak or inconsistent visual identity makes a serious business look smaller than it is.",
    "srv.identity.approach": "We shape a clear visual system — logo, color, typography — so your brand signals quality at first glance, everywhere it appears.",
    "srv.identity.bestfor": "Brands that look inconsistent across their touchpoints.",
    "srv.identity.outcome1": "A coherent look across site, social, and print",
    "srv.identity.outcome2": "A stronger first impression and recall",
    "srv.identity.outcome3": "Guidelines your team can reuse without us",
    "srv.commerce.problem": "Clunky checkout and disconnected stock quietly cost you sales every single day.",
    "srv.commerce.approach": "We build stores and booking systems with a fast checkout, secure payments, and Moroccan plus international gateways.",
    "srv.commerce.bestfor": "Premium products and services selling at home and abroad.",
    "srv.commerce.outcome1": "A smoother checkout that reduces drop-off",
    "srv.commerce.outcome2": "Secure payments, local and multi-currency",
    "srv.commerce.outcome3": "Connected to your stock, ERP, or logistics",
    "srv.secure.problem": "Teams run on spreadsheets and disconnected tools until the data itself becomes the bottleneck.",
    "srv.secure.approach": "We build internal platforms, client portals, and dashboards around how your team actually works — secure and reliable.",
    "srv.secure.bestfor": "Teams that run on data and need their own tools.",
    "srv.secure.outcome1": "One reliable place for your operation's data",
    "srv.secure.outcome2": "Secure access for clients and partners",
    "srv.secure.outcome3": "Reporting your team can actually act on",

    // Industries — shared
    "ind.foot_title": "Industries",
    "ind.eyebrow_label": "Industry",
    "ind.needs_label": "What this sector needs",
    "ind.fit_label": "Why Navora fits",
    "ind.services_label": "Recommended services",
    "ind.back": "Back to home",
    "ind.cta_title": "Build it properly, from the start",
    "ind.cta_desc": "Tell us about your project — we'll scope it clearly, with one transparent price.",
    "ind.hospitality.name": "Hospitality",
    "ind.hospitality.eyebrow": "Hospitality · Hotels, Riads & Resorts",
    "ind.hospitality.headline": "Websites that fill rooms, not just look good",
    "ind.hospitality.intro": "For hotels, riads and resorts, your website is the first room a guest sees. We build booking-focused sites that turn browsers into direct reservations — and reduce commission paid to third parties.",
    "ind.hospitality.need1.title": "Direct bookings",
    "ind.hospitality.need1.desc": "Every reservation through a third-party platform costs you commission. We make direct booking the easy, obvious path.",
    "ind.hospitality.need2.title": "A sense of place",
    "ind.hospitality.need2.desc": "Calm, high-end design and real imagery that match the experience guests are paying for.",
    "ind.hospitality.need3.title": "Multilingual guests",
    "ind.hospitality.need3.desc": "Arabic, French and English done properly, with full RTL — so every guest feels at home.",
    "ind.realestate.name": "Real Estate",
    "ind.realestate.eyebrow": "Real estate · Agencies & Developers",
    "ind.realestate.headline": "Listings that build trust and generate qualified leads",
    "ind.realestate.intro": "For agencies and developers, buyers judge credibility in seconds. We build fast, well-structured sites that present properties clearly and turn interest into qualified enquiries.",
    "ind.realestate.need1.title": "Clear listings",
    "ind.realestate.need1.desc": "Property presentation that's fast to browse and easy to filter, on any device.",
    "ind.realestate.need2.title": "Qualified leads",
    "ind.realestate.need2.desc": "Enquiry flows that capture serious buyers, not noise — wired to how your team follows up.",
    "ind.realestate.need3.title": "Credibility",
    "ind.realestate.need3.desc": "A premium, trustworthy presence that matches the value of what you're selling.",

    // Results
    "results.badge": "Results",
    "results.intro": "We don't trade in vanity metrics. Here is the honest value a well-built site or system creates — and how our process gets you there.",
    "results.val1.title": "More qualified enquiries",
    "results.val1.desc": "A clearer path from visitor to contact means the right people actually reach out.",
    "results.val2.title": "A stronger first impression",
    "results.val2.desc": "Premium design and real speed signal a serious business before a word is read.",
    "results.val3.title": "A foundation you own",
    "results.val3.desc": "Clean code, full ownership, and no lock-in — your digital asset stays entirely yours.",
    "results.val4.title": "Clarity for your team",
    "results.val4.desc": "Sites and systems your team can actually run, update, and trust.",
    "results.process_label": "From process to outcome",
    "results.outcome1": "A plan grounded in your real goals",
    "results.outcome2": "Structure that guides visitors to act",
    "results.outcome3": "A fast, accessible, owned build",
    "results.outcome4": "A confident launch, with support after",
    "results.work_label": "See the work behind it",
    "results.work_desc": "Representative projects and the goals we designed them around — real scope, honest outcomes.",
    "results.honesty": "No invented testimonials, no inflated numbers. Just the outcomes we design for, and the work behind them.",
    "results.cta_title": "Let's define what success looks like",
    "results.cta_desc": "Tell us your goals — we'll show you how a Navora build gets you there.",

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
    "nav.studio": "الاستوديو",
    "nav.faq": "الأسئلة الشائعة",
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
    "est.subtitle": "ثلاثة عروض بأسعار ثابتة، نطاق واضح، وبلا مفاجآت. قارن بينها واختر ما يناسبك — ونضبط التفاصيل معاً في مكالمة.",

    // Contact
    "contact.badge": "تواصل معنا",
    "contact.subtitle": "حدّثنا عن مشروعك. سنردّ خلال يوم عمل واحد لترتيب مكالمة.",

    // Studio / من نحن
    "studio.badge": "الاستوديو",
    "studio.intro": "نافورا استوديو رقمي مستقل مقرّه الدار البيضاء. نصمّم ونطوّر مواقع وأنظمة مخصّصة لعلامات تهتمّ بالجودة — في المغرب وخارجه.",
    "studio.story_title": "كيف نفكّر",
    "studio.story_p1": "لا ننطلق أبداً من قالب جاهز. يبدأ كل مشروع من أعمالك وعملائك والقرار الذي تريد تحفيزه — ثم نبني يدوياً، بكود نظيف، ما يخدم هذا الهدف بالضبط.",
    "studio.story_p2": "تعمل مباشرةً مع من يصمّم ويطوّر موقعك، لا مع مندوبي مبيعات. وتخرج بمنتج سريع، قابل للصيانة، وملك لك بالكامل.",
    "studio.principles_title": "ما يميّزنا",
    "studio.principle1.title": "مخصّص، بلا قوالب",
    "studio.principle1.desc": "كل سطر مكتوب لمشروعك. بلا ثيمات ولا أدوات بناء جاهزة.",
    "studio.principle2.title": "الملكية الكاملة لك",
    "studio.principle2.desc": "الكود المصدري كاملاً عند التسليم. بلا قيود ولا اشتراكات إلزامية.",
    "studio.principle3.title": "مبني للأعمال",
    "studio.principle3.desc": "التصميم يخدم قراراً: استفسارات وحجوزات ومبيعات أكثر — لا الشكل فقط.",
    "studio.principle4.title": "ثلاثي اللغة افتراضياً",
    "studio.principle4.desc": "العربية والفرنسية والإنجليزية، بدعم RTL حقيقي ومتقن في التفاصيل.",
    "studio.team_title": "الفريق",
    "studio.team_desc": "فريق صغير من مصمّمين ومهندسين بخبرة. بلا مبتدئين من الباطن ولا وسطاء: من تحدّثهم هم من يبنون مشروعك.",
    "studio.signals_title": "ما لا نساوم عليه",
    "studio.signal1": "كود مكتوب يدوياً",
    "studio.signal2": "ملكية كاملة للكود",
    "studio.signal3": "سريع على الجوال",
    "studio.signal4": "عربي · فرنسي · إنجليزي + RTL",
    "studio.cta_title": "لديك مشروع؟",
    "studio.cta_desc": "لنتحدّث. مكالمة واحدة، نطاق واضح، وسعر شفّاف.",

    // FAQ
    "faq.badge": "الأسئلة الشائعة",
    "faq.subtitle": "أكثر الأسئلة التي تردنا. لديك سؤال آخر؟ راسلنا، ونردّ خلال يوم عمل واحد.",
    "faq.q1": "هل أملك الموقع وكوده؟",
    "faq.a1": "نعم. تستلم الكود المصدري كاملاً عند التسليم. بلا قيود ولا اشتراكات إلزامية — أساسك الرقمي ملك لك بالكامل.",
    "faq.q2": "هل تستخدمون قوالب أو أدوات بناء جاهزة؟",
    "faq.a2": "لا. كل شيء مكتوب يدوياً بكود React نظيف. أسرع، أأمن، ومخصّص فعلاً.",
    "faq.q3": "كيف تتم عملية الدفع؟",
    "faq.a3": "نبدأ بعربون، ولا يُدفع باقي المبلغ إلا بعد اكتمال المشروع وموافقتك عليه.",
    "faq.q4": "كم يستغرق المشروع؟",
    "faq.a4": "حسب النطاق: من 3 إلى 5 أيام عمل لموقع Starter، وحتى 10–15 يوماً لمشروع Premium. نضع جدولاً واضحاً منذ البداية.",
    "faq.q5": "ما اللغات التي تدعمونها؟",
    "faq.a5": "العربية والفرنسية والإنجليزية، بدعم RTL كامل للعربية. تعدد اللغات مدمج منذ التصميم، لا يُضاف لاحقاً.",
    "faq.q6": "هل توفّرون الصيانة والدعم بعد الإطلاق؟",
    "faq.a6": "نعم. الإطلاق مدعوم، ونوفّر اتفاقيات صيانة ودعم لتطوير موقعك مع الوقت.",
    "faq.q7": "هل تعملون مع عملاء خارج المغرب؟",
    "faq.a7": "نعم. مقرّنا الدار البيضاء ونعمل في كل المغرب ومع عملاء دوليين، بما في ذلك الدفع بعملات متعددة.",
    "faq.q8": "هل سيكون موقعي سريعاً ومتجاوباً ومهيّأً لمحركات البحث؟",
    "faq.a8": "نعم. كل موقع مُحسّن للسرعة على الجوال، متاح، متجاوب، ومهيّأ لمحركات البحث عند التسليم.",
    "faq.cta_text": "لديك سؤال آخر؟",

    // Why Navora — المزايا + القطاعات
    "why.tile1.title": "بلا قوالب",
    "why.tile1.desc": "مكتوب يدوياً، سطراً بسطر.",
    "why.tile2.title": "الكود ملك لك",
    "why.tile2.desc": "تسليم كامل، بلا قيود.",
    "why.tile3.title": "سريع افتراضياً",
    "why.tile3.desc": "مُحسّن للجوال حيث عملاؤك.",
    "why.tile4.title": "ثلاثي اللغة + RTL",
    "why.tile4.desc": "عربي · فرنسي · إنجليزي، بإتقان.",
    "why.sectors_label": "قطاعات نخدمها",
    "why.sector1": "الضيافة",
    "why.sector2": "العقار",
    "why.sector3": "الصحة والعيادات",
    "why.sector4": "التجزئة والأزياء",
    "why.sector5": "الصناعة واللوجستيك",

    // Services — تحسين
    "services.featured_label": "الخدمة الرئيسية",
    "services.all_label": "خدمات أخرى",

    // تفاصيل الخدمة — تسميات مشتركة
    "sd.back": "كل الخدمات",
    "sd.problem_label": "التحدّي",
    "sd.approach_label": "منهجنا",
    "sd.included_label": "ما يشمله",
    "sd.process_label": "كيف نعمل",
    "sd.outcomes_label": "ما الذي يتحسّن",
    "sd.bestfor_label": "مناسب لـ",
    "sd.related_label": "مناسب بشكل خاص لـ",
    "sd.cta_title": "ابدأ هذا المشروع",
    "sd.cta_desc": "حدّثنا عن مشروعك — مكالمة واحدة، نطاق واضح، وسعر شفّاف.",

    // تفاصيل الخدمة — إثراء كل خدمة
    "srv.bespoke.problem": "معظم مواقع الأعمال بطيئة وعامة وصعبة التحديث — تبدو مقبولة لكنها تُضيّع فرصاً كل يوم.",
    "srv.bespoke.approach": "نبني موقعك يدوياً بكود React نظيف، مبنيّ حول طريقة اتخاذ عملائك للقرار، ثم نسلّمك الكود المصدري كاملاً.",
    "srv.bespoke.bestfor": "الأعمال الخدمية التي تريد موقعاً سريعاً وموثوقاً تملكه بالكامل.",
    "srv.bespoke.outcome1": "موقع سريع وراقٍ على الجوال",
    "srv.bespoke.outcome2": "بنية أوضح تقود الزائر إلى التواصل",
    "srv.bespoke.outcome3": "ملكية كاملة — بلا قوالب ولا قيود",
    "srv.identity.problem": "الهوية البصرية الضعيفة أو غير المتّسقة تجعل العمل الجادّ يبدو أصغر مما هو عليه.",
    "srv.identity.approach": "نبني نظاماً بصرياً واضحاً — شعار وألوان وخطوط — ليوحي برندك بالجودة من النظرة الأولى، أينما ظهر.",
    "srv.identity.bestfor": "العلامات التي تبدو غير متّسقة بين قنواتها.",
    "srv.identity.outcome1": "مظهر متّسق عبر الموقع والسوشيال والمطبوعات",
    "srv.identity.outcome2": "انطباع أوّل وتذكُّر أقوى",
    "srv.identity.outcome3": "دليل تصميم يستطيع فريقك استخدامه دوننا",
    "srv.commerce.problem": "سلّة دفع متعثّرة ومخزون غير مترابط يكلّفانك مبيعات كل يوم.",
    "srv.commerce.approach": "نبني متاجر وأنظمة حجز بدفع سريع ومعاملات آمنة وبوابات مغربية ودولية.",
    "srv.commerce.bestfor": "المنتجات والخدمات الراقية التي تُباع محلياً ودولياً.",
    "srv.commerce.outcome1": "دفع أكثر سلاسة يقلّل التراجع",
    "srv.commerce.outcome2": "مدفوعات آمنة، محلية ومتعددة العملات",
    "srv.commerce.outcome3": "مرتبط بمخزونك أو نظام ERP أو اللوجستيك",
    "srv.secure.problem": "تعمل الفرق على جداول وأدوات متفرّقة حتى تصبح البيانات نفسها عنق الزجاجة.",
    "srv.secure.approach": "نبني منصّات داخلية وبوابات للعملاء ولوحات تحكم حول طريقة عمل فريقك فعلاً — آمنة وموثوقة.",
    "srv.secure.bestfor": "الفرق التي تعتمد على البيانات وتحتاج أدواتها الخاصة.",
    "srv.secure.outcome1": "مكان موثوق واحد لبيانات تشغيلك",
    "srv.secure.outcome2": "وصول آمن للعملاء والشركاء",
    "srv.secure.outcome3": "تقارير يمكن لفريقك التصرّف بناءً عليها",

    // القطاعات — مشترك
    "ind.foot_title": "القطاعات",
    "ind.eyebrow_label": "القطاع",
    "ind.needs_label": "ما يحتاجه هذا القطاع",
    "ind.fit_label": "لماذا نافورا",
    "ind.services_label": "خدمات موصى بها",
    "ind.back": "العودة إلى الرئيسية",
    "ind.cta_title": "ابْنِه كما يجب، منذ البداية",
    "ind.cta_desc": "حدّثنا عن مشروعك — نحدّد لك نطاقاً واضحاً بسعر شفّاف.",
    "ind.hospitality.name": "الضيافة",
    "ind.hospitality.eyebrow": "الضيافة · فنادق ورياضات ومنتجعات",
    "ind.hospitality.headline": "مواقع تملأ الغرف، لا تبدو جميلة فحسب",
    "ind.hospitality.intro": "بالنسبة لفندق أو رياض أو منتجع، موقعك هو أول غرفة يراها النزيل. نبني مواقع موجّهة للحجز تحوّل الزوار إلى حجوزات مباشرة — وتقلّل العمولات المدفوعة للوسطاء.",
    "ind.hospitality.need1.title": "حجوزات مباشرة",
    "ind.hospitality.need1.desc": "كل حجز عبر منصّة وسيطة يكلّفك عمولة. نجعل الحجز المباشر الطريق الأسهل والأوضح.",
    "ind.hospitality.need2.title": "إحساس بالمكان",
    "ind.hospitality.need2.desc": "تصميم راقٍ وهادئ بصور حقيقية يليق بالتجربة التي يدفع النزيل مقابلها.",
    "ind.hospitality.need3.title": "نزلاء متعددو اللغات",
    "ind.hospitality.need3.desc": "عربية وفرنسية وإنجليزية متقنة بدعم RTL كامل — ليشعر كل نزيل بأنه في بيته.",
    "ind.realestate.name": "العقار",
    "ind.realestate.eyebrow": "العقار · وكالات ومطوّرون",
    "ind.realestate.headline": "عروض تبني الثقة وتجلب عملاء مؤهّلين",
    "ind.realestate.intro": "بالنسبة لوكالة أو مطوّر، يحكم المشتري على مصداقيتك في ثوانٍ. نبني مواقع سريعة ومنظّمة تعرض العقارات بوضوح وتحوّل الاهتمام إلى استفسارات مؤهّلة.",
    "ind.realestate.need1.title": "عروض واضحة",
    "ind.realestate.need1.desc": "عرض للعقارات سريع التصفّح وسهل الفلترة على أي جهاز.",
    "ind.realestate.need2.title": "عملاء مؤهّلون",
    "ind.realestate.need2.desc": "مسارات استفسار تلتقط المشترين الجادّين لا الضجيج — مبنية حول طريقة متابعة فريقك.",
    "ind.realestate.need3.title": "مصداقية",
    "ind.realestate.need3.desc": "حضور راقٍ وموثوق يليق بقيمة ما تبيعه.",

    // النتائج
    "results.badge": "النتائج",
    "results.intro": "لا نتاجر بأرقام المظاهر. هذه هي القيمة الصادقة التي يخلقها موقع أو نظام مبنيّ جيداً — وكيف توصلك منهجيتنا إليها.",
    "results.val1.title": "استفسارات مؤهّلة أكثر",
    "results.val1.desc": "مسار أوضح من الزائر إلى التواصل يعني أن الأشخاص المناسبين يتواصلون فعلاً.",
    "results.val2.title": "انطباع أوّل أقوى",
    "results.val2.desc": "التصميم الراقي والسرعة الحقيقية يوحيان بعمل جادّ قبل قراءة أي كلمة.",
    "results.val3.title": "أساس تملكه",
    "results.val3.desc": "كود نظيف، وملكية كاملة، وبلا قيود — يبقى أصلك الرقمي ملكاً لك بالكامل.",
    "results.val4.title": "وضوح لفريقك",
    "results.val4.desc": "مواقع وأنظمة يستطيع فريقك إدارتها وتحديثها والوثوق بها فعلاً.",
    "results.process_label": "من المنهجية إلى النتيجة",
    "results.outcome1": "خطة مبنية على أهدافك الحقيقية",
    "results.outcome2": "بنية تقود نحو الإجراء",
    "results.outcome3": "تنفيذ سريع، متاح، ومملوك",
    "results.outcome4": "إطلاق واثق، مع دعم بعده",
    "results.work_label": "شاهد العمل وراءها",
    "results.work_desc": "مشاريع تمثيلية والأهداف التي صمّمناها حولها — نطاق حقيقي ونتائج صادقة.",
    "results.honesty": "بلا شهادات مُختلقة ولا أرقام منفوخة. فقط النتائج التي نصمّم من أجلها، والعمل وراءها.",
    "results.cta_title": "لنحدّد معاً معنى النجاح",
    "results.cta_desc": "أخبرنا بأهدافك — ونريك كيف يوصلك بناء نافورا إليها.",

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
